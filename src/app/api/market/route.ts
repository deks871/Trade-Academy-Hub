import { NextRequest, NextResponse } from 'next/server';
import type { CandlePoint } from '@/lib/indicators';
import {
  ALL_INSTRUMENTS,
  getInstrument,
  type Instrument,
  type Timeframe,
} from '@/lib/instruments';
import {
  generateFallbackChart,
  generateFallbackQuote,
  type MarketChartPayload,
  type MarketQuote,
} from '@/lib/marketFallback';

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

interface YahooChartResult {
  meta?: {
    symbol?: string;
    regularMarketPrice?: number;
    chartPreviousClose?: number;
    previousClose?: number;
  };
  timestamp?: number[];
  indicators?: {
    quote?: Array<{
      open?: Array<number | null>;
      high?: Array<number | null>;
      low?: Array<number | null>;
      close?: Array<number | null>;
      volume?: Array<number | null>;
    }>;
  };
}

interface YahooChartResponse {
  chart?: {
    result?: YahooChartResult[] | null;
    error?: unknown;
  };
}

const VALID_TIMEFRAMES: Timeframe[] = ['1D', '1W', '1M', '3M', '1Y'];
const TIMEFRAME_MAP: Record<Timeframe, { interval: string; range: string; ttlMs: number; isIntraday: boolean }> = {
  '1D': { interval: '5m', range: '1d', ttlMs: 30_000, isIntraday: true },
  '1W': { interval: '30m', range: '5d', ttlMs: 60_000, isIntraday: true },
  '1M': { interval: '1d', range: '1mo', ttlMs: 60_000, isIntraday: false },
  '3M': { interval: '1d', range: '3mo', ttlMs: 60_000, isIntraday: false },
  '1Y': { interval: '1d', range: '1y', ttlMs: 60_000, isIntraday: false },
};

const QUOTES_TTL_MS = 30_000;

const chartCache = new Map<string, CacheEntry<MarketChartPayload>>();
const quotesCache = new Map<string, CacheEntry<{ quotes: Record<string, MarketQuote>; source: 'live' | 'partial' | 'fallback'; fetchedAt: string }>>();

