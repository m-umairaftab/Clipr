import { TVideoInfo } from './api';

export type TDownloadPanelProps = {
  videoInfo: TVideoInfo;
  onDownloadStart: () => void;
};
