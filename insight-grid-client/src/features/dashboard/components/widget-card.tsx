import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ResponsiveTooltip } from '@/components/ui/responsive-tooltip';
import { ChartPreview } from '@/features/dashboard/components/chart-preview';
import { cn } from '@/lib/utils';
import {
  AreaChart,
  ArrowDown,
  ArrowUp,
  BadgeQuestionMark,
  BarChart3,
  Copy,
  LineChart,
  Maximize2,
  Minimize2,
  MoreVertical,
  PieChart,
  ScatterChart,
  Square,
  Trash2,
} from 'lucide-react';
import type {
  DashboardWidget,
  WidgetSize,
} from './dashboard-context';
import { useDashboard } from './dashboard-context';

const chartIcons = {
  bar: BarChart3,
  line: LineChart,
  pie: PieChart,
  scatter: ScatterChart,
  area: AreaChart,
  radar: AreaChart,
  radialbar: AreaChart,
};

const sizeLabels: Record<WidgetSize, string> = {
  sm: 'Small',
  md: 'Medium',
  lg: 'Large',
};

type WidgetCardProps = {
  widget: DashboardWidget;
  index: number;
  total: number;
  className?: string;
};

export const WidgetCard = ({
  widget,
  index,
  total,
  className,
}: WidgetCardProps) => {
  const {
    activeTab,
    removeWidget,
    duplicateWidget,
    moveWidget,
    setWidgetSize,
  } = useDashboard();

  const Icon = chartIcons[widget.suggestion.chart_type];

  const isFirst = index === 0;
  const isLast = index === total - 1;

  return (
    <Card className={cn('flex h-full flex-col', className)}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-1">
        {/* Widget Title and Badge */}
        <div className="space-y-1">
          <CardTitle className="text-base font-normal tracking-wide text-balance uppercase">
            {widget.suggestion.title}
          </CardTitle>
          <Badge className="w-fit gap-1.5 border-primary/20 bg-primary/10 text-[10px] tracking-wide text-primary uppercase">
            <Icon className="size-3.5" />
            {widget.suggestion.chart_type}
          </Badge>
        </div>

        <div className="flex items-center gap-1">
          {widget.suggestion.insight && (
            <ResponsiveTooltip
              content={
                <p className="text-xs leading-relaxed">
                  {widget.suggestion.insight}
                </p>
              }
              className="w-auto max-w-sm p-4"
            >
              <Button
                variant="ghost"
                size="icon"
                aria-label="Show insight"
              >
                <BadgeQuestionMark className="size-3.5" />
              </Button>
            </ResponsiveTooltip>
          )}

          {/* Widget Options */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Widget options"
              >
                <MoreVertical className="size-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-36">
              <DropdownMenuRadioGroup
                value={widget.size}
                onValueChange={(value) =>
                  setWidgetSize(widget.widgetId, value as WidgetSize)
                }
              >
                <DropdownMenuRadioItem value="sm">
                  <Minimize2 className="size-3.5" />
                  {sizeLabels.sm}
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="md">
                  <Square className="size-3.5" />
                  {sizeLabels.md}
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="lg">
                  <Maximize2 className="size-3.5" />
                  {sizeLabels.lg}
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                disabled={isFirst}
                onClick={() => moveWidget(index, index - 1)}
              >
                <ArrowUp className="size-3.5" />
                Move Up
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={isLast}
                onClick={() => moveWidget(index, index + 1)}
              >
                <ArrowDown className="size-3.5" />
                Move Down
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => duplicateWidget(widget.widgetId)}
              >
                <Copy className="size-3.5" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => removeWidget(widget.widgetId)}
              >
                <Trash2 className="size-3.5" />
                Remove
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      {/* Chart Preview */}
      <CardContent className="no-scrollbar flex-1 overflow-x-auto overflow-y-hidden relative">
        <ChartPreview
          chartData={{
            chartId: `dashboard-${widget.widgetId}`,
            datasetId: widget.datasetId,
            suggestion: widget.suggestion,
            enabled: activeTab === 'dashboard',
          }}
          className="w-[160%] sm:w-full border-none"
        />
      </CardContent>
    </Card>
  );
};
