import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { useChartData } from '@/pages/home/hooks/use-chart-data';
import {
  buildChartConfig,
  isBarLineAreaChartData,
  isPieChartData,
  isScatterChartData,
  transformChartData,
} from '@/pages/home/lib/utils';
import type { AnalysisSuggestion } from '@/pages/home/lib/validations';
import { ChartArea, TriangleAlert } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
} from 'recharts';

interface ChartPreviewProps {
  chartData: {
    chartId: string;
    datasetId: string;
    suggestion: AnalysisSuggestion;
    enabled?: boolean;
  };
  className?: string;
}

export function ChartPreview({ chartData, className }: ChartPreviewProps) {
  const { chartId, datasetId, suggestion, enabled } = chartData;
  const { data, isLoading, isError } = useChartData({
    datasetId,
    suggestion,
    enabled,
  });

  if (isLoading) {
    return <Skeleton className="h-full min-h-[400px] w-full" />;
  }

  if (isError) {
    return (
      <Empty className="h-full min-h-[400px] w-full">
        <EmptyHeader>
          <EmptyMedia variant="icon-error">
            <TriangleAlert />
          </EmptyMedia>
          <EmptyTitle>Oops! Something went wrong</EmptyTitle>
          <EmptyDescription>
            Unable to load preview right now. Please try again later.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  if (!data) {
    return (
      <Empty className="h-full min-h-[400px] w-full">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ChartArea />
          </EmptyMedia>
          <EmptyTitle>No data available</EmptyTitle>
          <EmptyDescription>
            No data found for this chart. Please try again with different
            parameters.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  switch (suggestion.chart_type) {
    case 'bar': {
      // Type guard to ensure we have bar chart data structure
      if (!isBarLineAreaChartData(data)) {
        return (
          <div className="flex h-full min-h-[200px] items-center justify-center text-xs text-muted-foreground">
            Invalid data format for bar chart
          </div>
        );
      }

      const chartData = transformChartData(data);
      const config = buildChartConfig(data);

      return (
        <ChartContainer
          id={chartId}
          config={config}
          className={cn(
            'aspect-video max-h-[400px] min-h-[250px] w-full border border-dashed p-4',
            className
          )}
        >
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis dataKey="label" tickLine={false} />
            <YAxis tickLine={false} width={64} />

            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />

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
    case 'line': {
      if (!isBarLineAreaChartData(data)) {
        return (
          <div className="flex h-full min-h-[200px] items-center justify-center text-xs text-muted-foreground">
            Invalid data format for line chart
          </div>
        );
      }

      const chartData = transformChartData(data);
      const config = buildChartConfig(data);

      return (
        <ChartContainer
          id={chartId}
          config={config}
          className={cn(
            'aspect-video max-h-[400px] min-h-[250px] w-full border border-dashed p-4',
            className
          )}
        >
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={64} />
            <ChartTooltip content={<ChartTooltipContent />} />
            {data.series.map((series) => (
              <Line
                key={series.name}
                dataKey={series.name}
                type="monotone"
                stroke={`var(--color-${series.name})`}
                strokeWidth={2}
                dot={false}
              />
            ))}
          </LineChart>
        </ChartContainer>
      );
    }
    case 'pie': {
      if (!isPieChartData(data)) {
        return (
          <div className="flex h-full min-h-[200px] items-center justify-center text-xs text-muted-foreground">
            Invalid data format for pie chart
          </div>
        );
      }

      const chartData = transformChartData(data).map((entry, index) => ({
        ...entry,
        fill: `var(--chart-${(index % 5) + 1})`,
      })) as Array<{ label: string; value: number; fill: string }>;
      const config = buildChartConfig(data);

      return (
        <ChartContainer
          id={chartId}
          config={config}
          className={cn(
            'aspect-video max-h-[400px] min-h-[250px] w-full border border-dashed p-4',
            className
          )}
        >
          <PieChart>
            <ChartTooltip
              content={<ChartTooltipContent hideLabel nameKey="label" />}
            />
            <Pie data={chartData} dataKey="value" label nameKey="label" />
          </PieChart>
        </ChartContainer>
      );
    }
    case 'scatter': {
      if (!isScatterChartData(data)) {
        return (
          <div className="flex h-full min-h-[200px] items-center justify-center text-xs text-muted-foreground">
            Invalid data format for scatter chart
          </div>
        );
      }

      const chartData = transformChartData(data);
      const config = buildChartConfig(data);

      return (
        <ChartContainer
          id={chartId}
          config={config}
          className={cn(
            'aspect-video max-h-[400px] min-h-[250px] w-full border border-dashed p-4',
            className
          )}
        >
          <ScatterChart margin={{ top: 10, right: 10, left: -30, bottom: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="x"
              type="number"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              dataKey="y"
              type="number"
              tickLine={false}
              axisLine={false}
              width={64}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Scatter data={chartData} fill="var(--chart-1)" />
          </ScatterChart>
        </ChartContainer>
      );
    }
    default:
      return (
        <div className="flex h-full min-h-[200px] items-center justify-center text-xs text-muted-foreground">
          Preview unavailable for {suggestion.chart_type} charts yet.
        </div>
      );
  }
}
