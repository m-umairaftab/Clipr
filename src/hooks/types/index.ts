import { TDownload, TDownloadFormat, TVideoInfo } from '@/utils/types';

export type TUseVideoInfoReturn = {
  videoInfo: TVideoInfo | null;
  loading: boolean;
  error: string | null;
  fetchVideo: (url: string) => Promise<void>;
  clearVideoInfo: () => void;
};

export type TUseDownloadQueueReturn = {
  downloads: TDownload[];
  downloadCount: number;
  activeDownloads: TDownload[];
  completedDownloads: TDownload[];
  removeDownload: (id: string) => void;
  clearCompletedDownloads: () => void;
};

export type TStartDownloadParams = {
  videoInfo: TVideoInfo;
  format: TDownloadFormat;
  quality: string;
};
