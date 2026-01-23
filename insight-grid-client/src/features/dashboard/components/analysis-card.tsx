import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ResponsiveTooltip } from '@/components/ui/responsive-tooltip';
import { AnalysisPreviewModal } from '@/features/dashboard/components/analysis-preview-modal';
import { useDashboard } from '@/features/dashboard/components/dashboard-context';
import type { AnalysisSuggestion } from '@/features/dashboard/lib/validations';
import { chartIcons, cn } from '@/lib/utils';
import { Check, HelpCircle, Plus } from 'lucide-react';

interface AnalysisCardProps {
  datasetId: string;
  suggestion: AnalysisSuggestion;
  isAdded: boolean;
}

export function AnalysisCard({
  datasetId,
  suggestion,
  isAdded,
}: AnalysisCardProps) {
  const { addWidget } = useDashboard();
  const Icon = chartIcons[suggestion.chart_type];

  return (
    <Card
      className={cn(
        'group relative overflow-hidden transition-all duration-200',
        'border-border hover:border-foreground/30',
        isAdded && 'border-foreground bg-secondary'
      )}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-sm leading-tight font-medium text-balance">
            {suggestion.title}
          </CardTitle>
          <Badge className="shrink-0 gap-1.5 border-primary/20 bg-primary/10 p-3 text-xs tracking-wide text-primary capitalize uppercase">
            <Icon className="size-3.5" />
            {suggestion.chart_type}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex h-full flex-col justify-between gap-4">
        <ResponsiveTooltip
          content={
            <p className="text-xs leading-relaxed">
              {suggestion.insight}
            </p>
          }
          className="max-w-xs"
        >
          <p className="pr-4 text-xs leading-relaxed text-muted-foreground md:line-clamp-5">
            {suggestion.insight}
          </p>
        </ResponsiveTooltip>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => addWidget(datasetId, suggestion)}
            className="flex-1 gap-2 text-xs"
            disabled={isAdded}
          >
            {isAdded ? (
              <Check className="size-3.5" />
            ) : (
              <Plus className="size-3.5" />
            )}
            {isAdded ? 'Added' : 'Add to Dashboard'}
          </Button>

          <AnalysisPreviewModal
            datasetId={datasetId}
            suggestion={suggestion}
          />

          <ResponsiveTooltip
            content={
              <p className="text-xs">
                <strong>Why this chart?</strong> The AI detected
                patterns in your {suggestion.parameters.x_axis}
                {suggestion.parameters.y_axis
                  ? ` and ${suggestion.parameters.y_axis}`
                  : ''}{' '}
                columns that are best visualized with a{' '}
                {suggestion.chart_type} chart.
              </p>
            }
            className="max-w-xs"
          >
            <Button variant="ghost" size="icon">
              <HelpCircle className="size-3.5 text-muted-foreground" />
            </Button>
          </ResponsiveTooltip>
        </div>
      </CardContent>
    </Card>
  );
}
