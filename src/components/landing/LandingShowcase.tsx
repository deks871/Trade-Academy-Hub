'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BarChart3, CandlestickChart } from 'lucide-react';
import TradingChart from '@/components/trading/TradingChart';
import { formatPercent, formatPrice } from '@/lib/format';
import { IDX_INDEX, IDX_STOCKS, type Timeframe } from '@/lib/instruments';
import type { MarketQuote } from '@/lib/marketFallback';

export default function LandingShowcase() {
  const [symbol, setSymbol] = useState<string>('BBCA');
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');
  const [quotes, setQuotes] = useState<Record<string, MarketQuote>>({});

  useEffect(() => {
    let active = true;
    fetch('/api/market?mode=quotes', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { quotes?: Record<string, MarketQuote> } | null) => {
        if (active && data?.quotes) {
          setQuotes(data.quotes);
        }
      })
      .catch(() => {
        // Fallback rendered from instrument defaults
      });
    return () => {
      active = false;
    };
  }, []);

  const ihsgQuote = quotes[IDX_INDEX.code];
  const ihsgPrice = ihsgQuote?.price ?? IDX_INDEX.fallbackPrice;
  const ihsgPct = ihsgQuote?.changePct ?? 0;

  return (
    <div className="space-y-12">
      {/* Live Chart Preview */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E5B84B]">
              <CandlestickChart className="h-3.5 w-3.5" />
              Live Market Terminal Preview
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Grafik Candlestick Saham Blue Chip BEI
            </h2>
          </div>

          <Link
            href={`/simulasi?symbol=${symbol}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5B84B]/40 bg-[#E5B84B]/10 px-4 py-2 text-xs font-bold text-[#E5B84B] transition hover:bg-[#E5B84B] hover:text-[#070B12]"
          >
            Buka {symbol} di Trading Arena
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <TradingChart
          symbol={symbol}
          onSymbolChange={setSymbol}
          timeframe={timeframe}
          onTimeframeChange={setTimeframe}
          allowedInstruments={IDX_STOCKS}
          height={380}
          compact
        />
      </section>

      {/* IHSG + Blue Chip Watchlist Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E5B84B]">
              <BarChart3 className="h-3.5 w-3.5" />
              Pantauan Pasar IDX
            </div>
            <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
              IHSG &amp; Saham Unggulan (1 Lot = 100 Lembar)
            </h2>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[#1C2638] bg-[#0D131F] px-4 py-2">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                IHSG (^JKSE)
              </span>
              <span className="font-mono text-base font-bold text-white">
                {formatPrice(ihsgPrice, 'PTS')}
              </span>
            </div>
            <span
              className={`rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${
                ihsgPct >= 0
                  ? 'bg-emerald-500/15 text-emerald-400'
                  : 'bg-rose-500/15 text-rose-400'
              }`}
            >
              {formatPercent(ihsgPct)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {IDX_STOCKS.map((stock) => {
            const q = quotes[stock.code];
            const price = q?.price ?? stock.fallbackPrice;
            const pct = q?.changePct ?? 0;
            const isUp = pct >= 0;

            return (
              <Link
                key={stock.code}
                href={`/simulasi?symbol=${stock.code}`}
                className="group flex items-center justify-between rounded-xl border border-[#1C2638] bg-[#0D131F] p-4 transition hover:border-[#E5B84B]/50 hover:bg-[#111929]"
              >
                <div className="min-w-0 pr-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-base font-bold text-white group-hover:text-[#E5B84B]">
                      {stock.code}
                    </span>
                    <span className="rounded bg-[#131C2E] px-1.5 py-0.5 text-[10px] text-slate-400">
                      {stock.sector}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-slate-400">{stock.name}</p>
                </div>

                <div className="shrink-0 text-right font-mono">
                  <div className="text-sm font-bold text-white">
                    Rp {formatPrice(price, 'IDR')}
                  </div>
                  <div
                    className={`mt-0.5 text-xs font-semibold ${
                      isUp ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {formatPercent(pct)}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
