import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AnalysisCard } from '@/features/dashboard/components/analysis-card';
import { DashboardCanvas } from '@/features/dashboard/components/dashboard-canvas';
import type { DashboardTab } from '@/features/dashboard/components/dashboard-context';
import {
  DashboardProvider,
  useDashboard,
} from '@/features/dashboard/components/dashboard-context';
import type { AnalysisResponse } from '@/features/dashboard/lib/validations';
import { useSteps } from '@/features/steps/components/steps-shell';
import { DatasetSummary } from '@/features/dashboard/components/dataset-summary';
import { ArrowLeft, LayoutDashboard, Sparkles } from 'lucide-react';
import { useMemo } from 'react';

export const StepResults = () => {
  const { dispatch, state } = useSteps();
  const payload = state.payload;

  if (!payload) return null;

  return (
    <DashboardProvider>
      <StepResultsContent
        payload={payload}
        fileName={state.file?.name}
        onReset={() => dispatch({ type: 'RESET' })}
      />
    </DashboardProvider>
  );
};

type StepResultsContentProps = {
  payload: AnalysisResponse;
  fileName?: string;
  onReset: () => void;
};

const StepResultsContent = ({
  payload,
  fileName,
  onReset,
}: StepResultsContentProps) => {
  const { activeTab, setActiveTab, widgets } = useDashboard();

  const addedSuggestionIds = useMemo(
    () => new Set(widgets.map((w) => w.suggestion.id)),
    [widgets]
  );

  const handleTabChange = (value: string) => {
    setActiveTab(value as DashboardTab);
  };

  return (
    <div className="flex w-full flex-col items-center justify-start gap-6 w-full">
      {/* Header with Back Button */}
      <div className="flex w-full items-center justify-between border-b border-border pb-6">
        <div className="flex flex-col items-start justify-start gap-2">
          <p className="text-xs font-light tracking-wider text-muted-foreground uppercase">
            Analysis Results
          </p>
          <h1 className="text-2xl tracking-tight">Your Insights</h1>
        </div>

        <Button onClick={onReset} className="gap-2">
          <ArrowLeft className="size-3.5" />
          <span className="hidden sm:inline">New Analysis</span>
        </Button>
      </div>

      <DatasetSummary
        summary={{
          columns: payload.profile.columns,
          fileName,
          rowCount: payload.profile.row_count,
          columnCount: payload.profile.column_count,
        }}
      />

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className="min-w-full space-y-6"
      >
        <TabsList className="border border-border">
          <TabsTrigger
            value="suggestions"
            className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Sparkles className="size-3" />
            AI Suggestions
          </TabsTrigger>
          <TabsTrigger
            value="dashboard"
            className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <LayoutDashboard className="size-3" />
            Dashboard
          </TabsTrigger>
        </TabsList>

        {/* Suggestions Tab */}
        <TabsContent value="suggestions" className="mt-0">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {payload.suggestions.map((suggestion) => (
              <AnalysisCard
                key={suggestion.id}
                datasetId={payload.dataset_id}
                suggestion={suggestion}
                isAdded={addedSuggestionIds.has(suggestion.id)}
              />
            ))}
          </div>
        </TabsContent>

        {/* Dashboard Tab */}
        <TabsContent value="dashboard" className="mt-0">
          <DashboardCanvas />
        </TabsContent>
      </Tabs>
    </div>
  );
};
