export type TPlatform =
  | 'youtube'
  | 'tiktok'
  | 'instagram'
  | 'facebook'
  | 'twitter'
  | 'vimeo';

export type TDownloadFormat = 'mp3' | 'mp4';

export type TDownloadStatus =
  | 'pending'
  | 'downloading'
  | 'completed'
  | 'failed';

export type TVideoQuality = {
  label: string; // '1080p (Full HD)'
  value: string; // '1080'
  formatId: string; // Format code for yt-dlp
  filesize: number | null;
};

export type TVideoInfo = {
  url: string;
  platform: TPlatform;
  title: string;
  thumbnail: string;
  duration: number;
  uploader: string;
  availableQualities: TVideoQuality[];
};

export type TDownloadProgress = {
  progress: number; // 0-100
  speed: string | null; // '2.5MB/s'
  eta: string | null; // '00:15'
  downloadedBytes: number | null;
  totalBytes: number | null;
};

export type TDownload = {
  id: string;
  videoInfo: TVideoInfo;
  format: TDownloadFormat;
  quality: string; // '1080' or 'audio'
  status: TDownloadStatus;
  progress: TDownloadProgress;
  downloadUrl: string | null;
  filename: string | null;
  error: string | null;
  startedAt: number; // timestamp
  completedAt: number | null;
};

export type TStartDownloadParams = {
  url: string;
  format: TDownloadFormat;
  quality?: string;
  onProgress: (progress: {
    progress: number;
    speed: string | null;
    eta: string | null;
  }) => void;
  onComplete: (data: { downloadUrl: string; filename: string }) => void;
  onError: (error: string) => void;
};

export type TFetchVideoInfoParams = {
  url: string;
};

export type TFetchVideoInfoResponse = {
  success: boolean;
  data?: TVideoInfo;
  error?: string;
};
