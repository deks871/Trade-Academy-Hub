'use client';

import React, { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion } from '@/data/curriculumTypes';

interface LessonQuizProps {
  questions: QuizQuestion[];
  onCompleteQuiz: (correctCount: number, total: number) => void;
}

export default function LessonQuiz({
  questions,
  onCompleteQuiz,
}: LessonQuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [reportedCompletion, setReportedCompletion] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length && questions.length > 0;
  const correctCount = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0,
  );

  const selectOption = (questionId: string, optIdx: number) => {
    if (answers[questionId] !== undefined) return;
    const nextAnswers = { ...answers, [questionId]: optIdx };
    setAnswers(nextAnswers);

    if (
      Object.keys(nextAnswers).length === questions.length &&
      !reportedCompletion
    ) {
      const nextCorrect = questions.reduce(
        (acc, q) => (nextAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
        0,
      );
      setReportedCompletion(true);
      onCompleteQuiz(nextCorrect, questions.length);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setReportedCompletion(false);
  };

  return (
    <section className="rounded-xl border border-[#1C2638] bg-[#0D131F] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C2638] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E5B84B]/15 text-[#E5B84B]">
            <HelpCircle className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-base font-bold text-white">Kuis Pemahaman Topik</h3>
            <p className="text-xs text-slate-400">
              Jawab seluruh {questions.length} pertanyaan di bawah untuk menandai topik ini
              selesai otomatis.
            </p>
          </div>
        </div>

        {answeredCount > 0 && (
          <button
            type="button"
            onClick={resetQuiz}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1C2638] bg-[#131C2E] px-2.5 py-1.5 text-xs text-slate-300 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Ulangi Kuis
          </button>
        )}
      </div>

      <div className="mt-5 space-y-6">
        {questions.map((q, qIdx) => {
          const chosen = answers[q.id];
          const isAnswered = chosen !== undefined;
          const isCorrect = chosen === q.correctIndex;

          return (
            <div key={q.id} className="space-y-3">
              <div className="text-sm font-semibold text-slate-100">
                <span className="mr-2 font-mono text-[#E5B84B]">
                  {String(qIdx + 1).padStart(2, '0')}.
                </span>
                {q.question}
              </div>

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, optIdx) => {
                  const selectedThis = chosen === optIdx;
                  const isRightOption = optIdx === q.correctIndex;

                  let style =
                    'border-[#1C2638] bg-[#0A0F1A] text-slate-300 hover:border-slate-500 hover:text-white';
                  if (isAnswered) {
                    if (isRightOption) {
                      style =
                        'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                    } else if (selectedThis) {
                      style = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                    } else {
                      style = 'border-[#1C2638]/60 bg-[#070B12] text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => selectOption(q.id, optIdx)}
                      className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs transition sm:text-sm ${style}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isRightOption && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      )}
                      {isAnswered && selectedThis && !isRightOption && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`rounded-lg border p-3 text-xs leading-relaxed ${
                    isCorrect
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                      : 'border-amber-500/30 bg-amber-500/10 text-amber-200'
                  }`}
                >
                  <strong className="mr-1">
                    {isCorrect ? 'Tepat!' : 'Pembahasan:'}
                  </strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {allAnswered && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
          <div className="flex items-center gap-3">
            <Award className="h-6 w-6 text-emerald-400" />
            <div>
              <div className="text-sm font-bold text-white">
                Skor Kuis: {correctCount} / {questions.length} Benar
              </div>
              <div className="text-xs text-emerald-300">
                Topik ini otomatis ditandai selesai ✓ di progress belajar Anda.
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
