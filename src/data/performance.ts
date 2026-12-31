export interface MonthlyReturn {
  value: number | null;
}

export interface AnnualRecord {
  year: number;
  annual: number;
  months: [
    MonthlyReturn, MonthlyReturn, MonthlyReturn, MonthlyReturn,
    MonthlyReturn, MonthlyReturn, MonthlyReturn, MonthlyReturn,
    MonthlyReturn, MonthlyReturn, MonthlyReturn, MonthlyReturn,
  ];
}

export interface PerformanceData {
  records: AnnualRecord[];
  inceptionYear: number;
  cumulativeReturn: number;
}

/**
 * Underlying monthly net returns — retained as the source record behind the
 * published annual/cumulative figures below. Not rendered on the site.
 */
export const performanceData: PerformanceData = {
  inceptionYear: 2024,
  cumulativeReturn: 24.6,
  records: [
    {
      year: 2024,
      annual: 32.9,
      months: [
        { value: 15.5 }, { value: 12.7 }, { value: -16.7 }, { value: 4.3 },
        { value: 5.2 }, { value: -5.5 }, { value: 6.1 }, { value: -0.6 },
        { value: 12.2 }, { value: -11.0 }, { value: 14.5 }, { value: -2.0 },
      ],
    },
    {
      year: 2025,
      annual: 42.1,
      months: [
        { value: 15.8 }, { value: -5.9 }, { value: 18.4 }, { value: 7.8 },
        { value: -0.4 }, { value: 10.0 }, { value: 10.1 }, { value: 3.0 },
        { value: -7.5 }, { value: 2.7 }, { value: -9.9 }, { value: -3.9 },
      ],
    },
    {
      year: 2026,
      annual: -34.0,
      months: [
        { value: 9.9 }, { value: -0.7 }, { value: -6.2 }, { value: 15.1 },
        { value: -2.0 }, { value: 2.0 }, { value: -16.3 }, { value: 0.8 },
        { value: -18.7 }, { value: -17.4 }, { value: 1.5 }, { value: -2.6 },
      ],
    },
  ],
};

export function formatReturn(value: number | null): string {
  if (value === null) return '—';
  return (value > 0 ? '+' : '') + value.toFixed(1);
}

/* ============================================================
   Benchmark comparison (BIST 100 Total Return Index, TRY)
   Composite inception 1 January 2024 · figures to 31 December 2026.
   Fund figures: time-weighted, from the brokerage statements, in TRY.
   Benchmark figures: BIST 100 Getiri (XU100_G) closes, dividends
   included. Keep both sides in the same currency when updating.
   ============================================================ */

export const benchmark = {
  name: 'BIST 100',
  inceptionLabel: { en: '1 January 2024', tr: '1 Ocak 2024', es: '1 de enero de 2024' },
  asOf: { en: '31 December 2026', tr: '31 Aralık 2026', es: '31 de diciembre de 2026' },
} as const;

export interface ComparisonRow {
  key: 'ytd' | 'oneYear' | 'threeYear' | 'fiveYear' | 'inception';
  fund: number | null;
  index: number | null;
  annualized: boolean;
}

/** Annualized / trailing table — unannualized for periods < 1 year. */
export const annualizedReturns: ComparisonRow[] = [
  { key: 'ytd',       fund: -34.0, index: 6.2, annualized: false },
  { key: 'oneYear',   fund: -34.0, index: 6.2, annualized: false },
  { key: 'threeYear', fund: 7.6, index: 18.8, annualized: true },
  { key: 'fiveYear',  fund: null, index: null, annualized: true },
  { key: 'inception', fund: 7.6, index: 18.8, annualized: true },
];

export interface CalendarComparison {
  year: number;
  fund: number;
  index: number;
  ytd?: boolean;
}

export const calendarReturns: CalendarComparison[] = [
  { year: 2024, fund: 32.9, index: 34.9 },
  { year: 2025, fund: 42.1, index: 17.0 },
  { year: 2026, fund: -34.0, index: 6.2 },
];

/** Cumulative since inception (compounded, not annualized). */
export const cumulativeComparison = { fund: 24.6, index: 67.7 };

/** Outperformance vs. the benchmark, in percentage points. */
export function delta(fund: number | null, index: number | null): number | null {
  if (fund === null || index === null) return null;
  return Math.round((fund - index) * 10) / 10;
}
