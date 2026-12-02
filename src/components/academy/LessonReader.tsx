'use client';

import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import {
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Briefcase,
  CandlestickChart,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Lightbulb,
  Menu,
  X,
} from 'lucide-react';
import {
  IDX_CURRICULUM,
  type CurriculumLesson,
  type CurriculumModule,
} from '@/data/curriculum';
import LessonQuiz from './LessonQuiz';
import LessonVisualWidget from './LessonVisualWidget';
import { useAcademyProgress } from './useAcademyProgress';

interface LessonReaderProps {
  module: CurriculumModule;
  lesson: CurriculumLesson;
  prevLesson: CurriculumLesson | null;
  nextLesson: CurriculumLesson | null;
}

export default function LessonReader({
  module,
  lesson,
  prevLesson,
  nextLesson,
}: LessonReaderProps) {
  const { completedIds, hydrated, toggleComplete, saveQuizResult } =
    useAcademyProgress();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [expandedModuleId, setExpandedModuleId] = useState<string>(module.id);

  const isDone = hydrated && completedIds.includes(lesson.id);
  const totalLessons = 20;
  const pct = Math.round((completedIds.length / totalLessons) * 100);

  const handleQuizComplete = useCallback(
    (correctCount: number, total: number) => {
      saveQuizResult(lesson.id, correctCount, total);
    },
    [lesson.id, saveQuizResult],
  );

  const renderSidebarContent = () => (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#1C2638] bg-[#0A0F1A] p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-300">Progress Kurikulum</span>
          <span className="font-mono font-bold text-[#E5B84B]">
            {hydrated ? `${completedIds.length}/${totalLessons}` : `0/${totalLessons}`}
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#070B12]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#E5B84B] to-emerald-400 transition-all"
            style={{ width: `${hydrated ? pct : 0}%` }}
          />
        </div>
      </div>

      <div className="space-y-2">
        {IDX_CURRICULUM.map((mod) => {
          const isOpen = expandedModuleId === mod.id;
          const modDone = mod.lessons.filter((l) => completedIds.includes(l.id)).length;

          return (
            <div
              key={mod.id}
              className="overflow-hidden rounded-xl border border-[#1C2638] bg-[#0A0F1A]"
            >
              <button
                type="button"
                onClick={() => setExpandedModuleId(isOpen ? '' : mod.id)}
                className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-[#131C2E]/60"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] font-bold text-[#E5B84B]">
                    {mod.badge} ({hydrated ? modDone : 0}/{mod.lessons.length})
                  </span>
                  <span className="block truncate text-xs font-semibold text-white">
                    {mod.title.replace(/^Modul \d+:\s*/, '')}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="divide-y divide-[#1C2638]/60 border-t border-[#1C2638]">
                  {mod.lessons.map((item) => {
                    const active = item.id === lesson.id;
                    const itemDone = hydrated && completedIds.includes(item.id);
                    return (
                      <Link
                        key={item.id}
                        href={`/akademi/${item.slug}`}
                        onClick={() => setMobileNavOpen(false)}
                        className={`flex items-start gap-2.5 px-3 py-2.5 text-xs transition ${
                          active
                            ? 'bg-[#131C2E] text-[#E5B84B] font-semibold'
                            : 'text-slate-300 hover:bg-[#131C2E]/50 hover:text-white'
                        }`}
                      >
                        {itemDone ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        ) : (
                          <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-600" />
                        )}
                        <span className="leading-snug">
                          {String(item.number).padStart(2, '0')}. {item.title}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Top Breadcrumb + Mobile Sidebar Trigger */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/akademi"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition hover:text-[#E5B84B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Daftar Kurikulum
        </Link>

        <button
          type="button"
          onClick={() => setMobileNavOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#1C2638] bg-[#0D131F] px-3 py-1.5 text-xs font-semibold text-slate-200 lg:hidden"
        >
          {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          Daftar Modul (20 Topik)
        </button>
      </div>

      {/* Mobile Collapsible Curriculum Drawer */}
      {mobileNavOpen && (
        <div className="mb-6 rounded-xl border border-[#1C2638] bg-[#0D131F] p-4 lg:hidden">
          {renderSidebarContent()}
        </div>
      )}

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
            {renderSidebarContent()}
          </div>
        </aside>

        {/* Main Lesson Content */}
        <article className="space-y-6 lg:col-span-8">
          {/* Header Card */}
          <header className="rounded-2xl border border-[#1C2638] bg-[#0D131F] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[#E5B84B]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#E5B84B]">
                  {module.badge} • Topik {String(lesson.number).padStart(2, '0')}/20
                </span>
                <span className="rounded bg-[#131C2E] px-2.5 py-0.5 text-[11px] text-slate-300">
                  {lesson.level}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  {lesson.duration}
                </span>
              </div>

              <button
                type="button"
                onClick={() => toggleComplete(lesson.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  isDone
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-[#1C2638] bg-[#131C2E] text-slate-200 hover:border-[#E5B84B]'
                }`}
              >
                {isDone ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Selesai ✓
                  </>
                ) : (
                  <>
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    Tandai Selesai
                  </>
                )}
              </button>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              {lesson.title}
            </h1>

            {/* Ringkasan Inti */}
            <div className="mt-5 rounded-xl border border-[#E5B84B]/30 bg-[#E5B84B]/5 p-4">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5B84B]">
                <Lightbulb className="h-3.5 w-3.5" />
                Ringkasan Inti
              </div>
              <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                {lesson.summary}
              </p>
            </div>
          </header>

          {/* Penjelasan Praktis */}
          <div className="space-y-5 rounded-2xl border border-[#1C2638] bg-[#0D131F] p-5 sm:p-7">
            {lesson.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-lg font-bold text-white">{sec.heading}</h2>

                {sec.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-slate-300"
                  >
                    {p}
                  </p>
                ))}

                {sec.bullets && (
                  <ul className="space-y-2 rounded-xl border border-[#1C2638] bg-[#0A0F1A] p-4">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5B84B]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.callout && (
                  <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-3.5 text-xs leading-relaxed text-sky-100 sm:text-sm">
                    <strong className="mr-1 text-sky-300">Catatan Praktis:</strong>
                    {sec.callout}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Widget Visual Interaktif */}
          <LessonVisualWidget
            type={lesson.widgetType}
            title={lesson.widgetTitle}
            arenaSymbol={lesson.arenaSymbol}
          />

          {/* Studi Kasus Nyata di BEI */}
          <section className="rounded-2xl border border-[#1C2638] bg-[#0D131F] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Briefcase className="h-4 w-4" />
                Studi Kasus Nyata di BEI
              </div>
              <span className="rounded-md border border-[#1C2638] bg-[#131C2E] px-2.5 py-0.5 font-mono text-xs font-bold text-[#E5B84B]">
                Emiten Referensi: {lesson.caseStudy.ticker}
              </span>
            </div>

            <h3 className="mt-2.5 text-base font-bold text-white">
              {lesson.caseStudy.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {lesson.caseStudy.scenario}
            </p>
            <div className="mt-3 rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-3 text-xs leading-relaxed text-emerald-200">
              <strong>Pelajaran Kunci:</strong> {lesson.caseStudy.takeaway}
            </div>
          </section>

          {/* Tips Menghindari Kesalahan Pemula */}
          <section className="rounded-2xl border border-[#1C2638] bg-[#0D131F] p-5 sm:p-6">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
              <AlertOctagon className="h-4 w-4" />
              Tips Menghindari Kesalahan Pemula
            </div>
            <ul className="space-y-2">
              {lesson.beginnerMistakes.map((mistake) => (
                <li
                  key={mistake}
                  className="flex items-start gap-2.5 rounded-lg border border-[#1C2638] bg-[#0A0F1A] p-3 text-xs leading-relaxed text-slate-200 sm:text-sm"
                >
                  <span className="mt-0.5 font-mono font-bold text-rose-400">✕</span>
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Kuis Pemahaman */}
          <LessonQuiz
            key={lesson.id}
            questions={lesson.quiz}
            onCompleteQuiz={handleQuizComplete}
          />

          {/* Contextual Trading Arena CTA + Prev/Next Navigation */}
          <div className="space-y-4 rounded-2xl border border-[#1C2638] bg-[#0D131F] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C2638] pb-4">
              <div>
                <h3 className="text-sm font-bold text-white">
                  Siap Menguji Pemahaman Secara Langsung?
                </h3>
                <p className="text-xs text-slate-400">
                  Buka grafik live {lesson.arenaSymbol} dan berlatih order dengan modal
                  demo Rp 100.000.000.
                </p>
              </div>
              <Link
                href={`/simulasi?symbol=${lesson.arenaSymbol}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E5B84B] px-4 py-2.5 text-xs font-bold text-[#070B12] transition hover:bg-[#f0c762]"
              >
                <CandlestickChart className="h-4 w-4" />
                Praktekkan di Trading Arena ({lesson.arenaSymbol})
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {prevLesson ? (
                <Link
                  href={`/akademi/${prevLesson.slug}`}
                  className="flex items-center gap-3 rounded-xl border border-[#1C2638] bg-[#0A0F1A] p-3 text-left transition hover:border-slate-500"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0 text-slate-400" />
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                      Sebelumnya
                    </span>
                    <span className="block truncate text-xs font-semibold text-white">
                      {String(prevLesson.number).padStart(2, '0')}. {prevLesson.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextLesson ? (
                <Link
                  href={`/akademi/${nextLesson.slug}`}
                  className="flex items-center justify-end gap-3 rounded-xl border border-[#1C2638] bg-[#0A0F1A] p-3 text-right transition hover:border-[#E5B84B]/50"
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider text-[#E5B84B]">
                      Selanjutnya
                    </span>
                    <span className="block truncate text-xs font-semibold text-white">
                      {String(nextLesson.number).padStart(2, '0')}. {nextLesson.title}
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#E5B84B]" />
                </Link>
              ) : (
                <Link
                  href="/simulasi"
                  className="flex items-center justify-end gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-right transition hover:bg-emerald-500/20"
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider text-emerald-400">
                      Kurikulum Tamat!
                    </span>
                    <span className="block truncate text-xs font-semibold text-white">
                      Lanjut ke Tantangan Trading Arena →
                    </span>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
