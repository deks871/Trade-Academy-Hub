import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import { PaperTradingProvider } from '@/components/trading/PaperTradingContext';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TradeAcademy — Terminal Edukasi & Simulasi Saham Indonesia',
  description:
    'Pelajari trading saham Bursa Efek Indonesia (BEI) dari nol dengan data pasar asli, grafik candlestick interaktif, dan paper trading Rp 100 juta tanpa wajib login.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#070B12] text-slate-100">
        <PaperTradingProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </PaperTradingProvider>
      </body>
    </html>
  );
}
