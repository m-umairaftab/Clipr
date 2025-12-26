export type TDownloadFormProps = {
  /**
   *  @important Ensure the URL is validated and sanitized (e.g., via a regex check)
   * before passing it to this function to prevent API errors.
   * * @param url - A validated video URL string from supported platforms.
   */
  onVideoFetched: (url: string) => Promise<void>;

  loading: boolean;

  error: string | null;
};
