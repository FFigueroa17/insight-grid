import { cn } from '@/lib/utils';
import { useSteps } from '@/pages/home/components/steps-shell';
import { BarChartBig, Brain, Check, Lightbulb, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';

const analyzingSteps = [
  { icon: Brain, text: 'Reading dataset structure', duration: 1500 },
  { icon: BarChartBig, text: 'Detecting patterns & trends', duration: 1200 },
  { icon: Lightbulb, text: 'Generating visualizations', duration: 1000 },
  { icon: Sparkles, text: 'Crafting insights', duration: 2000 },
];

export const StepLoading = () => {
  const { dispatch } = useSteps();
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    const progressInterval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(progressInterval);
          return 100;
        }
        return prev + 1.5;
      });
    }, 60);

    let stepTimeout: ReturnType<typeof setTimeout> | null = null;
    const runStep = (stepIndex: number) => {
      if (stepIndex >= analyzingSteps.length) return;
      setCurrentStep(stepIndex);
      stepTimeout = window.setTimeout(() => {
        setCompletedSteps((prev) => [...prev, stepIndex]);
        runStep(stepIndex + 1);
      }, analyzingSteps[stepIndex].duration);
    };
    runStep(0);

    const completeTimeout = window.setTimeout(() => {
      dispatch({ type: 'ANALYSIS_SUCCESS', payload: null });
    }, 4000);

    return () => {
      window.clearInterval(progressInterval);
      if (stepTimeout) window.clearTimeout(stepTimeout);
      window.clearTimeout(completeTimeout);
    };
  }, [dispatch]);

  return (
    <div className="my-20 flex flex-1 flex-col items-center justify-center border-y py-20">
      <div className="flex w-full max-w-3xl flex-col items-center justify-center px-8 py-12 text-center">
        <div className="relative mb-8">
          <div className="relative border border-border bg-card p-5">
            <Sparkles className="h-8 w-8 text-foreground" />
            <div className="absolute inset-0 overflow-hidden">
              <div className="scan-line absolute right-0 left-0 h-px bg-foreground/20" />
            </div>
          </div>
          <div className="absolute -top-1 -left-1 h-2 w-2 border-t border-l border-foreground" />
          <div className="absolute -top-1 -right-1 h-2 w-2 border-t border-r border-foreground" />
          <div className="absolute -bottom-1 -left-1 h-2 w-2 border-b border-l border-foreground" />
          <div className="absolute -right-1 -bottom-1 h-2 w-2 border-r border-b border-foreground" />
        </div>

        <h2 className="mb-1 text-center text-sm font-semibold tracking-tight text-foreground uppercase">
          Analyzing Dataset
        </h2>
        <p className="mb-6 text-[10px] text-muted-foreground">
          This typically takes a few seconds
        </p>

        <div className="mb-8 flex w-full max-w-xs flex-col gap-2">
          {analyzingSteps.map((step, index) => {
            const StepIcon = step.icon;
            const isCompleted = completedSteps.includes(index);
            const isActive = currentStep === index && !isCompleted;

            return (
              <div
                key={step.text}
                className={cn(
                  'flex items-center gap-3 border px-3 py-2 transition-all duration-300',
                  isCompleted && 'border-foreground/30 bg-secondary',
                  isActive && 'border-foreground bg-card',
                  !isCompleted &&
                    !isActive &&
                    'border-border bg-card opacity-40'
                )}
              >
                <div
                  className={cn(
                    'flex h-5 w-5 items-center justify-center border transition-all duration-300',
                    isCompleted && 'border-foreground bg-foreground',
                    isActive && 'border-foreground',
                    !isCompleted && !isActive && 'border-border'
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-3 w-3 text-background" />
                  ) : (
                    <StepIcon
                      className={cn('h-2.5 w-2.5', isActive && 'animate-pulse')}
                    />
                  )}
                </div>
                <span
                  className={cn(
                    'text-[11px] font-medium transition-all duration-300',
                    isCompleted && 'text-muted-foreground',
                    isActive && 'text-foreground',
                    !isCompleted && !isActive && 'text-muted-foreground'
                  )}
                >
                  {step.text}
                </span>
                {isActive && (
                  <div className="ml-auto flex gap-0.5">
                    <span
                      className="h-1 w-1 animate-pulse bg-foreground"
                      style={{ animationDelay: '0ms' }}
                    />
                    <span
                      className="h-1 w-1 animate-pulse bg-foreground"
                      style={{ animationDelay: '150ms' }}
                    />
                    <span
                      className="h-1 w-1 animate-pulse bg-foreground"
                      style={{ animationDelay: '300ms' }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mb-8 w-full max-w-xs">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] tracking-wider text-muted-foreground uppercase">
              Progress
            </span>
            <span className="text-[10px] font-medium text-foreground tabular-nums">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-0.5" />
        </div>

        <div className="w-full max-w-md">
          <p className="mb-3 text-center text-[10px] tracking-wider text-muted-foreground uppercase">
            Preparing your dashboard
          </p>
          <div className="grid grid-cols-2 gap-2 opacity-30">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="border border-border bg-card p-3"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <Skeleton className="mb-2 h-2 w-2/3" />
                <Skeleton className="h-12 w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scan {
          0%, 100% { top: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .scan-line {
          animation: scan 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
