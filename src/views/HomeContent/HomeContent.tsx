import { DownloadForm } from './DownloadForm';
import { DownloadPanel } from './DownloadPanel';
import { DownloadQueue } from './DownloadQueue';
import { HomeContainer, LeftColumn, RightColumn } from './style';

export function HomeContent() {
  return (
    <HomeContainer>
      <LeftColumn direction="column">
        <DownloadForm />
        <DownloadPanel />
      </LeftColumn>

      <RightColumn direction="column">
        <DownloadQueue />
      </RightColumn>
    </HomeContainer>
  );
}
