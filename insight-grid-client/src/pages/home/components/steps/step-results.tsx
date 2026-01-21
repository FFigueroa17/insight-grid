import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockSuggestions } from '@/lib/mock-data';
import { AnalysisCard } from '@/pages/home/components/analysis-card';
import { DatasetSummary } from '@/pages/home/components/dataset-summary';
import { useSteps } from '@/pages/home/components/steps-shell';
import { ArrowLeft, LayoutDashboard, Sparkles } from 'lucide-react';

const detectedColumns = [
  'name',
  'age',
  'email',
  'phone',
  'address',
  'city',
  'state',
];

export const StepResults = () => {
  const { dispatch } = useSteps();

  return (
    <div className="flex w-full flex-col items-center justify-start gap-6">
      {/* Header with Back Button */}
      <div className="flex w-full items-center justify-between border-b border-border pb-6">
        <div className="flex flex-col items-start justify-start gap-2">
          <p className="text-xs font-light tracking-wider text-muted-foreground uppercase">
            Analysis Results
          </p>
          <h1 className="text-2xl tracking-tight">Your Insights</h1>
        </div>

        <Button onClick={() => dispatch({ type: 'RESET' })} className="gap-2">
          <ArrowLeft className="size-3.5" />
          <span className="hidden sm:inline">New Analysis</span>
        </Button>
      </div>

      <DatasetSummary detectedColumns={detectedColumns} />

      {/* Tabs */}
      <Tabs value="suggestions" className="space-y-6">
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
            {mockSuggestions.map((suggestion) => (
              <AnalysisCard key={suggestion.id} suggestion={suggestion} />
            ))}
          </div>
        </TabsContent>

        {/* Dashboard Tab */}
        <TabsContent value="dashboard" className="mt-0"></TabsContent>
      </Tabs>
    </div>
  );
};
