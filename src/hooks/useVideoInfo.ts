import { useState, useCallback } from 'react';
import { fetchVideoInfo } from '@/services/api';
import { TVideoInfo } from '@/utils/types';
import { TUseVideoInfoReturn } from './types';

export const useVideoInfo = (): TUseVideoInfoReturn => {
  const [videoInfo, setVideoInfo] = useState<TVideoInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchVideo = useCallback(async (url: string) => {
    // console.log('useVideoInfo: Starting fetch');
    // console.log('URL:', url);

    if (!url.trim()) {
      // console.error('useVideoInfo: Empty URL');
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError(null);
    setVideoInfo(null);
    // console.log('useVideoInfo: States reset, calling API...');

    try {
      const result = await fetchVideoInfo({ url });
      // console.log('useVideoInfo: API result:', result);

      if (result.success && result.data) {
        setVideoInfo(result.data);
      } else {
        const errorString = result.error || '';
        let finalMessage = 'Failed to fetch video information';

        // Checking if the error string contains the status codes
        if (errorString.includes('400')) {
          finalMessage = 'Invalid URL: Please check the link and try again.';
        } else if (errorString.includes('500')) {
          finalMessage = 'Server Error:Failed to fetch this video.';
        } else {
          finalMessage = errorString;
        }
        // Set the state for your UI
        setError(finalMessage);
      }
    } catch {
      // console.error('useVideoInfo: Caught exception:', err);
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
      // console.log('useVideoInfo: Fetch complete');
    }
  }, []);

  const clearVideoInfo = useCallback(() => {
    setVideoInfo(null);
    setError(null);
  }, []);

  return {
    videoInfo,
    loading,
    error,
    fetchVideo,
    clearVideoInfo,
  };
};
