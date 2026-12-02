import { formatIDR } from '@/lib/format';

export const SHARES_PER_LOT = 100;
export const INITIAL_CASH_IDR = 100_000_000;
export const PAPER_STORAGE_KEY = 'trade_academy_paper_v1';

export type OrderSide = 'BUY' | 'SELL';
export type TradeCloseReason = 'MANUAL' | 'STOP_LOSS' | 'TAKE_PROFIT';

export interface Position {
  symbol: string;
  lots: number;
  avgPrice: number;
  stopLoss: number | null;
  takeProfit: number | null;
  openedAt: string;
  updatedAt: string;
}

export interface TradeHistoryItem {
  id: string;
  symbol: string;
  side: OrderSide;
  lots: number;
  price: number;
  totalValue: number;
  realizedPnl?: number;
  realizedPnlPct?: number;
  reason?: TradeCloseReason;
  timestamp: string;
}

export interface PaperAccountState {
  initialCash: number;
  cash: number;
  positions: Record<string, Position>;
  history: TradeHistoryItem[];
}

export interface OrderResult {
  ok: boolean;
  message: string;
  state: PaperAccountState;
  executedTrade?: TradeHistoryItem;
}

export interface AutoTriggerEvent {
  symbol: string;
  reason: 'STOP_LOSS' | 'TAKE_PROFIT';
  lots: number;
  triggerPrice: number;
  realizedPnl: number;
  realizedPnlPct: number;
}

export interface PortfolioSummary {
  cash: number;
  marketValue: number;
  costBasis: number;
  floatingPnl: number;
  floatingPnlPct: number;
  totalEquity: number;
  totalReturn: number;
  totalReturnPct: number;
}

