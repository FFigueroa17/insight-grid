import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { FileRejection } from "react-dropzone"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Converts a FileRejection to a user-friendly error message.
 * 
 * @param rejection - FileRejection from react-dropzone
 * @returns Error message string
 */
export function getFileUploadErrorMessage(rejection: FileRejection): string {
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
      return rejection.errors[0]?.message || 'File upload failed. Please try again.';
  }
}
