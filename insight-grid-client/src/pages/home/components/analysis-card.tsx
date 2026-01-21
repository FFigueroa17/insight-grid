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
import { Skeleton } from '@/components/ui/skeleton';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { fetchChartData, type ChartDataRequest } from '@/pages/home/lib/queries';
import type { AnalysisSuggestion, ChartData } from '@/pages/home/lib/validations';
import { useQuery } from '@tanstack/react-query';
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
import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from 'recharts';

const chartIcons = {
  bar: BarChart3,
  line: LineChart,
  pie: PieChart,
  scatter: ScatterChart,
  area: AreaChart,
};

interface AnalysisCardProps {
  datasetId: string;
  suggestion: AnalysisSuggestion;
}

const buildChartConfig = (data: ChartData): ChartConfig =>
  data.series.reduce<ChartConfig>((config, series, index) => {
    const colorIndex = (index % 5) + 1;
    config[series.name] = {
      label: series.name,
      color: `var(--chart-${colorIndex})`,
    };
    return config;
  }, {});

const ChartPreview = ({
  chartId,
  chartType,
  data,
}: {
  chartId: string;
  chartType: AnalysisSuggestion['chart_type'];
  data: ChartData;
}) => {
  switch (chartType) {
    case 'bar': {
      const chartData = data.labels.map((label, index) => {
        const row: Record<string, number | string> = { label };
        data.series.forEach((series) => {
          row[series.name] = series.data[index] ?? 0;
        });
        return row;
      });

      const config = buildChartConfig(data);

      return (
        <ChartContainer id={chartId} className="h-full" config={config}>
          <BarChart data={chartData} margin={{ left: 12, right: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={64} />
            <ChartTooltip content={<ChartTooltipContent />} />
            {data.series.map((series) => (
              <Bar
                key={series.name}
                dataKey={series.name}
                fill={`var(--color-${series.name})`}
                radius={[4, 4, 0, 0]}
              />
            ))}
          </BarChart>
        </ChartContainer>
      );
    }
    default:
      return (
        <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
          Preview unavailable for {chartType} charts yet.
        </div>
      );
  }
};

export function AnalysisCard({ datasetId, suggestion }: AnalysisCardProps) {
  const Icon = chartIcons[suggestion.chart_type];
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const chartRequest = useMemo<ChartDataRequest>(
    () => ({
      chart_type: suggestion.chart_type,
      parameters: suggestion.parameters,
    }),
    [suggestion.chart_type, suggestion.parameters]
  );

  const { data, isLoading, isError } = useQuery({
    queryKey: ['chart-data', datasetId, suggestion.id, chartRequest],
    queryFn: () => fetchChartData(datasetId, chartRequest),
    enabled: isPreviewOpen,
  });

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
          <Badge className="shrink-0 gap-1.5 border-primary/20 bg-primary/10 p-3 text-xs tracking-wide text-primary capitalize uppercase">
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

          <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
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
                {isLoading && <Skeleton className="h-full w-full" />}
                {isError && (
                  <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                    Unable to load preview right now.
                  </div>
                )}
                {data && (
                  <ChartPreview
                    chartId={`preview-${suggestion.id}`}
                    chartType={suggestion.chart_type}
                    data={data}
                  />
                )}
                {!isLoading && !isError && !data && (
                  <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                    No preview data available.
                  </div>
                )}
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
                  your {suggestion.parameters.x_axis}
                  {suggestion.parameters.y_axis
                    ? ` and ${suggestion.parameters.y_axis}`
                    : ''}{' '}
                  columns that are best visualized with a{' '}
                  {suggestion.chart_type} chart.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </CardContent>
    </Card>
  );
}
