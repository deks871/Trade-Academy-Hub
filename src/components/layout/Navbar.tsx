'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Calculator,
  CandlestickChart,
  LayoutDashboard,
  Menu,
  Wallet,
  X,
} from 'lucide-react';
import { formatIDR } from '@/lib/format';
import { usePaperTrading } from '@/components/trading/PaperTradingContext';

const NAV_ITEMS = [
  { href: '/', label: 'Beranda', icon: LayoutDashboard },
  { href: '/akademi', label: 'Akademi', icon: BookOpen },
  { href: '/simulasi', label: 'Simulasi', icon: CandlestickChart },
  { href: '/kalkulator', label: 'Kalkulator', icon: Calculator },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { account, isHydrated } = usePaperTrading();

  return (
    <header className="sticky top-0 z-40 border-b border-[#1C2638] bg-[#070B12]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 shrink-0"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5B84B]/40 bg-[#0D131F]">
            <CandlestickChart className="h-5 w-5 text-[#E5B84B]" />
          </span>
          <div>
            <span className="block text-sm font-bold tracking-tight text-white sm:text-base">
              Trade<span className="text-[#E5B84B]">Academy</span>
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-400">
              IDX Terminal
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-[#131C2E] text-[#E5B84B] ring-1 ring-[#1C2638]'
                    : 'text-slate-300 hover:bg-[#0D131F] hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Balance Pill & Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/simulasi"
            className="hidden items-center gap-2 rounded-lg border border-[#1C2638] bg-[#0D131F] px-3 py-1.5 text-xs transition hover:border-[#E5B84B]/50 sm:inline-flex"
            title="Saldo Kas Demo Tersimpan Lokal (Zero-Login)"
          >
            <Wallet className="h-3.5 w-3.5 text-[#E5B84B]" />
            <span className="text-slate-400">Kas Demo:</span>
            <span className="font-mono font-bold text-white">
              {isHydrated ? formatIDR(account.cash, true) : 'Rp 100 Jt'}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1C2638] bg-[#0D131F] text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1C2638] bg-[#0A0F1A] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi Mobile">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-[#131C2E] text-[#E5B84B]'
                      : 'text-slate-300 hover:bg-[#0D131F] hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 flex items-center justify-between rounded-lg border border-[#1C2638] bg-[#0D131F] px-3 py-2 text-xs">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Wallet className="h-3.5 w-3.5 text-[#E5B84B]" />
              Kas Virtual
            </span>
            <span className="font-mono font-bold text-white">
              {isHydrated ? formatIDR(account.cash) : 'Rp 100.000.000'}
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
