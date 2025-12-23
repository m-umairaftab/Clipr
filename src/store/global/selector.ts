import { useSelector } from 'react-redux';
import { RootState } from '@/store/store'; // Adjust path to your store file
import { TDownload } from '@/utils/types/api';

// Select the entire download state object
export function useDownloadsStateSelector() {
  return useSelector((state: RootState) => state.downloads);
}

// Select the dictionary of downloads
export function useDownloadsMapSelector() {
  return useSelector((state: RootState) => state.downloads.downloads);
}

// Select the list of IDs (useful for iterating in UI)
export function useActiveDownloadIdsSelector() {
  return useSelector((state: RootState) => state.downloads.activeDownloadIds);
}

// Select a specific download by ID (Closure pattern)
export function useDownloadByIdSelector(id: string): TDownload | undefined {
  return useSelector((state: RootState) => state.downloads.downloads[id]);
}

// Select derived state: Get all download objects as an array
export function useAllDownloadsArraySelector() {
  return useSelector((state: RootState) =>
    state.downloads.activeDownloadIds.map(
      (id) => state.downloads.downloads[id],
    ),
  );
}
