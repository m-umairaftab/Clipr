import { createReducer } from '@reduxjs/toolkit';
import {
  addDownload,
  clearCompleted,
  removeDownload,
  updateDownloadProgress,
  updateDownloadStatus,
} from './actions';
import { TDownloadsState } from './type';

const initialState: TDownloadsState = {
  downloads: {},
  activeDownloadIds: [],
};

export const downloadsReducer = createReducer(initialState, (builder) => {
  builder
    // --- Add Download ---
    .addCase(addDownload, (state, { payload }) => {
      const download = payload;
      state.downloads[download.id] = download;
      // Add to start of list
      state.activeDownloadIds.unshift(download.id);
    })

    // --- Update Progress ---
    .addCase(updateDownloadProgress, (state, { payload }) => {
      const { id, progress } = payload;
      if (state.downloads[id]) {
        state.downloads[id].progress = progress;
      }
    })

    // --- Update Status ---
    .addCase(updateDownloadStatus, (state, { payload }) => {
      const { id, status, downloadUrl, filename, error } = payload;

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
    })

    // --- Remove Download ---
    .addCase(removeDownload, (state, { payload: id }) => {
      delete state.downloads[id];
      state.activeDownloadIds = state.activeDownloadIds.filter(
        (downloadId) => downloadId !== id,
      );
    })

    // --- Clear Completed ---
    .addCase(clearCompleted, (state) => {
      // Identify completed IDs
      const completedIds = state.activeDownloadIds.filter(
        (id) => state.downloads[id]?.status === 'completed',
      );

      // Remove from dictionary
      completedIds.forEach((id) => {
        delete state.downloads[id];
      });

      // Remove from list
      state.activeDownloadIds = state.activeDownloadIds.filter(
        (id) => state.downloads[id]?.status !== 'completed',
      );
    });
});
