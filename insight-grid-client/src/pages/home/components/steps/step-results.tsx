import { Button } from '@/components/ui/button';
import { useSteps } from '@/pages/home/components/steps-shell';
import { ArrowLeft } from 'lucide-react';

export const StepResults = () => {
  const { dispatch } = useSteps();

  return (
    <div className="flex w-full flex-col items-center justify-start gap-6">
      {/* Header with Back Button */}
      <div className="flex w-full items-center justify-between border-b border-border pb-6">
        <div className="flex flex-col items-start justify-start gap-2">
          <p className="text-xs font-light tracking-wider text-muted-foreground uppercase">
            Results Ready
          </p>
          <h1 className="text-2xl tracking-tight">Your Insights</h1>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => dispatch({ type: 'RESET' })}
          className="gap-2"
        >
          <ArrowLeft className="size-3.5" />
          <span className="hidden sm:inline">New Analysis</span>
        </Button>
      </div>

    </div>
  );
};
