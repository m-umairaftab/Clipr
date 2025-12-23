// src/store/slices/downloadsSlice.ts
import { Download, DownloadProgress } from '@/utils/types/api';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type DownloadsState = {
  downloads: Record<string, Download>;
  activeDownloadIds: string[];
};

const initialState: DownloadsState = {
  downloads: {},
  activeDownloadIds: [],
};

const downloadsSlice = createSlice({
  name: 'downloads',
  initialState,
  reducers: {
    addDownload: (state, action: PayloadAction<Download>) => {
      const download = action.payload;
      state.downloads[download.id] = download;
      state.activeDownloadIds.unshift(download.id);
    },

    updateDownloadProgress: (
      state,
      action: PayloadAction<{ id: string; progress: DownloadProgress }>,
    ) => {
      const { id, progress } = action.payload;
      if (state.downloads[id]) {
        state.downloads[id].progress = progress;
      }
    },

    updateDownloadStatus: (
      state,
      action: PayloadAction<{
        id: string;
        status: Download['status'];
        downloadUrl?: string;
        filename?: string;
        error?: string;
      }>,
    ) => {
      const { id, status, downloadUrl, filename, error } = action.payload;
      if (state.downloads[id]) {
        state.downloads[id].status = status;

        if (status === 'completed') {
          state.downloads[id].completedAt = Date.now();
          state.downloads[id].downloadUrl = downloadUrl || null;
          state.downloads[id].filename = filename || null;
        }

        if (status === 'failed') {
          state.downloads[id].error = error || 'Download failed';
        }
      }
    },

    removeDownload: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      delete state.downloads[id];
      state.activeDownloadIds = state.activeDownloadIds.filter(
        (downloadId) => downloadId !== id,
      );
    },

    clearCompleted: (state) => {
      const completedIds = state.activeDownloadIds.filter(
        (id) => state.downloads[id]?.status === 'completed',
      );

      completedIds.forEach((id) => {
        delete state.downloads[id];
      });

      state.activeDownloadIds = state.activeDownloadIds.filter(
        (id) => state.downloads[id]?.status !== 'completed',
      );
    },
  },
});

export const {
  addDownload,
  updateDownloadProgress,
  updateDownloadStatus,
  removeDownload,
  clearCompleted,
} = downloadsSlice.actions;

export default downloadsSlice.reducer;
