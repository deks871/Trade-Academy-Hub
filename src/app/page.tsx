import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CandlestickChart,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import LandingShowcase from '@/components/landing/LandingShowcase';
import MarketTicker from '@/components/market/MarketTicker';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Kurikulum Saham IDX Terstruktur',
    desc: 'Materi dari nol khusus pemula pasar modal Indonesia: mekanisme lot, orderbook, ARA/ARB, candlestick, hingga manajemen risiko.',
    href: '/akademi',
    cta: 'Buka Akademi',
  },
  {
    icon: CandlestickChart,
    title: 'Paper Trading Real-Time',
    desc: 'Latihan beli dan jual saham blue chip BEI menggunakan grafik TradingView Lightweight Charts dan modal virtual Rp 100.000.000.',
    href: '/simulasi',
    cta: 'Mulai Simulasi',
  },
  {
    icon: Calculator,
    title: 'Kalkulator Risiko & ARA/ARB',
    desc: 'Hitung ukuran lot ideal berbasis risiko 1–2% per posisi serta proyeksi batas Auto Rejection BEI sebelum eksekusi order.',
    href: '/kalkulator',
    cta: 'Lihat Kalkulator',
  },
  {
    icon: ShieldCheck,
    title: 'Zero-Login & Local-First',
    desc: 'Tanpa form pendaftaran atau login gate. Progress belajar, portofolio, dan riwayat transaksi tersimpan otomatis di browser Anda.',
    href: '/simulasi',
    cta: 'Coba Sekarang',
  },
];

export default function HomePage() {
  return (
    <div>
      <MarketTicker />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-2xl border border-[#1C2638] bg-gradient-to-br from-[#0D131F] via-[#0A0F1A] to-[#070B12] p-6 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#E5B84B]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="relative max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/30 bg-[#E5B84B]/10 px-3 py-1 text-xs font-semibold text-[#E5B84B]">
              <Zap className="h-3.5 w-3.5" />
              Zero-Login • Data Pasar IDX Asli • Modal Demo Rp 100.000.000
            </span>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              Belajar &amp; Simulasi{' '}
              <span className="text-[#E5B84B]">Saham Indonesia</span> Seperti
              Terminal Profesional
            </h1>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              TradeAcademy memadukan kurikulum pasar modal Indonesia yang terstruktur,
              grafik candlestick interaktif berbasis data Bursa Efek Indonesia (BEI), dan
              mesin paper trading dengan satuan lot resmi serta proteksi Stop Loss &amp;
              Take Profit otomatis.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/simulasi"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E5B84B] px-5 py-3 text-sm font-bold text-[#070B12] shadow-lg transition hover:bg-[#f0c762]"
              >
                <CandlestickChart className="h-4 w-4" />
                Masuk Trading Arena
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/akademi"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1C2638] bg-[#131C2E] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                <BookOpen className="h-4 w-4 text-[#E5B84B]" />
                Jelajahi Kurikulum Pemula
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive Chart Preview + Blue Chip Watchlist */}
        <LandingShowcase />

        {/* 4 Platform Pillars */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E5B84B]">
              Fondasi Platform
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Dirancang Khusus untuk Trader &amp; Investor Pemula IDX
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-xl border border-[#1C2638] bg-[#0D131F] p-5"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1C2638] bg-[#131C2E] text-[#E5B84B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {item.desc}
                    </p>
                  </div>

                  <Link
                    href={item.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5B84B] hover:underline"
                  >
                    {item.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
