'use client';

import React, { useState } from 'react';
import { ArrowRight, Building2, ShieldCheck } from 'lucide-react';
import { formatIDR, getIdxTickSize } from '@/lib/format';

export function BeiEcosystemWidget() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      name: '1. Investor & Sekuritas (OJK)',
      role: 'Gerbang Order & RDN Pribadi',
      detail:
        'Anda menempatkan order beli/jual lewat sekuritas berizin OJK. Dana tunai disimpan aman di RDN atas nama Anda sendiri.',
    },
    {
      name: '2. BEI (Bursa Efek Indonesia)',
      role: 'Mesin Pertemuan Order (JATS)',
      detail:
        'Order beli dan jual dari seluruh anggota bursa dipertemukan secara transparan berdasarkan prioritas harga dan waktu.',
    },
    {
      name: '3. KPEI (Kliring Penjaminan)',
      role: 'Penjamin Penyelesaian T+2',
      detail:
        'Menjamin bahwa penjual pasti menerima uang dan pembeli pasti menerima saham tanpa risiko gagal bayar lawan transaksi.',
    },
    {
      name: '4. KSEI (Kustodian Sentral)',
      role: 'Penyimpanan Saham (SID)',
      detail:
        'Mencatat kepemilikan saham Anda secara elektronik di Sub Rekening Efek yang dapat dicek langsung lewat AKSes KSEI.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
        {steps.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setActiveStep(idx)}
            className={`flex flex-col justify-between rounded-lg border p-3 text-left transition ${
              activeStep === idx
                ? 'border-[#E5B84B] bg-[#131C2E]'
                : 'border-[#1C2638] bg-[#0A0F1A] hover:border-slate-600'
            }`}
          >
            <div className="flex items-center justify-between">
              <Building2 className="h-4 w-4 text-[#E5B84B]" />
              {idx < steps.length - 1 && (
                <ArrowRight className="hidden h-3.5 w-3.5 text-slate-600 sm:block" />
              )}
            </div>
            <div className="mt-2 text-xs font-bold text-white">{s.name}</div>
            <div className="text-[11px] text-slate-400">{s.role}</div>
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3.5 text-xs leading-relaxed text-slate-300">
        <span className="font-semibold text-[#E5B84B]">
          {steps[activeStep].name}:{' '}
        </span>
        {steps[activeStep].detail}
      </div>
    </div>
  );
}

