export type TDownloadFormProps = {
  /**
   * Callback invoked when the user submits a video URL.
   *
   * @important Ensure the URL is validated and sanitized (e.g., via a regex check)
   * before passing it to this function to prevent API errors.
   *
   * @param url - A validated video URL string from supported platforms.
   * @returns A Promise that resolves once the video information has been fetched.
   */
  onVideoFetched: (url: string) => Promise<void>;

  /**
   * Indicates whether the form is currently performing an asynchronous fetch.
   *
   * - `true` when the request is in progress.
   * - `false` when idle or after completion.
   *
   * Useful for disabling inputs or showing a loading spinner while the fetch runs.
   */
  loading: boolean;

  /**
   * Holds the error message if the last fetch attempt failed.
   *
   * - `null` when there is no error.
   * - A string message describing the error when one occurs.
   *
   * Typically updated in tandem with `loading` and reset when a new fetch starts.
   */
  error: string | null;
};
