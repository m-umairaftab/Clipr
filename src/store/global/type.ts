import { TDownload } from '@/utils/types';

export type TDownloadsState = {
  downloads: Record<string, TDownload>;
  activeDownloadIds: string[];
};
