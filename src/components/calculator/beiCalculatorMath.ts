import { SHARES_PER_LOT } from '@/components/trading/PaperTradingEngine';

export interface IdxTickRule {
  tickSize: number;
  bandLabel: string;
}

export function getIdxTickRule(price: number): IdxTickRule {
  if (price < 200) return { tickSize: 1, bandLabel: '< Rp 200' };
  if (price < 500) return { tickSize: 2, bandLabel: 'Rp 200 – < Rp 500' };
  if (price < 2000) return { tickSize: 5, bandLabel: 'Rp 500 – < Rp 2.000' };
  if (price < 5000) return { tickSize: 10, bandLabel: 'Rp 2.000 – < Rp 5.000' };
  return { tickSize: 25, bandLabel: '≥ Rp 5.000' };
}

export function snapIdxTick(
  rawPrice: number,
  direction: 'floor' | 'ceil' | 'nearest',
  minPrice = 50,
): number {
  const safe = Math.max(minPrice, rawPrice);
  const { tickSize } = getIdxTickRule(safe);
  let snapped: number;
  if (direction === 'floor') {
    snapped = Math.floor(safe / tickSize) * tickSize;
  } else if (direction === 'ceil') {
    snapped = Math.ceil(safe / tickSize) * tickSize;
  } else {
    snapped = Math.round(safe / tickSize) * tickSize;
  }
  return Math.max(minPrice, snapped);
}

export interface PositionSizingInput {
  capital: number;
  riskPct: number;
  entryPrice: number;
  stopLoss: number;
  targetPrice: number;
}

export interface PositionSizingOutput {
  valid: boolean;
  error?: string;
  maxRiskRp: number;
  riskPerShare: number;
  riskPerLot: number;
  maxLots: number;
  capitalUsed: number;
  capitalAllocationPct: number;
  actualRiskRp: number;
  rewardPerShare: number;
  potentialProfitRp: number;
  rrRatio: number;
  rrStatus: 'danger' | 'moderate' | 'optimal';
}

export function calculatePositionSizing(
  input: PositionSizingInput,
): PositionSizingOutput {
  const capital = Math.max(0, input.capital);
  const riskPct = Math.max(0, input.riskPct);
  const entryPrice = Math.max(0, input.entryPrice);
  const stopLoss = Math.max(0, input.stopLoss);
  const targetPrice = Math.max(0, input.targetPrice);

  if (capital <= 0 || entryPrice <= 0) {
    return {
      valid: false,
      error: 'Modal dan Harga Entry harus lebih besar dari 0.',
      maxRiskRp: 0,
      riskPerShare: 0,
      riskPerLot: 0,
      maxLots: 0,
      capitalUsed: 0,
      capitalAllocationPct: 0,
      actualRiskRp: 0,
      rewardPerShare: 0,
      potentialProfitRp: 0,
      rrRatio: 0,
      rrStatus: 'danger',
    };
  }

  if (stopLoss >= entryPrice || stopLoss <= 0) {
    return {
      valid: false,
      error: 'Harga Stop Loss harus lebih besar dari 0 dan lebih rendah dari Harga Entry.',
      maxRiskRp: Math.round(capital * (riskPct / 100)),
      riskPerShare: 0,
      riskPerLot: 0,
      maxLots: 0,
      capitalUsed: 0,
      capitalAllocationPct: 0,
      actualRiskRp: 0,
      rewardPerShare: Math.max(0, targetPrice - entryPrice),
      potentialProfitRp: 0,
      rrRatio: 0,
      rrStatus: 'danger',
    };
  }

  const maxRiskRp = Math.round(capital * (riskPct / 100));
  const riskPerShare = entryPrice - stopLoss;
  const riskPerLot = riskPerShare * SHARES_PER_LOT;

  // Batasi maksimal lot tidak melebihi total modal yang tersedia juga
  const riskBasedLots = Math.floor(maxRiskRp / riskPerLot);
  const cashBasedLots = Math.floor(capital / (entryPrice * SHARES_PER_LOT));
  const maxLots = Math.max(0, Math.min(riskBasedLots, cashBasedLots));

  const capitalUsed = Math.round(maxLots * SHARES_PER_LOT * entryPrice);
  const capitalAllocationPct =
    capital > 0 ? Number(((capitalUsed / capital) * 100).toFixed(1)) : 0;
  const actualRiskRp = Math.round(maxLots * riskPerLot);

  const rewardPerShare = Math.max(0, targetPrice - entryPrice);
  const potentialProfitRp = Math.round(maxLots * SHARES_PER_LOT * rewardPerShare);
  const rrRatio =
    riskPerShare > 0 && rewardPerShare > 0
      ? Number((rewardPerShare / riskPerShare).toFixed(2))
      : 0;

  const rrStatus: 'danger' | 'moderate' | 'optimal' =
    rrRatio >= 2 ? 'optimal' : rrRatio >= 1.5 ? 'moderate' : 'danger';

  return {
    valid: true,
    maxRiskRp,
    riskPerShare,
    riskPerLot,
    maxLots,
    capitalUsed,
    capitalAllocationPct,
    actualRiskRp,
    rewardPerShare,
    potentialProfitRp,
    rrRatio,
    rrStatus,
  };
}

