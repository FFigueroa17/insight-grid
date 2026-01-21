import { z } from 'zod';

/**
 * Zod schema for a single charting/insight suggestion produced by the analysis API.
 */
export const analysisSuggestionSchema = z.object({
  id: z.uuid(),
  title: z.string().min(1),
  chart_type: z.enum(['bar', 'line', 'pie', 'scatter', 'area']),
  parameters: z.object({
    x_axis: z.string().min(1),
    y_axis: z.string().min(1).optional(),
    aggregation: z.string().min(1).optional(),
  }),
  insight: z.string().min(1),
});

/**
 * Zod schema for the main analysis response from the /datasets/analyze endpoint.
 */
export const analysisResponseSchema = z.object({
  dataset_id: z.uuid(),
  profile: z.object({
    row_count: z.number().int().nonnegative(),
    column_count: z.number().int().nonnegative(),
    columns: z.array(
      z.object({
        name: z.string().min(1),
        dtype: z.string().min(1),
      })
    ),
    numeric_summary: z.unknown().nullable(),
    missingness: z.unknown().nullable(),
    categorical_preview: z.unknown().nullable(),
  }),
  suggestions: z.array(analysisSuggestionSchema),
});

/**
 * Zod schema for chart-data responses returned by the chart preview endpoint.
 */
export const chartSeriesSchema = z.object({
  name: z.string().min(1),
  data: z.array(z.number()),
});

/**
 * Schema for scatter chart data (points with x and y coordinates)
 */
export const scatterChartDataSchema = z.object({
  points: z.array(
    z.object({
      x: z.number(),
      y: z.number(),
    })
  ),
});

/**
 * Schema for pie chart data (labels and values)
 */
export const pieChartDataSchema = z.object({
  labels: z.array(z.string()),
  values: z.array(z.number()),
});

/**
 * Schema for bar/line/area chart data (labels and series)
 */
export const barLineAreaChartDataSchema = z.object({
  labels: z.array(z.string()),
  series: z.array(chartSeriesSchema),
});

/**
 * Union schema that validates chart data based on chart type.
 * This is a discriminated union that will be validated dynamically based on the chart_type.
 */
export const chartDataSchema = z.union([
  scatterChartDataSchema,
  pieChartDataSchema,
  barLineAreaChartDataSchema,
]);

/**
 * Inferred TypeScript type for a full dataset analysis response.
 * Represents the validated structure returned by the analyze endpoint.
 */
export type AnalysisResponse = z.infer<typeof analysisResponseSchema>;

/**
 * Inferred TypeScript type for a single analysis suggestion.
 * Represents an individual entry in the 'suggestions' array.
 */
export type AnalysisSuggestion = z.infer<typeof analysisSuggestionSchema>;

/**
 * Inferred TypeScript types for chart preview data.
 */
export type ScatterChartData = z.infer<typeof scatterChartDataSchema>;
export type PieChartData = z.infer<typeof pieChartDataSchema>;
export type BarLineAreaChartData = z.infer<typeof barLineAreaChartDataSchema>;
export type ChartData = z.infer<typeof chartDataSchema>;
