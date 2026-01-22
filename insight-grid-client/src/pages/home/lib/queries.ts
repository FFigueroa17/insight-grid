import type {
  AnalysisSuggestion,
  ChartData,
} from '@/pages/home/lib/validations';
import {
  barLineAreaChartDataSchema,
  chartDataSchema,
  pieChartDataSchema,
  scatterChartDataSchema,
} from '@/pages/home/lib/validations';
import type { z } from 'zod';

export type ChartDataRequest = {
  chart_type: AnalysisSuggestion['chart_type'];
  parameters: AnalysisSuggestion['parameters'];
};

/**
 * Selects the appropriate Zod schema for validating chart data based on chart type.
 *
 * @param chartType - The type of chart (bar, line, pie, scatter, area)
 * @returns The Zod schema corresponding to the chart type
 */
const getChartDataSchema = (
  chartType: AnalysisSuggestion['chart_type']
): z.ZodTypeAny => {
  switch (chartType) {
    case 'scatter':
      return scatterChartDataSchema;
    case 'pie':
      return pieChartDataSchema;
    case 'bar':
    case 'line':
    case 'area':
      return barLineAreaChartDataSchema;
    default:
      // Fallback to union schema for unknown types
      return chartDataSchema;
  }
};

/**
 * Fetches chart data for a specific dataset and chart configuration.
 *
 * This function sends a POST request to the API endpoint responsible for generating chart data
 * based on the specified dataset and chart parameters. The returned response is validated against
 * the expected ChartData schema.
 *
 * @param datasetId - The unique identifier of the dataset to visualize.
 * @param request - The chart data request payload (chart type and parameters).
 * @returns The validated ChartData object to be consumed by the UI.
 * @throws If the server returns an error or the response does not match the expected schema.
 */
export const fetchChartData = async (
  datasetId: string,
  request: ChartDataRequest
): Promise<ChartData> => {
  const payload: ChartDataRequest = {
    chart_type: request.chart_type,
    parameters: {
      x_axis: request.parameters.x_axis,
      ...(request.parameters.y_axis && { y_axis: request.parameters.y_axis }),
      ...(request.parameters.aggregation && {
        aggregation: request.parameters.aggregation,
      }),
    },
  };

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/datasets/${datasetId}/chart-data`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }
  );

  if (!res.ok) {
    throw new Error(await res.text());
  }

  const data = await res.json();

  const schema = getChartDataSchema(request.chart_type);
  const parsed = schema.safeParse(data);

  // Wait for 1 seconds
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (!parsed.success) {
    console.error(parsed.error.issues);
    throw new Error(
      `Invalid chart data response: ${parsed.error.issues.map((issue) => issue.message).join(', ')}`
    );
  }

  return parsed.data as ChartData;
};
