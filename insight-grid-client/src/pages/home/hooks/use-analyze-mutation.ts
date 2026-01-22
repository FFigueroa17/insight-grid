import { useSteps } from '@/pages/home/components/steps/steps-shell';
import { analyzeDatasetFile } from '@/pages/home/lib/mutations';
import { useMutation } from '@tanstack/react-query';

/**
 * Custom hook for handling the analyze file mutation.
 * Dispatches step context actions for loading, success, and error states.
 */
export const useAnalyzeMutation = () => {
  const { dispatch } = useSteps();

  return useMutation({
    // Upload file to analysis endpoint
    mutationFn: async (file: File) => analyzeDatasetFile(file),
    onSuccess: (data) => dispatch({ type: 'ANALYSIS_SUCCESS', payload: data }),
    onError: (err) =>
      dispatch({
        type: 'ANALYSIS_ERROR',
        message: err instanceof Error ? err.message : 'Unknown error',
      }),
  });
};
