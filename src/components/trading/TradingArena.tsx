'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Coins,
  Globe2,
  RotateCcw,
  TrendingUp,
  Wallet,
  XCircle,
} from 'lucide-react';
import {
  formatIDR,
  formatPercent,
  formatPrice,
  formatSignedIDR,
} from '@/lib/format';
import {
  GLOBAL_BENCHMARKS,
  IDX_INDEX,
  IDX_STOCKS,
  getInstrument,
  type Timeframe,
} from '@/lib/instruments';
import type { MarketQuote } from '@/lib/marketFallback';
import OrderPanel from './OrderPanel';
import { usePaperTrading } from './PaperTradingContext';
import { computePortfolioSummary } from './PaperTradingEngine';
import PortfolioPanel from './PortfolioPanel';
import TradingChart from './TradingChart';

interface ToastItem {
  id: string;
  message: string;
  ok: boolean;
}

export default function TradingArena() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get('symbol')?.toUpperCase() ?? 'BBCA';
  const initialValid = IDX_STOCKS.some((s) => s.code === initialParam)
    ? initialParam
    : 'BBCA';

  const [symbol, setSymbol] = useState<string>(initialValid);
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [benchmarks, setBenchmarks] = useState<Record<string, MarketQuote>>({});

  const {
    account,
    priceMap,
    buy,
    sell,
    updateSlTp,
    processPrices,
    resetDemo,
  } = usePaperTrading();

  const pushToast = useCallback((message: string, ok: boolean) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [{ id, message, ok }, ...prev].slice(0, 4));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  // Poll all quotes every 30s so SL/TP evaluates across all open positions and benchmarks stay fresh
  useEffect(() => {
    let active = true;

    const syncQuotes = async () => {
      try {
        const res = await fetch('/api/market?mode=quotes', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as {
          quotes: Record<string, MarketQuote>;
        };
        if (!active || !data.quotes) return;

        setBenchmarks(data.quotes);

        const idxUpdates: Record<string, number> = {};
        for (const stock of IDX_STOCKS) {
          const q = data.quotes[stock.code];
          if (q && q.price > 0) {
            idxUpdates[stock.code] = q.price;
          }
        }
        const events = processPrices(idxUpdates);
        for (const ev of events) {
          pushToast(
            `${ev.reason === 'TAKE_PROFIT' ? 'Take Profit' : 'Stop Loss'} terpicu untuk ${ev.symbol} (${ev.lots} lot @ ${formatIDR(ev.triggerPrice)}) • P&L ${formatSignedIDR(ev.realizedPnl)}`,
            ev.realizedPnl >= 0,
          );
        }
      } catch {
        // Ignore transient fetch errors
      }
    };

    void syncQuotes();
    const timer = window.setInterval(() => {
      void syncQuotes();
    }, 30_000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [processPrices, pushToast]);

  const activeInstrument = useMemo(
    () => getInstrument(symbol) ?? IDX_STOCKS[0],
    [symbol],
  );

  const currentPrice =
    priceMap[activeInstrument.code] ??
    benchmarks[activeInstrument.code]?.price ??
    activeInstrument.fallbackPrice;

  const handleChartPriceUpdate = useCallback(
    (quote: MarketQuote) => {
      const events = processPrices({ [quote.code]: quote.price });
      for (const ev of events) {
        pushToast(
          `${ev.reason === 'TAKE_PROFIT' ? 'Take Profit' : 'Stop Loss'} otomatis tereksekusi: ${ev.symbol} @ ${formatIDR(ev.triggerPrice)} (${formatSignedIDR(ev.realizedPnl)})`,
          ev.realizedPnl >= 0,
        );
      }
    },
    [processPrices, pushToast],
  );

  const summary = useMemo(
    () => computePortfolioSummary(account, priceMap),
    [account, priceMap],
  );

  const handleQuickClose = (sym: string, lots: number, price: number) => {
    const res = sell({ symbol: sym, lots, price });
    pushToast(res.message, res.ok);
  };

  const handleResetDemo = () => {
    resetDemo();
    setConfirmReset(false);
    pushToast('Akun simulasi direset ke modal awal Rp 100.000.000.', true);
  };

  const benchmarkInstruments = [IDX_INDEX, ...GLOBAL_BENCHMARKS];

  return (
    <div className="space-y-6">
      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-50 flex w-full flex-col gap-2 px-4 sm:inset-x-auto sm:right-4 sm:max-w-sm sm:px-0">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs shadow-2xl backdrop-blur-md ${
                t.ok
                  ? 'border-emerald-500/40 bg-[#0D1A18]/95 text-emerald-200'
                  : 'border-rose-500/40 bg-[#1B0F14]/95 text-rose-200'
              }`}
            >
              {t.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              )}
              <span className="leading-relaxed">{t.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Account Metrics Bar */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#1C2638] bg-[#0D131F] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Ekuitas Portofolio</span>
            <Wallet className="h-4 w-4 text-[#E5B84B]" />
          </div>
          <div className="mt-1.5 font-mono text-xl font-bold text-white">
            {formatIDR(summary.totalEquity)}
          </div>
          <div
            className={`mt-1 font-mono text-xs font-medium ${
              summary.totalReturn >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {formatSignedIDR(summary.totalReturn)} ({formatPercent(summary.totalReturnPct)})
            dari modal awal
          </div>
        </div>

        <div className="rounded-xl border border-[#1C2638] bg-[#0D131F] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Saldo Kas Tersedia (IDR)</span>
            <Coins className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-1.5 font-mono text-xl font-bold text-white">
            {formatIDR(summary.cash)}
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Tersimpan otomatis di browser (Zero-Login)
          </div>
        </div>

        <div className="rounded-xl border border-[#1C2638] bg-[#0D131F] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Nilai Aset &amp; Floating P&amp;L</span>
            <TrendingUp className="h-4 w-4 text-sky-400" />
          </div>
          <div className="mt-1.5 font-mono text-xl font-bold text-white">
            {formatIDR(summary.marketValue)}
          </div>
          <div
            className={`mt-1 font-mono text-xs font-medium ${
              summary.floatingPnl >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {formatSignedIDR(summary.floatingPnl)} ({formatPercent(summary.floatingPnlPct)})
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#1C2638] bg-[#0D131F] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Kontrol Akun Simulasi</span>
            <RotateCcw className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-2">
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="flex-1 rounded-lg bg-rose-500 px-3 py-2 text-xs font-bold text-white hover:bg-rose-400"
                >
                  Ya, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-[#1C2638] bg-[#131C2E] px-3 py-2 text-xs text-slate-300 hover:text-white"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#1C2638] bg-[#131C2E] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#E5B84B]/50 hover:text-[#E5B84B]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Demo (Rp 100 Jt)
              </button>
            )}
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Mengulang saldo &amp; menghapus posisi aktif
          </div>
        </div>
      </div>

      {/* Main Chart + Order Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <TradingChart
            symbol={symbol}
            onSymbolChange={setSymbol}
            timeframe={timeframe}
            onTimeframeChange={setTimeframe}
            allowedInstruments={IDX_STOCKS}
            height={440}
            activePosition={account.positions[symbol] ?? null}
            onPriceUpdate={handleChartPriceUpdate}
          />
        </div>

        <div className="lg:col-span-4">
          <OrderPanel
            instrument={activeInstrument}
            currentPrice={currentPrice}
            cash={account.cash}
            position={account.positions[activeInstrument.code] ?? null}
            onBuy={buy}
            onSell={sell}
            onFeedback={pushToast}
          />
        </div>
      </div>

      {/* Portfolio & Transaction History */}
      <PortfolioPanel
        positions={account.positions}
        history={account.history}
        priceMap={priceMap}
        activeSymbol={symbol}
        onSelectSymbol={setSymbol}
        onQuickClose={handleQuickClose}
        onUpdateSlTp={updateSlTp}
        onFeedback={pushToast}
      />

      {/* Separated Currency Benchmarks */}
      <div className="rounded-xl border border-[#1C2638] bg-[#0D131F] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-[#E5B84B]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Pembanding Indeks &amp; Aset Global (Terpisah dari Akun IDR)
            </h3>
          </div>
          <span className="text-[11px] text-slate-400">
            Tidak dicampur ke saldo Rupiah tanpa konversi
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {benchmarkInstruments.map((item) => {
            const q = benchmarks[item.code];
            const val = q?.price ?? item.fallbackPrice;
            const pct = q?.changePct ?? 0;
            return (
              <div
                key={item.code}
                className="flex items-center justify-between rounded-lg border border-[#1C2638] bg-[#0A0F1A] px-3.5 py-2.5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-white">
                      {item.code}
                    </span>
                    <span className="rounded bg-[#131C2E] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                      {item.currency}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">{item.name}</div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-xs font-bold text-white">
                    {formatPrice(val, item.currency)}
                  </div>
                  <div
                    className={`text-[11px] ${
                      pct >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {formatPercent(pct)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
