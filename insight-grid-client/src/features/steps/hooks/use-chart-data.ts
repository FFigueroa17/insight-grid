import type { AnalysisSuggestion } from '@/features/dashboard/lib/validations';
import { fetchChartData } from '@/features/dashboard/api/queries';
import { useQuery } from '@tanstack/react-query';

interface UseChartDataOptions {
  datasetId: string;
  suggestion: AnalysisSuggestion;
  enabled?: boolean;
}

/**
 * Custom hook for fetching chart preview data for an analysis suggestion.
 *
 * @param datasetId - The unique identifier of the dataset
 * @param suggestion - The analysis suggestion containing chart configuration
 * @param enabled - Whether the query should be enabled (defaults to false)
 * @returns Query result with chart data, loading, and error states
 */
export const useChartData = ({
  datasetId,
  suggestion,
  enabled = false,
}: UseChartDataOptions) =>
  useQuery({
    queryKey: [
      'datasets',
      datasetId,
      suggestion.chart_type,
      suggestion.parameters,
    ],
    queryFn: () =>
      fetchChartData(datasetId, {
        chart_type: suggestion.chart_type,
        parameters: suggestion.parameters,
      }),
    enabled,
  });
