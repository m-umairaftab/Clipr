import { useCallback } from 'react';
import { TDownload } from '@/utils/types';
import { useAppDispatch } from '@/store/store';
import { TStartDownloadParams } from './types';
import { addDownload } from '@/store/global';

export const useDownload = () => {
  const dispatch = useAppDispatch();

  const initiateDownload = useCallback(
    async (params: TStartDownloadParams) => {
      const { videoInfo, format, quality } = params;
      // I am not using crypto.random function because it is a browser function but i need to run my app on mobiles also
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

      // console.log('Added to Queue:', downloadId);
    },
    [dispatch],
  );

  return { initiateDownload };
};
