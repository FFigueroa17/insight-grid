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
import {
  buildChartConfig,
  formatAxisValue,
  transformChartData,
} from '@/features/dashboard/lib/utils';
import type { AnalysisSuggestion } from '@/features/dashboard/lib/validations';
import { useChartData } from '@/features/steps/hooks/use-chart-data';
import { cn } from '@/lib/utils';
import { ChartArea, ChartPie, TriangleAlert } from 'lucide-react';
import type { ComponentProps } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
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

interface ChartFrameProps {
  chartId: string;
  config: ComponentProps<typeof ChartContainer>['config'];
  className?: string;
  children: ComponentProps<typeof ChartContainer>['children'];
}

function ChartFrame({
  chartId,
  config,
  className,
  children,
}: ChartFrameProps) {
  return (
    <ChartContainer
      id={chartId}
      config={config}
      className={cn(
        'aspect-video max-h-[400px] min-h-[250px] w-full border border-dashed p-4',
        className
      )}
    >
      {children}
    </ChartContainer>
  );
}

export function ChartPreview({
  chartData,
  className,
}: ChartPreviewProps) {
  const { chartId, datasetId, suggestion, enabled } = chartData;
  const { data, isLoading, isError } = useChartData({
    datasetId,
    suggestion,
    enabled,
  });

  if (isLoading) {
    return (
      <Skeleton className="h-full min-h-[250px] w-full sm:min-h-[400px]" />
    );
  }

  if (isError) {
    return (
      <Empty className="h-full min-h-[250px] w-full sm:min-h-[400px]">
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
      <Empty className="h-full min-h-[250px] w-full sm:min-h-[400px]">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ChartArea />
          </EmptyMedia>
          <EmptyTitle>No data available</EmptyTitle>
          <EmptyDescription>
            No data found for this chart. Please try again with
            different parameters.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  switch (suggestion.chart_type) {
    case 'bar': {
      const chartData = transformChartData(data);
      const config = buildChartConfig(data);

      return (
        <ChartFrame
          chartId={chartId}
          config={config}
          className={className}
        >
          <BarChart
            data={chartData}
            margin={{ top: 0, right: 40, left: -10, bottom: 20 }}
          >
            <CartesianGrid />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={8}
              tickFormatter={formatAxisValue}
            />
            <YAxis
              tickLine={false}
              width={80}
              tickFormatter={formatAxisValue}
            />

            <ChartTooltip
              content={<ChartTooltipContent indicator="line" />}
            />

            <Bar
              dataKey="value"
              fill="var(--chart-2)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartFrame>
      );
    }
    case 'line': {
      const chartData = transformChartData(data);
      const config = buildChartConfig(data);

      return (
        <ChartFrame
          chartId={chartId}
          config={config}
          className={className}
        >
          <LineChart
            data={chartData}
            margin={{ top: 0, right: 40, left: -10, bottom: 20 }}
          >
            <CartesianGrid />

            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={8}
              tickFormatter={formatAxisValue}
            />
            <YAxis
              tickLine={false}
              width={64}
              tickFormatter={formatAxisValue}
            />

            <ChartTooltip
              content={<ChartTooltipContent indicator="line" />}
            />

            <Line
              dataKey="value"
              type="monotone"
              stroke="var(--chart-2)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartFrame>
      );
    }
    case 'pie': {
      const chartData = transformChartData(data);
      const config = buildChartConfig(data);

      return (
        <ChartFrame
          chartId={chartId}
          config={config}
          className={className}
        >
          <PieChart>
            <ChartTooltip
              content={
                <ChartTooltipContent
                  indicator="line"
                  nameKey="label"
                />
              }
            />
            <ChartLegend
              content={<ChartLegendContent nameKey="label" />}
            />

            <Pie
              data={chartData}
              dataKey="value"
              nameKey="label"
              label
            />
          </PieChart>
        </ChartFrame>
      );
    }
    case 'scatter': {
      const chartData = transformChartData(data);
      const config = buildChartConfig(data);

      return (
        <ChartFrame
          chartId={chartId}
          config={config}
          className={className}
        >
          <ScatterChart
            margin={{ top: 0, right: 40, left: -10, bottom: 20 }}
          >
            <CartesianGrid />
            <XAxis dataKey="x" type="number" tickLine={false} />
            <YAxis
              dataKey="y"
              type="number"
              tickLine={false}
              width={64}
            />

            <ChartTooltip content={<ChartTooltipContent />} />

            <Scatter
              data={chartData}
              dataKey="x"
              fill="var(--chart-2)"
            />
          </ScatterChart>
        </ChartFrame>
      );
    }
    case 'area': {
      const chartData = transformChartData(data);
      const config = buildChartConfig(data);

      return (
        <ChartFrame
          chartId={chartId}
          config={config}
          className={className}
        >
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 0, right: 40, left: -10, bottom: 20 }}
          >
            <CartesianGrid />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={8}
              textAnchor="start"
              tickFormatter={formatAxisValue}
            />
            <YAxis
              dataKey="value"
              tickLine={false}
              width={80}
              tickFormatter={formatAxisValue}
            />

            <ChartTooltip
              content={<ChartTooltipContent indicator="line" />}
            />

            <defs>
              <linearGradient
                id={`fill-${chartId}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="var(--chart-2)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--chart-2)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>

            <Area
              dataKey="value"
              type="natural"
              fill={`url(#fill-${chartId})`}
              fillOpacity={0.4}
              stroke="var(--chart-2)"
            />
          </AreaChart>
        </ChartFrame>
      );
    }
    case 'radar': {
      const chartData = transformChartData(data);
      const config = buildChartConfig(data);

      return (
        <ChartFrame
          chartId={chartId}
          config={config}
          className={className}
        >
          <RadarChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />

            <PolarAngleAxis
              dataKey="label"
              tickFormatter={formatAxisValue}
            />
            <PolarGrid />
            <Radar
              dataKey="value"
              fill="var(--chart-2)"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ChartFrame>
      );
    }
    case 'radialbar': {
      const config = buildChartConfig(data);
      const chartData = transformChartData(data);

      return (
        <ChartFrame
          chartId={chartId}
          config={config}
          className={className}
        >
          <RadialBarChart
            data={chartData}
            innerRadius={20}
            outerRadius={130}
          >
            <ChartTooltip
              content={
                <ChartTooltipContent
                  indicator="line"
                  nameKey="label"
                />
              }
            />

            <ChartLegend
              content={<ChartLegendContent nameKey="label" />}
            />

            <PolarGrid gridType="circle" />
            <RadialBar dataKey="value" />
          </RadialBarChart>
        </ChartFrame>
      );
    }
    default:
      return (
        <Empty className="h-full min-h-[250px] w-full sm:min-h-[400px]">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ChartPie />
            </EmptyMedia>
            <EmptyTitle>Preview unavailable</EmptyTitle>
            <EmptyDescription>
              Preview unavailable for {suggestion.chart_type} charts
              yet.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      );
  }
}
