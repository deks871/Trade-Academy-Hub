'use client';

import { useCallback, useSyncExternalStore } from 'react';

const PROGRESS_STORAGE_KEY = 'trade_academy_progress_v1';
const QUIZ_STORAGE_KEY = 'trade_academy_quiz_v1';
const CHANGE_EVENT = 'trade-academy-progress-change';

export interface QuizScoreRecord {
  correct: number;
  total: number;
}

const EMPTY_IDS: string[] = [];
const EMPTY_SCORES: Record<string, QuizScoreRecord> = {};

let cachedIdsRaw: string | null = null;
let cachedIdsValue: string[] = EMPTY_IDS;

let cachedQuizRaw: string | null = null;
let cachedQuizValue: Record<string, QuizScoreRecord> = EMPTY_SCORES;

function subscribeStore(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(CHANGE_EVENT, handler);
  };
}

function getIdsSnapshot(): string[] {
  if (typeof window === 'undefined') return EMPTY_IDS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (raw === cachedIdsRaw) return cachedIdsValue;
    cachedIdsRaw = raw;
    if (!raw) {
      cachedIdsValue = EMPTY_IDS;
      return cachedIdsValue;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedIdsValue = Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : EMPTY_IDS;
    return cachedIdsValue;
  } catch {
    return EMPTY_IDS;
  }
}

function getQuizSnapshot(): Record<string, QuizScoreRecord> {
  if (typeof window === 'undefined') return EMPTY_SCORES;
  try {
    const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
    if (raw === cachedQuizRaw) return cachedQuizValue;
    cachedQuizRaw = raw;
    if (!raw) {
      cachedQuizValue = EMPTY_SCORES;
      return cachedQuizValue;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedQuizValue =
      parsed && typeof parsed === 'object'
        ? (parsed as Record<string, QuizScoreRecord>)
        : EMPTY_SCORES;
    return cachedQuizValue;
  } catch {
    return EMPTY_SCORES;
  }
}

function writeProgressIds(next: string[]) {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(next);
    cachedIdsRaw = serialized;
    cachedIdsValue = next;
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore quota errors
  }
}

function writeQuizScores(next: Record<string, QuizScoreRecord>) {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(next);
    cachedQuizRaw = serialized;
    cachedQuizValue = next;
    window.localStorage.setItem(QUIZ_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore quota errors
  }
}

const subscribeHydration = () => () => {};

export function useAcademyProgress() {
  const completedIds = useSyncExternalStore(
    subscribeStore,
    getIdsSnapshot,
    () => EMPTY_IDS,
  );
  const quizScores = useSyncExternalStore(
    subscribeStore,
    getQuizSnapshot,
    () => EMPTY_SCORES,
  );
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false,
  );

  const markComplete = useCallback((lessonId: string) => {
    const current = getIdsSnapshot();
    if (!current.includes(lessonId)) {
      writeProgressIds([...current, lessonId]);
    }
  }, []);

  const toggleComplete = useCallback((lessonId: string) => {
    const current = getIdsSnapshot();
    const next = current.includes(lessonId)
      ? current.filter((id) => id !== lessonId)
      : [...current, lessonId];
    writeProgressIds(next);
  }, []);

  const saveQuizResult = useCallback(
    (lessonId: string, correct: number, total: number) => {
      const currentScores = getQuizSnapshot();
      writeQuizScores({
        ...currentScores,
        [lessonId]: { correct, total },
      });
      const currentIds = getIdsSnapshot();
      if (!currentIds.includes(lessonId)) {
        writeProgressIds([...currentIds, lessonId]);
      }
    },
    [],
  );

  const resetProgress = useCallback(() => {
    writeProgressIds([]);
    writeQuizScores({});
  }, []);

  return {
    completedIds,
    quizScores,
    hydrated,
    markComplete,
    toggleComplete,
    saveQuizResult,
    resetProgress,
  };
}
