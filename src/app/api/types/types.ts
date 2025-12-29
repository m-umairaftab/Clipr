export type TYtDlpFormat = {
  format_id: string;
  vcodec?: string;
  acodec?: string;
  height?: number;
  filesize?: number | null;
};
export type TFormatWithHeight = TYtDlpFormat & { height: number };

export type TYtDlpResponse = {
  title?: string;
  thumbnail?: string;
  duration?: number;
  uploader?: string;
  channel?: string;
  formats?: TYtDlpFormat[];
};

export type TQualityOption = {
  formatId: string;
  value: string;
  label: string;
  height: number;
  filesize?: number | null;
};

export type TProps = {
  params: Promise<{ filename: string }>;
};
