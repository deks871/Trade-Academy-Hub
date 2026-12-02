'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { formatIDR, getIdxTickSize } from '@/lib/format';

export function CandlestickAnatomyWidget() {
  const [type, setType] = useState<'bullish' | 'bearish'>('bullish');
  const [focusPart, setFocusPart] = useState<'body' | 'upper' | 'lower'>('body');

  const isBull = type === 'bullish';
  const color = isBull ? '#10B981' : '#EF4444';

  const explanations = {
    body: isBull
      ? 'Body Hijau: Harga Close lebih tinggi daripada Open. Pembeli mendominasi sesi dari pembukaan hingga penutupan.'
      : 'Body Merah: Harga Close lebih rendah daripada Open. Penjual menekan harga turun di bawah pembukaan.',
    upper:
      'Upper Shadow (Ekor Atas): Harga sempat naik hingga titik High, tetapi gagal bertahan karena tekanan jual (profit taking / rejection atas).',
    lower:
      'Lower Shadow (Ekor Bawah): Harga sempat ditekan turun ke titik Low, tetapi pembeli masuk agresif dan mengangkat harga kembali naik.',
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setType('bullish')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              isBull
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400'
            }`}
          >
            Candle Bullish (Hijau)
          </button>
          <button
            type="button"
            onClick={() => setType('bearish')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              !isBull
                ? 'border-rose-500 bg-rose-500/15 text-rose-300'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400'
            }`}
          >
            Candle Bearish (Merah)
          </button>
        </div>

        <div className="flex gap-1">
          {(
            [
              { id: 'upper', label: 'Upper Shadow' },
              { id: 'body', label: 'Body' },
              { id: 'lower', label: 'Lower Shadow' },
            ] as const
          ).map((part) => (
            <button
              key={part.id}
              type="button"
              onClick={() => setFocusPart(part.id)}
              className={`rounded px-2 py-1 text-[11px] font-medium transition ${
                focusPart === part.id
                  ? 'bg-[#E5B84B] font-bold text-[#070B12]'
                  : 'bg-[#131C2E] text-slate-300'
              }`}
            >
              {part.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 items-center gap-4 rounded-xl border border-[#1C2638] bg-[#070B12] p-4 sm:grid-cols-12">
        <div className="flex justify-center sm:col-span-5">
          <svg
            viewBox="0 0 220 180"
            className="h-44 w-full max-w-[220px]"
            role="img"
            aria-label="Diagram anatomi candlestick"
          >
            {/* Upper Wick */}
            <line
              x1="110"
              y1="20"
              x2="110"
              y2="55"
              stroke={focusPart === 'upper' ? '#E5B84B' : color}
              strokeWidth={focusPart === 'upper' ? 5 : 3}
            />
            {/* Body */}
            <rect
              x="85"
              y="55"
              width="50"
              height="70"
              rx="4"
              fill={color}
              stroke={focusPart === 'body' ? '#E5B84B' : 'transparent'}
              strokeWidth={3}
            />
            {/* Lower Wick */}
            <line
              x1="110"
              y1="125"
              x2="110"
              y2="162"
              stroke={focusPart === 'lower' ? '#E5B84B' : color}
              strokeWidth={focusPart === 'lower' ? 5 : 3}
            />
            {/* Price Labels */}
            <text x="145" y="25" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              High
            </text>
            <text x="145" y="62" fill="#F8FAFC" fontSize="10" fontFamily="monospace">
              {isBull ? 'Close' : 'Open'}
            </text>
            <text x="145" y="124" fill="#F8FAFC" fontSize="10" fontFamily="monospace">
              {isBull ? 'Open' : 'Close'}
            </text>
            <text x="145" y="164" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              Low
            </text>
          </svg>
        </div>

        <div className="space-y-2 sm:col-span-7">
          <div className="text-xs font-bold text-[#E5B84B]">
            Sorotan: {focusPart === 'body' ? 'Body (Badan)' : focusPart === 'upper' ? 'Upper Shadow' : 'Lower Shadow'}
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            {explanations[focusPart]}
          </p>
          <div className="rounded-lg border border-[#1C2638] bg-[#0D131F] p-2.5 font-mono text-[11px] text-slate-400">
            {isBull
              ? 'Buyer menang: Penutupan (Close) > Pembukaan (Open)'
              : 'Seller menang: Penutupan (Close) < Pembukaan (Open)'}
          </div>
        </div>
      </div>
    </div>
  );
}

export function OrderbookFakeWallWidget() {
  const [fakeActive, setFakeActive] = useState<boolean>(true);
  const [withdrawn, setWithdrawn] = useState<boolean>(false);

  const bids = [
    { price: 150, lot: withdrawn ? 420 : fakeActive ? 48500 : 1200, fake: fakeActive && !withdrawn },
    { price: 149, lot: 850, fake: false },
    { price: 148, lot: 940, fake: false },
    { price: 147, lot: 1100, fake: false },
  ];

  const offers = [
    { price: 151, lot: 1350 },
    { price: 152, lot: 1800 },
    { price: 153, lot: 2400 },
    { price: 154, lot: 2100 },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              setFakeActive(true);
              setWithdrawn(false);
            }}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
              fakeActive && !withdrawn
                ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300'
            }`}
          >
            Mode Fake Bid (Pancingan)
          </button>
          <button
            type="button"
            onClick={() => setWithdrawn(true)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
              withdrawn
                ? 'border-rose-500 bg-rose-500/15 text-rose-300'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300'
            }`}
          >
            Tarik Tembok (Withdraw!)
          </button>
          <button
            type="button"
            onClick={() => {
              setFakeActive(false);
              setWithdrawn(false);
            }}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
              !fakeActive && !withdrawn
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300'
            }`}
          >
            Orderbook Alami
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-lg border border-[#1C2638] bg-[#070B12] p-3 font-mono text-xs">
        <div>
          <div className="mb-1.5 flex justify-between border-b border-[#1C2638] pb-1 text-[10px] uppercase text-emerald-400">
            <span>Bid Lot</span>
            <span>Bid</span>
          </div>
          <div className="space-y-1">
            {bids.map((b) => (
              <div
                key={b.price}
                className={`flex justify-between rounded px-1.5 py-0.5 ${
                  b.fake ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-slate-200'
                }`}
              >
                <span>{b.lot.toLocaleString('id-ID')}</span>
                <span className="text-emerald-400">{b.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex justify-between border-b border-[#1C2638] pb-1 text-[10px] uppercase text-rose-400">
            <span>Offer</span>
            <span>Offer Lot</span>
          </div>
          <div className="space-y-1">
            {offers.map((o) => (
              <div
                key={o.price}
                className="flex justify-between rounded px-1.5 py-0.5 text-slate-200"
              >
                <span className="text-rose-400">{o.price}</span>
                <span>{o.lot.toLocaleString('id-ID')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-300">
        {withdrawn
          ? 'Tembok 48.500 lot di harga 150 tiba-tiba ditarik dalam 1 detik! Ritel yang terlanjur HAKA di Offer 151 langsung terjebak turun.'
          : fakeActive
            ? 'Perhatikan antrean 48.500 lot di Bid 150 yang jauh lebih tebal daripada level lainnya—sering dipakai memancing ritel untuk HAKA di 151. Klik "Tarik Tembok" untuk melihat jebakannya.'
            : 'Pada orderbook alami (seperti saham Blue Chip), antrean lot tersebar merata di setiap tick tanpa ketimpangan ekstrem di satu level saja.'}
      </p>
    </div>
  );
}

export function SrTrendlineWidget() {
  const [phase, setPhase] = useState<'support' | 'breakout' | 'retest'>('retest');

  const descriptions = {
    support:
      'Pantulan Support: Penurunan tertahan di lantai historis (Rp 5.500). Entry dekat Support memberi jarak Stop Loss terdekat.',
    breakout:
      'Breakout Resistance: Harga menembus atap lama (Rp 5.800) disertai volume besar, membuka ruang tren naik baru.',
    retest:
      'Role Reversal (Break & Retest): Bekas atap Resistance (Rp 5.800) berubah menjadi lantai Support baru tempat harga memantul kembali.',
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'support', label: '1. Pantulan Support' },
            { id: 'breakout', label: '2. Breakout Resistance' },
            { id: 'retest', label: '3. Role Reversal Retest' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPhase(item.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              phase === item.id
                ? 'border-[#E5B84B] bg-[#E5B84B]/15 text-[#E5B84B]'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#1C2638] bg-[#070B12] p-3">
        <svg viewBox="0 0 420 150" className="h-36 w-full" role="img" aria-label="Diagram Support Resistance">
          {/* Resistance / Role Reversal Line */}
          <line x1="20" y1="65" x2="400" y2="65" stroke="#E5B84B" strokeDasharray="5 4" strokeWidth="1.5" />
          <text x="24" y="58" fill="#E5B84B" fontSize="10" fontFamily="monospace">
            Zona Resistance → Support Baru (5.800)
          </text>

          {/* Support Line */}
          <line x1="20" y1="125" x2="260" y2="125" stroke="#10B981" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x="24" y="140" fill="#10B981" fontSize="10" fontFamily="monospace">
            Support Lama (5.500)
          </text>

          {/* Price Path */}
          <polyline
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.5"
            points="30,120 75,70 115,122 170,70 205,105 245,42 290,65 375,22"
          />

          {phase === 'support' && <circle cx="115" cy="122" r="6" fill="#10B981" />}
          {phase === 'breakout' && <circle cx="235" cy="54" r="6" fill="#E5B84B" />}
          {phase === 'retest' && <circle cx="290" cy="65" r="6" fill="#38BDF8" />}
        </svg>
        <p className="mt-2 text-xs text-slate-300">{descriptions[phase]}</p>
      </div>
    </div>
  );
}

export function MaVolumeSimWidget() {
  const [scenario, setScenario] = useState<'valid' | 'fake'>('valid');

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setScenario('valid')}
          className={`flex-1 rounded-lg border py-2 text-xs font-bold ${
            scenario === 'valid'
              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
              : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400'
          }`}
        >
          Breakout Valid (Volume 2.2x)
        </button>
        <button
          type="button"
          onClick={() => setScenario('fake')}
          className={`flex-1 rounded-lg border py-2 text-xs font-bold ${
            scenario === 'fake'
              ? 'border-rose-500 bg-rose-500/15 text-rose-300'
              : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400'
          }`}
        >
          False Breakout (Volume Sepi)
        </button>
      </div>

      <div className="rounded-xl border border-[#1C2638] bg-[#070B12] p-4">
        <div className="flex items-end gap-2 h-20">
          {(scenario === 'valid'
            ? [25, 28, 22, 30, 88, 72]
            : [35, 32, 40, 28, 18, 14]
          ).map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={`w-full rounded-t ${
                  i >= 4
                    ? scenario === 'valid'
                      ? 'bg-emerald-500'
                      : 'bg-rose-500/70'
                    : 'bg-slate-600'
                }`}
                style={{ height: `${h}%` }}
              />
              <span className="font-mono text-[9px] text-slate-500">H{i + 1}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-300">
          {scenario === 'valid'
            ? 'Harga menembus MA20 dan Resistance pada H5 dengan volume 2,2x rata-rata: konfirmasi partisipasi uang besar yang kuat.'
            : 'Harga sempat naik di H5 namun volume justru mengecil di bawah rata-rata: rawan berbalik turun (False Breakout).'}
        </p>
      </div>
    </div>
  );
}

export function PositionSizingSimWidget() {
  const [capital, setCapital] = useState<number>(100_000_000);
  const [riskPct, setRiskPct] = useState<number>(1);
  const [entry, setEntry] = useState<number>(9500);
  const [stopLoss, setStopLoss] = useState<number>(9250);

  const maxRiskRp = Math.round(capital * (riskPct / 100));
  const riskPerShare = Math.max(1, entry - stopLoss);
  const riskPerLot = riskPerShare * 100;
  const maxLots = Math.max(0, Math.floor(maxRiskRp / riskPerLot));
  const positionCost = maxLots * 100 * entry;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div>
          <label className="mb-1 block text-[10px] text-slate-400">Modal Total (Rp)</label>
          <input
            type="number"
            step={5000000}
            value={capital}
            onChange={(e) => setCapital(Math.max(1_000_000, Number(e.target.value) || 1_000_000))}
            className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-2.5 font-mono text-xs text-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-[10px] text-slate-400">Risiko Maks (%)</label>
          <select
            value={riskPct}
            onChange={(e) => setRiskPct(Number(e.target.value))}
            className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-2.5 font-mono text-xs text-white"
          >
            <option value={0.5}>0.5% (Ultra Aman)</option>
            <option value={1}>1.0% (Standar Pro)</option>
            <option value={1.5}>1.5% (Moderat)</option>
            <option value={2}>2.0% (Batas Maks)</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-[10px] text-slate-400">Harga Entry (Rp)</label>
          <input
            type="number"
            value={entry}
            onChange={(e) => setEntry(Math.max(50, Number(e.target.value) || 50))}
            className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-2.5 font-mono text-xs text-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-[10px] text-slate-400">Harga Stop Loss (Rp)</label>
          <input
            type="number"
            value={stopLoss}
            onChange={(e) => setStopLoss(Math.max(1, Number(e.target.value) || 1))}
            className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-2.5 font-mono text-xs text-rose-300"
          />
        </div>
      </div>

      {stopLoss >= entry ? (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-300">
          Harga Stop Loss harus lebih rendah daripada Harga Entry untuk posisi beli.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2 rounded-lg border border-[#1C2638] bg-[#070B12] p-3 font-mono text-xs sm:grid-cols-3">
          <div>
            <span className="block text-[10px] text-slate-400">Batas Risiko ({riskPct}%)</span>
            <span className="text-sm font-bold text-rose-300">{formatIDR(maxRiskRp)}</span>
          </div>
          <div>
            <span className="block text-[10px] text-slate-400">Lot Ideal Maksimal</span>
            <span className="text-sm font-bold text-[#E5B84B]">{maxLots} Lot</span>
            <span className="block text-[10px] text-slate-500">
              Risiko/lot: {formatIDR(riskPerLot)}
            </span>
          </div>
          <div>
            <span className="block text-[10px] text-slate-400">Nilai Pembelian</span>
            <span className="text-sm font-bold text-emerald-400">
              {formatIDR(positionCost)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function RrRatioSimWidget() {
  const [winRate, setWinRate] = useState<number>(40);

  const wins = Math.round((winRate / 100) * 10);
  const losses = 10 - wins;

  // Per 1R risk (1 unit = Rp 1.000.000)
  const rr1Net = wins * 1 - losses * 1; // 1:1
  const rr2Net = wins * 2 - losses * 1; // 1:2

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="text-slate-300">
            Geser Win Rate dalam 10 Transaksi (Risiko 1R = Rp 1 Jt):
          </span>
          <span className="font-mono font-bold text-[#E5B84B]">
            {winRate}% ({wins} Menang / {losses} Kalah)
          </span>
        </div>
        <input
          type="range"
          min={30}
          max={70}
          step={10}
          value={winRate}
          onChange={(e) => setWinRate(Number(e.target.value))}
          className="w-full accent-[#E5B84B]"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-200">Rasio R:R 1 : 1</span>
            <span
              className={`font-mono font-bold ${
                rr1Net >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {rr1Net >= 0 ? `+Rp ${rr1Net} Jt` : `-Rp ${Math.abs(rr1Net)} Jt`}
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#131C2E]">
            <div
              className={`h-full rounded-full transition-all ${
                rr1Net >= 0 ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
              style={{ width: `${Math.min(100, Math.max(12, Math.abs(rr1Net) * 10))}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-400">
            Win {wins} × 1 Jt − Loss {losses} × 1 Jt. Butuh &gt;50% win rate hanya untuk impas.
          </p>
        </div>

        <div className="rounded-lg border border-[#E5B84B]/40 bg-[#070B12] p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#E5B84B]">Rasio R:R 1 : 2 (Disarankan)</span>
            <span
              className={`font-mono font-bold ${
                rr2Net >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {rr2Net >= 0 ? `+Rp ${rr2Net} Jt` : `-Rp ${Math.abs(rr2Net)} Jt`}
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#131C2E]">
            <div
              className={`h-full rounded-full transition-all ${
                rr2Net >= 0 ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
              style={{ width: `${Math.min(100, Math.max(12, Math.abs(rr2Net) * 8))}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-400">
            Win {wins} × 2 Jt − Loss {losses} × 1 Jt. Di win rate 40% pun akun tetap tumbuh!
          </p>
        </div>
      </div>
    </div>
  );
}

export function PsychologyBiasWidget() {
  const [bias, setBias] = useState<'fomo' | 'revenge' | 'disposition'>('fomo');

  const items = {
    fomo: {
      trap: 'Saham sudah naik +18% seharian. Anda panik takut ketinggalan lalu HAKA di harga pucuk tanpa melihat Resistance.',
      fix: 'Protokol: Jika harga sudah menjauh >5% dari Support/MA20, lewati! Tunggu koreksi sehat atau cari kandidat lain di watchlist.',
    },
    revenge: {
      trap: 'Baru terkena Stop Loss Rp 1 juta, Anda langsung masuk lagi dengan lot 2x lipat demi membalas kerugian sebelum jam tutup.',
      fix: 'Protokol: Terapkan batas rugi harian (maks 2× SL beruntun). Jika tersentuh, tutup layar dan evaluasi besok.',
    },
    disposition: {
      trap: 'Saham untung +2% buru-buru dijual, sementara saham rugi -12% dibiarkan tanpa cut loss karena berharap balik modal.',
      fix: 'Protokol: Pasang SL dan TP sejak awal order agar pemotongan rugi dan realisasi profit berjalan mekanis.',
    },
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
        {(
          [
            { id: 'fomo', label: 'FOMO' },
            { id: 'revenge', label: 'Revenge Trading' },
            { id: 'disposition', label: 'Disposition Effect' },
          ] as const
        ).map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setBias(b.id)}
            className={`rounded-lg border py-2 text-xs font-semibold ${
              bias === b.id
                ? 'border-[#E5B84B] bg-[#E5B84B]/15 text-[#E5B84B]'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3 text-xs text-slate-200">
          <div className="mb-1 flex items-center gap-1.5 font-bold text-rose-400">
            <AlertTriangle className="h-3.5 w-3.5" />
            Reaksi Emosional
          </div>
          {items[bias].trap}
        </div>
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 text-xs text-slate-200">
          <div className="mb-1 flex items-center gap-1.5 font-bold text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Protokol Disiplin
          </div>
          {items[bias].fix}
        </div>
      </div>
    </div>
  );
}

export function TradingPlanTemplateWidget() {
  const price = 9450;
  const tick = getIdxTickSize(price);
  const sl = price - tick * 10;
  const tp = price + tick * 22;

  return (
    <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-4 font-mono text-xs">
      <div className="mb-2 flex items-center justify-between border-b border-[#1C2638] pb-2">
        <span className="font-bold text-[#E5B84B]">CONTOH TRADING PLAN: BBCA</span>
        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-400">
          R:R 1 : 2.2
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <div>
          <span className="block text-[10px] text-slate-500">Setup</span>
          <span className="text-slate-200">Pantulan Support + MA20</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-500">Area Entry</span>
          <span className="text-white">{formatIDR(price)}</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-500">Stop Loss</span>
          <span className="text-rose-400">{formatIDR(sl)}</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-500">Take Profit</span>
          <span className="text-emerald-400">{formatIDR(tp)}</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-500">Batas Risiko</span>
          <span className="text-slate-200">1% Modal (Rp 1 Jt)</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-500">Ukuran Posisi</span>
          <span className="text-[#E5B84B]">40 Lot</span>
        </div>
      </div>
    </div>
  );
}

export function StyleMatcherWidget() {
  const [availability, setAvailability] = useState<'busy' | 'evening' | 'fulltime'>('evening');

  const rec = {
    busy: {
      style: 'Value & Dividend Investing (DCA)',
      tf: 'Weekly / Monthly + Laporan Keuangan Kuartalan',
      reason: 'Cocok bila Anda sibuk bekerja dan hanya punya waktu mengecek portofolio 1–2 kali sebulan.',
    },
    evening: {
      style: 'Swing Trading (Rekomendasi Utama Pemula)',
      tf: 'Grafik Daily (Analisis malam hari, pasang SL/TP)',
      reason: 'Ideal untuk menangkap ayunan tren 3–21 hari tanpa harus memelototi orderbook setiap menit.',
    },
    fulltime: {
      style: 'Intraday / Scalping Terukur',
      tf: 'Grafik 5m / 15m + Orderbook & Running Trade',
      reason: 'Membutuhkan kehadiran penuh sepanjang Sesi I & II serta eksekusi cut loss sangat cepat.',
    },
  }[availability];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
        {[
          { id: 'busy', label: 'Sibuk (Cek Bulanan)' },
          { id: 'evening', label: 'Luang Malam Hari' },
          { id: 'fulltime', label: 'Pantau Penuh Jam Bursa' },
        ].map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setAvailability(opt.id as typeof availability)}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
              availability === opt.id
                ? 'border-[#E5B84B] bg-[#E5B84B]/15 text-[#E5B84B]'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3.5 text-xs">
        <div className="font-bold text-white">Rekomendasi Gaya: {rec.style}</div>
        <div className="mt-1 font-mono text-[11px] text-[#E5B84B]">Acuan: {rec.tf}</div>
        <p className="mt-1.5 text-slate-300">{rec.reason}</p>
      </div>
    </div>
  );
}

export function BowVsBreakoutWidget() {
  const [mode, setMode] = useState<'bow' | 'breakout'>('bow');

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setMode('bow')}
          className={`rounded-lg border py-2 text-xs font-bold ${
            mode === 'bow'
              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
              : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400'
          }`}
        >
          Buy on Weakness (BoW)
        </button>
        <button
          type="button"
          onClick={() => setMode('breakout')}
          className={`rounded-lg border py-2 text-xs font-bold ${
            mode === 'breakout'
              ? 'border-sky-500 bg-sky-500/15 text-sky-300'
              : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400'
          }`}
        >
          Breakout + Volume
        </button>
      </div>

      <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3.5 text-xs space-y-1.5">
        <div className="flex items-center gap-1.5 font-bold text-white">
          <TrendingUp className="h-4 w-4 text-[#E5B84B]" />
          {mode === 'bow'
            ? 'Entry di Koreksi Support Saat Uptrend'
            : 'Entry Saat Tembus Resistance Bervolume Besar'}
        </div>
        <p className="text-slate-300">
          {mode === 'bow'
            ? 'Kondisi ideal: Tren masih di atas MA20, harga turun sementara dengan volume mengecil menuju Support lalu muncul candle pantulan hijau.'
            : 'Kondisi ideal: Harga berkonsolidasi di bawah Resistance, lalu menembus bersih ke atas dengan volume ≥ 1,5x rata-rata 20 hari.'}
        </p>
      </div>
    </div>
  );
}

export function GorenganDetectorWidget() {
  const [flags, setFlags] = useState<Record<string, boolean>>({
    viral: false,
    guaranteed: false,
    illiquid: false,
    fca: false,
  });

  const activeCount = Object.values(flags).filter(Boolean).length;
  const items = [
    { key: 'viral', label: 'Dipromosikan serentak di grup VIP / influencer dengan narasi "pasti ARA"' },
    { key: 'guaranteed', label: 'Menggunakan klaim "info orang dalam / info A1 bandar"' },
    { key: 'illiquid', label: 'Fundamental rugi terus, tetapi tiba-tiba melonjak +20% tanpa berita resmi' },
    { key: 'fca', label: 'Memiliki notasi khusus BEI atau antrean bid/offer tidak wajar (Fake Wall)' },
  ];

  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        {items.map((item) => (
          <label
            key={item.key}
            className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#1C2638] bg-[#070B12] p-2.5 text-xs text-slate-200 hover:border-slate-600"
          >
            <input
              type="checkbox"
              checked={flags[item.key]}
              onChange={(e) =>
                setFlags((prev) => ({ ...prev, [item.key]: e.target.checked }))
              }
              className="mt-0.5 accent-rose-500"
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>

      <div
        className={`flex items-center gap-2 rounded-lg border p-2.5 text-xs font-semibold ${
          activeCount >= 2
            ? 'border-rose-500/40 bg-rose-500/10 text-rose-300'
            : 'border-[#1C2638] bg-[#070B12] text-slate-300'
        }`}
      >
        <ShieldAlert className="h-4 w-4 shrink-0" />
        {activeCount === 0
          ? 'Centang tanda-tanda di atas untuk menguji tingkat risiko saham yang sedang Anda amati.'
          : activeCount === 1
            ? '1 Red Flag terdeteksi — periksa ulang fundamental & papan pencatatan sebelum menyentuh tombol beli.'
            : `${activeCount} Red Flag terdeteksi! Risiko tinggi jebakan Pump & Dump — hindari menjadi exit liquidity.`}
      </div>
    </div>
  );
}

export function PreBuyChecklistWidget({ arenaSymbol }: { arenaSymbol: string }) {
  const [checks, setChecks] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
    false,
    false,
  ]);

  const labels = [
    'Emiten Papan Utama / likuid (bebas notasi FCA & pom-pom)',
    'Arah IHSG mendukung / tidak panic selling ekstrem',
    'Harga di dekat Support, MA20, atau Breakout bervolume tinggi',
    'Titik Stop Loss (SL) sudah ditentukan sebelum entry',
    'Risk-to-Reward Ratio minimal 1 : 2',
    'Jumlah lot dihitung dari batas risiko maksimal 1%–2% modal',
    'Pikiran tenang (bukan FOMO atau Revenge Trading)',
  ];

  const doneCount = checks.filter(Boolean).length;

  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        {labels.map((label, idx) => (
          <label
            key={label}
            className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-[#1C2638] bg-[#070B12] px-3 py-2 text-xs text-slate-200 hover:border-slate-600"
          >
            <input
              type="checkbox"
              checked={checks[idx]}
              onChange={(e) =>
                setChecks((prev) =>
                  prev.map((val, i) => (i === idx ? e.target.checked : val)),
                )
              }
              className="accent-emerald-500"
            />
            <span className={checks[idx] ? 'text-emerald-300' : ''}>{label}</span>
          </label>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#1C2638] bg-[#070B12] p-3">
        <div className="font-mono text-xs text-slate-300">
          Kesiapan Eksekusi:{' '}
          <strong className={doneCount === 7 ? 'text-emerald-400' : 'text-[#E5B84B]'}>
            {doneCount}/7 Syarat Terpenuhi
          </strong>
        </div>

        <Link
          href={`/simulasi?symbol=${arenaSymbol}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#E5B84B] px-3.5 py-2 text-xs font-bold text-[#070B12] hover:bg-[#f0c762]"
        >
          Mulai Tantangan di Trading Arena
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
