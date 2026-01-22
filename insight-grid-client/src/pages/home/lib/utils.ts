import type { ChartConfig } from '@/components/ui/chart';
import type {
  BarLineAreaChartData,
  ChartData,
  PieChartData,
  ScatterChartData,
} from '@/pages/home/lib/validations';

/**
 * Type guard to check if chart data is for scatter chart
 */
export const isScatterChartData = (
  data: ChartData
): data is ScatterChartData => {
  return 'points' in data && Array.isArray(data.points);
};

/**
 * Type guard to check if chart data is for pie chart
 */
export const isPieChartData = (data: ChartData): data is PieChartData => {
  return 'labels' in data && 'values' in data && !('series' in data);
};

/**
 * Type guard to check if chart data is for bar/line/area chart
 */
export const isBarLineAreaChartData = (
  data: ChartData
): data is BarLineAreaChartData => {
  return 'labels' in data && 'series' in data;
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
  if (isBarLineAreaChartData(data)) {
    return data.labels.map((label, index) => {
      const row: Record<string, number | string> = { label };
      data.series.forEach((series) => {
        row[series.name] = series.data[index] ?? 0;
      });
      return row;
    });
  }

  if (isPieChartData(data)) {
    return data.labels.map((label, index) => ({
      label,
      value: data.values[index] ?? 0,
    }));
  }

  if (isScatterChartData(data)) {
    return data.points.map((point) => ({
      x: point.x,
      y: point.y,
    }));
  }

  // Fallback for unknown types
  return [];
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
  if (isBarLineAreaChartData(data)) {
    return data.series.reduce<ChartConfig>((config, series, index) => {
      const colorIndex = (index % 5) + 1;
      config[series.name] = {
        label: series.name,
        color: `var(--chart-${colorIndex})`,
      };
      return config;
    }, {});
  }

  if (isPieChartData(data)) {
    // For pie charts, we typically use a single series with the name "value"
    return {
      value: {
        label: 'Value',
        color: 'var(--chart-1)',
      },
    };
  }

  if (isScatterChartData(data)) {
    // For scatter charts, we use x and y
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
  }

  // Fallback for unknown types
  return {};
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
