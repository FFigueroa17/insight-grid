import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { Suggestion } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import {
  AreaChart,
  BarChart3,
  Eye,
  HelpCircle,
  LineChart,
  PieChart,
  Plus,
  ScatterChart,
} from 'lucide-react';

const chartIcons = {
  bar: BarChart3,
  line: LineChart,
  pie: PieChart,
  scatter: ScatterChart,
  area: AreaChart,
};

interface AnalysisCardProps {
  suggestion: Suggestion;
}

export function AnalysisCard({ suggestion }: AnalysisCardProps) {
  const Icon = chartIcons[suggestion.chart_type];

  return (
    <Card
      className={cn(
        'group relative overflow-hidden transition-all duration-200',
        'border-border hover:border-foreground/30'
        // isAdded && 'border-foreground bg-secondary'
      )}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-sm leading-tight font-medium text-balance">
            {suggestion.title}
          </CardTitle>
          <Badge
            className="shrink-0 gap-1.5 border-primary/20 text-primary p-3 text-xs tracking-wide capitalize uppercase bg-primary/10"
          >
            <Icon className="size-3.5" />
            {suggestion.chart_type}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="line-clamp-4 pr-4 text-xs leading-relaxed text-muted-foreground">
          {suggestion.insight}
        </p>

        <div className="flex items-center gap-2">
          <Button
            // onClick={() => onAddToDashboard(suggestion)}
            // disabled={isAdded}
            className="flex-1 gap-2 text-xs"
          >
            <Plus className="size-3.5" />
            {/* {isAdded ? 'Added' : 'Add to Dashboard'} */}
            Add to Dashboard
          </Button>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Eye className="size-3.5" />
                <span className="sr-only text-xs md:not-sr-only">Preview</span>
              </Button>
            </DialogTrigger>

            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-sm">
                  <Icon className="h-4 w-4 text-foreground" />
                  {suggestion.title}
                </DialogTitle>
              </DialogHeader>
              <div className="h-80">
                {/* <ChartPreview chartType={suggestion.chart_type} /> */}
              </div>
              <p className="text-xs text-muted-foreground">
                {suggestion.insight}
              </p>
            </DialogContent>
          </Dialog>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <HelpCircle className="size-3.5 text-muted-foreground" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p className="text-xs">
                  <strong>Why this chart?</strong> The AI detected patterns in
                  your {suggestion.parameters.x_axis} and{' '}
                  {suggestion.parameters.y_axis} columns that are best
                  visualized with a {suggestion.chart_type} chart.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </CardContent>
    </Card>
  );
}
