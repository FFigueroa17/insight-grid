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
  ArrowRight,
  Building2,
  Database,
  FileScan,
  LineChart,
} from 'lucide-react';

export const ExampleDatasetModal = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="cursor-pointer uppercase underline underline-offset-4 transition-all hover:text-foreground inline-flex items-center gap-1.5 active:scale-97 duration-200"
        >
          <FileScan className="size-3.5" />
          View example dataset
        </button>
      </DialogTrigger>
      <DialogContent className="p-6 sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg tracking-tight">
            NEXUS DYNAMICS INC.
          </DialogTitle>
          <DialogDescription className="text-xs tracking-wider uppercase">
            Sample Enterprise Dataset
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Company Background */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Building2 className="size-4 text-foreground" />
              <h3 className="text-sm font-medium tracking-wide uppercase">
                Company Background
              </h3>
            </div>
            <div className="border-l border-border pl-6">
              <p className="text-xs leading-relaxed text-muted-foreground">
                Nexus Dynamics Inc. is a mid-size B2B SaaS company founded in
                2019, specializing in workflow automation solutions for
                enterprise clients. With headquarters in San Francisco and
                offices in London and Singapore, the company has grown from 15
                to 280 employees and serves over 2,400 business customers
                globally.
              </p>
            </div>
          </div>

          {/* Dataset Nature */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Database className="size-4 text-foreground" />
              <h3 className="text-sm font-medium tracking-wide uppercase">
                Dataset Overview
              </h3>
            </div>
            <div className="border-l border-border pl-6">
              <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
                This dataset contains 18 months of operational and financial
                data including:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-1 bg-foreground" />
                  Monthly recurring revenue (MRR)
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-1 bg-foreground" />
                  Customer acquisition costs
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-1 bg-foreground" />
                  Churn rate by segment
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-1 bg-foreground" />
                  Support ticket volume
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-1 bg-foreground" />
                  Sales pipeline metrics
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-1 bg-foreground" />
                  Product usage analytics
                </div>
              </div>
            </div>
          </div>

          {/* Analysis Process */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <LineChart className="size-4 text-foreground" />
              <h3 className="text-sm font-medium tracking-wide uppercase">
                Analysis Process
              </h3>
            </div>
            <div className="border-l border-border pl-6">
              <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
                Our AI will automatically detect patterns and generate insights:
              </p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-start gap-3">
                  <span className="font-medium text-foreground">01 /</span>
                  <span>Identify revenue trends and growth anomalies</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-medium text-foreground">02 /</span>
                  <span>Correlate customer segments with churn patterns</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-medium text-foreground">03 /</span>
                  <span>Surface operational bottlenecks in support data</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-medium text-foreground">04 /</span>
                  <span>Generate actionable dashboard recommendations</span>
                </div>
              </div>
            </div>
          </div>

          {/* Dataset Stats */}
          <div className="grid grid-cols-4 gap-4 border-t border-border pt-4">
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">12.4K</p>
              <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
                Records
              </p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">24</p>
              <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
                Columns
              </p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">18</p>
              <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
                Months
              </p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">2.1 MB</p>
              <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
                Size
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button className="gap-2 uppercase">
            Load Example Dataset
            <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