export function TickLotCalcWidget() {
  const [price, setPrice] = useState<number>(4650);
  const [lots, setLots] = useState<number>(5);
  const [dayType, setDayType] = useState<'mon-thu' | 'fri'>('mon-thu');

  const safePrice = Math.max(1, Number.isFinite(price) ? price : 100);
  const safeLots = Math.max(1, Math.floor(Number.isFinite(lots) ? lots : 1));
  const tick = getIdxTickSize(safePrice);
  const totalValue = safePrice * 100 * safeLots;
  const tickPct = ((tick / safePrice) * 100).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {[
          { label: 'GOTO (74)', p: 74 },
          { label: 'Saham 350', p: 350 },
          { label: 'Saham 1.250', p: 1250 },
          { label: 'BBRI (4.650)', p: 4650 },
          { label: 'BBCA (9.450)', p: 9450 },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => setPrice(preset.p)}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
              price === preset.p
                ? 'border-[#E5B84B] bg-[#E5B84B]/15 text-[#E5B84B]'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300 hover:text-white'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-[11px] text-slate-400">
            Harga Saham (Rp/lembar)
          </label>
          <input
            type="number"
            min={1}
            value={price}
            onChange={(e) => setPrice(Math.max(1, Number(e.target.value) || 1))}
            className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-xs text-white focus:border-[#E5B84B] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] text-slate-400">
            Jumlah Lot (1 Lot = 100 lbr)
          </label>
          <input
            type="number"
            min={1}
            value={lots}
            onChange={(e) => setLots(Math.max(1, Number(e.target.value) || 1))}
            className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-xs text-white focus:border-[#E5B84B] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3">
          <div className="text-[10px] uppercase text-slate-400">Fraksi Harga BEI</div>
          <div className="mt-1 font-mono text-base font-bold text-[#E5B84B]">
            Rp {tick} / tick
          </div>
          <div className="text-[11px] text-slate-400">±{tickPct}% per 1 tick</div>
        </div>
        <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3">
          <div className="text-[10px] uppercase text-slate-400">Modal 1 Lot</div>
          <div className="mt-1 font-mono text-base font-bold text-white">
            {formatIDR(safePrice * 100)}
          </div>
          <div className="text-[11px] text-slate-400">100 lembar saham</div>
        </div>
        <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3">
          <div className="text-[10px] uppercase text-slate-400">
            Total {safeLots} Lot
          </div>
          <div className="mt-1 font-mono text-base font-bold text-emerald-400">
            {formatIDR(totalValue)}
          </div>
          <div className="text-[11px] text-slate-400">
            {(safeLots * 100).toLocaleString('id-ID')} lembar
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-slate-300">
            Jadwal Pasar Reguler BEI (WIB)
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setDayType('mon-thu')}
              className={`rounded px-2 py-0.5 text-[11px] ${
                dayType === 'mon-thu'
                  ? 'bg-[#E5B84B] font-bold text-[#070B12]'
                  : 'bg-[#131C2E] text-slate-300'
              }`}
            >
              Senin–Kamis
            </button>
            <button
              type="button"
              onClick={() => setDayType('fri')}
              className={`rounded px-2 py-0.5 text-[11px] ${
                dayType === 'fri'
                  ? 'bg-[#E5B84B] font-bold text-[#070B12]'
                  : 'bg-[#131C2E] text-slate-300'
              }`}
            >
              Jumat
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 font-mono text-[11px] text-slate-300 sm:grid-cols-4">
          <div>Pre-Open: 08.45–08.59</div>
          <div>Sesi I: {dayType === 'mon-thu' ? '09.00–12.00' : '09.00–11.30'}</div>
          <div>Sesi II: {dayType === 'mon-thu' ? '13.30–15.49' : '14.00–15.49'}</div>
          <div>Pre-Close: 15.50–16.00</div>
        </div>
      </div>
    </div>
  );
}

export function BoardFcaWidget() {
  const [board, setBoard] = useState<'utama' | 'pengembangan' | 'akselerasi' | 'fca'>(
    'utama',
  );

  const data = {
    utama: {
      title: 'Papan Utama (Main Board)',
      badge: 'Risiko Likuiditas Rendah',
      desc: 'Untuk perusahaan besar berfundamental mapan dan mencatat laba/aset besar (contoh: BBCA, BBRI, BMRI, TLKM, ASII).',
      mechanism: 'Continuous Auction (orderbook terbuka real-time)',
      floor: 'Batas bawah reguler Rp 50 | ARA/ARB simetris 20%–35%',
    },
    pengembangan: {
      title: 'Papan Pengembangan (Development)',
      badge: 'Skala Menengah / Bertumbuh',
      desc: 'Untuk emiten skala menengah atau perusahaan yang sedang bertumbuh yang belum memenuhi seluruh syarat Papan Utama.',
      mechanism: 'Continuous Auction (orderbook terbuka real-time)',
      floor: 'Batas bawah reguler Rp 50 | ARA/ARB simetris 20%–35%',
    },
    akselerasi: {
      title: 'Papan Akselerasi',
      badge: 'Skala Kecil / UMKM',
      desc: 'Wadah pencatatan perusahaan aset kecil/menengah dengan aturan batas kenaikan/penurunan harian yang lebih sempit.',
      mechanism: 'Continuous Auction (likuiditas bervariasi)',
      floor: 'Batas bawah reguler dapat mencapai Rp 1 | ARA/ARB ±10%',
    },
    fca: {
      title: 'Papan Pemantauan Khusus (Full Call Auction / FCA)',
      badge: 'Perhatian Tinggi (Notasi X)',
      desc: 'Berisi saham yang terkena kriteria pemantauan khusus BEI (likuiditas sangat rendah < Rp 51, ekuitas negatif, opini disclaimer, atau pasca suspensi).',
      mechanism: 'Periodic Call Auction (matching berkala di harga IEP)',
      floor: 'Harga bisa turun hingga Rp 1 | Rentang perubahan per sesi ±10% (atau Rp 1 untuk harga < Rp 10)',
    },
  };

  const active = data[board];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {(['utama', 'pengembangan', 'akselerasi', 'fca'] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setBoard(key)}
            className={`rounded-lg border px-2.5 py-2 text-xs font-semibold capitalize transition ${
              board === key
                ? key === 'fca'
                  ? 'border-rose-500 bg-rose-500/15 text-rose-300'
                  : 'border-[#E5B84B] bg-[#E5B84B]/15 text-[#E5B84B]'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300 hover:text-white'
            }`}
          >
            {key === 'fca' ? 'Pemantauan (FCA)' : `Papan ${key}`}
          </button>
        ))}
      </div>

      <div className="space-y-2 rounded-lg border border-[#1C2638] bg-[#070B12] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-white">{active.title}</h4>
          <span className="rounded-full bg-[#131C2E] px-2.5 py-0.5 text-[10px] font-semibold text-slate-200">
            {active.badge}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-slate-300">{active.desc}</p>
        <div className="grid grid-cols-1 gap-2 pt-1 text-[11px] sm:grid-cols-2">
          <div className="rounded bg-[#0D131F] p-2 text-slate-300">
            <span className="block text-[10px] text-slate-500">Mekanisme</span>
            {active.mechanism}
          </div>
          <div className="rounded bg-[#0D131F] p-2 text-slate-300">
            <span className="block text-[10px] text-slate-500">Batas Harga &amp; Fraksi</span>
            {active.floor}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeeDividenCalcWidget() {
  const [buyAmount, setBuyAmount] = useState<number>(10_000_000);
  const [gainPct, setGainPct] = useState<number>(2);
  const [divStep, setDivStep] = useState<number>(0);

  const buyFee = Math.round(buyAmount * 0.0015);
  const grossSell = Math.round(buyAmount * (1 + gainPct / 100));
  const sellFee = Math.round(grossSell * 0.0025); // 0.15% broker + 0.1% PPh final
  const netProfit = grossSell - buyAmount - buyFee - sellFee;

  const divDates = [
    {
      label: 'Cum Date',
      info: 'Hari terakhir wajib punya saham hingga market close agar tercatat menerima dividen.',
    },
    {
      label: 'Ex Date',
      info: 'Hari pertama pembeli baru tidak lagi mendapat dividen; harga pembukaan biasanya terkoreksi sepadan nilai dividen.',
    },
    {
      label: 'Recording Date',
      info: 'KSEI mengunci Daftar Pemegang Saham (DPS) resmi (T+2 setelah Cum Date).',
    },
    {
      label: 'Payment Date',
      info: 'Dana dividen tunai ditransfer langsung ke RDN investor.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-[11px] text-slate-400">
            Nilai Beli (Rp)
          </label>
          <input
            type="number"
            min={100000}
            step={500000}
            value={buyAmount}
            onChange={(e) =>
              setBuyAmount(Math.max(100000, Number(e.target.value) || 100000))
            }
            className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 font-mono text-xs text-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] text-slate-400">
            Target Kenaikan Harga ({gainPct}%)
          </label>
          <input
            type="range"
            min={-5}
            max={10}
            step={0.2}
            value={gainPct}
            onChange={(e) => setGainPct(Number(e.target.value))}
            className="mt-2 w-full accent-[#E5B84B]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 rounded-lg border border-[#1C2638] bg-[#070B12] p-3 font-mono text-xs sm:grid-cols-3">
        <div>
          <span className="block text-[10px] text-slate-400">Fee Beli (0.15%)</span>
          <span className="text-slate-200">{formatIDR(buyFee)}</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-400">
            Fee Jual+PPh (0.25%)
          </span>
          <span className="text-slate-200">{formatIDR(sellFee)}</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-400">Profit/Rugi Bersih</span>
          <span
            className={`font-bold ${
              netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {netProfit >= 0 ? '+' : ''}
            {formatIDR(netProfit)}
          </span>
        </div>
      </div>

      <div>
        <div className="mb-1.5 text-[11px] font-semibold text-slate-300">
          Klik Timeline Jadwal Dividen:
        </div>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {divDates.map((d, idx) => (
            <button
              key={d.label}
              type="button"
              onClick={() => setDivStep(idx)}
              className={`rounded border px-2 py-1.5 text-xs font-semibold transition ${
                divStep === idx
                  ? 'border-[#E5B84B] bg-[#E5B84B]/15 text-[#E5B84B]'
                  : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <p className="mt-2 rounded bg-[#070B12] p-2.5 text-xs text-slate-300">
          <strong className="text-white">{divDates[divStep].label}:</strong>{' '}
          {divDates[divStep].info}
        </p>
      </div>
    </div>
  );
}

export function FinancialReport10mWidget() {
  const [profile, setProfile] = useState<'healthy' | 'fragile'>('healthy');

  const metrics =
    profile === 'healthy'
      ? [
          { name: 'Pendapatan (Revenue)', val: '+14.2% YoY', ok: true, note: 'Penjualan inti bertumbuh stabil' },
          { name: 'Laba Bersih (Net Income)', val: '+16.8% YoY', ok: true, note: 'Margin keuntungan terjaga' },
          { name: 'Arus Kas Operasi (CFO)', val: '1.18x Laba Bersih', ok: true, note: 'Laba benar-benar masuk berupa uang tunai' },
          { name: 'Utang / Ekuitas (DER)', val: '0.45x (Konservatif)', ok: true, note: 'Beban bunga sangat ringan' },
        ]
      : [
          { name: 'Pendapatan (Revenue)', val: '-6.5% YoY', ok: false, note: 'Permintaan produk melambat' },
          { name: 'Laba Bersih (Net Income)', val: '+22.0% YoY', ok: false, note: 'Naik hanya karena jual tanah satu kali' },
          { name: 'Arus Kas Operasi (CFO)', val: 'Negatif (-Rp 120 M)', ok: false, note: 'Piutang macet, kas tidak masuk' },
          { name: 'Utang / Ekuitas (DER)', val: '2.60x (Agresif)', ok: false, note: 'Rentan jika suku bunga naik' },
        ];

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setProfile('healthy')}
          className={`flex-1 rounded-lg border py-2 text-xs font-bold transition ${
            profile === 'healthy'
              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
              : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400'
          }`}
        >
          Contoh Emiten Sehat
        </button>
        <button
          type="button"
          onClick={() => setProfile('fragile')}
          className={`flex-1 rounded-lg border py-2 text-xs font-bold transition ${
            profile === 'fragile'
              ? 'border-rose-500 bg-rose-500/15 text-rose-300'
              : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400'
          }`}
        >
          Contoh Laba Semu (Rapuh)
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {metrics.map((m) => (
          <div
            key={m.name}
            className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3"
          >
            <div className="text-[11px] text-slate-400">{m.name}</div>
            <div
              className={`mt-0.5 font-mono text-sm font-bold ${
                m.ok ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {m.val}
            </div>
            <div className="mt-1 text-[11px] text-slate-300">{m.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ValuationScreenerWidget() {
  const [selected, setSelected] = useState<'quality' | 'trap'>('quality');

  const isQuality = selected === 'quality';
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setSelected('quality')}
          className={`rounded-lg border px-3 py-2 text-xs font-bold transition ${
            isQuality
              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
              : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400'
          }`}
        >
          Emiten A: Murah Berkualitas
        </button>
        <button
          type="button"
          onClick={() => setSelected('trap')}
          className={`rounded-lg border px-3 py-2 text-xs font-bold transition ${
            !isQuality
              ? 'border-rose-500 bg-rose-500/15 text-rose-300'
              : 'border-[#1C2638] bg-[#0A0F1A] text-slate-400'
          }`}
        >
          Emiten B: Value Trap
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-4">
        <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-2.5">
          <span className="block text-[10px] text-slate-400">PER</span>
          <span className="text-sm font-bold text-white">
            {isQuality ? '11.5x' : '3.8x'}
          </span>
        </div>
        <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-2.5">
          <span className="block text-[10px] text-slate-400">PBV</span>
          <span className="text-sm font-bold text-white">
            {isQuality ? '1.6x' : '0.4x'}
          </span>
        </div>
        <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-2.5">
          <span className="block text-[10px] text-slate-400">ROE</span>
          <span
            className={`text-sm font-bold ${
              isQuality ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {isQuality ? '16.5%' : '2.1%'}
          </span>
        </div>
        <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-2.5">
          <span className="block text-[10px] text-slate-400">Div. Yield</span>
          <span className="text-sm font-bold text-[#E5B84B]">
            {isQuality ? '5.2%' : '0%'}
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-[#1C2638] bg-[#070B12] p-3 text-xs text-slate-300">
        {isQuality
          ? 'Kesimpulan: Valuasi di bawah rata-rata historis 5 tahunnya sementara ROE >15% dan dividen rutin—diskon wajar pada bisnis berkualitas.'
          : 'Kesimpulan: Meski PBV 0.4x tampak sangat murah, ROE 2.1% menunjukkan modal berputar sangat tidak efisien dan laba terus menyusut (Value Trap).'}
      </div>
    </div>
  );
}

export function MacroSectorMatrixWidget() {
  const [driver, setDriver] = useState<'rate-cut' | 'rate-hike' | 'idr-weak' | 'comm-up'>(
    'rate-cut',
  );

  const scenarios = {
    'rate-cut': {
      title: 'Suku Bunga BI-Rate / The Fed Turun',
      winners: ['Perbankan & Pembiayaan (BBRI, BMRI, ASII)', 'Properti & Konstruksi', 'Teknologi (GOTO)'],
      pressured: ['Emiten berpendapatan bunga deposito kas berlebih (margin bunga turun)'],
    },
    'rate-hike': {
      title: 'Suku Bunga Naik / Tetap Tinggi',
      winners: ['Bank besar dengan porsi dana murah CASA tinggi (BBCA)'],
      pressured: ['Properti (KPR melambat)', 'Perusahaan dengan utang berbunga (DER) tinggi'],
    },
    'idr-weak': {
      title: 'Kurs Rupiah Melemah terhadap USD',
      winners: ['Eksportir komoditas (batu bara, CPO, emas) berpendapatan USD'],
      pressured: ['Importir bahan baku USD & perusahaan berutang obligasi USD'],
    },
    'comm-up': {
      title: 'Harga Komoditas Global (Emas/Energi) Menguat',
      winners: ['Pertambangan emas, energi, & perkebunan'],
      pressured: ['Industri pengguna energi/bahan baku komoditas sebagai komponen biaya'],
    },
  };

  const current = scenarios[driver];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {[
          { id: 'rate-cut', label: 'Bunga Turun' },
          { id: 'rate-hike', label: 'Bunga Naik' },
          { id: 'idr-weak', label: 'Rupiah Melemah' },
          { id: 'comm-up', label: 'Komoditas Naik' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setDriver(btn.id as typeof driver)}
            className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
              driver === btn.id
                ? 'border-[#E5B84B] bg-[#E5B84B]/15 text-[#E5B84B]'
                : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3">
          <div className="text-[11px] font-bold text-emerald-400">
            Sektor Diuntungkan ({current.title})
          </div>
          <ul className="mt-1.5 space-y-1 text-xs text-slate-200">
            {current.winners.map((w) => (
              <li key={w}>• {w}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3">
          <div className="text-[11px] font-bold text-rose-400">
            Sektor Tertekan
          </div>
          <ul className="mt-1.5 space-y-1 text-xs text-slate-200">
            {current.pressured.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function CorpActionSimWidget() {
  const [ratio, setRatio] = useState<2 | 4 | 5>(4);
  const oldPrice = 8000;
  const oldLots = 10;
  const newPrice = oldPrice / ratio;
  const newLots = oldLots * ratio;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-300">
          Simulasi Stock Split (Modal Awal: 10 Lot @ Rp 8.000 = Rp 8.000.000)
        </span>
        <div className="flex gap-1.5">
          {([2, 4, 5] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRatio(r)}
              className={`rounded border px-2.5 py-1 font-mono text-xs font-bold ${
                ratio === r
                  ? 'border-[#E5B84B] bg-[#E5B84B] text-[#070B12]'
                  : 'border-[#1C2638] bg-[#0A0F1A] text-slate-300'
              }`}
            >
              1:{r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 rounded-lg border border-[#1C2638] bg-[#070B12] p-3 font-mono text-xs sm:grid-cols-3">
        <div>
          <span className="block text-[10px] text-slate-400">Harga Teoritis Baru</span>
          <span className="text-sm font-bold text-white">{formatIDR(newPrice)}</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-400">Jumlah Lot Baru</span>
          <span className="text-sm font-bold text-[#E5B84B]">{newLots} Lot</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-400">Total Nilai Aset</span>
          <span className="text-sm font-bold text-emerald-400">
            {formatIDR(newPrice * 100 * newLots)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 text-[11px] text-slate-400">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
        <span>
          Total nilai portofolio tetap sama persis; tujuan utama stock split adalah
          menurunkan harga per lot agar likuiditas ritel meningkat.
        </span>
      </div>
    </div>
  );
}
