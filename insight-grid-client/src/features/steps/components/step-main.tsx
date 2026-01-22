import { FileUploader } from '@/components/file-uploader';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useSteps } from '@/features/steps/components/steps-shell';
import { useAnalyzeMutation } from '@/features/steps/hooks/use-analyze-mutation';
import { AppStepsReview } from '@/features/steps/components/app-steps-review';
import { ExampleDatasetModal } from '@/features/steps/components/example-dataset-modal';
import { FileSpreadsheet, SparklesIcon, Weight } from 'lucide-react';

export const StepMain = () => {
  const { state, dispatch } = useSteps();

  const analyzeMutation = useAnalyzeMutation();

  const handleAnalyzeClick = (file: File | null) => {
    if (!file) return;

    dispatch({ type: 'START_ANALYSIS' });
    analyzeMutation.mutate(file);
  };

  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-12">
      {/* Header */}
      <div className="flex max-w-xl flex-col items-center justify-center gap-4 text-center">
        <div className="flex items-center justify-center border border-primary/50 bg-primary/10 p-2">
          <SparklesIcon className="size-4 text-primary" />
        </div>
        <p className="text-sm font-light tracking-wider text-muted-foreground uppercase">
          Data Analysis
        </p>
        <h1 className="text-4xl">Turn your data into insights instantly</h1>
        <p className="font-light text-muted-foreground">
          Upload your dataset and let AI discover patterns, create beautiful
          charts, and build your dashboard in seconds.
        </p>
        <Separator className="mt-4 w-full" />
      </div>

      {/* File Uploader */}
      <div className="flex w-full flex-col items-center justify-center gap-4">
        <FileUploader
          file={state.file}
          onFileChange={(file) => dispatch({ type: 'SET_FILE', file })}
        />

        {/* Analyze with AI Button */}
        <Button
          size={'lg'}
          disabled={!state.file}
          onClick={() => handleAnalyzeClick(state.file)}
        >
          Analyze with AI
        </Button>

        {/* File Types */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[10px] tracking-wider text-muted-foreground uppercase">
          <span className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-xs bg-muted-foreground/20 px-2 py-1 text-foreground">
              {' '}
              <FileSpreadsheet className="size-3" />
              .csv, .xlsx{' '}
            </span>
            supported
          </span>
          <span className="text-border">|</span>
          <ExampleDatasetModal />
          <span className="text-border">|</span>
          <span className="inline-flex items-center gap-1.5 rounded-xs bg-muted-foreground/20 px-2 py-1 text-foreground">
            {' '}
            <Weight className="size-3" />
            max 10MB size
          </span>
        </div>
      </div>

      <AppStepsReview />
    </div>
  );
};
