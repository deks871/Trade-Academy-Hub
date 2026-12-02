'use client';

import React, { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Scale } from 'lucide-react';
import { formatIDR } from '@/lib/format';
import { IDX_STOCKS } from '@/lib/instruments';
import { calculateAraArb, type BoardCategory } from './beiCalculatorMath';

const TICK_TABLE = [
  { range: '< Rp 200', tick: 'Rp 1', araLimit: '±35% (Reguler)' },
  { range: 'Rp 200 – < Rp 500', tick: 'Rp 2', araLimit: '±25% (> Rp 200)' },
  { range: 'Rp 500 – < Rp 2.000', tick: 'Rp 5', araLimit: '±25%' },
  { range: 'Rp 2.000 – < Rp 5.000', tick: 'Rp 10', araLimit: '±25%' },
  { range: '≥ Rp 5.000', tick: 'Rp 25', araLimit: '±20% (> Rp 5.000)' },
];

export default function AraArbTab() {
  const [refPrice, setRefPrice] = useState<number>(4650);
  const [board, setBoard] = useState<BoardCategory>('regular');

  const result = useMemo(
    () => calculateAraArb(refPrice, board),
    [refPrice, board],
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Inputs & Tick Reference */}
      <div className="space-y-4 rounded-xl border border-[#1C2638] bg-[#0D131F] p-4 sm:p-6 lg:col-span-6">
        <div className="border-b border-[#1C2638] pb-3">
          <h2 className="text-base font-bold text-white">
            Proyeksi Batas ARA / ARB &amp; Fraksi Harga BEI
          </h2>
          <p className="text-xs text-slate-400">
            Menghitung batas Auto Rejection harian simetris sesuai papan pencatatan
            dan fraksi tick valid.
          </p>
        </div>

        <div>
          <span className="mb-1.5 block text-[11px] font-medium text-slate-400">
            Preset Harga Emiten
          </span>
          <div className="flex flex-wrap gap-1.5">
            {IDX_STOCKS.map((s) => (
              <button
                key={s.code}
                type="button"
                onClick={() => setRefPrice(s.fallbackPrice)}
                className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                  refPrice === s.fallbackPrice
                    ? 'border-[#E5B84B] bg-[#E5B84B] text-[#070B12]'
                    : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300 hover:text-white'
                }`}
              >
                {s.code} ({s.fallbackPrice.toLocaleString('id-ID')})
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="ara-ref-price"
            className="mb-1 block text-xs font-medium text-slate-300"
          >
            Harga Penutupan Sebelumnya / Harga Acuan (Rp)
          </label>
          <input
            id="ara-ref-price"
            type="number"
            min={board === 'fca' ? 1 : 50}
            value={refPrice}
            onChange={(e) =>
              setRefPrice(Math.max(board === 'fca' ? 1 : 50, Number(e.target.value) || 50))
            }
            className="h-10 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-sm text-white focus:border-[#E5B84B] focus:outline-none"
          />
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-slate-300">
            Kategori Papan Pencatatan BEI
          </span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setBoard('regular')}
              className={`rounded-lg border p-3 text-left transition ${
                board === 'regular'
                  ? 'border-[#E5B84B] bg-[#E5B84B]/15 text-white'
                  : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400 hover:text-white'
              }`}
            >
              <div className="text-xs font-bold">Papan Utama / Pengembangan / Akselerasi</div>
              <div className="mt-0.5 text-[11px] text-slate-400">
                Simetris ±35% / ±25% / ±20% (min Rp 50)
              </div>
            </button>

            <button
              type="button"
              onClick={() => setBoard('fca')}
              className={`rounded-lg border p-3 text-left transition ${
                board === 'fca'
                  ? 'border-rose-500 bg-rose-500/15 text-white'
                  : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400 hover:text-white'
              }`}
            >
              <div className="text-xs font-bold text-rose-300">
                Papan Pemantauan Khusus (FCA)
              </div>
              <div className="mt-0.5 text-[11px] text-slate-400">
                Periodic Call Auction ±10% (min Rp 1)
              </div>
            </button>
          </div>
        </div>

        {/* Fraksi Table */}
        <div className="overflow-x-auto rounded-lg border border-[#1C2638] bg-[#070B12]">
          <table className="w-full text-left font-mono text-[11px]">
            <thead className="border-b border-[#1C2638] bg-[#0A0F1A] text-slate-400">
              <tr>
                <th className="px-3 py-2">Kelompok Harga</th>
                <th className="px-3 py-2">Fraksi (Tick)</th>
                <th className="px-3 py-2">Batas Reguler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C2638]/60">
              {TICK_TABLE.map((row) => {
                const isActive = row.range === result.tickRule.bandLabel;
                return (
                  <tr
                    key={row.range}
                    className={isActive ? 'bg-[#E5B84B]/10 text-[#E5B84B]' : 'text-slate-300'}
                  >
                    <td className="px-3 py-2">{row.range}</td>
                    <td className="px-3 py-2 font-bold">{row.tick}</td>
                    <td className="px-3 py-2">{row.araLimit}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right: Results */}
      <div className="space-y-4 rounded-xl border border-[#1C2638] bg-[#0D131F] p-4 sm:p-6 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C2638] pb-3">
          <h2 className="text-base font-bold text-white">
            Simulasi Batas Harian &amp; Fraksi Berlaku
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1C2638] bg-[#131C2E] px-2.5 py-0.5 font-mono text-[11px] text-[#E5B84B]">
            <Scale className="h-3.5 w-3.5" />
            Batas ±{result.limitPct}%
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-[#1C2638] bg-[#0A0F1A] p-3.5">
            <span className="block text-[10px] uppercase text-slate-400">
              Kelompok Harga Acuan
            </span>
            <span className="mt-1 block font-mono text-sm font-bold text-white">
              {result.tickRule.bandLabel}
            </span>
          </div>
          <div className="rounded-lg border border-[#1C2638] bg-[#0A0F1A] p-3.5">
            <span className="block text-[10px] uppercase text-slate-400">
              Fraksi Harga (Tick Size)
            </span>
            <span className="mt-1 block font-mono text-sm font-bold text-[#E5B84B]">
              Rp {result.tickRule.tickSize} / tick
            </span>
          </div>
        </div>

        {/* ARA Card */}
        <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/5 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ArrowUpRight className="h-5 w-5 text-emerald-400" />
              <div>
                <span className="block text-xs font-bold text-emerald-300">
                  Auto Rejection Atas (ARA)
                </span>
                <span className="text-[11px] text-slate-400">
                  Batas harga maksimal kenaikan harian (dibulatkan sesuai fraksi)
                </span>
              </div>
            </div>
            <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300">
              +{result.araDeltaPct}%
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-emerald-500/20 pt-3 font-mono">
            <span className="text-2xl font-extrabold text-white">
              {formatIDR(result.araPrice)}
            </span>
            <span className="text-xs text-slate-300">
              Nilai 1 Lot di ARA: <strong>{formatIDR(result.araLotValue)}</strong>
            </span>
          </div>
        </div>

        {/* ARB Card */}
        <div className="rounded-xl border border-rose-500/35 bg-rose-500/5 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ArrowDownRight className="h-5 w-5 text-rose-400" />
              <div>
                <span className="block text-xs font-bold text-rose-300">
                  Auto Rejection Bawah (ARB)
                </span>
                <span className="text-[11px] text-slate-400">
                  Batas harga minimal penurunan harian (lantai{' '}
                  {board === 'fca' ? 'Rp 1' : 'Rp 50'})
                </span>
              </div>
            </div>
            <span className="rounded bg-rose-500/15 px-2 py-0.5 font-mono text-xs font-bold text-rose-300">
              {result.arbDeltaPct}%
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-rose-500/20 pt-3 font-mono">
            <span className="text-2xl font-extrabold text-white">
              {formatIDR(result.arbPrice)}
            </span>
            <span className="text-xs text-slate-300">
              Nilai 1 Lot di ARB: <strong>{formatIDR(result.arbLotValue)}</strong>
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3 text-xs leading-relaxed text-slate-400">
          Catatan: Jika harga acuan melintasi batas kelompok harga saat mencapai ARA atau
          ARB (misal dari Rp 195 naik melewati Rp 200), pembulatan otomatis mengikuti
          fraksi harga pada rentang tujuan sesuai aturan BEI.
        </div>
      </div>
    </div>
  );
}
