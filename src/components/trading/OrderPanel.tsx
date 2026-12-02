'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Minus,
  Plus,
  ShieldAlert,
  Target,
} from 'lucide-react';
import { formatIDR, formatPercent, getIdxTickSize } from '@/lib/format';
import type { Instrument } from '@/lib/instruments';
import {
  SHARES_PER_LOT,
  type OrderSide,
  type Position,
} from './PaperTradingEngine';

interface OrderPanelProps {
  instrument: Instrument;
  currentPrice: number;
  cash: number;
  position: Position | null;
  onBuy: (params: {
    symbol: string;
    lots: number;
    price: number;
    stopLoss?: number | null;
    takeProfit?: number | null;
  }) => { ok: boolean; message: string };
  onSell: (params: {
    symbol: string;
    lots: number;
    price: number;
  }) => { ok: boolean; message: string };
  onFeedback: (msg: string, ok: boolean) => void;
}

export default function OrderPanel({
  instrument,
  currentPrice,
  cash,
  position,
  onBuy,
  onSell,
  onFeedback,
}: OrderPanelProps) {
  const [side, setSide] = useState<OrderSide>('BUY');
  const [lots, setLots] = useState<number>(1);
  const [stopLossInput, setStopLossInput] = useState<string>('');
  const [takeProfitInput, setTakeProfitInput] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const validPrice = currentPrice > 0 ? currentPrice : instrument.fallbackPrice;
  const maxBuyLots = Math.floor(cash / (validPrice * SHARES_PER_LOT));
  const ownedLots = position?.lots ?? 0;

  const orderTotal = Math.round(validPrice * SHARES_PER_LOT * lots);
  const totalShares = lots * SHARES_PER_LOT;

  const parsedSL = stopLossInput.trim() ? Number(stopLossInput) : null;
  const parsedTP = takeProfitInput.trim() ? Number(takeProfitInput) : null;

  const projectedPnl = useMemo(() => {
    if (side !== 'SELL' || !position || ownedLots <= 0) return null;
    const sellQty = Math.min(lots, ownedLots);
    const diff = (validPrice - position.avgPrice) * SHARES_PER_LOT * sellQty;
    const pct =
      position.avgPrice > 0
        ? ((validPrice - position.avgPrice) / position.avgPrice) * 100
        : 0;
    return { diff: Math.round(diff), pct };
  }, [side, position, ownedLots, lots, validPrice]);

  const snapIdxPrice = (raw: number) => {
    const tick = getIdxTickSize(raw);
    return Math.max(50, Math.round(raw / tick) * tick);
  };

  const applyQuickLots = (nextLots: number) => {
    setErrorMsg(null);
    setLots(Math.max(1, Math.floor(nextLots)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (side === 'BUY') {
      if (parsedSL !== null && (!Number.isFinite(parsedSL) || parsedSL <= 0)) {
        setErrorMsg('Angka Stop Loss tidak valid.');
        return;
      }
      if (parsedTP !== null && (!Number.isFinite(parsedTP) || parsedTP <= 0)) {
        setErrorMsg('Angka Take Profit tidak valid.');
        return;
      }

      const result = onBuy({
        symbol: instrument.code,
        lots,
        price: validPrice,
        stopLoss: parsedSL,
        takeProfit: parsedTP,
      });

      if (!result.ok) {
        setErrorMsg(result.message);
      }
      onFeedback(result.message, result.ok);
    } else {
      const result = onSell({
        symbol: instrument.code,
        lots,
        price: validPrice,
      });
      if (!result.ok) {
        setErrorMsg(result.message);
      }
      onFeedback(result.message, result.ok);
    }
  };

  return (
    <div className="flex flex-col rounded-xl border border-[#1C2638] bg-[#0D131F] shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1C2638] bg-[#0A0F1A] px-4 py-3">
        <div>
          <h3 className="text-sm font-bold text-white">Panel Order BEI</h3>
          <p className="text-[11px] text-slate-400">
            Standar IDX: 1 Lot = {SHARES_PER_LOT} lembar saham
          </p>
        </div>
        <span className="rounded-md border border-[#1C2638] bg-[#131C2E] px-2 py-1 font-mono text-xs font-semibold text-[#E5B84B]">
          {instrument.code}
        </span>
      </div>

      {/* Buy / Sell Tabs */}
      <div className="grid grid-cols-2 gap-1.5 border-b border-[#1C2638] p-3">
        <button
          type="button"
          onClick={() => {
            setSide('BUY');
            setErrorMsg(null);
          }}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold tracking-wide transition ${
            side === 'BUY'
              ? 'bg-emerald-500 text-[#070B12] shadow-sm'
              : 'bg-[#131C2E] text-slate-400 hover:text-white'
          }`}
        >
          <ArrowUpRight className="h-4 w-4" />
          BELI (BUY)
        </button>
        <button
          type="button"
          onClick={() => {
            setSide('SELL');
            setErrorMsg(null);
            if (ownedLots > 0 && lots > ownedLots) {
              setLots(ownedLots);
            }
          }}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold tracking-wide transition ${
            side === 'SELL'
              ? 'bg-rose-500 text-white shadow-sm'
              : 'bg-[#131C2E] text-slate-400 hover:text-white'
          }`}
        >
          <ArrowDownRight className="h-4 w-4" />
          JUAL (SELL)
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-4 p-4">
        {/* Current Price & Balance Row */}
        <div className="grid grid-cols-2 gap-2.5 rounded-lg border border-[#1C2638] bg-[#0A0F1A] p-3">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-slate-400">
              Harga Pasar
            </span>
            <span className="mt-0.5 block font-mono text-sm font-bold text-white">
              {formatIDR(validPrice)}
            </span>
          </div>
          <div className="text-right">
            <span className="block text-[10px] uppercase tracking-wider text-slate-400">
              {side === 'BUY' ? 'Kas Tersedia' : 'Lot Dimiliki'}
            </span>
            <span className="mt-0.5 block font-mono text-sm font-bold text-[#E5B84B]">
              {side === 'BUY' ? formatIDR(cash, true) : `${ownedLots} Lot`}
            </span>
          </div>
        </div>

        {/* Lot Stepper */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label htmlFor="order-lots" className="font-medium text-slate-300">
              Jumlah Lot
            </label>
            <span className="font-mono text-[11px] text-slate-400">
              = {totalShares.toLocaleString('id-ID')} lembar
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => applyQuickLots(lots - 1)}
              aria-label="Kurangi lot"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1C2638] bg-[#131C2E] text-slate-200 hover:border-slate-500"
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              id="order-lots"
              type="number"
              min={1}
              step={1}
              value={lots}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                setErrorMsg(null);
                setLots(Number.isFinite(val) && val > 0 ? val : 1);
              }}
              className="h-10 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-3 text-center font-mono text-sm font-bold text-white focus:border-[#E5B84B] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => applyQuickLots(lots + 1)}
              aria-label="Tambah lot"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1C2638] bg-[#131C2E] text-slate-200 hover:border-slate-500"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          {/* Quick Lot Presets */}
          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {side === 'BUY' ? (
              <>
                <button
                  type="button"
                  onClick={() => applyQuickLots(1)}
                  className="rounded border border-[#1C2638] bg-[#131C2E] py-1 font-mono text-[11px] text-slate-300 hover:border-slate-500"
                >
                  1 Lot
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickLots(5)}
                  className="rounded border border-[#1C2638] bg-[#131C2E] py-1 font-mono text-[11px] text-slate-300 hover:border-slate-500"
                >
                  5 Lot
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickLots(Math.max(1, Math.floor(maxBuyLots * 0.25)))}
                  className="rounded border border-[#1C2638] bg-[#131C2E] py-1 font-mono text-[11px] text-slate-300 hover:border-slate-500"
                >
                  25% Kas
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickLots(Math.max(1, maxBuyLots))}
                  className="rounded border border-[#1C2638] bg-[#131C2E] py-1 font-mono text-[11px] text-[#E5B84B] hover:border-[#E5B84B]/60"
                >
                  MAX
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => applyQuickLots(1)}
                  className="rounded border border-[#1C2638] bg-[#131C2E] py-1 font-mono text-[11px] text-slate-300 hover:border-slate-500"
                >
                  1 Lot
                </button>
                <button
                  type="button"
                  disabled={ownedLots < 1}
                  onClick={() => applyQuickLots(Math.max(1, Math.floor(ownedLots * 0.25)))}
                  className="rounded border border-[#1C2638] bg-[#131C2E] py-1 font-mono text-[11px] text-slate-300 hover:border-slate-500 disabled:opacity-40"
                >
                  25%
                </button>
                <button
                  type="button"
                  disabled={ownedLots < 1}
                  onClick={() => applyQuickLots(Math.max(1, Math.floor(ownedLots * 0.5)))}
                  className="rounded border border-[#1C2638] bg-[#131C2E] py-1 font-mono text-[11px] text-slate-300 hover:border-slate-500 disabled:opacity-40"
                >
                  50%
                </button>
                <button
                  type="button"
                  disabled={ownedLots < 1}
                  onClick={() => applyQuickLots(Math.max(1, ownedLots))}
                  className="rounded border border-[#1C2638] bg-[#131C2E] py-1 font-mono text-[11px] text-rose-300 hover:border-rose-500/60 disabled:opacity-40"
                >
                  100%
                </button>
              </>
            )}
          </div>
        </div>

        {/* SL / TP Inputs for BUY */}
        {side === 'BUY' && (
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <label
                  htmlFor="order-sl"
                  className="inline-flex items-center gap-1 font-medium text-rose-300"
                >
                  <ShieldAlert className="h-3 w-3" />
                  Stop Loss
                </label>
                <button
                  type="button"
                  onClick={() => setStopLossInput(String(snapIdxPrice(validPrice * 0.95)))}
                  className="font-mono text-[10px] text-slate-400 hover:text-rose-300"
                >
                  -5%
                </button>
              </div>
              <input
                id="order-sl"
                type="number"
                min={1}
                placeholder="Opsional (Rp)"
                value={stopLossInput}
                onChange={(e) => {
                  setErrorMsg(null);
                  setStopLossInput(e.target.value);
                }}
                className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-2.5 font-mono text-xs text-white placeholder:text-slate-600 focus:border-rose-500 focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <label
                  htmlFor="order-tp"
                  className="inline-flex items-center gap-1 font-medium text-emerald-300"
                >
                  <Target className="h-3 w-3" />
                  Take Profit
                </label>
                <button
                  type="button"
                  onClick={() => setTakeProfitInput(String(snapIdxPrice(validPrice * 1.08)))}
                  className="font-mono text-[10px] text-slate-400 hover:text-emerald-300"
                >
                  +8%
                </button>
              </div>
              <input
                id="order-tp"
                type="number"
                min={1}
                placeholder="Opsional (Rp)"
                value={takeProfitInput}
                onChange={(e) => {
                  setErrorMsg(null);
                  setTakeProfitInput(e.target.value);
                }}
                className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#070B12] px-2.5 font-mono text-xs text-white placeholder:text-slate-600 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Order Breakdown */}
        <div className="space-y-1.5 rounded-lg border border-[#1C2638] bg-[#0A0F1A] p-3 text-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span>Kalkulasi</span>
            <span className="font-mono text-slate-200">
              {formatIDR(validPrice)} × 100 × {lots}
            </span>
          </div>
          <div className="flex items-center justify-between font-semibold">
            <span className="text-slate-300">
              {side === 'BUY' ? 'Total Pembelian' : 'Estimasi Hasil Jual'}
            </span>
            <span className="font-mono text-sm text-white">{formatIDR(orderTotal)}</span>
          </div>
          {side === 'BUY' ? (
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Sisa Kas Setelah Order</span>
              <span
                className={`font-mono ${
                  cash - orderTotal < 0 ? 'text-rose-400' : 'text-slate-300'
                }`}
              >
                {formatIDR(cash - orderTotal)}
              </span>
            </div>
          ) : (
            projectedPnl && (
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>Estimasi Realized P&amp;L</span>
                <span
                  className={`font-mono font-semibold ${
                    projectedPnl.diff >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {projectedPnl.diff >= 0 ? '+' : ''}
                  {formatIDR(projectedPnl.diff)} ({formatPercent(projectedPnl.pct)})
                </span>
              </div>
            )
          )}
        </div>

        {errorMsg && (
          <div className="flex items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-300">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={
            (side === 'BUY' && orderTotal > cash) ||
            (side === 'SELL' && ownedLots <= 0)
          }
          className={`mt-auto w-full rounded-lg py-2.5 text-sm font-bold tracking-wide transition disabled:cursor-not-allowed disabled:opacity-45 ${
            side === 'BUY'
              ? 'bg-emerald-500 text-[#070B12] hover:bg-emerald-400'
              : 'bg-rose-500 text-white hover:bg-rose-400'
          }`}
        >
          {side === 'BUY'
            ? `Beli ${lots} Lot ${instrument.code}`
            : ownedLots > 0
              ? `Jual ${Math.min(lots, ownedLots)} Lot ${instrument.code}`
              : `Belum Ada Posisi ${instrument.code}`}
        </button>
      </form>
    </div>
  );
}