function parseYahooCandles(result: YahooChartResult): CandlePoint[] {
  const timestamps = result.timestamp ?? [];
  const quoteSeries = result.indicators?.quote?.[0];
  if (!quoteSeries || timestamps.length === 0) return [];

  const opens = quoteSeries.open ?? [];
  const highs = quoteSeries.high ?? [];
  const lows = quoteSeries.low ?? [];
  const closes = quoteSeries.close ?? [];
  const volumes = quoteSeries.volume ?? [];

  const byTime = new Map<number, CandlePoint>();

  for (let i = 0; i < timestamps.length; i++) {
    const time = timestamps[i];
    const open = opens[i];
    const high = highs[i];
    const low = lows[i];
    const close = closes[i];
    const volume = volumes[i];

    if (
      typeof time !== 'number' ||
      !Number.isFinite(time) ||
      typeof open !== 'number' ||
      !Number.isFinite(open) ||
      open <= 0 ||
      typeof high !== 'number' ||
      !Number.isFinite(high) ||
      high <= 0 ||
      typeof low !== 'number' ||
      !Number.isFinite(low) ||
      low <= 0 ||
      typeof close !== 'number' ||
      !Number.isFinite(close) ||
      close <= 0
    ) {
      continue;
    }

    const safeHigh = Math.max(high, open, close);
    const safeLow = Math.min(low, open, close);
    const safeVol = typeof volume === 'number' && Number.isFinite(volume) && volume >= 0 ? volume : 0;

    byTime.set(Math.floor(time), {
      time: Math.floor(time),
      open: Number(open.toFixed(2)),
      high: Number(safeHigh.toFixed(2)),
      low: Number(safeLow.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume: Math.round(safeVol),
    });
  }

  return Array.from(byTime.values()).sort((a, b) => a.time - b.time);
}

async function fetchYahooChartRaw(
  yahooSymbol: string,
  interval: string,
  range: string,
): Promise<YahooChartResult | null> {
  const encoded = encodeURIComponent(yahooSymbol);
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encoded}?interval=${interval}&range=${range}&includePrePost=false`;

  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Accept: 'application/json',
    },
    cache: 'no-store',
    signal: AbortSignal.timeout(7000),
  });

  if (!response.ok) {
    return null;
  }

  const json = (await response.json()) as YahooChartResponse;
  const result = json.chart?.result?.[0];
  if (!result || json.chart?.error) {
    return null;
  }
  return result;
}

async function fetchLiveChart(
  instrument: Instrument,
  tf: Timeframe,
): Promise<MarketChartPayload> {
  const cacheKey = `${instrument.yahooSymbol}:${tf}`;
  const cached = chartCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const spec = TIMEFRAME_MAP[tf];
  let result: YahooChartResult | null = null;
  let candles: CandlePoint[] = [];

  try {
    result = await fetchYahooChartRaw(instrument.yahooSymbol, spec.interval, spec.range);
    if (result) {
      candles = parseYahooCandles(result);
    }

    // IDX 1D intraday returns empty outside trading hours or on holidays; fallback to last active session via 15m/5d
    if (tf === '1D' && candles.length < 2) {
      const sessionResult = await fetchYahooChartRaw(instrument.yahooSymbol, '15m', '5d');
      if (sessionResult) {
        const sessionCandles = parseYahooCandles(sessionResult);
        if (sessionCandles.length >= 2) {
          result = sessionResult;
          candles = sessionCandles.slice(-40);
        }
      }
    }
  } catch {
    result = null;
    candles = [];
  }

  if (!result || candles.length === 0) {
    const fallback = generateFallbackChart(instrument, tf);
    chartCache.set(cacheKey, {
      data: fallback,
      expiresAt: Date.now() + 15_000,
    });
    return fallback;
  }

  const latest = candles[candles.length - 1];
  const prevCandle = candles.length > 1 ? candles[candles.length - 2] : latest;
  const metaPrice = result.meta?.regularMarketPrice;
  const price =
    typeof metaPrice === 'number' && Number.isFinite(metaPrice) && metaPrice > 0
      ? Number(metaPrice.toFixed(2))
      : latest.close;

  const metaPrevClose = result.meta?.chartPreviousClose ?? result.meta?.previousClose;
  const prevClose =
    tf === '1D' && typeof metaPrevClose === 'number' && Number.isFinite(metaPrevClose) && metaPrevClose > 0
      ? Number(metaPrevClose.toFixed(2))
      : prevCandle.close;

  const change = Number((price - prevClose).toFixed(2));
  const changePct = prevClose > 0 ? Number(((change / prevClose) * 100).toFixed(2)) : 0;
  const nowIso = new Date().toISOString();

  const payload: MarketChartPayload = {
    symbol: instrument.code,
    yahooSymbol: instrument.yahooSymbol,
    timeframe: tf,
    currency: instrument.currency,
    source: 'live',
    isIntraday: spec.isIntraday,
    candles,
    quote: {
      code: instrument.code,
      yahooSymbol: instrument.yahooSymbol,
      name: instrument.name,
      currency: instrument.currency,
      price,
      prevClose,
      change,
      changePct,
      open: latest.open,
      high: latest.high,
      low: latest.low,
      volume: latest.volume,
      source: 'live',
      updatedAt: nowIso,
    },
    fetchedAt: nowIso,
  };

  chartCache.set(cacheKey, {
    data: payload,
    expiresAt: Date.now() + spec.ttlMs,
  });

  return payload;
}

async function fetchSingleQuote(instrument: Instrument): Promise<MarketQuote> {
  try {
    const result = await fetchYahooChartRaw(instrument.yahooSymbol, '1d', '5d');
    if (!result) {
      return generateFallbackQuote(instrument);
    }

    const candles = parseYahooCandles(result);
    const latest = candles[candles.length - 1];
    const prevCandle = candles.length > 1 ? candles[candles.length - 2] : latest;

    const metaPrice = result.meta?.regularMarketPrice;
    const price =
      typeof metaPrice === 'number' && Number.isFinite(metaPrice) && metaPrice > 0
        ? Number(metaPrice.toFixed(2))
        : latest?.close ?? instrument.fallbackPrice;

    const prevClose =
      prevCandle?.close && prevCandle.close > 0
        ? prevCandle.close
        : typeof result.meta?.chartPreviousClose === 'number' && result.meta.chartPreviousClose > 0
          ? Number(result.meta.chartPreviousClose.toFixed(2))
          : price;

    const change = Number((price - prevClose).toFixed(2));
    const changePct = prevClose > 0 ? Number(((change / prevClose) * 100).toFixed(2)) : 0;

    return {
      code: instrument.code,
      yahooSymbol: instrument.yahooSymbol,
      name: instrument.name,
      currency: instrument.currency,
      price,
      prevClose,
      change,
      changePct,
      open: latest?.open ?? price,
      high: latest?.high ?? price,
      low: latest?.low ?? price,
      volume: latest?.volume ?? 0,
      source: 'live',
      updatedAt: new Date().toISOString(),
    };
  } catch {
    return generateFallbackQuote(instrument);
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('mode');

  if (mode === 'quotes') {
    const cacheKey = 'all-quotes';
    const cached = quotesCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return NextResponse.json(cached.data);
    }

    const settled = await Promise.allSettled(
      ALL_INSTRUMENTS.map((instrument) => fetchSingleQuote(instrument)),
    );

    const quotes: Record<string, MarketQuote> = {};
    let liveCount = 0;

    settled.forEach((entry, index) => {
      const inst = ALL_INSTRUMENTS[index];
      const quote =
        entry.status === 'fulfilled'
          ? entry.value
          : generateFallbackQuote(inst);
      if (quote.source === 'live') {
        liveCount += 1;
      }
      quotes[inst.code] = quote;
    });

    const source: 'live' | 'partial' | 'fallback' =
      liveCount === ALL_INSTRUMENTS.length
        ? 'live'
        : liveCount > 0
          ? 'partial'
          : 'fallback';

    const payload = {
      quotes,
      source,
      fetchedAt: new Date().toISOString(),
    };

    quotesCache.set(cacheKey, {
      data: payload,
      expiresAt: Date.now() + (source === 'fallback' ? 15_000 : QUOTES_TTL_MS),
    });

    return NextResponse.json(payload);
  }

  const symbolParam = searchParams.get('symbol') ?? 'BBCA';
  const tfParam = (searchParams.get('tf') ?? '1M').toUpperCase() as Timeframe;
  const instrument = getInstrument(symbolParam);

  if (!instrument) {
    return NextResponse.json(
      {
        error: `Instrumen "${symbolParam}" tidak terdaftar di daftar pasar TradeAcademy.`,
      },
      { status: 400 },
    );
  }

  const tf: Timeframe = VALID_TIMEFRAMES.includes(tfParam) ? tfParam : '1M';
  const payload = await fetchLiveChart(instrument, tf);

  return NextResponse.json(payload);
}
