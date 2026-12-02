import React, { Suspense } from 'react';
import TradingArena from '@/components/trading/TradingArena';

export const metadata = {
  title: 'Trading Arena & Paper Trading IDX — TradeAcademy',
  description:
    'Simulasi beli jual saham Bursa Efek Indonesia (1 Lot = 100 lembar) dengan grafik candlestick TradingView Lightweight Charts dan Stop Loss / Take Profit otomatis.',
};

export default function SimulasiPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#E5B84B]">
            IDX Paper Trading Terminal
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
            Trading Arena Saham Indonesia
          </h1>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Gunakan data pasar BEI asli untuk berlatih order BELI/JUAL (1 Lot = 100
            lembar) serta proteksi otomatis Stop Loss &amp; Take Profit.
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="rounded-xl border border-[#1C2638] bg-[#0D131F] p-12 text-center text-sm text-slate-400">
            Menyiapkan Trading Arena...
          </div>
        }
      >
        <TradingArena />
      </Suspense>
    </div>
  );
}
