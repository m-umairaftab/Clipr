export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};
export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
export const GENERIC_VIDEO_URL_REGEX = /^(https?:\/\/)[^\s/$.?#].[^\s]{15,}$/;

// src/utils/validators/urlValidator.ts

export function isValidDownloadUrl(rawUrl: string): boolean {
  try {
    const url = new URL(rawUrl);

    // Allow only http / https
    if (!['http:', 'https:'].includes(url.protocol)) {
      return false;
    }

    const hostname = url.hostname.toLowerCase();

    // Block localhost
    if (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '::1'
    ) {
      return false;
    }

    // Block raw IP addresses
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}
