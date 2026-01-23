import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { useSteps } from '@/features/steps/components/steps-shell';
import { cn } from '@/lib/utils';
import { AlertTriangle, Copy, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';

type StepsErrorProps = {
  className?: string;
};

export const StepsError = ({ className }: StepsErrorProps) => {
  const { state, dispatch } = useSteps();
  const [copied, setCopied] = useState(false);

  const message = state.errorMessage ?? 'Unknown error';

  const copyText = useMemo(() => {
    const fileName = state.file?.name
      ? `File: ${state.file.name}\n`
      : '';
    return `${fileName}${message}`;
  }, [message, state.file?.name]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      // No-op (clipboard may be unavailable depending on browser permissions)
    }
  };

  return (
    <div className={cn('flex w-full flex-1 items-center', className)}>
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-8 py-12 text-center">
        <Empty className="border border-border">
          <EmptyHeader>
            <EmptyMedia variant="icon-error">
              <AlertTriangle className="size-4" />
            </EmptyMedia>
            <EmptyTitle>We couldn't analyze that dataset</EmptyTitle>
            <EmptyDescription>
              Something went wrong while processing your file. You can
              start over or copy the details to share with support.
            </EmptyDescription>
          </EmptyHeader>

          <EmptyContent className="max-w-xl">
            <div className="w-full border border-border bg-card p-3 text-left">
              <p className="mb-2 text-[10px] tracking-wider text-muted-foreground uppercase">
                Error details
              </p>
              <pre className="max-h-48 overflow-auto font-mono text-[11px] wrap-break-word whitespace-pre-wrap text-foreground/90">
                {message}
              </pre>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <Button
                onClick={() => dispatch({ type: 'RESET' })}
                className="gap-2"
              >
                <RotateCcw className="size-3.5" />
                Start over
              </Button>
              <Button
                variant="outline"
                onClick={handleCopy}
                className="gap-2"
              >
                <Copy className="size-3.5" />
                {copied ? 'Copied' : 'Copy error'}
              </Button>
            </div>
          </EmptyContent>
        </Empty>
      </div>
    </div>
  );
};
