'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  Layers,
  Scale,
  ShieldAlert,
  Wallet,
} from 'lucide-react';
import { formatIDR } from '@/lib/format';
import { usePaperTrading } from '@/components/trading/PaperTradingContext';
import { computePortfolioSummary } from '@/components/trading/PaperTradingEngine';
import AraArbTab from './AraArbTab';
import AverageNetTab from './AverageNetTab';
import PositionSizingTab from './PositionSizingTab';

type CalcTab = 'position-sizing' | 'ara-arb' | 'average-net';

export default function TradingCalculatorSuite() {
  const [activeTab, setActiveTab] = useState<CalcTab>('position-sizing');
  const { account, isHydrated, priceMap } = usePaperTrading();

  const summary = useMemo(
    () => computePortfolioSummary(account, priceMap),
    [account, priceMap],
  );

  const tabs: { id: CalcTab; label: string; shortLabel: string; icon: typeof ShieldAlert }[] = [
    {
      id: 'position-sizing',
      label: 'Position Sizing & R:R',
      shortLabel: 'Position Sizing',
      icon: ShieldAlert,
    },
    {
      id: 'ara-arb',
      label: 'Proyeksi ARA / ARB & Fraksi',
      shortLabel: 'ARA / ARB',
      icon: Scale,
    },
    {
      id: 'average-net',
      label: 'Average Down/Up & Net Fee',
      shortLabel: 'Average & Fee',
      icon: Layers,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-[#1C2638] bg-gradient-to-br from-[#0D131F] via-[#0A0F1A] to-[#070B12] p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/30 bg-[#E5B84B]/10 px-3 py-1 text-xs font-semibold text-[#E5B84B]">
              <Calculator className="h-3.5 w-3.5" />
              Perangkat Hitung Standar Bursa Efek Indonesia (BEI)
            </div>
            <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
              Kalkulator Trader Saham Indonesia
            </h1>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              Hitung ukuran lot maksimal dari batas risiko 1%–2%, proyeksi batas harian
              ARA/ARB beserta fraksi harga resmi BEI, hingga rata-rata harga beli dan
              estimasi profit bersih setelah biaya sekuritas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-[#1C2638] bg-[#0A0F1A] px-4 py-2.5">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-400">
                <Wallet className="h-3 w-3 text-[#E5B84B]" />
                Saldo Kas Demo (/simulasi)
              </div>
              <div className="mt-0.5 font-mono text-base font-bold text-white">
                {isHydrated ? formatIDR(summary.cash) : 'Rp 100.000.000'}
              </div>
            </div>

            <Link
              href="/simulasi"
              className="inline-flex items-center gap-2 rounded-xl border border-[#1C2638] bg-[#131C2E] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-[#E5B84B]/60 hover:text-[#E5B84B]"
            >
              Trading Arena
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold transition sm:text-sm ${
                isActive
                  ? 'border-[#E5B84B] bg-[#E5B84B] text-[#070B12] shadow-lg'
                  : 'border-[#1C2638] bg-[#0D131F] text-slate-300 hover:border-slate-500 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active Calculator Tab */}
      {activeTab === 'position-sizing' && (
        <PositionSizingTab demoCash={summary.cash} demoEquity={summary.totalEquity} />
      )}
      {activeTab === 'ara-arb' && <AraArbTab />}
      {activeTab === 'average-net' && <AverageNetTab />}
    </div>
  );
}
