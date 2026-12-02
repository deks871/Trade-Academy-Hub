export type LessonLevel =
  | 'Pemula'
  | 'Pemula–Menengah'
  | 'Menengah'
  | 'Wajib Dikuasai'
  | 'Lanjutan';

export type VisualWidgetType =
  | 'bei-ecosystem'
  | 'tick-lot-calc'
  | 'board-fca'
  | 'fee-dividen-calc'
  | 'candlestick-anatomy'
  | 'orderbook-fake-wall'
  | 'sr-trendline'
  | 'ma-volume-sim'
  | 'financial-report-10m'
  | 'valuation-screener'
  | 'macro-sector-matrix'
  | 'corp-action-sim'
  | 'position-sizing-sim'
  | 'rr-ratio-sim'
  | 'psychology-bias'
  | 'trading-plan-template'
  | 'style-matcher'
  | 'bow-vs-breakout'
  | 'gorengan-detector'
  | 'pre-buy-checklist';

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface CaseStudy {
  title: string;
  ticker: string;
  scenario: string;
  takeaway: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CurriculumLesson {
  id: string;
  slug: string;
  number: number;
  title: string;
  duration: string;
  level: LessonLevel;
  summary: string;
  sections: LessonSection[];
  caseStudy: CaseStudy;
  beginnerMistakes: string[];
  widgetType: VisualWidgetType;
  widgetTitle: string;
  quiz: QuizQuestion[];
  arenaSymbol: 'BBCA' | 'BBRI' | 'BMRI' | 'TLKM' | 'ASII' | 'GOTO';
}

export interface CurriculumModule {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  badge: string;
  levelTag: string;
  lessons: CurriculumLesson[];
}
