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

      // const downloadId = crypto.randomUUID();
      const downloadId = `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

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

      dispatch(addDownload(download));
      dispatch(
        updateDownloadStatus({
          id: downloadId,
          status: 'downloading',
        }),
      );

      await startDownload({
        url: videoInfo.url,
        format,
        quality: format === 'mp4' ? quality : undefined,

        onProgress: (progressData) => {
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
          dispatch(
            updateDownloadStatus({
              id: downloadId,
              status: 'completed',
              downloadUrl: data.downloadUrl,
              filename: data.filename,
            }),
          );

          // Redirect Logic (Browser Download Trigger)
          if (data.downloadUrl) {
            window.location.href = data.downloadUrl;
          }
        },

        onError: (error) => {
          toast.error(`Download failed: ${String(error)}`);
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
