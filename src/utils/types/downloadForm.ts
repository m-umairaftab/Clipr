export type TDownloadFormProps = {
  onVideoFetched: (url: string) => Promise<void>;
  loading: boolean;
  error: string | null;
};
