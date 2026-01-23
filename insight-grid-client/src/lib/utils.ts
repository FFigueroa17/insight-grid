import { clsx, type ClassValue } from 'clsx';
import {
  AreaChart,
  BarChart3,
  LineChart,
  PieChart,
  ScatterChart,
} from 'lucide-react';
import type { FileRejection } from 'react-dropzone';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const chartIcons = {
  bar: BarChart3,
  line: LineChart,
  pie: PieChart,
  scatter: ScatterChart,
  area: AreaChart,
  radar: AreaChart,
  radialbar: AreaChart,
};

/**
 * Converts a FileRejection to a user-friendly error message.
 *
 * @param rejection - FileRejection from react-dropzone
 * @returns Error message string
 */
export function getFileUploadErrorMessage(
  rejection: FileRejection
): string {
  const errorCode = rejection.errors[0]?.code;

  switch (errorCode) {
    case 'file-invalid-type':
      return 'Invalid file type. Please upload a CSV or XLSX file.';
    case 'file-too-large':
      return 'File is too large. Maximum size is 10MB.';
    case 'file-too-small':
      return 'File is too small.';
    case 'too-many-files':
      return 'Only one file is allowed.';
    default:
      return (
        rejection.errors[0]?.message ||
        'File upload failed. Please try again.'
      );
  }
}
