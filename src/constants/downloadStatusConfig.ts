import { TDownloadStatus } from '@/utils/types';

export const DOWNLOAD_STATUS_CONFIG = {
  pending: {
    badgeStatus: 'info',
    label: 'PENDING',
  },
  downloading: {
    badgeStatus: 'info',
    label: 'DOWNLOADING',
  },
  completed: {
    badgeStatus: 'completed',
    label: 'COMPLETED',
  },
  failed: {
    badgeStatus: 'error',
    label: 'FAILED',
  },
} satisfies Record<
  TDownloadStatus,
  { badgeStatus: 'info' | 'completed' | 'error'; label: string }
>;
