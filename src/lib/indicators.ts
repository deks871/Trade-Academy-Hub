export interface CandlePoint {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface LinePoint {
  time: number;
  value: number;
}

export function calculateSMA(candles: CandlePoint[], period: number): LinePoint[] {
  if (period <= 0 || candles.length < period) {
    return [];
  }

  const result: LinePoint[] = [];
  let rollingSum = 0;

  for (let i = 0; i < candles.length; i++) {
    rollingSum += candles[i].close;
    if (i >= period) {
      rollingSum -= candles[i - period].close;
    }
    if (i >= period - 1) {
      result.push({
        time: candles[i].time,
        value: Number((rollingSum / period).toFixed(2)),
      });
    }
  }

  return result;
}
