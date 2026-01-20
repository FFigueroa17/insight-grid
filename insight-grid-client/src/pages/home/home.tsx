import { FileUploader } from '@/components/file-uploader';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ExampleDatasetModal } from '@/pages/home/components/example-dataset-modal';
import { StepsReview } from '@/pages/home/components/steps-review';
import { FileSpreadsheet, SparklesIcon } from 'lucide-react';

const MainContent = () => {
  return (
    <div className="my-20 flex flex-1 flex-col items-center justify-center border-y py-20">
      <div className="flex max-w-4xl flex-col items-center justify-center gap-12">
        {/* Header */}
        <div className="flex max-w-xl flex-col items-center justify-center gap-4 text-center">
          <div className="flex items-center justify-center border border-border p-2">
            <SparklesIcon className="size-4" />
          </div>
          <p className="text-sm font-light tracking-wider text-muted-foreground uppercase">
            Data Analysis
          </p>
          <h1 className="text-4xl">Turn your data into insights instantly</h1>
          <p className="font-light text-muted-foreground">
            Upload your dataset and let AI discover patterns, create beautiful
            charts, and build your dashboard in seconds.
          </p>
          <Separator className="mt-4 w-full" />
        </div>

        {/* File Uploader */}
        <div className="flex w-full flex-col items-center justify-center gap-4">
          <FileUploader />

          {/* Analyze with AI Button */}
          <Button size={'lg'} className="gap-2">
            Analyze with AI
            <SparklesIcon className="size-3.5" />
          </Button>

          {/* File Types */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] tracking-wider text-muted-foreground uppercase mt-4">
            <span className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-xs bg-muted-foreground/20 px-2 py-1 text-foreground">
                {' '}
                <FileSpreadsheet className="size-3" />
                .csv, .xlsx{' '}
              </span>
              supported
            </span>
            <span className="text-border">|</span>
            <ExampleDatasetModal />
          </div>
        </div>

        <StepsReview />
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <main className="container mx-auto flex min-h-screen border-x">
      <MainContent />
    </main>
  );
};

export default Home;
