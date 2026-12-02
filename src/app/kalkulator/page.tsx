import TradingCalculatorSuite from '@/components/calculator/TradingCalculatorSuite';

export const metadata = {
  title: 'Kalkulator Trader Saham BEI — TradeAcademy',
  description:
    'Kalkulator interaktif Position Sizing 1%–2%, proyeksi ARA/ARB & fraksi harga BEI, serta Average Down/Up dan Net Profit setelah fee sekuritas.',
};

export default function KalkulatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <TradingCalculatorSuite />
    </div>
  );
}
