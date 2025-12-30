import { useEffect } from 'react';
import { useAppDispatch } from '@/store/store';
import {
  updateDownloadStatus,
  updateDownloadProgress,
  useAllDownloadsArraySelector,
} from '@/store/global';
import { startDownload } from '@/services/api';
import toast from 'react-hot-toast';
import { triggerDownload } from '@/constants';

const MAX_CONCURRENT_DOWNLOADS = 2;

export const useQueueManager = () => {
  const dispatch = useAppDispatch();

  const downloads = useAllDownloadsArraySelector();

  useEffect(() => {
    const activeDownloads = downloads.filter(
      (d) => d.status === 'downloading',
    ).length;

    if (activeDownloads >= MAX_CONCURRENT_DOWNLOADS) return;

    const nextInQueue = downloads.find(
      (download) => download.status === 'pending',
    );

    if (!nextInQueue) return;

    // --- Execution Logic ---
    const processDownload = async () => {
      const { id, videoInfo, format, quality } = nextInQueue;

      dispatch(updateDownloadStatus({ id, status: 'downloading' }));

      try {
        await startDownload({
          id: id,
          url: videoInfo.url,
          format,
          quality: format === 'mp4' ? quality : undefined,

          onProgress: (progressData) => {
            dispatch(
              updateDownloadProgress({
                id,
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
                id,
                status: 'completed',
                downloadUrl: data.downloadUrl,
                filename: data.filename,
              }),
            );
            //old way where the downloading was working manually
            // if (data.downloadUrl) {
            //   window.location.href = data.downloadUrl;
            // }
            if (data.downloadUrl) {
              // --- NEW FIX FOR iOS PWA ---
              triggerDownload(data.downloadUrl, data.filename);
            }
          },

          onError: (error) => {
            toast.error(`Download failed: ${String(error)}`);
            dispatch(
              updateDownloadStatus({
                id,
                status: 'failed',
                error: String(error),
              }),
            );
          },
        });
      } catch {
        dispatch(
          updateDownloadStatus({ id, status: 'failed', error: 'Start failed' }),
        );
      }
    };

    processDownload();
  }, [downloads, dispatch]);
};
