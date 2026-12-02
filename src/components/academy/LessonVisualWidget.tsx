'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import type { VisualWidgetType } from '@/data/curriculumTypes';
import {
  BeiEcosystemWidget,
  BoardFcaWidget,
  CorpActionSimWidget,
  FeeDividenCalcWidget,
  FinancialReport10mWidget,
  MacroSectorMatrixWidget,
  TickLotCalcWidget,
  ValuationScreenerWidget,
} from './AcademyCoreSimulators';
import {
  BowVsBreakoutWidget,
  CandlestickAnatomyWidget,
  GorenganDetectorWidget,
  MaVolumeSimWidget,
  OrderbookFakeWallWidget,
  PositionSizingSimWidget,
  PreBuyChecklistWidget,
  PsychologyBiasWidget,
  RrRatioSimWidget,
  SrTrendlineWidget,
  StyleMatcherWidget,
  TradingPlanTemplateWidget,
} from './AcademyChartSimulators';

interface LessonVisualWidgetProps {
  type: VisualWidgetType;
  title: string;
  arenaSymbol: string;
}

export default function LessonVisualWidget({
  type,
  title,
  arenaSymbol,
}: LessonVisualWidgetProps) {
  const renderWidget = () => {
    switch (type) {
      case 'bei-ecosystem':
        return <BeiEcosystemWidget />;
      case 'tick-lot-calc':
        return <TickLotCalcWidget />;
      case 'board-fca':
        return <BoardFcaWidget />;
      case 'fee-dividen-calc':
        return <FeeDividenCalcWidget />;
      case 'candlestick-anatomy':
        return <CandlestickAnatomyWidget />;
      case 'orderbook-fake-wall':
        return <OrderbookFakeWallWidget />;
      case 'sr-trendline':
        return <SrTrendlineWidget />;
      case 'ma-volume-sim':
        return <MaVolumeSimWidget />;
      case 'financial-report-10m':
        return <FinancialReport10mWidget />;
      case 'valuation-screener':
        return <ValuationScreenerWidget />;
      case 'macro-sector-matrix':
        return <MacroSectorMatrixWidget />;
      case 'corp-action-sim':
        return <CorpActionSimWidget />;
      case 'position-sizing-sim':
        return <PositionSizingSimWidget />;
      case 'rr-ratio-sim':
        return <RrRatioSimWidget />;
      case 'psychology-bias':
        return <PsychologyBiasWidget />;
      case 'trading-plan-template':
        return <TradingPlanTemplateWidget />;
      case 'style-matcher':
        return <StyleMatcherWidget />;
      case 'bow-vs-breakout':
        return <BowVsBreakoutWidget />;
      case 'gorengan-detector':
        return <GorenganDetectorWidget />;
      case 'pre-buy-checklist':
        return <PreBuyChecklistWidget arenaSymbol={arenaSymbol} />;
    }
  };

  return (
    <div className="rounded-xl border border-[#1C2638] bg-[#0D131F] p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-2 border-b border-[#1C2638] pb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E5B84B]/15 text-[#E5B84B]">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#E5B84B]">
            Widget Visual Interaktif
          </span>
          <h3 className="text-sm font-bold text-white">{title}</h3>
        </div>
      </div>

      {renderWidget()}
    </div>
  );
}
