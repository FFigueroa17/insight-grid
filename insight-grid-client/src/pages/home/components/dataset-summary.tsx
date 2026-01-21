import { Badge } from '@/components/ui/badge';
import { Columns3, FileSpreadsheet, Table } from 'lucide-react';

type Props = {
  detectedColumns: string[];
};

export const DatasetSummary = ({ detectedColumns }: Props) => {
  return (
    <div className="flex w-fit flex-col justify-center gap-3 border border-border bg-card px-4 py-3 sm:flex-row sm:items-center self-start">
      <div className="flex min-w-0 items-center gap-2 rounded-xs bg-muted-foreground/10 px-2 py-1">
        <FileSpreadsheet className="size-3.5 shrink-0 text-muted-foreground" />
        <span className="truncate text-xs font-light tracking-wider uppercase">
          {'sales_data_2025.csv'}
        </span>
      </div>

      <div className="hidden h-4 w-px bg-border sm:block" />

      <div className="flex shrink-0 items-center gap-3 text-[11px] text-muted-foreground">
        {/* Rows */}
        <p className="flex items-center gap-1.5">
          <Table className="h-3 w-3" />
          <span className="font-medium text-foreground">{'12,847'}</span> rows
        </p>

        {/* Columns */}
        <p className="flex items-center gap-1.5">
          <Columns3 className="h-3 w-3" />
          <span className="font-medium text-foreground">{'15'}</span> cols
        </p>
      </div>

      <div className="hidden h-4 w-px bg-border sm:block" />

      {/* Detected Columns */}
      <div className="flex min-w-0 flex-1 flex-wrap gap-1">
        {detectedColumns.slice(0, 6).map((col) => (
          <Badge
            key={col}
            variant="secondary"
            className="h-5 border border-border px-1.5 py-0 text-[10px] font-normal"
          >
            {col}
          </Badge>
        ))}
        {detectedColumns.length > 6 && (
          <Badge
            variant="secondary"
            className="h-5 border border-border px-1.5 py-0 text-[10px] font-normal"
          >
            +{detectedColumns.length - 6}
          </Badge>
        )}
      </div>
    </div>
  );
};
