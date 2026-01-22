import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { useDashboard } from '@/pages/home/dashboard/dashboard-context';
import type { AnalysisSuggestion } from '@/pages/home/lib/validations';
import {
  AreaChart,
  BarChart3,
  Check,
  Eye,
  HelpCircle,
  LineChart,
  PieChart,
  Plus,
  ScatterChart,
} from 'lucide-react';
import { useState } from 'react';
import { ChartPreview } from './chart-preview';

const chartIcons = {
  bar: BarChart3,
  line: LineChart,
  pie: PieChart,
  scatter: ScatterChart,
  area: AreaChart,
  radar: AreaChart,
  radialbar: AreaChart,
};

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
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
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

      <CardContent className="gap-4 flex flex-col justify-between h-full">
        <Tooltip>
          <TooltipTrigger asChild>
            <p className="md:line-clamp-5 pr-4 text-xs leading-relaxed text-muted-foreground">
              {suggestion.insight}
            </p>
          </TooltipTrigger>
          <TooltipContent className="max-w-xs">
            <p className="text-xs leading-relaxed">
              {suggestion.insight}
            </p>
          </TooltipContent>
        </Tooltip>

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

          <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Eye className="size-3.5" />
                <span className="sr-only text-xs md:not-sr-only">Preview</span>
              </Button>
            </DialogTrigger>

            <DialogContent className="w-full p-6 sm:max-w-none md:w-[800px]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <div className="inline-flex justify-center border border-primary/50 bg-primary/10 p-1.5">
                    <Icon className="size-3.5 text-primary" />
                  </div>
                  {suggestion.title}
                </DialogTitle>
                <DialogDescription className="sr-only" />
              </DialogHeader>

              {/* Chart Preview */}
              <div className="mt-4 h-fit w-full">
                <ChartPreview
                  chartData={{
                    chartId: `preview-${suggestion.id}`,
                    datasetId,
                    suggestion,
                    enabled: isPreviewOpen,
                  }}
                />
              </div>

              {/* Insight */}
              <p className="mt-4 text-xs text-muted-foreground">
                {suggestion.insight}
              </p>
            </DialogContent>
          </Dialog>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <HelpCircle className="size-3.5 text-muted-foreground" />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p className="text-xs">
                <strong>Why this chart?</strong> The AI detected patterns in
                your {suggestion.parameters.x_axis}
                {suggestion.parameters.y_axis
                  ? ` and ${suggestion.parameters.y_axis}`
                  : ''}{' '}
                columns that are best visualized with a {suggestion.chart_type}{' '}
                chart.
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
      </CardContent>
    </Card>
  );
}
