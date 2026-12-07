export function formatGbp(value: number): string {
  if (!Number.isFinite(value)) return '£0.00';

  const abs = Math.abs(value);
  let minimumFractionDigits = 2;
  let maximumFractionDigits = 2;

  if (abs > 0 && abs < 0.01) {
    minimumFractionDigits = 6;
    maximumFractionDigits = 6;
  } else if (abs >= 0.01 && abs < 1) {
    minimumFractionDigits = 4;
    maximumFractionDigits = 4;
  } else if (abs >= 1000) {
    minimumFractionDigits = 2;
    maximumFractionDigits = 2;
  }

  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(value);
}

export function formatIsoToUkDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

export function formatTimestampToUkDate(timestampMs: number): string {
  const date = new Date(timestampMs);
  const dd = String(date.getUTCDate()).padStart(2, '0');
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = date.getUTCFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export function getSandboxDateBounds(): { minDate: string; maxDate: string } {
  const now = new Date();
  const max = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1));
  const min = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 365));
  return {
    minDate: min.toISOString().slice(0, 10),
    maxDate: max.toISOString().slice(0, 10),
  };
}

export function subtractDaysFromIso(isoDate: string, days: number, minDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const target = new Date(Date.UTC(y, m - 1, d - days));
  const targetIso = target.toISOString().slice(0, 10);
  return targetIso < minDate ? minDate : targetIso;
}
