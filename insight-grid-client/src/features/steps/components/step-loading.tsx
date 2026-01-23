import { Progress } from '@/components/ui/progress';
import { useSteps } from '@/features/steps/components/steps-shell';
import { cn } from '@/lib/utils';
import {
  BarChartBig,
  Blocks,
  Brain,
  Check,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

const analyzingSteps = [
  { icon: Brain, text: 'Reading dataset structure', duration: 4000 },
  { icon: Blocks, text: 'Validating data quality', duration: 2600 },
  {
    icon: BarChartBig,
    text: 'Detecting patterns & trends',
    duration: 4800,
  },
  {
    icon: Lightbulb,
    text: 'Generating visualizations',
    duration: 3800,
  },
  {
    icon: Sparkles,
    text: 'Composing dashboard layout',
    duration: 2700,
  },
  { icon: Sparkles, text: 'Crafting insights', duration: 3100 },
];

export const StepLoading = () => {
  const { state } = useSteps();

  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const stepBoundaries = useMemo(() => {
    return analyzingSteps.reduce<number[]>((acc, step) => {
      const last = acc[acc.length - 1] ?? 0;
      acc.push(last + step.duration);
      return acc;
    }, []);
  }, []);

  const totalDuration = useMemo(
    () => stepBoundaries[stepBoundaries.length - 1] ?? 0,
    [stepBoundaries]
  );

  useEffect(() => {
    const startedAt = state.startedAt;
    if (
      state.status !== 'loading' ||
      startedAt === null ||
      totalDuration === 0
    ) {
      const resetTimeout = window.setTimeout(() => {
        setProgress(0);
        setCurrentStep(0);
        setCompletedSteps([]);
      }, 0);
      return () => {
        window.clearTimeout(resetTimeout);
      };
    }

    const updateProgress = () => {
      const elapsed = Date.now() - startedAt;
      const boundedElapsed = Math.min(elapsed, totalDuration);
      const cycleElapsed =
        totalDuration > 0 ? elapsed % totalDuration : 0;
      const visualProgress = Math.min(
        95,
        (boundedElapsed / totalDuration) * 95
      );

      const completed = stepBoundaries.reduce<number[]>(
        (acc, boundary, index) => {
          if (cycleElapsed >= boundary) acc.push(index);
          return acc;
        },
        []
      );

      setProgress(visualProgress);
      setCompletedSteps(completed);
      setCurrentStep(
        Math.min(completed.length, analyzingSteps.length - 1)
      );
    };

    const kickoffTimeout = window.setTimeout(updateProgress, 0);
    const progressInterval = window.setInterval(updateProgress, 60);

    return () => {
      window.clearTimeout(kickoffTimeout);
      window.clearInterval(progressInterval);
    };
  }, [state.status, state.startedAt, stepBoundaries, totalDuration]);

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center">
      <div className="flex w-full max-w-3xl flex-col items-center justify-center px-8 py-12 text-center">
        <div className="relative mb-8">
          {/* Loading animation */}
          <div className="relative border border-primary/20 bg-primary/5 p-4">
            <Blocks className="size-6 text-primary" />
          </div>

          <div className="absolute -top-1 -left-1 h-2 w-2 border-t border-l border-primary" />
          <div className="absolute -top-1 -right-1 h-2 w-2 border-t border-r border-primary" />
          <div className="absolute -bottom-1 -left-1 h-2 w-2 border-b border-l border-primary" />
          <div className="absolute -right-1 -bottom-1 h-2 w-2 border-r border-b border-primary" />
        </div>

        <h2 className="mb-1 text-center text-sm font-semibold tracking-wide text-foreground uppercase">
          Analyzing Dataset
        </h2>
        <p className="mb-6 text-xs text-muted-foreground">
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
                    isCompleted && 'border-primary/30 bg-primary',
                    isActive && 'border-foreground',
                    !isCompleted && !isActive && 'border-border'
                  )}
                >
                  {isCompleted ? (
                    <Check className="size-3 text-primary-foreground" />
                  ) : (
                    <StepIcon
                      className={cn(
                        'size-2.5 text-primary',
                        isActive && 'animate-pulse'
                      )}
                    />
                  )}
                </div>
                <span
                  className={cn(
                    'text-[11px] font-medium transition-all duration-300',
                    isCompleted && 'text-muted-foreground',
                    isActive && 'text-foreground',
                    !isCompleted &&
                      !isActive &&
                      'text-muted-foreground'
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

        <p className="text-center text-xs tracking-wider text-muted-foreground uppercase">
          Preparing your dashboard
        </p>
      </div>
    </div>
  );
};