export type BoardCategory = 'regular' | 'fca';

export interface AraArbOutput {
  refPrice: number;
  board: BoardCategory;
  tickRule: IdxTickRule;
  limitPct: number;
  araPrice: number;
  arbPrice: number;
  araDeltaPct: number;
  arbDeltaPct: number;
  araLotValue: number;
  arbLotValue: number;
}

export function calculateAraArb(
  rawRefPrice: number,
  board: BoardCategory,
): AraArbOutput {
  const minFloor = board === 'fca' ? 1 : 50;
  const refPrice = Math.max(minFloor, Math.round(rawRefPrice));
  const tickRule = getIdxTickRule(refPrice);

  let limitPct: number;
  if (board === 'fca') {
    limitPct = 10;
  } else if (refPrice <= 200) {
    limitPct = 35;
  } else if (refPrice <= 5000) {
    limitPct = 25;
  } else {
    limitPct = 20;
  }

  let araPrice: number;
  let arbPrice: number;

  if (board === 'fca' && refPrice < 10) {
    araPrice = refPrice + 1;
    arbPrice = Math.max(1, refPrice - 1);
  } else {
    const rawAra = refPrice * (1 + limitPct / 100);
    const rawArb = refPrice * (1 - limitPct / 100);
    araPrice = snapIdxTick(rawAra, 'floor', minFloor);
    arbPrice = snapIdxTick(rawArb, 'ceil', minFloor);
  }

  const araDeltaPct =
    refPrice > 0 ? Number((((araPrice - refPrice) / refPrice) * 100).toFixed(2)) : 0;
  const arbDeltaPct =
    refPrice > 0 ? Number((((arbPrice - refPrice) / refPrice) * 100).toFixed(2)) : 0;

  return {
    refPrice,
    board,
    tickRule,
    limitPct,
    araPrice,
    arbPrice,
    araDeltaPct,
    arbDeltaPct,
    araLotValue: araPrice * SHARES_PER_LOT,
    arbLotValue: arbPrice * SHARES_PER_LOT,
  };
}

export interface AverageNetInput {
  initialPrice: number;
  initialLots: number;
  addPrice: number;
  addLots: number;
  targetSellPrice: number;
  buyFeePct: number;
  sellFeePct: number;
}

export interface AverageNetOutput {
  totalLots: number;
  totalShares: number;
  avgPrice: number;
  grossBuyCost: number;
  buyFeeRp: number;
  totalCapitalWithFee: number;
  grossSellValue: number;
  sellFeeRp: number;
  netProceeds: number;
  netPnl: number;
  netPnlPct: number;
  breakEvenPrice: number;
  avgDirection: 'down' | 'up' | 'flat';
}

export function calculateAverageAndNet(input: AverageNetInput): AverageNetOutput {
  const initialPrice = Math.max(0, input.initialPrice);
  const initialLots = Math.max(0, Math.floor(input.initialLots));
  const addPrice = Math.max(0, input.addPrice);
  const addLots = Math.max(0, Math.floor(input.addLots));
  const targetSellPrice = Math.max(0, input.targetSellPrice);
  const buyFeePct = Math.max(0, input.buyFeePct);
  const sellFeePct = Math.max(0, input.sellFeePct);

  const totalLots = initialLots + addLots;
  const totalShares = totalLots * SHARES_PER_LOT;

  const grossBuyCost = Math.round(
    initialPrice * SHARES_PER_LOT * initialLots +
      addPrice * SHARES_PER_LOT * addLots,
  );
  const buyFeeRp = Math.round(grossBuyCost * (buyFeePct / 100));
  const totalCapitalWithFee = grossBuyCost + buyFeeRp;

  const avgPrice =
    totalShares > 0 ? Number((grossBuyCost / totalShares).toFixed(2)) : 0;

  const grossSellValue = Math.round(targetSellPrice * totalShares);
  const sellFeeRp = Math.round(grossSellValue * (sellFeePct / 100));
  const netProceeds = grossSellValue - sellFeeRp;
  const netPnl = netProceeds - totalCapitalWithFee;
  const netPnlPct =
    totalCapitalWithFee > 0
      ? Number(((netPnl / totalCapitalWithFee) * 100).toFixed(2))
      : 0;

  const sellMultiplier = Math.max(0.01, 1 - sellFeePct / 100);
  const breakEvenPrice =
    avgPrice > 0
      ? Number(((avgPrice * (1 + buyFeePct / 100)) / sellMultiplier).toFixed(2))
      : 0;

  const avgDirection: 'down' | 'up' | 'flat' =
    addLots === 0 || avgPrice === initialPrice
      ? 'flat'
      : avgPrice < initialPrice
        ? 'down'
        : 'up';

  return {
    totalLots,
    totalShares,
    avgPrice,
    grossBuyCost,
    buyFeeRp,
    totalCapitalWithFee,
    grossSellValue,
    sellFeeRp,
    netProceeds,
    netPnl,
    netPnlPct,
    breakEvenPrice,
    avgDirection,
  };
}
