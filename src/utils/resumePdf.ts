import { DEYU_PROFILE } from '../data/deyuProfile';

let cachedPdfBytes: Uint8Array | null = null;
let cachedPdfUrl: string | null = null;

function hasPdfSignature(bytes: Uint8Array): boolean {
  // Valid PDFs start with "%PDF-" (0x25 0x50 0x44 0x46 0x2D)
  if (bytes.byteLength < 1024) return false;
  return (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  );
}

/**
 * Fetches Dr. Deyu Zhou's resume PDF within the authenticated browser context,
 * verifies its binary %PDF- header so an HTML auth/fallback page is never treated
 * as a PDF, and returns a fresh Uint8Array copy.
 */
export async function fetchVerifiedPdfBytes(
  pdfUrl: string = DEYU_PROFILE.resumePath
): Promise<Uint8Array> {
  if (cachedPdfBytes && cachedPdfUrl === pdfUrl && cachedPdfBytes.byteLength > 0) {
    return cachedPdfBytes.slice();
  }

  const attempts: RequestCredentials[] = ['same-origin', 'include'];
  let lastError: Error | null = null;

  for (const credentials of attempts) {
    try {
      const response = await fetch(pdfUrl, {
        credentials,
        cache: 'no-store',
        headers: {
          Accept: 'application/pdf,application/octet-stream;q=0.9,*/*;q=0.8',
        },
      });

      if (!response.ok) {
        lastError = new Error(`Failed to fetch PDF (HTTP ${response.status})`);
        continue;
      }

      const buffer = await response.arrayBuffer();
      const bytes = new Uint8Array(buffer);

      if (!hasPdfSignature(bytes)) {
        lastError = new Error('Received non-PDF response instead of PDF binary');
        continue;
      }

      cachedPdfBytes = bytes;
      cachedPdfUrl = pdfUrl;
      return bytes.slice();
    } catch (err) {
      lastError = err instanceof Error ? err : new Error('Network error fetching PDF');
    }
  }

  throw lastError ?? new Error('Unable to load verified PDF document');
}

/**
 * Downloads the verified binary PDF via an in-memory Blob URL.
 */
export async function downloadResumePdf(
  pdfUrl: string = DEYU_PROFILE.resumePath,
  filename: string = DEYU_PROFILE.resumeDownloadName
): Promise<boolean> {
  try {
    const bytes = await fetchVerifiedPdfBytes(pdfUrl);
    const arrayBuffer = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(arrayBuffer).set(bytes);

    const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = filename;
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 60_000);

    return true;
  } catch {
    return false;
  }
}
