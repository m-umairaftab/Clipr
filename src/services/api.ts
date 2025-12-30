import {
  TFetchVideoInfoParams,
  TFetchVideoInfoResponse,
  TStartDownloadParams,
} from '@/utils/types';
import axios from 'axios';

export const fetchVideoInfo = async (
  params: TFetchVideoInfoParams,
): Promise<TFetchVideoInfoResponse> => {
  try {
    const response = await axios.post('/api/video-info', params);
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : 'Failed to fetch video info',
    };
  }
};
const abortControllers = new Map<string, AbortController>();

export const cancelDownloadRequest = (id: string) => {
  const controller = abortControllers.get(id);
  if (controller) {
    controller.abort();
    abortControllers.delete(id);
  }
};

export const startDownload = async (
  params: TStartDownloadParams & { id: string },
): Promise<void> => {
  const { id, url, format, quality, onProgress, onComplete, onError } = params;
  const controller = new AbortController();
  abortControllers.set(id, controller);
  try {
    const response = await fetch('/api/download', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, format, quality }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('No response body');
    }

    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter((line) => line.trim());

      for (const line of lines) {
        try {
          const data = JSON.parse(line);

          if (data.type === 'progress') {
            onProgress({
              progress: data.progress,
              speed: data.speed,
              eta: data.eta,
            });
          } else if (data.type === 'complete') {
            if (data.success) {
              onComplete({
                downloadUrl: data.downloadUrl,
                filename: data.filename,
              });
            } else {
              onError(data.error || 'Download failed');
            }
          } else if (data.type === 'error') {
            onError(data.error);
          }
        } catch {
          // console.error('Failed to parse stream data:', parseError);
        }
      }
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      return;
    }
    onError(error instanceof Error ? error.message : 'Download failed');
  }
};
