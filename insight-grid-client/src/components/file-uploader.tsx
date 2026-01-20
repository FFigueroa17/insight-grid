import { Button } from '@/components/ui/button';
import { cn, getFileUploadErrorMessage } from '@/lib/utils';
import { FileSpreadsheet, TriangleAlert, Upload, X } from 'lucide-react';
import { useState } from 'react';
import { useDropzone } from 'react-dropzone';

type FileUploaderProps = {
  file: File | null;
  onFileChange: (file: File | null) => void;
};

export const FileUploader = ({ file, onFileChange }: FileUploaderProps) => {
  const [error, setError] = useState<string | null>(null);

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      accept: {
        'text/csv': ['.csv'],
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': [
          '.xlsx',
        ],
      },
      multiple: false,
      maxSize: 10 * 1024 * 1024, // 10MB
      maxFiles: 1,
      noClick: Boolean(file),
      onDrop: (acceptedFiles, fileRejections) => {
        if (fileRejections.length > 0) {
          setError(getFileUploadErrorMessage(fileRejections[0]));
          onFileChange(null);
        } else {
          setError(null);
          onFileChange(acceptedFiles[0] ?? null);
        }
      },
    });

  const selectedFile = file;

  return (
    <div
      {...getRootProps({
        className: cn(
          'flex h-[200px] w-full md:w-[60%] flex-col items-center justify-center gap-1 border border-dashed shadow-none transition-shadow duration-300 hover:shadow-lg',
          selectedFile ? 'cursor-default' : 'cursor-pointer',
          isDragActive && !isDragReject
            ? 'border-primary bg-primary/5'
            : isDragReject
              ? 'border-destructive bg-destructive/5'
              : 'border-muted-foreground'
        ),
      })}
    >
      <input {...getInputProps()} />
      <div
        className={cn(
          'mb-4 flex items-center justify-center border p-2',
          isDragReject ? 'border-destructive' : 'border-border'
        )}
      >
        <Upload className={cn('size-6', isDragReject && 'text-destructive')} />
      </div>

      {selectedFile ? (
        <div className="flex items-center gap-3 border border-border bg-secondary px-3.5 py-2.5">
          <FileSpreadsheet className="mb-0.5 size-3.5 text-foreground" />
          <span className="text-xs tracking-wide text-foreground uppercase">
            {selectedFile.name}
          </span>
          <Button
            size={'icon-xs'}
            onClick={(event) => {
              event.stopPropagation();
              onFileChange(null);
            }}
          >
            <X className="size-3 cursor-pointer" />
          </Button>
        </div>
      ) : (
        <>
          <p className="text-sm tracking-wider uppercase">
            {isDragActive
              ? 'Drop your file here...'
              : isDragReject
                ? 'Invalid file type'
                : 'Drop dataset here'}
          </p>
          <p className="max-w-xs text-center text-sm font-light text-muted-foreground">
            Or click to browse files
          </p>
        </>
      )}

      {error && (
        <div className="mt-2 flex items-center gap-2 rounded-xs bg-destructive/5 p-2 text-sm text-destructive">
          <TriangleAlert className="size-4" />
          <p className="text-xs tracking-wide text-destructive uppercase">
            {error}
          </p>
        </div>
      )}
    </div>
  );
};
