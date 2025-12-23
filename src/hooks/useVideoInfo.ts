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
        // console.log('useVideoInfo: SUCCESS! Setting videoInfo');
        setVideoInfo(result.data);
      } else {
        // console.error('useVideoInfo: API returned error:', result.error);
        setError(result.error || 'Failed to fetch video information');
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
