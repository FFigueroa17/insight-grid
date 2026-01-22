import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { AnalysisResponse } from '@/features/dashboard/lib/validations';
import { Columns3, FileSpreadsheet, Table } from 'lucide-react';

type Props = {
  summary: {
    columns: AnalysisResponse['profile']['columns'];
    fileName?: string;
    rowCount: number;
    columnCount: number;
  };
};

export const DatasetSummary = ({ summary }: Props) => {
  const { columns, fileName, rowCount, columnCount } = summary;

  return (
    <div className="flex w-fit flex-col justify-center gap-3 self-start border border-border bg-card px-4 py-3 sm:flex-row sm:items-center">
      <div className="flex min-w-0 items-center gap-2 rounded-xs bg-muted-foreground/10 px-2 py-1">
        <FileSpreadsheet className="size-3.5 shrink-0 text-muted-foreground" />
        <span className="truncate text-xs font-light tracking-wider uppercase">
          {fileName ?? 'uploaded_dataset.csv'}
        </span>
      </div>

      <div className="hidden h-4 w-px bg-border sm:block" />

      <div className="flex shrink-0 items-center gap-3 text-[11px] text-muted-foreground">
        {/* Rows */}
        <p className="flex items-center gap-1.5">
          <Table className="size-3.5" />
          <span className="font-medium text-foreground">
            {rowCount.toLocaleString()}
          </span>{' '}
          rows
        </p>

        {/* Columns */}
        <p className="flex items-center gap-1.5">
          <Columns3 className="size-3.5 shrink-0" />
          <span className="font-medium text-foreground">
            {columnCount.toLocaleString()}
          </span>{' '}
          cols
        </p>
      </div>

      <div className="hidden h-4 w-px bg-border sm:block" />

      {/* Detected Columns */}
      <div className="flex min-w-0 flex-1 flex-wrap gap-1">
        {columns.slice(0, 6).map((col) => (
          <Badge
            key={col.name}
            variant="secondary"
            className="h-5 border border-border px-1.5 py-0 text-xs font-normal"
          >
            {col.name}
          </Badge>
        ))}

        {columns.length > 6 && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge
                variant="secondary"
                className="h-5 cursor-pointer border border-border px-1.5 py-0 text-xs font-normal"
              >
                +{columns.length - 6}
              </Badge>
            </TooltipTrigger>
            <TooltipContent className="flex max-w-xs flex-wrap gap-1 p-4">
              {columns.slice(6).map((col) => (
                <Badge
                  key={col.name}
                  variant="secondary"
                  className="h-5 border border-border px-1.5 py-0 text-xs font-normal"
                >
                  {col.name}
                </Badge>
              ))}
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </div>
  );
};
