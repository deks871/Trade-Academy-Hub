import type { CurrencyCode } from './instruments';

export function formatIDR(amount: number, compact = false): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const sign = safe < 0 ? '-' : '';
  const abs = Math.abs(safe);

  if (compact) {
    if (abs >= 1_000_000_000) {
      return `${sign}Rp ${(abs / 1_000_000_000).toFixed(2).replace('.', ',')} M`;
    }
    if (abs >= 1_000_000) {
      return `${sign}Rp ${(abs / 1_000_000).toFixed(2).replace('.', ',')} Jt`;
    }
  }

  return `${sign}Rp ${Math.round(abs).toLocaleString('id-ID')}`;
}

export function formatSignedIDR(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const prefix = safe > 0 ? '+' : safe < 0 ? '-' : '';
  return `${prefix}Rp ${Math.round(Math.abs(safe)).toLocaleString('id-ID')}`;
}

export function formatPrice(price: number, currency: CurrencyCode = 'IDR'): string {
  const safe = Number.isFinite(price) ? price : 0;
  if (currency === 'USD') {
    return `$${safe.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  if (currency === 'PTS') {
    return safe.toLocaleString('id-ID', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  return Math.round(safe).toLocaleString('id-ID');
}

export function formatPercent(pct: number): string {
  const safe = Number.isFinite(pct) ? pct : 0;
  const sign = safe > 0 ? '+' : '';
  return `${sign}${safe.toFixed(2)}%`;
}

export function formatVolume(vol: number): string {
  const safe = Number.isFinite(vol) ? Math.max(0, vol) : 0;
  if (safe >= 1_000_000_000) return `${(safe / 1_000_000_000).toFixed(2)}B`;
  if (safe >= 1_000_000) return `${(safe / 1_000_000).toFixed(1)}M`;
  if (safe >= 1_000) return `${(safe / 1_000).toFixed(1)}K`;
  return String(Math.round(safe));
}

export function formatTimestampWIB(unixSec: number, isIntraday = false): string {
  const date = new Date(unixSec * 1000);
  if (isIntraday) {
    return date.toLocaleString('id-ID', {
      timeZone: 'Asia/Jakarta',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return date.toLocaleDateString('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Menghitung fraksi harga standar Bursa Efek Indonesia (BEI).
 */
export function getIdxTickSize(price: number): number {
  if (price < 200) return 1;
  if (price < 500) return 2;
  if (price < 2000) return 5;
  if (price < 5000) return 10;
  return 25;
}
