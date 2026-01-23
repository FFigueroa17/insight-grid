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
import { useSteps } from '@/features/steps/components/steps-shell';
import { useAnalyzeMutation } from '@/features/steps/hooks/use-analyze-mutation';
import { useMediaQuery } from '@/hooks/use-media-query';
import {
  ArrowRight,
  Building2,
  Database,
  FileScan,
  LineChart,
} from 'lucide-react';
import { useState } from 'react';

const ExampleDatasetContent = ({
  handleDatasetLoadExample,
}: {
  handleDatasetLoadExample: () => void;
}) => {
  return (
    <>
      <div className="space-y-6 py-4">
        {/* Company Background */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Building2 className="size-4 text-primary" />
            <h3 className="text-sm font-medium tracking-wide uppercase">
              Company Background
            </h3>
          </div>
          <div className="border-l border-border pl-6">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Cuscatlán Flow S.A. de C.V. is a B2B SaaS company based
              in San Salvador, focused on workflow automation for
              operations, finance, and customer support teams. The
              company serves customers across El Salvador and a few
              neighboring Central America markets, with a product
              that's seeing steady adoption and healthy growth.
            </p>
          </div>
        </div>

        {/* Dataset Nature */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Database className="size-4 text-primary" />
            <h3 className="text-sm font-medium tracking-wide uppercase">
              Dataset Overview
            </h3>
          </div>
          <div className="border-l border-border pl-6">
            <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
              This dataset contains 12 months of operational and
              financial data, including:
            </p>
            <div className="grid sm:grid-cols-2 grid-cols-1 gap-2 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="size-1 shrink-0 bg-foreground" />
                Monthly recurring revenue (MRR) and expansion revenue
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="size-1 shrink-0 bg-foreground" />
                Churn indicators by segment and plan
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="size-1 shrink-0 bg-foreground" />
                Customer acquisition cost (CAC) and acquisition
                channel mix
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="size-1 shrink-0 bg-foreground" />
                Sales pipeline metrics (leads → SQLs → opportunities →
                deals won)
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="size-1 shrink-0 bg-foreground" />
                Support performance (Ticket Volume, First Response
                Time, SLA Breaches)
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="size-1 shrink-0 bg-foreground" />
                Product usage signals (weekly active users)
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Process */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <LineChart className="size-4 text-primary" />
            <h3 className="text-sm font-medium tracking-wide uppercase">
              Analysis Process
            </h3>
          </div>
          <div className="border-l border-border pl-6">
            <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
              Our AI automatically detects patterns and generates
              insights:
            </p>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-start gap-3">
                <span className="font-medium text-primary">01 /</span>
                <span>
                  Identify MRR trends, seasonality, and growth
                  anomalies
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-medium text-primary">02 /</span>
                <span>
                  Compare segments and plans to understand churn risk
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-medium text-primary">03 /</span>
                <span>
                  Connect acquisition channels to CAC efficiency and
                  pipeline outcomes
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-medium text-primary">04 /</span>
                <span>
                  Surface support bottlenecks and their relationship
                  to retention and usage
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Dataset Stats */}
        <div className="grid grid-cols-4 gap-4 border-t border-border pt-4">
          <div className="text-center">
            <p className="text-lg font-semibold text-primary">655</p>
            <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
              Records
            </p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-primary">24</p>
            <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
              Columns
            </p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-primary">12</p>
            <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
              Months
            </p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-primary">
              0.08 MB
            </p>
            <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
              Size
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          className="gap-2 uppercase"
          onClick={handleDatasetLoadExample}
        >
          Load Example Dataset
          <ArrowRight className="size-3.5" />
        </Button>
      </div>
    </>
  );
};

export const ExampleDatasetModal = () => {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const { dispatch } = useSteps();

  const analyzeMutation = useAnalyzeMutation();

  const handleDatasetLoadExample = async () => {
    try {
      // Fetch the example file from the public folder
      const response = await fetch(
        '/cuscatlan_flow_el_salvador_sample_dataset.csv'
      );
      if (!response.ok) {
        throw new Error('Failed to load example dataset');
      }

      // Convert the response to a Blob, then to a File
      const blob = await response.blob();
      const file = new File(
        [blob],
        'cuscatlan_flow_el_salvador_sample_dataset.csv',
        {
          type: 'text/csv',
        }
      );

      // Set the file in the steps context
      dispatch({ type: 'SET_FILE', file });

      // Start the analysis automatically
      dispatch({ type: 'START_ANALYSIS' });
      analyzeMutation.mutate(file);

      // Close the dialog
      setOpen(false);
    } catch (error) {
      console.error('Error loading example dataset:', error);
      dispatch({
        type: 'ANALYSIS_ERROR',
        message:
          'Oh no! Something went wrong while loading the example dataset. Please try again.',
      });
    }
  };

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-1.5 uppercase underline underline-offset-4 transition-all duration-200 hover:text-foreground active:scale-97"
          >
            <FileScan className="size-3.5" />
            View example dataset
          </button>
        </DialogTrigger>
        <DialogContent className="p-6 sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg tracking-tight">
              CUSCATLÁN FLOW S.A. DE C.V.
            </DialogTitle>
            <DialogDescription className="text-xs tracking-wider uppercase">
              SAMPLE ENTERPRISE DATASET
            </DialogDescription>
          </DialogHeader>

          <div className="-mx-4 no-scrollbar max-h-[90vh] overflow-y-auto px-4 pb-4">
            <ExampleDatasetContent
              handleDatasetLoadExample={handleDatasetLoadExample}
            />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-1.5 uppercase underline underline-offset-4 transition-all duration-200 hover:text-foreground active:scale-97"
        >
          <FileScan className="size-3.5" />
          View example dataset
        </button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle className="text-lg tracking-tight">
            CUSCATLÁN FLOW S.A. DE C.V.
          </DrawerTitle>
          <DrawerDescription>
            SAMPLE ENTERPRISE DATASET
          </DrawerDescription>
        </DrawerHeader>

        <div className="no-scrollbar overflow-y-auto px-8">
          <ExampleDatasetContent
            handleDatasetLoadExample={handleDatasetLoadExample}
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
};
