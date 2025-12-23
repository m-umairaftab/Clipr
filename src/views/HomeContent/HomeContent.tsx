import { DownloadForm } from './DownloadForm';
import { DownloadPanel } from './DownloadPanel';
import { DownloadQueue } from './DownloadQueue';
import { HomeContainer, LeftColumn, RightColumn } from './style';
import { useVideoInfo } from '@/hooks/useVideoInfo';

export function HomeContent() {
  const { videoInfo, loading, error, fetchVideo, clearVideoInfo } =
    useVideoInfo();

  const handleVideoFetched = async (url: string) => {
    await fetchVideo(url);
  };

  const handleDownloadStart = () => {
    clearVideoInfo();
  };
  return (
    <HomeContainer>
      <LeftColumn direction="column">
        <DownloadForm
          onVideoFetched={handleVideoFetched}
          loading={loading}
          error={error}
        />
        {videoInfo && (
          <DownloadPanel
            videoInfo={videoInfo}
            onDownloadStart={handleDownloadStart}
          />
        )}
      </LeftColumn>

      <RightColumn direction="column">
        <DownloadQueue />
      </RightColumn>
    </HomeContainer>
  );
}
