import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { useDashboard } from '@/features/dashboard/components/dashboard-context';
import { WidgetCard } from '@/features/dashboard/components/widget-card';
import { containerAnimation, widgetItemAnimation } from '@/features/dashboard/lib/anim';
import { Blocks } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export const DashboardCanvas = () => {
  const { widgets, setActiveTab } = useDashboard();

  const handleEmptyAddWidget = () => {
    setActiveTab('suggestions');
  };

  const sizeClasses = {
    sm: 'md:col-span-1 min-h-[260px]',
    md: 'md:col-span-1 xl:col-span-2 min-h-[360px]',
    lg: 'md:col-span-2 xl:col-span-3 min-h-[460px]',
  };

  return (
    <AnimatePresence mode="wait">
      {widgets.length === 0 ? (
        <motion.div key="empty" {...containerAnimation}>
          <Empty className="h-full min-h-[400px] w-full border border-dashed border-border">
            <EmptyHeader>
              <EmptyMedia>
                <Blocks className="size-8" />
              </EmptyMedia>
              <EmptyTitle className="text-lg">
                Your dashboard is empty
              </EmptyTitle>
              <EmptyDescription>
                Click below to browse AI chart suggestions or create your first
                custom visualization.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex flex-col items-center gap-2">
              <Button onClick={handleEmptyAddWidget} size="lg" className="px-6">
                Browse AI Suggestions
              </Button>
            </EmptyContent>
          </Empty>
        </motion.div>
      ) : (
        <motion.div
          key="grid"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
          {...containerAnimation}
        >
          <AnimatePresence mode="popLayout">
            {widgets.map((widget, index) => (
              <motion.div
                key={widget.widgetId}
                layout="position"
                {...widgetItemAnimation}
                className={sizeClasses[widget.size]}
              >
                <WidgetCard
                  widget={widget}
                  index={index}
                  total={widgets.length}
                  className="h-full"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