function makeTradeId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `tr-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createInitialAccountState(): PaperAccountState {
  return {
    initialCash: INITIAL_CASH_IDR,
    cash: INITIAL_CASH_IDR,
    positions: {},
    history: [],
  };
}

export function validateSlTp(
  referencePrice: number,
  stopLoss: number | null | undefined,
  takeProfit: number | null | undefined,
): string | null {
  if (stopLoss != null) {
    if (!Number.isFinite(stopLoss) || stopLoss <= 0) {
      return 'Harga Stop Loss harus lebih besar dari 0.';
    }
    if (stopLoss >= referencePrice) {
      return 'Stop Loss untuk posisi beli harus lebih rendah dari harga saat ini.';
    }
  }

  if (takeProfit != null) {
    if (!Number.isFinite(takeProfit) || takeProfit <= 0) {
      return 'Harga Take Profit harus lebih besar dari 0.';
    }
    if (takeProfit <= referencePrice) {
      return 'Take Profit untuk posisi beli harus lebih tinggi dari harga saat ini.';
    }
  }

  return null;
}

export function executeBuy(
  state: PaperAccountState,
  params: {
    symbol: string;
    lots: number;
    price: number;
    stopLoss?: number | null;
    takeProfit?: number | null;
    nowIso?: string;
  },
): OrderResult {
  const symbol = params.symbol.trim().toUpperCase();
  const lots = Math.floor(params.lots);
  const price = Number(params.price);
  const nowIso = params.nowIso ?? new Date().toISOString();

  if (!symbol) {
    return { ok: false, message: 'Kode saham tidak valid.', state };
  }
  if (!Number.isFinite(lots) || lots < 1) {
    return { ok: false, message: 'Jumlah order minimal 1 lot (100 lembar).', state };
  }
  if (!Number.isFinite(price) || price <= 0) {
    return { ok: false, message: 'Harga eksekusi tidak valid.', state };
  }

  const slTpError = validateSlTp(price, params.stopLoss, params.takeProfit);
  if (slTpError) {
    return { ok: false, message: slTpError, state };
  }

  const cost = Math.round(price * SHARES_PER_LOT * lots);
  if (cost > state.cash) {
    return {
      ok: false,
      message: `Saldo kas tidak cukup. Dibutuhkan ${formatIDR(cost)}, tersedia ${formatIDR(state.cash)}.`,
      state,
    };
  }

  const existing = state.positions[symbol];
  const nextLots = (existing?.lots ?? 0) + lots;
  const nextAvgPrice = existing
    ? (existing.avgPrice * existing.lots + price * lots) / nextLots
    : price;

  const updatedPosition: Position = {
    symbol,
    lots: nextLots,
    avgPrice: Number(nextAvgPrice.toFixed(2)),
    stopLoss: params.stopLoss !== undefined ? params.stopLoss : (existing?.stopLoss ?? null),
    takeProfit: params.takeProfit !== undefined ? params.takeProfit : (existing?.takeProfit ?? null),
    openedAt: existing?.openedAt ?? nowIso,
    updatedAt: nowIso,
  };

  const trade: TradeHistoryItem = {
    id: makeTradeId(),
    symbol,
    side: 'BUY',
    lots,
    price,
    totalValue: cost,
    timestamp: nowIso,
  };

  const nextState: PaperAccountState = {
    ...state,
    cash: state.cash - cost,
    positions: {
      ...state.positions,
      [symbol]: updatedPosition,
    },
    history: [trade, ...state.history].slice(0, 200),
  };

  return {
    ok: true,
    message: `Beli ${lots} lot ${symbol} (${lots * SHARES_PER_LOT} lbr) @ ${formatIDR(price)} berhasil.`,
    state: nextState,
    executedTrade: trade,
  };
}

export function executeSell(
  state: PaperAccountState,
  params: {
    symbol: string;
    lots: number;
    price: number;
    reason?: TradeCloseReason;
    nowIso?: string;
  },
): OrderResult {
  const symbol = params.symbol.trim().toUpperCase();
  const requestedLots = Math.floor(params.lots);
  const price = Number(params.price);
  const reason: TradeCloseReason = params.reason ?? 'MANUAL';
  const nowIso = params.nowIso ?? new Date().toISOString();

  const existing = state.positions[symbol];
  if (!existing || existing.lots <= 0) {
    return {
      ok: false,
      message: `Anda tidak memiliki posisi aktif pada saham ${symbol}.`,
      state,
    };
  }

  if (!Number.isFinite(requestedLots) || requestedLots < 1) {
    return { ok: false, message: 'Jumlah jual minimal 1 lot.', state };
  }
  if (!Number.isFinite(price) || price <= 0) {
    return { ok: false, message: 'Harga jual tidak valid.', state };
  }

  // Clamp strict: tidak boleh jual melebihi jumlah lot yang dimiliki
  const qtySold = Math.min(requestedLots, existing.lots);
  const proceeds = Math.round(price * SHARES_PER_LOT * qtySold);
  const costBasisSold = existing.avgPrice * SHARES_PER_LOT * qtySold;
  const realizedPnl = Math.round(proceeds - costBasisSold);
  const realizedPnlPct =
    costBasisSold > 0 ? Number(((realizedPnl / costBasisSold) * 100).toFixed(2)) : 0;

  const remainingLots = existing.lots - qtySold;
  const nextPositions = { ...state.positions };
  if (remainingLots <= 0) {
    delete nextPositions[symbol];
  } else {
    nextPositions[symbol] = {
      ...existing,
      lots: remainingLots,
      updatedAt: nowIso,
    };
  }

  const trade: TradeHistoryItem = {
    id: makeTradeId(),
    symbol,
    side: 'SELL',
    lots: qtySold,
    price,
    totalValue: proceeds,
    realizedPnl,
    realizedPnlPct,
    reason,
    timestamp: nowIso,
  };

  // Akuntansi bersih: kas bertambah sejumlah hasil penjualan penuh (tanpa double-counting P&L)
  const nextState: PaperAccountState = {
    ...state,
    cash: state.cash + proceeds,
    positions: nextPositions,
    history: [trade, ...state.history].slice(0, 200),
  };

  const reasonLabel =
    reason === 'STOP_LOSS'
      ? 'Auto Stop Loss'
      : reason === 'TAKE_PROFIT'
        ? 'Auto Take Profit'
        : 'Jual';

  return {
    ok: true,
    message: `${reasonLabel} ${qtySold} lot ${symbol} @ ${formatIDR(price)} berhasil.`,
    state: nextState,
    executedTrade: trade,
  };
}

export function updatePositionSlTp(
  state: PaperAccountState,
  params: {
    symbol: string;
    currentPrice: number;
    stopLoss: number | null;
    takeProfit: number | null;
  },
): OrderResult {
  const symbol = params.symbol.trim().toUpperCase();
  const existing = state.positions[symbol];
  if (!existing) {
    return { ok: false, message: `Posisi ${symbol} tidak ditemukan.`, state };
  }

  const slTpError = validateSlTp(params.currentPrice, params.stopLoss, params.takeProfit);
  if (slTpError) {
    return { ok: false, message: slTpError, state };
  }

  const nextState: PaperAccountState = {
    ...state,
    positions: {
      ...state.positions,
      [symbol]: {
        ...existing,
        stopLoss: params.stopLoss,
        takeProfit: params.takeProfit,
        updatedAt: new Date().toISOString(),
      },
    },
  };

  return {
    ok: true,
    message: `Target SL/TP untuk ${symbol} diperbarui.`,
    state: nextState,
  };
}

export function evaluateAutoTriggers(
  state: PaperAccountState,
  priceMap: Record<string, number>,
  nowIso?: string,
): { state: PaperAccountState; events: AutoTriggerEvent[] } {
  let current = state;
  const events: AutoTriggerEvent[] = [];

  for (const pos of Object.values(state.positions)) {
    const livePrice = priceMap[pos.symbol];
    if (typeof livePrice !== 'number' || !Number.isFinite(livePrice) || livePrice <= 0) {
      continue;
    }

    let triggerReason: 'STOP_LOSS' | 'TAKE_PROFIT' | null = null;
    if (pos.stopLoss != null && livePrice <= pos.stopLoss) {
      triggerReason = 'STOP_LOSS';
    } else if (pos.takeProfit != null && livePrice >= pos.takeProfit) {
      triggerReason = 'TAKE_PROFIT';
    }

    if (triggerReason) {
      const result = executeSell(current, {
        symbol: pos.symbol,
        lots: pos.lots,
        price: livePrice,
        reason: triggerReason,
        nowIso,
      });

      if (result.ok && result.executedTrade) {
        current = result.state;
        events.push({
          symbol: pos.symbol,
          reason: triggerReason,
          lots: result.executedTrade.lots,
          triggerPrice: livePrice,
          realizedPnl: result.executedTrade.realizedPnl ?? 0,
          realizedPnlPct: result.executedTrade.realizedPnlPct ?? 0,
        });
      }
    }
  }

  return { state: current, events };
}

export function computePortfolioSummary(
  state: PaperAccountState,
  priceMap: Record<string, number>,
): PortfolioSummary {
  let marketValue = 0;
  let costBasis = 0;

  for (const pos of Object.values(state.positions)) {
    const markPrice = priceMap[pos.symbol] ?? pos.avgPrice;
    marketValue += markPrice * SHARES_PER_LOT * pos.lots;
    costBasis += pos.avgPrice * SHARES_PER_LOT * pos.lots;
  }

  const roundedMarket = Math.round(marketValue);
  const roundedCost = Math.round(costBasis);
  const floatingPnl = roundedMarket - roundedCost;
  const floatingPnlPct =
    roundedCost > 0 ? Number(((floatingPnl / roundedCost) * 100).toFixed(2)) : 0;
  const totalEquity = state.cash + roundedMarket;
  const totalReturn = totalEquity - state.initialCash;
  const totalReturnPct =
    state.initialCash > 0
      ? Number(((totalReturn / state.initialCash) * 100).toFixed(2))
      : 0;

  return {
    cash: state.cash,
    marketValue: roundedMarket,
    costBasis: roundedCost,
    floatingPnl,
    floatingPnlPct,
    totalEquity,
    totalReturn,
    totalReturnPct,
  };
}

export function loadAccountState(): PaperAccountState {
  if (typeof window === 'undefined') {
    return createInitialAccountState();
  }

  try {
    const raw = window.localStorage.getItem(PAPER_STORAGE_KEY);
    if (!raw) return createInitialAccountState();

    const parsed = JSON.parse(raw) as Partial<PaperAccountState>;
    if (
      typeof parsed.cash !== 'number' ||
      !Number.isFinite(parsed.cash) ||
      typeof parsed.initialCash !== 'number' ||
      !parsed.positions ||
      !Array.isArray(parsed.history)
    ) {
      return createInitialAccountState();
    }

    return {
      initialCash: parsed.initialCash,
      cash: parsed.cash,
      positions: parsed.positions,
      history: parsed.history,
    };
  } catch {
    return createInitialAccountState();
  }
}

export function saveAccountState(state: PaperAccountState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PAPER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan quota error agar UI tetap berjalan
  }
}
