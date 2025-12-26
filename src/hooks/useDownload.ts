import { useCallback } from 'react';
import { startDownload } from '@/services/api';
import { TDownload } from '@/utils/types';
import { useAppDispatch } from '@/store/store';
import { TStartDownloadParams } from './types';
import {
  addDownload,
  updateDownloadProgress,
  updateDownloadStatus,
} from '@/store/global';
import toast from 'react-hot-toast';

export const useDownload = () => {
  const dispatch = useAppDispatch();

  const initiateDownload = useCallback(
    async (params: TStartDownloadParams) => {
      const { videoInfo, format, quality } = params;

      // console.log('useDownload: Starting download', params);
      // Create download entry
      const downloadId = crypto.randomUUID();
      const download: TDownload = {
        id: downloadId,
        videoInfo,
        format,
        quality: format === 'mp3' ? 'audio' : quality,
        status: 'pending',
        progress: {
          progress: 0,
          speed: null,
          eta: null,
          downloadedBytes: null,
          totalBytes: null,
        },
        downloadUrl: null,
        filename: null,
        error: null,
        startedAt: Date.now(),
        completedAt: null,
      };

      // Add to Redux
      dispatch(addDownload(download));
      // console.log('useDownload: Added to Redux');
      // Update status to downloading
      dispatch(
        updateDownloadStatus({
          id: downloadId,
          status: 'downloading',
        }),
      );

      // Start download
      await startDownload({
        url: videoInfo.url,
        format,
        quality: format === 'mp4' ? quality : undefined,
        onProgress: (progressData) => {
          // console.log('Progress:', progressData.progress + '%');
          dispatch(
            updateDownloadProgress({
              id: downloadId,
              progress: {
                progress: progressData.progress,
                speed: progressData.speed,
                eta: progressData.eta,
                downloadedBytes: null,
                totalBytes: null,
              },
            }),
          );
        },
        onComplete: (data) => {
          // console.log('Download complete:', data);
          dispatch(
            updateDownloadStatus({
              id: downloadId,
              status: 'completed',
              downloadUrl: data.downloadUrl,
              filename: data.filename,
            }),
          );
        },
        onError: (error) => {
          // console.error('Download error:', error);
          toast.error('Download error ' + error);
          dispatch(
            updateDownloadStatus({
              id: downloadId,
              status: 'failed',
              error,
            }),
          );
        },
      });
    },
    [dispatch],
  );

  return { initiateDownload };
};
