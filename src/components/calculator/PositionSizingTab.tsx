'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  Wallet,
} from 'lucide-react';
import { formatIDR, formatPercent } from '@/lib/format';
import { IDX_STOCKS } from '@/lib/instruments';
import { calculatePositionSizing } from './beiCalculatorMath';

interface PositionSizingTabProps {
  demoCash: number;
  demoEquity: number;
}

export default function PositionSizingTab({
  demoCash,
  demoEquity,
}: PositionSizingTabProps) {
  const [capital, setCapital] = useState<number>(100_000_000);
  const [riskPct, setRiskPct] = useState<number>(1);
  const [entryPrice, setEntryPrice] = useState<number>(9450);
  const [stopLoss, setStopLoss] = useState<number>(9200);
  const [targetPrice, setTargetPrice] = useState<number>(10000);
  const [selectedSymbol, setSelectedSymbol] = useState<string>('BBCA');

  const result = useMemo(
    () =>
      calculatePositionSizing({
        capital,
        riskPct,
        entryPrice,
        stopLoss,
        targetPrice,
      }),
    [capital, riskPct, entryPrice, stopLoss, targetPrice],
  );

  const applyStockPreset = (code: string, basePrice: number) => {
    setSelectedSymbol(code);
    setEntryPrice(basePrice);
    setStopLoss(Math.max(50, Math.round(basePrice * 0.96)));
    setTargetPrice(Math.round(basePrice * 1.09));
  };

  const rrBadge =
    result.rrStatus === 'optimal'
      ? {
          bg: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
          label: 'Optimal (≥ 1 : 2)',
          barColor: 'bg-emerald-500',
        }
      : result.rrStatus === 'moderate'
        ? {
            bg: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
            label: 'Cukup (1 : 1.5 – 1.9)',
            barColor: 'bg-amber-500',
          }
        : {
            bg: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
            label: 'Kurang Ideal (< 1 : 1.5)',
            barColor: 'bg-rose-500',
          };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Input Column */}
      <div className="space-y-4 rounded-xl border border-[#1C2638] bg-[#0D131F] p-4 sm:p-6 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C2638] pb-3">
          <div>
            <h2 className="text-base font-bold text-white">
              Parameter Risiko &amp; Setup Harga
            </h2>
            <p className="text-xs text-slate-400">
              Hitung ukuran lot aman agar satu kerugian tidak menggerus akun.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCapital(Math.round(demoCash))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5B84B]/40 bg-[#E5B84B]/10 px-2.5 py-1.5 text-[11px] font-semibold text-[#E5B84B] transition hover:bg-[#E5B84B] hover:text-[#070B12]"
          >
            <Wallet className="h-3.5 w-3.5" />
            Ambil Kas Demo ({formatIDR(demoCash, true)})
          </button>
        </div>

        {/* Quick Stock Presets */}
        <div>
          <span className="mb-1.5 block text-[11px] font-medium text-slate-400">
            Preset Emiten Blue Chip BEI
          </span>
          <div className="flex flex-wrap gap-1.5">
            {IDX_STOCKS.map((s) => (
              <button
                key={s.code}
                type="button"
                onClick={() => applyStockPreset(s.code, s.fallbackPrice)}
                className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                  selectedSymbol === s.code
                    ? 'border-[#E5B84B] bg-[#E5B84B] text-[#070B12]'
                    : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300 hover:text-white'
                }`}
              >
                {s.code}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label htmlFor="ps-capital" className="text-xs font-medium text-slate-300">
                Total Modal (Rp)
              </label>
              <button
                type="button"
                onClick={() => setCapital(Math.round(demoEquity))}
                className="font-mono text-[10px] text-slate-400 hover:text-[#E5B84B]"
              >
                Ekuitas: {formatIDR(demoEquity, true)}
              </button>
            </div>
            <input
              id="ps-capital"
              type="number"
              min={100000}
              step={1000000}
              value={capital}
              onChange={(e) => setCapital(Math.max(0, Number(e.target.value) || 0))}
              className="h-10 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-white focus:border-[#E5B84B] focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label htmlFor="ps-risk" className="text-xs font-medium text-slate-300">
                Risiko Maks / Trade (%)
              </label>
              <div className="flex gap-1">
                {[1, 2].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setRiskPct(pct)}
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                      riskPct === pct
                        ? 'bg-[#E5B84B] font-bold text-[#070B12]'
                        : 'bg-[#131C2E] text-slate-300'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>
            <input
              id="ps-risk"
              type="number"
              min={0.1}
              max={10}
              step={0.5}
              value={riskPct}
              onChange={(e) => setRiskPct(Math.max(0.1, Number(e.target.value) || 0.1))}
              className="h-10 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-white focus:border-[#E5B84B] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="ps-entry"
              className="mb-1 block text-xs font-medium text-slate-300"
            >
              Harga Entry (Rp)
            </label>
            <input
              id="ps-entry"
              type="number"
              min={1}
              value={entryPrice}
              onChange={(e) => setEntryPrice(Math.max(1, Number(e.target.value) || 1))}
              className="h-10 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-white focus:border-[#E5B84B] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="ps-sl"
              className="mb-1 block text-xs font-medium text-rose-300"
            >
              Stop Loss (Rp)
            </label>
            <input
              id="ps-sl"
              type="number"
              min={1}
              value={stopLoss}
              onChange={(e) => setStopLoss(Math.max(1, Number(e.target.value) || 1))}
              className="h-10 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-rose-300 focus:border-rose-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="ps-tp"
              className="mb-1 block text-xs font-medium text-emerald-300"
            >
              Target Profit (Rp)
            </label>
            <input
              id="ps-tp"
              type="number"
              min={1}
              value={targetPrice}
              onChange={(e) => setTargetPrice(Math.max(1, Number(e.target.value) || 1))}
              className="h-10 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-emerald-300 focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        {!result.valid && result.error && (
          <div className="flex items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            <span>{result.error}</span>
          </div>
        )}
      </div>

      {/* Output Column */}
      <div className="flex flex-col justify-between space-y-4 rounded-xl border border-[#1C2638] bg-[#0D131F] p-4 sm:p-6 lg:col-span-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C2638] pb-3">
            <h2 className="text-base font-bold text-white">
              Hasil Perhitungan Position Sizing
            </h2>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${rrBadge.bg}`}
            >
              {result.rrStatus === 'optimal' ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <ShieldAlert className="h-3.5 w-3.5" />
              )}
              R:R 1 : {result.rrRatio} • {rrBadge.label}
            </span>
          </div>

          {/* Primary Lot Output */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E5B84B]/40 bg-[#0A0F1A] p-4">
              <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                Lot Maksimal Aman Dibeli
              </span>
              <div className="mt-1 font-mono text-2xl font-extrabold text-[#E5B84B] sm:text-3xl">
                {result.maxLots.toLocaleString('id-ID')} Lot
              </div>
              <span className="mt-1 block font-mono text-xs text-slate-400">
                = {(result.maxLots * 100).toLocaleString('id-ID')} lembar saham
              </span>
            </div>

            <div className="rounded-xl border border-[#1C2638] bg-[#0A0F1A] p-4">
              <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                Total Modal Terpakai
              </span>
              <div className="mt-1 font-mono text-xl font-bold text-white sm:text-2xl">
                {formatIDR(result.capitalUsed)}
              </div>
              <span className="mt-1 block font-mono text-xs text-slate-400">
                {result.capitalAllocationPct}% dari total modal
              </span>
            </div>
          </div>

          {/* Risk & Reward Breakdown */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3">
              <span className="block text-[10px] uppercase text-slate-400">
                Batas Risiko ({riskPct}%)
              </span>
              <span className="mt-0.5 block font-mono text-sm font-bold text-rose-300">
                {formatIDR(result.maxRiskRp)}
              </span>
              <span className="block font-mono text-[10px] text-slate-500">
                Aktual di SL: {formatIDR(result.actualRiskRp)}
              </span>
            </div>

            <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3">
              <span className="block text-[10px] uppercase text-slate-400">
                Jarak Risiko / Lembar
              </span>
              <span className="mt-0.5 block font-mono text-sm font-bold text-white">
                {formatIDR(result.riskPerShare)}
              </span>
              <span className="block font-mono text-[10px] text-slate-500">
                {formatIDR(result.riskPerLot)} / lot
              </span>
            </div>

            <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3">
              <span className="block text-[10px] uppercase text-slate-400">
                Potensi Profit di TP
              </span>
              <span className="mt-0.5 block font-mono text-sm font-bold text-emerald-400">
                +{formatIDR(result.potentialProfitRp)}
              </span>
              <span className="block font-mono text-[10px] text-slate-500">
                {entryPrice > 0
                  ? formatPercent(((targetPrice - entryPrice) / entryPrice) * 100)
                  : '0.00%'}
              </span>
            </div>
          </div>

          {/* Visual R:R Bar */}
          <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3.5">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">
                Visualisasi Rasio Risk-to-Reward
              </span>
              <span className="font-mono font-bold text-white">
                1 : {result.rrRatio}
              </span>
            </div>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#131C2E]">
              <div
                className="bg-rose-500"
                style={{
                  width: `${Math.round((1 / Math.max(1.1, 1 + result.rrRatio)) * 100)}%`,
                }}
                title="Porsi Risiko (SL)"
              />
              <div
                className={rrBadge.barColor}
                style={{
                  width: `${Math.round(
                    (result.rrRatio / Math.max(1.1, 1 + result.rrRatio)) * 100,
                  )}%`,
                }}
                title="Porsi Target Profit (TP)"
              />
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-slate-400">
              <span>Risiko 1R ({formatIDR(result.actualRiskRp)})</span>
              <span>Target {result.rrRatio}R ({formatIDR(result.potentialProfitRp)})</span>
            </div>
          </div>
        </div>

        <Link
          href={`/simulasi?symbol=${selectedSymbol}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E5B84B] px-4 py-2.5 text-xs font-bold text-[#070B12] transition hover:bg-[#f0c762]"
        >
          Pasang Order {result.maxLots} Lot {selectedSymbol} di Trading Arena
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
