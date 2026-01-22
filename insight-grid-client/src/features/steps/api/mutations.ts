import { analysisResponseSchema } from '@/features/dashboard/lib/validations';

/**
 * Uploads a file for analysis to the server's /datasets/analyze endpoint.
 *
 * The file is sent as multipart/form-data using a POST request.
 * Upon success, the response JSON is returned. On error, an exception is thrown with the server's response text.
 *
 * @param file - The file to upload for analysis.
 * @returns The server response parsed as JSON.
 * @throws If the server responds with a non-2xx status, throws an Error with response text.
 */
export const analyzeDatasetFile = async (file: File) => {
  const form = new FormData();
  form.append('file', file);

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/datasets/analyze?include_details=false`,
    {
      method: 'POST',
      body: form,
    }
  );

  if (!res.ok) {
    throw new Error(await res.text());
  }

  // Wait for 4 seconds
  // await new Promise((resolve) => setTimeout(resolve, 4000));

  const data = await res.json();
  const parsed = analysisResponseSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error(
      `Invalid analyze response: ${parsed.error.issues
        .map((issue) => issue.message)
        .join(', ')}`
    );
  }

  return parsed.data;
};
