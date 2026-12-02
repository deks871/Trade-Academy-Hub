'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  PlayCircle,
  RotateCcw,
  Search,
} from 'lucide-react';
import { IDX_CURRICULUM, getAllLessonsFlat } from '@/data/curriculum';
import { useAcademyProgress } from './useAcademyProgress';

export default function AcademyCatalog() {
  const { completedIds, quizScores, hydrated, toggleComplete, resetProgress } =
    useAcademyProgress();
  const [selectedModFilter, setSelectedModFilter] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  const allLessons = useMemo(() => getAllLessonsFlat(), []);
  const totalLessons = allLessons.length;
  const completionPct =
    totalLessons > 0 ? Math.round((completedIds.length / totalLessons) * 100) : 0;

  const nextLesson = useMemo(() => {
    const firstIncomplete = allLessons.find((l) => !completedIds.includes(l.id));
    return firstIncomplete ?? allLessons[0];
  }, [allLessons, completedIds]);

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return IDX_CURRICULUM.filter(
      (mod) => selectedModFilter === 'all' || mod.id === selectedModFilter,
    )
      .map((mod) => ({
        ...mod,
        lessons: mod.lessons.filter(
          (l) =>
            !q ||
            l.title.toLowerCase().includes(q) ||
            l.summary.toLowerCase().includes(q) ||
            l.caseStudy.ticker.toLowerCase().includes(q),
        ),
      }))
      .filter((mod) => mod.lessons.length > 0);
  }, [selectedModFilter, query]);

  return (
    <div className="space-y-8">
      {/* Progress & Resume Hero */}
      <div className="rounded-2xl border border-[#1C2638] bg-gradient-to-br from-[#0D131F] via-[#0A0F1A] to-[#070B12] p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E5B84B]">
              <Layers className="h-3.5 w-3.5" />
              Kurikulum Lengkap Pasar Modal Indonesia (5 Modul • 20 Topik)
            </div>
            <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
              Akademi Saham Indonesia BEI 2026
            </h1>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              Materi praktis dari nol hingga siap eksekusi: struktur BEI &amp; FCA,
              psikologi candlestick, deteksi fake wall orderbook, laporan keuangan 10
              menit, position sizing 1%–2%, serta kuis pemahaman &amp; simulator interaktif di
              setiap topik.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-[#1C2638] bg-[#0A0F1A] px-4 py-2.5 text-right">
              <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                Progress Belajar
              </span>
              <span className="font-mono text-lg font-bold text-[#E5B84B]">
                {hydrated ? `${completedIds.length}/${totalLessons}` : `0/${totalLessons}`}
              </span>
              <span className="ml-1.5 font-mono text-xs text-slate-400">
                ({hydrated ? completionPct : 0}%)
              </span>
            </div>

            {completedIds.length > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                title="Reset seluruh progress belajar"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1C2638] bg-[#131C2E] text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[#070B12]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#E5B84B] to-emerald-400 transition-all duration-300"
            style={{ width: `${hydrated ? completionPct : 0}%` }}
          />
        </div>

        {nextLesson && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1C2638] bg-[#0A0F1A] p-3.5">
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#E5B84B]">
                {completedIds.length === 0
                  ? 'Mulai Dari Topik Pertama'
                  : completedIds.length === totalLessons
                    ? 'Seluruh Topik Selesai — Ulas Kembali'
                    : 'Lanjutkan Belajar'}
              </span>
              <p className="truncate text-sm font-bold text-white">
                {String(nextLesson.number).padStart(2, '0')}. {nextLesson.title}
              </p>
            </div>
            <Link
              href={`/akademi/${nextLesson.slug}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#E5B84B] px-4 py-2 text-xs font-bold text-[#070B12] transition hover:bg-[#f0c762]"
            >
              <PlayCircle className="h-4 w-4" />
              Buka Materi
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedModFilter('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              selectedModFilter === 'all'
                ? 'border-[#E5B84B] bg-[#E5B84B] text-[#070B12]'
                : 'border-[#1C2638] bg-[#0D131F] text-slate-300 hover:text-white'
            }`}
          >
            Semua Modul (5)
          </button>
          {IDX_CURRICULUM.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedModFilter(m.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                selectedModFilter === m.id
                  ? 'border-[#E5B84B] bg-[#E5B84B] text-[#070B12]'
                  : 'border-[#1C2638] bg-[#0D131F] text-slate-300 hover:text-white'
              }`}
            >
              {m.badge}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            placeholder="Cari topik atau kode saham..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-9 w-full rounded-lg border border-[#1C2638] bg-[#0D131F] pl-8 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-[#E5B84B] focus:outline-none"
          />
        </div>
      </div>

      {/* Curriculum Modules & Lessons */}
      <div className="space-y-6">
        {filteredModules.map((mod) => {
          const doneInMod = mod.lessons.filter((l) => completedIds.includes(l.id)).length;
          return (
            <section
              key={mod.id}
              className="overflow-hidden rounded-2xl border border-[#1C2638] bg-[#0D131F]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1C2638] bg-[#0A0F1A] p-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#E5B84B]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#E5B84B]">
                      {mod.badge}
                    </span>
                    <span className="rounded bg-[#131C2E] px-2 py-0.5 text-[11px] text-slate-300">
                      {mod.levelTag}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white sm:text-xl">{mod.title}</h2>
                  <p className="max-w-3xl text-xs text-slate-400">{mod.subtitle}</p>
                </div>

                <div className="rounded-lg border border-[#1C2638] bg-[#131C2E] px-3 py-1.5 font-mono text-xs font-semibold text-slate-200">
                  {hydrated ? doneInMod : 0}/{mod.lessons.length} Selesai
                </div>
              </div>

              <div className="divide-y divide-[#1C2638]/70">
                {mod.lessons.map((lesson) => {
                  const done = hydrated && completedIds.includes(lesson.id);
                  const score = hydrated ? quizScores[lesson.id] : undefined;

                  return (
                    <div
                      key={lesson.id}
                      className="flex flex-col justify-between gap-4 p-4 transition hover:bg-[#131C2E]/40 sm:flex-row sm:items-center sm:p-5"
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-3.5">
                        <button
                          type="button"
                          onClick={() => toggleComplete(lesson.id)}
                          aria-label={
                            done
                              ? `Tandai ${lesson.title} belum selesai`
                              : `Tandai ${lesson.title} selesai`
                          }
                          className={`mt-0.5 shrink-0 rounded-full p-1 transition ${
                            done
                              ? 'text-emerald-400 hover:bg-emerald-500/10'
                              : 'text-slate-500 hover:bg-[#1C2638] hover:text-slate-200'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            <Circle className="h-5 w-5" />
                          )}
                        </button>

                        <div className="min-w-0 space-y-1">
                          <Link
                            href={`/akademi/${lesson.slug}`}
                            className="block text-sm font-bold text-white transition hover:text-[#E5B84B] sm:text-base"
                          >
                            <span className="mr-2 font-mono text-[#E5B84B]">
                              {String(lesson.number).padStart(2, '0')}.
                            </span>
                            {lesson.title}
                          </Link>
                          <p className="line-clamp-2 text-xs leading-relaxed text-slate-400">
                            {lesson.summary}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {lesson.duration}
                            </span>
                            <span className="rounded bg-[#070B12] px-1.5 py-0.5 text-[10px] text-slate-300">
                              {lesson.quiz.length} Soal Kuis
                            </span>
                            <span className="rounded bg-[#070B12] px-1.5 py-0.5 font-mono text-[10px] text-[#E5B84B]">
                              Studi Kasus: {lesson.caseStudy.ticker}
                            </span>
                            {score && (
                              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                                Skor Kuis {score.correct}/{score.total}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 pl-9 sm:pl-0">
                        <Link
                          href={`/akademi/${lesson.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#1C2638] bg-[#131C2E] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[#E5B84B]/60 hover:text-[#E5B84B]"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Baca Materi
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {filteredModules.length === 0 && (
          <div className="rounded-xl border border-[#1C2638] bg-[#0D131F] p-10 text-center text-sm text-slate-400">
            Tidak ditemukan topik yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
          </div>
        )}
      </div>
    </div>
  );
}
