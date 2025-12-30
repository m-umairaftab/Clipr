import { useMemo } from 'react';
import { TDownload } from '@/utils/types';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { TUseDownloadQueueReturn } from './types';
import { clearCompleted, removeDownload } from '@/store/global';

export const useDownloadQueue = (): TUseDownloadQueueReturn => {
  const dispatch = useAppDispatch();

  const activeDownloadIds = useAppSelector(
    (state) => state.downloads.activeDownloadIds,
  );
  const downloadsMap = useAppSelector((state) => state.downloads.downloads);

  // 2. Now the dependency array is more specific
  const downloads = useMemo(() => {
    return activeDownloadIds
      .map((id) => downloadsMap[id])
      .filter((download): download is TDownload => download !== undefined);
  }, [activeDownloadIds, downloadsMap]);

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
