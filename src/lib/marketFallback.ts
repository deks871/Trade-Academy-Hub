import type { CandlePoint } from './indicators';
import type { CurrencyCode, Instrument, Timeframe } from './instruments';
import { getIdxTickSize } from './format';

export type DataSourceStatus = 'live' | 'fallback';

export interface MarketQuote {
  code: string;
  yahooSymbol: string;
  name: string;
  currency: CurrencyCode;
  price: number;
  prevClose: number;
  change: number;
  changePct: number;
  open: number;
  high: number;
  low: number;
  volume: number;
  source: DataSourceStatus;
  updatedAt: string;
}

export interface MarketChartPayload {
  symbol: string;
  yahooSymbol: string;
  timeframe: Timeframe;
  currency: CurrencyCode;
  source: DataSourceStatus;
  isIntraday: boolean;
  candles: CandlePoint[];
  quote: MarketQuote;
  fetchedAt: string;
}

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createRng(seed: number): () => number {
  let state = seed || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function roundToMarketPrecision(value: number, instrument: Instrument): number {
  if (instrument.currency === 'IDR') {
    const tick = getIdxTickSize(value);
    return Math.max(50, Math.round(value / tick) * tick);
  }
  return Number(value.toFixed(2));
}

function getTimeframeSpec(tf: Timeframe): { count: number; stepSeconds: number; volatility: number; isIntraday: boolean } {
  switch (tf) {
    case '1D':
      return { count: 48, stepSeconds: 300, volatility: 0.0045, isIntraday: true };
    case '1W':
      return { count: 40, stepSeconds: 1800, volatility: 0.0085, isIntraday: true };
    case '1M':
      return { count: 22, stepSeconds: 86400, volatility: 0.016, isIntraday: false };
    case '3M':
      return { count: 65, stepSeconds: 86400, volatility: 0.018, isIntraday: false };
    case '1Y':
      return { count: 240, stepSeconds: 86400, volatility: 0.02, isIntraday: false };
  }
}

export function generateFallbackChart(
  instrument: Instrument,
  tf: Timeframe,
): MarketChartPayload {
  const spec = getTimeframeSpec(tf);
  const rng = createRng(hashSeed(`${instrument.yahooSymbol}:${tf}`));

  // Anchor to a deterministic recent market timestamp rounded to stepSeconds
  const nowSec = Math.floor(Date.now() / 1000);
  const endAligned = Math.floor(nowSec / spec.stepSeconds) * spec.stepSeconds;
  const startTime = endAligned - (spec.count - 1) * spec.stepSeconds;

  const basePrice = instrument.fallbackPrice;
  const rawCloses: number[] = [];
  let cursor = basePrice * (0.94 + rng() * 0.08);

  for (let i = 0; i < spec.count; i++) {
    const drift = (basePrice - cursor) * 0.06;
    const shock = (rng() - 0.49) * 2 * spec.volatility * cursor;
    cursor = Math.max(basePrice * 0.65, cursor + drift + shock);
    rawCloses.push(cursor);
  }

  // Smoothly anchor final close near fallbackPrice
  const scaleFactor = basePrice / rawCloses[rawCloses.length - 1];
  const candles: CandlePoint[] = [];

  for (let i = 0; i < spec.count; i++) {
    const time = startTime + i * spec.stepSeconds;
    const close = roundToMarketPrecision(rawCloses[i] * scaleFactor, instrument);
    const prevClose = i === 0 ? close * (0.992 + rng() * 0.016) : candles[i - 1].close;
    const open = roundToMarketPrecision(
      prevClose * (1 + (rng() - 0.5) * spec.volatility * 0.35),
      instrument,
    );
    const spread = Math.max(
      instrument.currency === 'IDR' ? getIdxTickSize(close) : close * 0.002,
      Math.abs(close - open) + close * spec.volatility * (0.3 + rng() * 0.8),
    );
    const high = roundToMarketPrecision(Math.max(open, close) + spread * rng(), instrument);
    const low = roundToMarketPrecision(
      Math.max(1, Math.min(open, close) - spread * rng()),
      instrument,
    );

    const baseVol =
      instrument.code === 'GOTO'
        ? 450_000_000
        : instrument.category === 'idx-stock'
          ? 38_000_000
          : instrument.category === 'idx-index'
            ? 12_000_000_000
            : 250_000;
    const volume = Math.round(
      (baseVol / (spec.isIntraday ? 12 : 1)) * (0.55 + rng() * 1.15),
    );

    candles.push({
      time,
      open,
      high: Math.max(high, open, close),
      low: Math.min(low, open, close),
      close,
      volume,
    });
  }

  const last = candles[candles.length - 1];
  const prev = candles.length > 1 ? candles[candles.length - 2] : last;
  const change = Number((last.close - prev.close).toFixed(2));
  const changePct = prev.close > 0 ? Number(((change / prev.close) * 100).toFixed(2)) : 0;
  const nowIso = new Date().toISOString();

  return {
    symbol: instrument.code,
    yahooSymbol: instrument.yahooSymbol,
    timeframe: tf,
    currency: instrument.currency,
    source: 'fallback',
    isIntraday: spec.isIntraday,
    candles,
    quote: {
      code: instrument.code,
      yahooSymbol: instrument.yahooSymbol,
      name: instrument.name,
      currency: instrument.currency,
      price: last.close,
      prevClose: prev.close,
      change,
      changePct,
      open: last.open,
      high: last.high,
      low: last.low,
      volume: last.volume,
      source: 'fallback',
      updatedAt: nowIso,
    },
    fetchedAt: nowIso,
  };
}

export function generateFallbackQuote(instrument: Instrument): MarketQuote {
  return generateFallbackChart(instrument, '1M').quote;
}
