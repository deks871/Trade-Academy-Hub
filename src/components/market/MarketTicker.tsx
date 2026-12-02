'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Wifi, WifiOff } from 'lucide-react';
import { formatPercent, formatPrice } from '@/lib/format';
import {
  ALL_INSTRUMENTS,
  IDX_STOCKS,
} from '@/lib/instruments';
import type { MarketQuote } from '@/lib/marketFallback';

interface QuotesResponse {
  quotes: Record<string, MarketQuote>;
  source: 'live' | 'partial' | 'fallback';
  fetchedAt: string;
}

export default function MarketTicker() {
  const [data, setData] = useState<QuotesResponse | null>(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const res = await fetch('/api/market?mode=quotes', { cache: 'no-store' });
        if (!res.ok) return;
        const json = (await res.json()) as QuotesResponse;
        if (active) setData(json);
      } catch {
        // Fallback prices remain displayed
      }
    };

    void load();
    const timer = window.setInterval(() => {
      void load();
    }, 45_000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  const isLive = data?.source === 'live' || data?.source === 'partial';

  return (
    <div className="border-b border-[#1C2638] bg-[#0A0F1A]">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
            isLive
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
              : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
          }`}
        >
          {isLive ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
          {isLive ? 'Live Market Data' : 'Delayed/Offline Mode'}
        </span>

        <div className="flex min-w-0 flex-1 items-center gap-4 overflow-x-auto py-0.5 scrollbar-none">
          {ALL_INSTRUMENTS.map((inst) => {
            const q = data?.quotes[inst.code];
            const price = q?.price ?? inst.fallbackPrice;
            const pct = q?.changePct ?? 0;
            const isIdxStock = IDX_STOCKS.some((s) => s.code === inst.code);
            const content = (
              <div className="flex shrink-0 items-center gap-2 rounded-md border border-[#1C2638]/80 bg-[#0D131F] px-2.5 py-1 text-xs transition hover:border-slate-600">
                <span className="font-mono font-bold text-slate-200">{inst.code}</span>
                <span className="font-mono text-white">
                  {formatPrice(price, inst.currency)}
                </span>
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    pct >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {formatPercent(pct)}
                </span>
                {inst.category !== 'idx-stock' && (
                  <span className="rounded bg-[#131C2E] px-1 text-[9px] text-slate-400">
                    {inst.currency}
                  </span>
                )}
              </div>
            );

            return isIdxStock ? (
              <Link key={inst.code} href={`/simulasi?symbol=${inst.code}`}>
                {content}
              </Link>
            ) : (
              <div key={inst.code}>{content}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
