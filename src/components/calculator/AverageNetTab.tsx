'use client';

import React, { useMemo, useState } from 'react';
import { Layers, TrendingDown, TrendingUp } from 'lucide-react';
import { formatIDR, formatPercent, formatSignedIDR } from '@/lib/format';
import { calculateAverageAndNet } from './beiCalculatorMath';

export default function AverageNetTab() {
  const [initialPrice, setInitialPrice] = useState<number>(4800);
  const [initialLots, setInitialLots] = useState<number>(10);
  const [addPrice, setAddPrice] = useState<number>(4500);
  const [addLots, setAddLots] = useState<number>(10);
  const [targetSellPrice, setTargetSellPrice] = useState<number>(4900);
  const [buyFeePct, setBuyFeePct] = useState<number>(0.15);
  const [sellFeePct, setSellFeePct] = useState<number>(0.25);

  const result = useMemo(
    () =>
      calculateAverageAndNet({
        initialPrice,
        initialLots,
        addPrice,
        addLots,
        targetSellPrice,
        buyFeePct,
        sellFeePct,
      }),
    [
      initialPrice,
      initialLots,
      addPrice,
      addLots,
      targetSellPrice,
      buyFeePct,
      sellFeePct,
    ],
  );

  const isProfit = result.netPnl >= 0;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Inputs */}
      <div className="space-y-4 rounded-xl border border-[#1C2638] bg-[#0D131F] p-4 sm:p-6 lg:col-span-6">
        <div className="border-b border-[#1C2638] pb-3">
          <h2 className="text-base font-bold text-white">
            Kalkulator Average Down / Up &amp; Net Profit
          </h2>
          <p className="text-xs text-slate-400">
            Hitung harga rata-rata baru setelah akumulasi bertahap beserta estimasi
            profit/rugi bersih setelah fee sekuritas &amp; PPh final jual.
          </p>
        </div>

        {/* Initial Position */}
        <div className="rounded-lg border border-[#1C2638] bg-[#0A0F1A] p-3.5">
          <span className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300">
            1. Posisi Beli Awal
          </span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="avg-init-price"
                className="mb-1 block text-xs text-slate-400"
              >
                Harga Beli Awal (Rp)
              </label>
              <input
                id="avg-init-price"
                type="number"
                min={1}
                value={initialPrice}
                onChange={(e) =>
                  setInitialPrice(Math.max(1, Number(e.target.value) || 1))
                }
                className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-white focus:border-[#E5B84B] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="avg-init-lot"
                className="mb-1 block text-xs text-slate-400"
              >
                Jumlah Lot Awal
              </label>
              <input
                id="avg-init-lot"
                type="number"
                min={1}
                value={initialLots}
                onChange={(e) =>
                  setInitialLots(Math.max(1, Number(e.target.value) || 1))
                }
                className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-white focus:border-[#E5B84B] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Additional Position */}
        <div className="rounded-lg border border-[#1C2638] bg-[#0A0F1A] p-3.5">
          <span className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#E5B84B]">
            2. Pembelian Tambahan (Average Down / Up)
          </span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="avg-add-price"
                className="mb-1 block text-xs text-slate-400"
              >
                Harga Beli Baru (Rp)
              </label>
              <input
                id="avg-add-price"
                type="number"
                min={1}
                value={addPrice}
                onChange={(e) =>
                  setAddPrice(Math.max(1, Number(e.target.value) || 1))
                }
                className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-white focus:border-[#E5B84B] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="avg-add-lot"
                className="mb-1 block text-xs text-slate-400"
              >
                Jumlah Lot Tambahan
              </label>
              <input
                id="avg-add-lot"
                type="number"
                min={0}
                value={addLots}
                onChange={(e) =>
                  setAddLots(Math.max(0, Number(e.target.value) || 0))
                }
                className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-white focus:border-[#E5B84B] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Target Sell & Broker Fees */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="avg-sell-price"
              className="mb-1 block text-xs font-medium text-emerald-300"
            >
              Target Harga Jual (Rp)
            </label>
            <input
              id="avg-sell-price"
              type="number"
              min={1}
              value={targetSellPrice}
              onChange={(e) =>
                setTargetSellPrice(Math.max(1, Number(e.target.value) || 1))
              }
              className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-emerald-300 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="avg-buy-fee"
              className="mb-1 block text-xs text-slate-400"
            >
              Fee Beli (%)
            </label>
            <input
              id="avg-buy-fee"
              type="number"
              min={0}
              max={2}
              step={0.01}
              value={buyFeePct}
              onChange={(e) => setBuyFeePct(Math.max(0, Number(e.target.value) || 0))}
              className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-white focus:border-[#E5B84B] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="avg-sell-fee"
              className="mb-1 block text-xs text-slate-400"
            >
              Fee Jual + PPh (%)
            </label>
            <input
              id="avg-sell-fee"
              type="number"
              min={0}
              max={2}
              step={0.01}
              value={sellFeePct}
              onChange={(e) => setSellFeePct(Math.max(0, Number(e.target.value) || 0))}
              className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-white focus:border-[#E5B84B] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Right: Results */}
      <div className="space-y-4 rounded-xl border border-[#1C2638] bg-[#0D131F] p-4 sm:p-6 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C2638] pb-3">
          <h2 className="text-base font-bold text-white">
            Ringkasan Average &amp; Estimasi Bersih
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1C2638] bg-[#131C2E] px-2.5 py-0.5 font-mono text-[11px] text-slate-200">
            <Layers className="h-3.5 w-3.5 text-[#E5B84B]" />
            {result.avgDirection === 'down'
              ? 'Average Down'
              : result.avgDirection === 'up'
                ? 'Average Up'
                : 'Posisi Tunggal'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E5B84B]/40 bg-[#0A0F1A] p-4">
            <span className="block text-[11px] uppercase tracking-wider text-slate-400">
              Harga Rata-Rata Baru
            </span>
            <div className="mt-1 font-mono text-2xl font-extrabold text-[#E5B84B]">
              {formatIDR(result.avgPrice)}
            </div>
            <span className="mt-1 block font-mono text-xs text-slate-400">
              BEP (termasuk fee): {formatIDR(result.breakEvenPrice)}
            </span>
          </div>

          <div className="rounded-xl border border-[#1C2638] bg-[#0A0F1A] p-4">
            <span className="block text-[11px] uppercase tracking-wider text-slate-400">
              Total Lot &amp; Modal (+ Fee Beli)
            </span>
            <div className="mt-1 font-mono text-xl font-bold text-white">
              {result.totalLots.toLocaleString('id-ID')} Lot
            </div>
            <span className="mt-1 block font-mono text-xs text-slate-400">
              Modal: {formatIDR(result.totalCapitalWithFee)}
            </span>
          </div>
        </div>

        {/* Net P&L Box */}
        <div
          className={`rounded-xl border p-4 ${
            isProfit
              ? 'border-emerald-500/40 bg-emerald-500/5'
              : 'border-rose-500/40 bg-rose-500/5'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-bold text-white">
              {isProfit ? (
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              ) : (
                <TrendingDown className="h-4 w-4 text-rose-400" />
              )}
              Estimasi Profit/Loss Bersih @ {formatIDR(targetSellPrice)}
            </span>
            <span
              className={`font-mono text-xs font-bold ${
                isProfit ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {formatPercent(result.netPnlPct)}
            </span>
          </div>

          <div
            className={`mt-2 font-mono text-2xl font-extrabold ${
              isProfit ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {formatSignedIDR(result.netPnl)}
          </div>
        </div>

        {/* Fee Breakdown */}
        <div className="space-y-1.5 rounded-lg border border-[#1C2638] bg-[#070B12] p-3.5 font-mono text-xs">
          <div className="flex justify-between text-slate-400">
            <span>Nilai Beli Bruto ({result.totalShares.toLocaleString('id-ID')} lbr)</span>
            <span className="text-slate-200">{formatIDR(result.grossBuyCost)}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Total Fee Beli ({buyFeePct}%)</span>
            <span className="text-slate-200">{formatIDR(result.buyFeeRp)}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Nilai Jual Bruto</span>
            <span className="text-slate-200">{formatIDR(result.grossSellValue)}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Total Fee Jual + PPh ({sellFeePct}%)</span>
            <span className="text-slate-200">{formatIDR(result.sellFeeRp)}</span>
          </div>
          <div className="flex justify-between border-t border-[#1C2638] pt-1.5 font-bold text-white">
            <span>Hasil Penjualan Bersih ke RDN</span>
            <span>{formatIDR(result.netProceeds)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
