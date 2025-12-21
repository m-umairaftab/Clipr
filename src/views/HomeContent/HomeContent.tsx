import { Container, Flex } from '@/components/elements';
import { DownloadPanel } from './DownloadPanel';
import { DownloadForm } from './DownloadForm';
import { DownloadQueue } from './DownloadQueue';

export function HomeContent() {
  return (
    <Container
      css={{ padding: '$px$15 $percent$12', display: 'flex', gap: '$px$20' }}
    >
      <Flex direction={'column'} gap={'10'} css={{ width: '$percent$60' }}>
        <DownloadForm />
        <DownloadPanel />
      </Flex>
      <Flex direction={'column'} css={{ gap: '$px$20', width: '$percent$40' }}>
        <DownloadQueue />
      </Flex>
    </Container>
  );
}
