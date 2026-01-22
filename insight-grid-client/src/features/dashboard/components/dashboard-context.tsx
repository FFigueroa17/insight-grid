import { createWidgetId } from '@/features/dashboard/lib/utils';
import type { AnalysisSuggestion } from '@/features/dashboard/lib/validations';
import { createContext, useContext, useMemo, useState } from 'react';

export type DashboardTab = 'suggestions' | 'dashboard';
export type WidgetSize = 'sm' | 'md' | 'lg';

export type DashboardWidget = {
  widgetId: string;
  datasetId: string;
  suggestion: AnalysisSuggestion;
  size: WidgetSize;
};

type DashboardContextValue = {
  activeTab: DashboardTab;
  setActiveTab: (tab: DashboardTab) => void;
  widgets: DashboardWidget[];
  addWidget: (datasetId: string, suggestion: AnalysisSuggestion) => void;
  removeWidget: (widgetId: string) => void;
  duplicateWidget: (widgetId: string) => void;
  moveWidget: (fromIndex: number, toIndex: number) => void;
  setWidgetSize: (widgetId: string, size: WidgetSize) => void;
};

const DashboardContext = createContext<DashboardContextValue | null>(null);

const DashboardProvider = ({ children }: React.PropsWithChildren) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('suggestions');
  const [widgets, setWidgets] = useState<DashboardWidget[]>([]);

  const addWidget = (datasetId: string, suggestion: AnalysisSuggestion) => {
    setWidgets((prev) => [
      ...prev,
      {
        widgetId: createWidgetId(),
        datasetId,
        suggestion,
        size: 'md',
      },
    ]);
    setActiveTab('dashboard');
  };

  const removeWidget = (widgetId: string) => {
    setWidgets((prev) => prev.filter((widget) => widget.widgetId !== widgetId));
  };

  const duplicateWidget = (widgetId: string) => {
    setWidgets((prev) => {
      const existing = prev.find((widget) => widget.widgetId === widgetId);
      if (!existing) return prev;

      return [
        ...prev,
        {
          ...existing,
          widgetId: createWidgetId(),
        },
      ];
    });
  };

  const moveWidget = (fromIndex: number, toIndex: number) => {
    setWidgets((prev) => {
      if (
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= prev.length ||
        toIndex >= prev.length ||
        fromIndex === toIndex
      ) {
        return prev;
      }

      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const setWidgetSize = (widgetId: string, size: WidgetSize) => {
    setWidgets((prev) =>
      prev.map((widget) =>
        widget.widgetId === widgetId ? { ...widget, size } : widget
      )
    );
  };

  const value = useMemo(
    () => ({
      activeTab,
      setActiveTab,
      widgets,
      addWidget,
      removeWidget,
      duplicateWidget,
      moveWidget,
      setWidgetSize,
    }),
    [activeTab, widgets]
  );

  return <DashboardContext value={value}>{children}</DashboardContext>;
};

const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }

  return context;
};

// eslint-disable-next-line react-refresh/only-export-components
export { DashboardProvider, useDashboard };
