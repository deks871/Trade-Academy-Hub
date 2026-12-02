import AcademyCatalog from '@/components/academy/AcademyCatalog';

export const metadata = {
  title: 'Akademi Saham Pemula — TradeAcademy',
  description:
    'Kurikulum terstruktur pasar modal Indonesia (BEI): mekanisme lot, orderbook, ARA/ARB, analisis teknikal, fundamental, dan manajemen risiko.',
};

export default function AkademiPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <AcademyCatalog />
    </div>
  );
}
