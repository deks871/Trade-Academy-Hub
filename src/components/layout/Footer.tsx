import Link from 'next/link';
import { CandlestickChart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#1C2638] bg-[#070B12] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <CandlestickChart className="h-5 w-5 text-[#E5B84B]" />
          <div>
            <p className="text-sm font-bold text-white">TradeAcademy Hub</p>
            <p className="text-xs text-slate-400">
              Edukasi &amp; Paper Trading Saham Indonesia (BEI/IDX) — Zero-Login,
              Local-First.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
          <Link href="/" className="hover:text-white">
            Beranda
          </Link>
          <Link href="/akademi" className="hover:text-white">
            Akademi
          </Link>
          <Link href="/simulasi" className="hover:text-white">
            Simulasi
          </Link>
          <Link href="/kalkulator" className="hover:text-white">
            Kalkulator
          </Link>
          <span className="text-slate-600">|</span>
          <span className="text-[11px] text-slate-500">
            Data pasar untuk edukasi &amp; simulasi. Bukan saran investasi.
          </span>
        </div>
      </div>
    </footer>
  );
}
