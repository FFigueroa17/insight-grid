import type { ChartConfig } from '@/components/ui/chart';
import type {
  ChartData,
  PieBarLineAreaChartData,
  ScatterChartData,
} from '@/features/dashboard/lib/validations';

/**
 * Type guard to check if chart data is for scatter chart
 */
export const isScatterChartData = (
  data: ChartData
): data is ScatterChartData => {
  return 'points' in data && Array.isArray(data.points);
};

/**
 * Type guard to check if chart data is for bar/line/area chart
 */
export const isPieBarLineAreaChartData = (
  data: ChartData
): data is PieBarLineAreaChartData => {
  return 'labels' in data && 'values' in data;
};

const formatCurrencyValue = (value: number, hasDecimals: boolean) => {
  const absValue = Math.abs(value);

  // For values >= $10,000, use compact notation (K, M, B)
  if (absValue >= 10000) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(value);
  }

  // For values < $10,000, format normally
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(value);
};

const formatTitleCase = (value: string) => {
  return value
    .split(' ')
    .map((word) =>
      word ? `${word[0].toUpperCase()}${word.slice(1)}` : word
    )
    .join(' ');
};

const parseMonthDate = (value: string) => {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  if (
    !Number.isFinite(year) ||
    !Number.isFinite(month) ||
    month < 1 ||
    month > 12
  ) {
    return null;
  }

  return new Date(Date.UTC(year, month - 1, 1));
};

const parseFullDate = (value: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  return Number.isNaN(date.getTime()) ? null : date;
};

const parseNumericValue = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  const numericPattern =
    /^-?\d{1,3}(,\d{3})*(\.\d+)?$|^-?\d+(\.\d+)?$/;
  if (!numericPattern.test(trimmed)) {
    return null;
  }

  const normalized = trimmed.replace(/,/g, '');
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
};

export const formatAxisValue = (value: string | number) => {
  if (value === null || value === undefined) {
    return '';
  }

  if (typeof value === 'number') {
    return Number.isFinite(value)
      ? formatCurrencyValue(value, !Number.isInteger(value))
      : `${value}`;
  }

  if (typeof value !== 'string') {
    return String(value);
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return value;
  }

  const monthDate = parseMonthDate(trimmed);
  if (monthDate) {
    return monthDate.toLocaleDateString('en-US', {
      month: 'short',
    });
  }

  const fullDate = parseFullDate(trimmed);
  if (fullDate) {
    return fullDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }

  const numericValue = parseNumericValue(trimmed);
  if (numericValue !== null) {
    const hasDecimals = trimmed.includes('.');
    return formatCurrencyValue(numericValue, hasDecimals);
  }

  return formatTitleCase(trimmed);
};

/**
 * Transforms ChartData into the format required by Recharts.
 * Converts from { labels: [...], series: [...] } to an array of objects
 * where each object represents a data point with all series values.
 *
 * @param data - The chart data containing labels and series
 * @returns An array of objects in Recharts format: [{ label: "...", series1: value, series2: value, ... }]
 */
export const transformChartData = (
  data: ChartData
): Array<Record<string, number | string>> => {
  if (isScatterChartData(data)) {
    return data.points.map((point) => ({
      x: point.x,
      y: point.y,
    }));
  }

  return data.labels.map((label, index) => ({
    label,
    value: data.values[index] ?? 0,
    fill: `var(--chart-${(index % 5) + 1})`,
  }));
};

/**
 * Builds a ChartConfig object from ChartData for use with ChartContainer.
 *
 * Assigns each series a color from a rotating palette (chart-1 through chart-5)
 * and sets the label to the series name.
 *
 * @param data - The chart data containing series information
 * @returns A ChartConfig object mapping series names to their configuration
 */
export const buildChartConfig = (data: ChartData): ChartConfig => {
  if (isPieBarLineAreaChartData(data)) {
    return data.labels.reduce<ChartConfig>((config, label, index) => {
      config[label] = {
        label,
        color: `var(--chart-${(index % 5) + 1})`,
      };
      return config;
    }, {});
  }

  return {
    x: {
      label: 'X',
      color: 'var(--chart-1)',
    },
    y: {
      label: 'Y',
      color: 'var(--chart-2)',
    },
  };
};

/**
 * Creates a unique widget ID.
 *
 * @returns A string representing the widget ID.
 */
export const createWidgetId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};
