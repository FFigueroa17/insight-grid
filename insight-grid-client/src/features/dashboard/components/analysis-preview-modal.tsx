import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { ChartPreview } from '@/features/dashboard/components/chart-preview';
import type { AnalysisSuggestion } from '@/features/dashboard/lib/validations';
import { useMediaQuery } from '@/hooks/use-media-query';
import { chartIcons } from '@/lib/utils';
import { Eye } from 'lucide-react';
import { useState } from 'react';

const AnalysisPreviewModalContent = ({
  datasetId,
  suggestion,
  isPreviewOpen,
}: {
  datasetId: string;
  suggestion: AnalysisSuggestion;
  isPreviewOpen: boolean;
}) => {
  return (
    <>
      <div className="sm:mt-4 mt-2 h-fit w-full">
        <ChartPreview
          chartData={{
            chartId: `preview-${suggestion.id}`,
            datasetId,
            suggestion,
            enabled: isPreviewOpen,
          }}
        />
      </div>

      <p className="sm:mt-4 mt-3 text-xs text-muted-foreground">
        {suggestion.insight}
      </p>
    </>
  );
};

type AnalysisPreviewModalProps = {
  datasetId: string;
  suggestion: AnalysisSuggestion;
};

export const AnalysisPreviewModal = ({
  datasetId,
  suggestion,
}: AnalysisPreviewModalProps) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const isDesktop = useMediaQuery('(min-width: 768px)');
  const Icon = chartIcons[suggestion.chart_type];

  if (isDesktop) {
    return (
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="gap-2">
            <Eye className="size-3.5" />
            <span className="sr-only text-xs md:not-sr-only">
              Preview
            </span>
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

          <AnalysisPreviewModalContent
            datasetId={datasetId}
            suggestion={suggestion}
            isPreviewOpen={isPreviewOpen}
          />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Eye className="size-3.5" />
          <span className="sr-only text-xs md:not-sr-only">
            Preview
          </span>
        </Button>
      </DrawerTrigger>
      <DrawerContent className="p-4 pb-6">
        <DrawerHeader className="px-0 mt-4">
          <DrawerTitle className="flex items-center gap-2">
            <div className="inline-flex justify-center border border-primary/50 bg-primary/10 p-1.5">
              <Icon className="size-3.5 text-primary" />
            </div>
            {suggestion.title}
          </DrawerTitle>
          <DrawerDescription className="sr-only" />
        </DrawerHeader>

        <div className="no-scrollbar overflow-y-auto">
          <AnalysisPreviewModalContent
            datasetId={datasetId}
            suggestion={suggestion}
            isPreviewOpen={isPreviewOpen}
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
};
