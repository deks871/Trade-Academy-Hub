'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CandlestickSeries,
  ColorType,
  CrosshairMode,
  HistogramSeries,
  LineSeries,
  LineStyle,
  createChart,
  type IChartApi,
  type IPriceLine,
  type ISeriesApi,
  type UTCTimestamp,
} from 'lightweight-charts';
import {
  Activity,
  RefreshCw,
  TrendingDown,
  TrendingUp,
  Wifi,
  WifiOff,
} from 'lucide-react';
import {
  formatPercent,
  formatPrice,
  formatTimestampWIB,
  formatVolume,
} from '@/lib/format';
import { calculateSMA, type CandlePoint } from '@/lib/indicators';
import {
  IDX_STOCKS,
  TIMEFRAMES,
  getInstrument,
  type Instrument,
  type Timeframe,
} from '@/lib/instruments';
import type { MarketChartPayload, MarketQuote } from '@/lib/marketFallback';
import type { Position } from './PaperTradingEngine';

interface TradingChartProps {
  symbol: string;
  onSymbolChange?: (symbol: string) => void;
  timeframe: Timeframe;
  onTimeframeChange?: (tf: Timeframe) => void;
  allowedInstruments?: Instrument[];
  height?: number;
  activePosition?: Position | null;
  onPriceUpdate?: (quote: MarketQuote) => void;
  compact?: boolean;
}

interface HudBar {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  ma7?: number;
  ma20?: number;
}

