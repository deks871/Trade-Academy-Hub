export type InstrumentCategory = 'idx-stock' | 'idx-index' | 'global';
export type CurrencyCode = 'IDR' | 'PTS' | 'USD';
export type Timeframe = '1D' | '1W' | '1M' | '3M' | '1Y';

export interface Instrument {
  code: string;
  yahooSymbol: string;
  name: string;
  sector: string;
  category: InstrumentCategory;
  currency: CurrencyCode;
  tradable: boolean;
  fallbackPrice: number;
}

export const IDX_STOCKS: Instrument[] = [
  {
    code: 'BBCA',
    yahooSymbol: 'BBCA.JK',
    name: 'Bank Central Asia Tbk.',
    sector: 'Perbankan',
    category: 'idx-stock',
    currency: 'IDR',
    tradable: true,
    fallbackPrice: 9450,
  },
  {
    code: 'BBRI',
    yahooSymbol: 'BBRI.JK',
    name: 'Bank Rakyat Indonesia Tbk.',
    sector: 'Perbankan',
    category: 'idx-stock',
    currency: 'IDR',
    tradable: true,
    fallbackPrice: 4650,
  },
  {
    code: 'BMRI',
    yahooSymbol: 'BMRI.JK',
    name: 'Bank Mandiri Tbk.',
    sector: 'Perbankan',
    category: 'idx-stock',
    currency: 'IDR',
    tradable: true,
    fallbackPrice: 5825,
  },
  {
    code: 'TLKM',
    yahooSymbol: 'TLKM.JK',
    name: 'Telkom Indonesia Tbk.',
    sector: 'Telekomunikasi',
    category: 'idx-stock',
    currency: 'IDR',
    tradable: true,
    fallbackPrice: 2890,
  },
  {
    code: 'ASII',
    yahooSymbol: 'ASII.JK',
    name: 'Astra International Tbk.',
    sector: 'Otomotif & Konglomerasi',
    category: 'idx-stock',
    currency: 'IDR',
    tradable: true,
    fallbackPrice: 4920,
  },
  {
    code: 'GOTO',
    yahooSymbol: 'GOTO.JK',
    name: 'GoTo Gojek Tokopedia Tbk.',
    sector: 'Teknologi',
    category: 'idx-stock',
    currency: 'IDR',
    tradable: true,
    fallbackPrice: 74,
  },
];

export const IDX_INDEX: Instrument = {
  code: 'IHSG',
  yahooSymbol: '^JKSE',
  name: 'Indeks Harga Saham Gabungan',
  sector: 'Indeks Utama BEI',
  category: 'idx-index',
  currency: 'PTS',
  tradable: false,
  fallbackPrice: 7245.5,
};

export const GLOBAL_BENCHMARKS: Instrument[] = [
  {
    code: 'BTC',
    yahooSymbol: 'BTC-USD',
    name: 'Bitcoin (Global USD)',
    sector: 'Aset Kripto Global',
    category: 'global',
    currency: 'USD',
    tradable: false,
    fallbackPrice: 96420,
  },
  {
    code: 'GOLD',
    yahooSymbol: 'GC=F',
    name: 'Emas Berjangka (COMEX USD)',
    sector: 'Komoditas Global',
    category: 'global',
    currency: 'USD',
    tradable: false,
    fallbackPrice: 2685.4,
  },
];

export const ALL_INSTRUMENTS: Instrument[] = [
  IDX_INDEX,
  ...IDX_STOCKS,
  ...GLOBAL_BENCHMARKS,
];

export const TIMEFRAMES: { key: Timeframe; label: string; desc: string }[] = [
  { key: '1D', label: '1D', desc: 'Intraday' },
  { key: '1W', label: '1W', desc: '5 Hari' },
  { key: '1M', label: '1M', desc: '1 Bulan' },
  { key: '3M', label: '3M', desc: '3 Bulan' },
  { key: '1Y', label: '1Y', desc: '1 Tahun' },
];

export function getInstrument(codeOrYahoo: string): Instrument | undefined {
  const normalized = codeOrYahoo.trim().toUpperCase();
  return ALL_INSTRUMENTS.find(
    (item) =>
      item.code.toUpperCase() === normalized ||
      item.yahooSymbol.toUpperCase() === normalized,
  );
}
