import { useMemo } from 'react';
import { TDownload } from '@/utils/types';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { TUseDownloadQueueReturn } from './types';
import { clearCompleted, removeDownload } from '@/store/global';

export const useDownloadQueue = (): TUseDownloadQueueReturn => {
  const dispatch = useAppDispatch();

  const downloadsState = useAppSelector((state) => state.downloads);

  const downloads = useMemo(() => {
    return downloadsState.activeDownloadIds
      .map((id) => downloadsState.downloads[id])
      .filter((download): download is TDownload => download !== undefined);
  }, [downloadsState]);

  const activeDownloads = useMemo(() => {
    return downloads.filter(
      (download) =>
        download.status === 'downloading' || download.status === 'pending',
    );
  }, [downloads]);

  const completedDownloads = useMemo(() => {
    return downloads.filter((download) => download.status === 'completed');
  }, [downloads]);

  const handleRemoveDownload = (id: string) => {
    dispatch(removeDownload(id));
  };

  const handleClearCompleted = () => {
    dispatch(clearCompleted());
  };

  return {
    downloads,
    downloadCount: downloads.length,
    activeDownloads,
    completedDownloads,
    removeDownload: handleRemoveDownload,
    clearCompletedDownloads: handleClearCompleted,
  };
};
