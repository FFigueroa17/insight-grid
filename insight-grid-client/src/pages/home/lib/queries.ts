import type { AnalysisSuggestion, ChartData } from '@/pages/home/lib/validations';
import { chartDataSchema } from '@/pages/home/lib/validations';

export type ChartDataRequest = {
  chart_type: AnalysisSuggestion['chart_type'];
  parameters: AnalysisSuggestion['parameters'];
};

export const fetchChartData = async (
  datasetId: string,
  request: ChartDataRequest
): Promise<ChartData> => {
  const payload: ChartDataRequest = {
    chart_type: request.chart_type,
    parameters: {
      x_axis: request.parameters.x_axis,
      ...(request.parameters.y_axis
        ? { y_axis: request.parameters.y_axis }
        : {}),
      ...(request.parameters.aggregation
        ? { aggregation: request.parameters.aggregation }
        : {}),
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
  const parsed = chartDataSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error(
      `Invalid chart data response: ${parsed.error.issues
        .map((issue) => issue.message)
        .join(', ')}`
    );
  }

  return parsed.data;
};
