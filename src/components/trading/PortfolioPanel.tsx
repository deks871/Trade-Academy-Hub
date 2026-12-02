'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  Check,
  Edit3,
  History,
  ShieldAlert,
  Target,
  X,
} from 'lucide-react';
import { formatIDR, formatPercent, formatSignedIDR } from '@/lib/format';
import {
  SHARES_PER_LOT,
  type Position,
  type TradeHistoryItem,
} from './PaperTradingEngine';

interface PortfolioPanelProps {
  positions: Record<string, Position>;
  history: TradeHistoryItem[];
  priceMap: Record<string, number>;
  activeSymbol: string;
  onSelectSymbol: (symbol: string) => void;
  onQuickClose: (symbol: string, lots: number, price: number) => void;
  onUpdateSlTp: (params: {
    symbol: string;
    currentPrice: number;
    stopLoss: number | null;
    takeProfit: number | null;
  }) => { ok: boolean; message: string };
  onFeedback: (msg: string, ok: boolean) => void;
}

export default function PortfolioPanel({
  positions,
  history,
  priceMap,
  activeSymbol,
  onSelectSymbol,
  onQuickClose,
  onUpdateSlTp,
  onFeedback,
}: PortfolioPanelProps) {
  const [tab, setTab] = useState<'positions' | 'history'>('positions');
  const [editingSymbol, setEditingSymbol] = useState<string | null>(null);
  const [editSL, setEditSL] = useState<string>('');
  const [editTP, setEditTP] = useState<string>('');

  const positionList = Object.values(positions);

  const startEdit = (pos: Position) => {
    setEditingSymbol(pos.symbol);
    setEditSL(pos.stopLoss != null ? String(pos.stopLoss) : '');
    setEditTP(pos.takeProfit != null ? String(pos.takeProfit) : '');
  };

  const saveEdit = (pos: Position) => {
    const currentPrice = priceMap[pos.symbol] ?? pos.avgPrice;
    const stopLoss = editSL.trim() ? Number(editSL) : null;
    const takeProfit = editTP.trim() ? Number(editTP) : null;

    const result = onUpdateSlTp({
      symbol: pos.symbol,
      currentPrice,
      stopLoss,
      takeProfit,
    });
    onFeedback(result.message, result.ok);
    if (result.ok) {
      setEditingSymbol(null);
    }
  };

  return (
    <div className="rounded-xl border border-[#1C2638] bg-[#0D131F] shadow-xl overflow-hidden">
      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C2638] bg-[#0A0F1A] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('positions')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tab === 'positions'
                ? 'bg-[#E5B84B] text-[#070B12]'
                : 'bg-[#131C2E] text-slate-300 hover:text-white'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            Portofolio Aktif ({positionList.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tab === 'history'
                ? 'bg-[#E5B84B] text-[#070B12]'
                : 'bg-[#131C2E] text-slate-300 hover:text-white'
            }`}
          >
            <History className="h-3.5 w-3.5" />
            Riwayat Transaksi ({history.length})
          </button>
        </div>

        <span className="text-[11px] text-slate-400">
          Klik emiten untuk membuka grafik &amp; mengatur SL/TP
        </span>
      </div>

      {tab === 'positions' ? (
        positionList.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-slate-400">
            Belum ada saham di portofolio aktif. Gunakan{' '}
            <strong className="text-slate-200">Panel Order BEI</strong> untuk membeli lot
            saham pertama Anda.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-xs">
              <thead className="border-b border-[#1C2638] bg-[#080C15] text-[11px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-4 py-2.5">Emiten</th>
                  <th className="px-3 py-2.5 text-right">Lot (Lbr)</th>
                  <th className="px-3 py-2.5 text-right">Avg Beli</th>
                  <th className="px-3 py-2.5 text-right">Harga Pasar</th>
                  <th className="px-3 py-2.5 text-right">Nilai Pasar</th>
                  <th className="px-3 py-2.5 text-right">Floating P&amp;L</th>
                  <th className="px-3 py-2.5">Target SL / TP</th>
                  <th className="px-4 py-2.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C2638]/70">
                {positionList.map((pos) => {
                  const markPrice = priceMap[pos.symbol] ?? pos.avgPrice;
                  const marketVal = Math.round(markPrice * SHARES_PER_LOT * pos.lots);
                  const costVal = Math.round(pos.avgPrice * SHARES_PER_LOT * pos.lots);
                  const pnl = marketVal - costVal;
                  const pnlPct = costVal > 0 ? (pnl / costVal) * 100 : 0;
                  const isEditing = editingSymbol === pos.symbol;
                  const isSelected = activeSymbol === pos.symbol;

                  return (
                    <tr
                      key={pos.symbol}
                      className={`transition hover:bg-[#131C2E]/60 ${
                        isSelected ? 'bg-[#131C2E]/40' : ''
                      }`}
                    >
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => onSelectSymbol(pos.symbol)}
                          className="font-mono text-sm font-bold text-[#E5B84B] hover:underline"
                        >
                          {pos.symbol}
                        </button>
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-slate-200">
                        {pos.lots}{' '}
                        <span className="text-[10px] text-slate-400">
                          ({(pos.lots * SHARES_PER_LOT).toLocaleString('id-ID')})
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-slate-300">
                        {formatIDR(pos.avgPrice)}
                      </td>
                      <td className="px-3 py-3 text-right font-mono font-semibold text-white">
                        {formatIDR(markPrice)}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-slate-200">
                        {formatIDR(marketVal)}
                      </td>
                      <td
                        className={`px-3 py-3 text-right font-mono font-semibold ${
                          pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        <div>{formatSignedIDR(pnl)}</div>
                        <div className="text-[10px]">{formatPercent(pnlPct)}</div>
                      </td>
                      <td className="px-3 py-3">
                        {isEditing ? (
                          <div className="flex flex-wrap items-center gap-1.5">
                            <input
                              type="number"
                              placeholder="SL"
                              value={editSL}
                              onChange={(e) => setEditSL(e.target.value)}
                              className="w-20 rounded border border-[#1C2638] bg-[#070B12] px-1.5 py-1 font-mono text-[11px] text-rose-300 focus:border-rose-500 focus:outline-none"
                            />
                            <input
                              type="number"
                              placeholder="TP"
                              value={editTP}
                              onChange={(e) => setEditTP(e.target.value)}
                              className="w-20 rounded border border-[#1C2638] bg-[#070B12] px-1.5 py-1 font-mono text-[11px] text-emerald-300 focus:border-emerald-500 focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => saveEdit(pos)}
                              aria-label="Simpan SL/TP"
                              className="rounded bg-emerald-500/20 p-1 text-emerald-400 hover:bg-emerald-500/30"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingSymbol(null)}
                              aria-label="Batal edit SL/TP"
                              className="rounded bg-slate-700/40 p-1 text-slate-300 hover:bg-slate-700"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 font-mono text-[11px]">
                            <span className="inline-flex items-center gap-0.5 text-rose-300">
                              <ShieldAlert className="h-3 w-3" />
                              {pos.stopLoss != null ? formatIDR(pos.stopLoss) : '—'}
                            </span>
                            <span className="text-slate-600">/</span>
                            <span className="inline-flex items-center gap-0.5 text-emerald-300">
                              <Target className="h-3 w-3" />
                              {pos.takeProfit != null ? formatIDR(pos.takeProfit) : '—'}
                            </span>
                            <button
                              type="button"
                              onClick={() => startEdit(pos)}
                              aria-label={`Ubah SL/TP ${pos.symbol}`}
                              className="rounded p-1 text-slate-400 hover:bg-[#1C2638] hover:text-white"
                            >
                              <Edit3 className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onQuickClose(pos.symbol, pos.lots, markPrice)}
                          className="rounded-md border border-rose-500/40 bg-rose-500/15 px-2.5 py-1 text-[11px] font-semibold text-rose-300 transition hover:bg-rose-500 hover:text-white"
                        >
                          Tutup Semua
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )
      ) : history.length === 0 ? (
        <div className="px-6 py-10 text-center text-sm text-slate-400">
          Belum ada riwayat transaksi. Semua eksekusi BELI, JUAL, Stop Loss, dan Take
          Profit tercatat otomatis di sini.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-[#1C2638] bg-[#080C15] text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-2.5">Waktu</th>
                <th className="px-3 py-2.5">Emiten</th>
                <th className="px-3 py-2.5">Tipe</th>
                <th className="px-3 py-2.5 text-right">Lot</th>
                <th className="px-3 py-2.5 text-right">Harga</th>
                <th className="px-3 py-2.5 text-right">Total Nilai</th>
                <th className="px-4 py-2.5 text-right">Realized P&amp;L</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C2638]/70">
              {history.map((item) => (
                <tr key={item.id} className="hover:bg-[#131C2E]/40">
                  <td className="px-4 py-2.5 font-mono text-[11px] text-slate-400">
                    {new Date(item.timestamp).toLocaleString('id-ID', {
                      timeZone: 'Asia/Jakarta',
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="px-3 py-2.5 font-mono font-bold text-white">
                    {item.symbol}
                  </td>
                  <td className="px-3 py-2.5">
                    <span
                      className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                        item.side === 'BUY'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : item.reason === 'STOP_LOSS'
                            ? 'bg-rose-500/20 text-rose-300'
                            : item.reason === 'TAKE_PROFIT'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-rose-500/15 text-rose-400'
                      }`}
                    >
                      {item.side === 'BUY'
                        ? 'BELI'
                        : item.reason === 'STOP_LOSS'
                          ? 'AUTO SL'
                          : item.reason === 'TAKE_PROFIT'
                            ? 'AUTO TP'
                            : 'JUAL'}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono text-slate-200">
                    {item.lots}
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono text-slate-300">
                    {formatIDR(item.price)}
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono text-slate-200">
                    {formatIDR(item.totalValue)}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono">
                    {item.side === 'SELL' && item.realizedPnl != null ? (
                      <span
                        className={
                          item.realizedPnl >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }
                      >
                        {formatSignedIDR(item.realizedPnl)} (
                        {formatPercent(item.realizedPnlPct ?? 0)})
                      </span>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
