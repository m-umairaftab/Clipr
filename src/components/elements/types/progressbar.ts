export type TProgressBarProps = {
  progress: number;
  status: 'downloading' | 'error' | 'pending' | 'completed';
};