export default function TradingChart({
  symbol,
  onSymbolChange,
  timeframe,
  onTimeframeChange,
  allowedInstruments = IDX_STOCKS,
  height = 420,
  activePosition = null,
  onPriceUpdate,
  compact = false,
}: TradingChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const ma7SeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const ma20SeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const priceLinesRef = useRef<IPriceLine[]>([]);

  const [payload, setPayload] = useState<MarketChartPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [showMA7, setShowMA7] = useState<boolean>(true);
  const [showMA20, setShowMA20] = useState<boolean>(true);
  const [hoverBar, setHoverBar] = useState<HudBar | null>(null);

  const instrument = useMemo(
    () => getInstrument(symbol) ?? allowedInstruments[0] ?? IDX_STOCKS[0],
    [symbol, allowedInstruments],
  );

  const onPriceUpdateRef = useRef(onPriceUpdate);
  useEffect(() => {
    onPriceUpdateRef.current = onPriceUpdate;
  }, [onPriceUpdate]);

  const fetchChartPayload = useCallback(async () => {
    try {
      const res = await fetch(
        `/api/market?symbol=${encodeURIComponent(instrument.code)}&tf=${encodeURIComponent(timeframe)}`,
        { cache: 'no-store' },
      );
      if (!res.ok) throw new Error('HTTP error');
      const data = (await res.json()) as MarketChartPayload;
      setPayload(data);
      if (data.quote && onPriceUpdateRef.current) {
        onPriceUpdateRef.current(data.quote);
      }
    } catch {
      // Keep existing payload if refresh fails transiently
    } finally {
      setLoading(false);
    }
  }, [instrument.code, timeframe]);

  const loadChartData = useCallback(() => {
    setLoading(true);
    void fetchChartPayload();
  }, [fetchChartPayload]);

  useEffect(() => {
    let active = true;
    const sync = async () => {
      if (!active) return;
      await fetchChartPayload();
    };
    void sync();
    const timer = window.setInterval(() => {
      void sync();
    }, 30_000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [fetchChartPayload]);

  const ma7Map = useMemo(() => {
    if (!payload) return new Map<number, number>();
    return new Map(calculateSMA(payload.candles, 7).map((p) => [p.time, p.value]));
  }, [payload]);

  const ma20Map = useMemo(() => {
    if (!payload) return new Map<number, number>();
    return new Map(calculateSMA(payload.candles, 20).map((p) => [p.time, p.value]));
  }, [payload]);

  const candleByTime = useMemo(() => {
    if (!payload) return new Map<number, CandlePoint>();
    return new Map(payload.candles.map((c) => [c.time, c]));
  }, [payload]);

  // Initialize lightweight-charts instance once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const chart = createChart(container, {
      width: container.clientWidth,
      height,
      layout: {
        background: { type: ColorType.Solid, color: '#0A0F1A' },
        textColor: '#94A3B8',
        fontFamily: 'var(--font-mono), ui-monospace, monospace',
        fontSize: 11,
      },
      grid: {
        vertLines: { color: 'rgba(148, 163, 184, 0.07)' },
        horzLines: { color: 'rgba(148, 163, 184, 0.07)' },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: {
          color: 'rgba(229, 184, 75, 0.45)',
          labelBackgroundColor: '#1E293B',
        },
        horzLine: {
          color: 'rgba(229, 184, 75, 0.45)',
          labelBackgroundColor: '#1E293B',
        },
      },
      rightPriceScale: {
        borderColor: '#1E293B',
        scaleMargins: { top: 0.08, bottom: 0.22 },
      },
      timeScale: {
        borderColor: '#1E293B',
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: {
        mouseWheel: true,
        pressedMouseMove: true,
        horzTouchDrag: true,
        vertTouchDrag: false,
      },
      handleScale: {
        axisPressedMouseMove: true,
        mouseWheel: true,
        pinch: true,
      },
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#10B981',
      downColor: '#EF4444',
      borderVisible: false,
      wickUpColor: '#10B981',
      wickDownColor: '#EF4444',
    });

    const volumeSeries = chart.addSeries(HistogramSeries, {
      priceFormat: { type: 'volume' },
      priceScaleId: 'volume',
    });

    chart.priceScale('volume').applyOptions({
      scaleMargins: { top: 0.82, bottom: 0 },
    });

    const ma7Series = chart.addSeries(LineSeries, {
      color: '#F59E0B',
      lineWidth: 2,
      priceLineVisible: false,
      lastValueVisible: false,
      title: 'MA7',
    });

    const ma20Series = chart.addSeries(LineSeries, {
      color: '#38BDF8',
      lineWidth: 2,
      priceLineVisible: false,
      lastValueVisible: false,
      title: 'MA20',
    });

    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;
    volumeSeriesRef.current = volumeSeries;
    ma7SeriesRef.current = ma7Series;
    ma20SeriesRef.current = ma20Series;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = Math.floor(entry.contentRect.width);
        if (width > 0) {
          chart.applyOptions({ width });
        }
      }
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      chart.remove();
      chartRef.current = null;
      candleSeriesRef.current = null;
      volumeSeriesRef.current = null;
      ma7SeriesRef.current = null;
      ma20SeriesRef.current = null;
      priceLinesRef.current = [];
    };
  }, [height]);

  // Crosshair HUD subscription
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    const handler = (param: { time?: unknown }) => {
      if (typeof param.time !== 'number') {
        setHoverBar(null);
        return;
      }
      const bar = candleByTime.get(param.time);
      if (!bar) {
        setHoverBar(null);
        return;
      }
      setHoverBar({
        ...bar,
        ma7: ma7Map.get(bar.time),
        ma20: ma20Map.get(bar.time),
      });
    };

    chart.subscribeCrosshairMove(handler);
    return () => {
      chart.unsubscribeCrosshairMove(handler);
    };
  }, [candleByTime, ma7Map, ma20Map]);

  // Push series data whenever payload or MA visibility changes
  useEffect(() => {
    const chart = chartRef.current;
    const candleSeries = candleSeriesRef.current;
    const volumeSeries = volumeSeriesRef.current;
    const ma7Series = ma7SeriesRef.current;
    const ma20Series = ma20SeriesRef.current;

    if (!chart || !candleSeries || !volumeSeries || !ma7Series || !ma20Series || !payload) {
      return;
    }

    const candles = payload.candles;

    candleSeries.setData(
      candles.map((c) => ({
        time: c.time as UTCTimestamp,
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      })),
    );

    volumeSeries.setData(
      candles.map((c) => ({
        time: c.time as UTCTimestamp,
        value: c.volume,
        color:
          c.close >= c.open
            ? 'rgba(16, 185, 129, 0.32)'
            : 'rgba(239, 68, 68, 0.32)',
      })),
    );

    ma7Series.applyOptions({ visible: showMA7 });
    ma7Series.setData(
      calculateSMA(candles, 7).map((p) => ({
        time: p.time as UTCTimestamp,
        value: p.value,
      })),
    );

    ma20Series.applyOptions({ visible: showMA20 });
    ma20Series.setData(
      calculateSMA(candles, 20).map((p) => ({
        time: p.time as UTCTimestamp,
        value: p.value,
      })),
    );

    chart.applyOptions({
      timeScale: {
        timeVisible: payload.isIntraday,
      },
    });

    chart.timeScale().fitContent();
  }, [payload, showMA7, showMA20]);

  // Render active position Avg Entry / SL / TP lines
  useEffect(() => {
    const candleSeries = candleSeriesRef.current;
    if (!candleSeries) return;

    for (const line of priceLinesRef.current) {
      candleSeries.removePriceLine(line);
    }
    priceLinesRef.current = [];

    if (!activePosition || activePosition.symbol !== instrument.code) {
      return;
    }

    priceLinesRef.current.push(
      candleSeries.createPriceLine({
        price: activePosition.avgPrice,
        color: '#E5B84B',
        lineWidth: 1,
        lineStyle: LineStyle.Dashed,
        axisLabelVisible: true,
        title: `AVG (${activePosition.lots} lot)`,
      }),
    );

    if (activePosition.stopLoss != null) {
      priceLinesRef.current.push(
        candleSeries.createPriceLine({
          price: activePosition.stopLoss,
          color: '#EF4444',
          lineWidth: 1,
          lineStyle: LineStyle.Dotted,
          axisLabelVisible: true,
          title: 'SL',
        }),
      );
    }

    if (activePosition.takeProfit != null) {
      priceLinesRef.current.push(
        candleSeries.createPriceLine({
          price: activePosition.takeProfit,
          color: '#10B981',
          lineWidth: 1,
          lineStyle: LineStyle.Dotted,
          axisLabelVisible: true,
          title: 'TP',
        }),
      );
    }
  }, [activePosition, instrument.code, payload]);

  const latestCandle = payload?.candles[payload.candles.length - 1];
  const displayBar: HudBar | null =
    hoverBar ??
    (latestCandle
      ? {
          ...latestCandle,
          ma7: ma7Map.get(latestCandle.time),
          ma20: ma20Map.get(latestCandle.time),
        }
      : null);

  const quote = payload?.quote;
  const isUp = (quote?.change ?? 0) >= 0;

  return (
    <div className="rounded-xl border border-[#1C2638] bg-[#0D131F] shadow-xl overflow-hidden">
      {/* Instrument & Status Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C2638] bg-[#0A0F1A] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {allowedInstruments.map((item) => {
            const selected = item.code === instrument.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => onSymbolChange?.(item.code)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold tracking-wide transition ${
                  selected
                    ? 'bg-[#E5B84B] text-[#070B12] shadow-sm'
                    : 'bg-[#131C2E] text-slate-300 hover:bg-[#1C2638] hover:text-white'
                }`}
              >
                {item.code}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {payload?.source === 'live' ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
              <Wifi className="h-3 w-3" />
              Live Market Data
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300">
              <WifiOff className="h-3 w-3" />
              Delayed/Offline Mode
            </span>
          )}

          <button
            type="button"
            onClick={() => void loadChartData()}
            disabled={loading}
            aria-label="Muat ulang data grafik"
            className="inline-flex items-center justify-center rounded-lg border border-[#1C2638] bg-[#131C2E] p-1.5 text-slate-300 transition hover:border-slate-600 hover:text-white disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Price Header + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C2638] px-4 py-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="text-base font-bold text-white sm:text-lg">
              {instrument.code}
            </h2>
            <span className="truncate text-xs text-slate-400">{instrument.name}</span>
            <span className="rounded bg-[#131C2E] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              {instrument.currency}
            </span>
          </div>

          <div className="mt-1 flex flex-wrap items-baseline gap-2.5 font-mono">
            <span className="text-xl font-bold text-white sm:text-2xl">
              {quote ? formatPrice(quote.price, instrument.currency) : '—'}
            </span>
            {quote && (
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold sm:text-sm ${
                  isUp ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {isUp ? (
                  <TrendingUp className="h-3.5 w-3.5" />
                ) : (
                  <TrendingDown className="h-3.5 w-3.5" />
                )}
                {quote.change >= 0 ? '+' : ''}
                {formatPrice(quote.change, instrument.currency)} ({formatPercent(quote.changePct)})
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* MA Toggles */}
          {!compact && (
            <div className="flex items-center gap-1 rounded-lg border border-[#1C2638] bg-[#0A0F1A] p-1">
              <button
                type="button"
                onClick={() => setShowMA7((v) => !v)}
                className={`rounded px-2 py-1 font-mono text-[11px] font-semibold transition ${
                  showMA7
                    ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                MA7
              </button>
              <button
                type="button"
                onClick={() => setShowMA20((v) => !v)}
                className={`rounded px-2 py-1 font-mono text-[11px] font-semibold transition ${
                  showMA20
                    ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/40'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                MA20
              </button>
            </div>
          )}

          {/* Timeframe Selector */}
          <div className="flex items-center gap-1 rounded-lg border border-[#1C2638] bg-[#0A0F1A] p-1">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf.key}
                type="button"
                onClick={() => onTimeframeChange?.(tf.key)}
                className={`rounded px-2 py-1 font-mono text-[11px] font-semibold transition ${
                  timeframe === tf.key
                    ? 'bg-[#1C2638] text-[#E5B84B]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Crosshair OHLCV HUD Strip */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-[#1C2638]/70 bg-[#080C15] px-4 py-1.5 font-mono text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1 text-slate-300">
          <Activity className="h-3 w-3 text-[#E5B84B]" />
          {displayBar
            ? formatTimestampWIB(displayBar.time, payload?.isIntraday ?? false)
            : 'Memuat...'}
        </span>
        <span>
          O:{' '}
          <strong className="text-slate-200">
            {displayBar ? formatPrice(displayBar.open, instrument.currency) : '—'}
          </strong>
        </span>
        <span>
          H:{' '}
          <strong className="text-emerald-400">
            {displayBar ? formatPrice(displayBar.high, instrument.currency) : '—'}
          </strong>
        </span>
        <span>
          L:{' '}
          <strong className="text-rose-400">
            {displayBar ? formatPrice(displayBar.low, instrument.currency) : '—'}
          </strong>
        </span>
        <span>
          C:{' '}
          <strong className="text-white">
            {displayBar ? formatPrice(displayBar.close, instrument.currency) : '—'}
          </strong>
        </span>
        <span>
          Vol:{' '}
          <strong className="text-slate-200">
            {displayBar ? formatVolume(displayBar.volume) : '—'}
          </strong>
        </span>
        {showMA7 && displayBar?.ma7 != null && (
          <span className="text-amber-300">
            MA7: {formatPrice(displayBar.ma7, instrument.currency)}
          </span>
        )}
        {showMA20 && displayBar?.ma20 != null && (
          <span className="text-sky-300">
            MA20: {formatPrice(displayBar.ma20, instrument.currency)}
          </span>
        )}
      </div>

      {/* Chart Canvas Container */}
      <div className="relative w-full bg-[#0A0F1A]">
        <div ref={containerRef} className="w-full" style={{ height }} />
        {!payload && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0A0F1A]/80 backdrop-blur-[1px]">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <RefreshCw className="h-4 w-4 animate-spin text-[#E5B84B]" />
              Mengambil data pasar {instrument.code}...
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
