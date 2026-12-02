'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  PAPER_STORAGE_KEY,
  createInitialAccountState,
  evaluateAutoTriggers,
  executeBuy,
  executeSell,
  loadAccountState,
  saveAccountState,
  updatePositionSlTp,
  type AutoTriggerEvent,
  type OrderResult,
  type PaperAccountState,
} from './PaperTradingEngine';

const PAPER_CHANGE_EVENT = 'trade-academy-paper-change';
const SERVER_INITIAL_ACCOUNT: PaperAccountState = createInitialAccountState();

let cachedRaw: string | null | undefined;
let cachedAccount: PaperAccountState = SERVER_INITIAL_ACCOUNT;

function subscribePaperStore(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(PAPER_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(PAPER_CHANGE_EVENT, handler);
  };
}

function getPaperSnapshot(): PaperAccountState {
  if (typeof window === 'undefined') return SERVER_INITIAL_ACCOUNT;
  try {
    const raw = window.localStorage.getItem(PAPER_STORAGE_KEY);
    if (raw === cachedRaw) return cachedAccount;
    cachedRaw = raw;
    cachedAccount = loadAccountState();
    return cachedAccount;
  } catch {
    return SERVER_INITIAL_ACCOUNT;
  }
}

const subscribeHydration = () => () => {};

interface PaperTradingContextValue {
  account: PaperAccountState;
  isHydrated: boolean;
  priceMap: Record<string, number>;
  lastTriggerEvents: AutoTriggerEvent[];
  clearTriggerEvents: () => void;
  buy: (params: {
    symbol: string;
    lots: number;
    price: number;
    stopLoss?: number | null;
    takeProfit?: number | null;
  }) => OrderResult;
  sell: (params: { symbol: string; lots: number; price: number }) => OrderResult;
  updateSlTp: (params: {
    symbol: string;
    currentPrice: number;
    stopLoss: number | null;
    takeProfit: number | null;
  }) => OrderResult;
  processPrices: (updates: Record<string, number>) => AutoTriggerEvent[];
  resetDemo: () => void;
}

const PaperTradingContext = createContext<PaperTradingContextValue | null>(null);

export function PaperTradingProvider({ children }: { children: React.ReactNode }) {
  const account = useSyncExternalStore(
    subscribePaperStore,
    getPaperSnapshot,
    () => SERVER_INITIAL_ACCOUNT,
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false,
  );

  const [priceMap, setPriceMap] = useState<Record<string, number>>({});
  const [lastTriggerEvents, setLastTriggerEvents] = useState<AutoTriggerEvent[]>([]);

  const commitState = useCallback((next: PaperAccountState) => {
    saveAccountState(next);
    if (typeof window !== 'undefined') {
      cachedRaw = window.localStorage.getItem(PAPER_STORAGE_KEY);
      cachedAccount = next;
      window.dispatchEvent(new Event(PAPER_CHANGE_EVENT));
    }
  }, []);

  const buy = useCallback(
    (params: {
      symbol: string;
      lots: number;
      price: number;
      stopLoss?: number | null;
      takeProfit?: number | null;
    }): OrderResult => {
      const outcome = executeBuy(getPaperSnapshot(), params);
      if (outcome.ok) {
        commitState(outcome.state);
      }
      return outcome;
    },
    [commitState],
  );

  const sell = useCallback(
    (params: { symbol: string; lots: number; price: number }): OrderResult => {
      const outcome = executeSell(getPaperSnapshot(), {
        ...params,
        reason: 'MANUAL',
      });
      if (outcome.ok) {
        commitState(outcome.state);
      }
      return outcome;
    },
    [commitState],
  );

  const updateSlTp = useCallback(
    (params: {
      symbol: string;
      currentPrice: number;
      stopLoss: number | null;
      takeProfit: number | null;
    }): OrderResult => {
      const outcome = updatePositionSlTp(getPaperSnapshot(), params);
      if (outcome.ok) {
        commitState(outcome.state);
      }
      return outcome;
    },
    [commitState],
  );

  const processPrices = useCallback(
    (updates: Record<string, number>): AutoTriggerEvent[] => {
      const validUpdates: Record<string, number> = {};
      for (const [sym, price] of Object.entries(updates)) {
        if (typeof price === 'number' && Number.isFinite(price) && price > 0) {
          validUpdates[sym.toUpperCase()] = price;
        }
      }

      if (Object.keys(validUpdates).length === 0) {
        return [];
      }

      setPriceMap((prev) => ({ ...prev, ...validUpdates }));

      const evaluation = evaluateAutoTriggers(getPaperSnapshot(), validUpdates);
      if (evaluation.events.length > 0) {
        commitState(evaluation.state);
        setLastTriggerEvents((prev) => [...evaluation.events, ...prev].slice(0, 10));
      }

      return evaluation.events;
    },
    [commitState],
  );

  const clearTriggerEvents = useCallback(() => {
    setLastTriggerEvents([]);
  }, []);

  const resetDemo = useCallback(() => {
    const fresh = createInitialAccountState();
    commitState(fresh);
    setLastTriggerEvents([]);
  }, [commitState]);

  return (
    <PaperTradingContext.Provider
      value={{
        account,
        isHydrated,
        priceMap,
        lastTriggerEvents,
        clearTriggerEvents,
        buy,
        sell,
        updateSlTp,
        processPrices,
        resetDemo,
      }}
    >
      {children}
    </PaperTradingContext.Provider>
  );
}

export function usePaperTrading(): PaperTradingContextValue {
  const ctx = useContext(PaperTradingContext);
  if (!ctx) {
    throw new Error('usePaperTrading harus digunakan di dalam PaperTradingProvider');
  }
  return ctx;
}
