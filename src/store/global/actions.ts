import { createAction } from '@reduxjs/toolkit';
import { TDownload, TDownloadProgress } from '@/utils/types/api';

// Add a new download to the queue
export const addDownload = createAction<TDownload>('downloads/addDownload');

// Update progress (percentage, speed, etc.)
export const updateDownloadProgress = createAction<{
  id: string;
  progress: TDownloadProgress;
}>('downloads/updateDownloadProgress');

// Update status (completed, failed, etc.) and final file details
export const updateDownloadStatus = createAction<{
  id: string;
  status: TDownload['status'];
  downloadUrl?: string;
  filename?: string;
  error?: string;
}>('downloads/updateDownloadStatus');

// Remove a specific download
export const removeDownload = createAction<string>('downloads/removeDownload');

// Clear all completed downloads
export const clearCompleted = createAction('downloads/clearCompleted');
