import { Container, Flex } from '@/components/elements';
import { DownloadPanel } from './DownloadPanel';
import { DownloadForm } from './DownloadForm';
import { DownloadQueue } from './DownloadQueue';

export function HomeContent() {
  return (
    <Container css={{ padding: '$px$15 12%', display: 'flex', gap: 20 }}>
      <Flex direction={'column'} css={{ gap: 10, width: '60%' }}>
        <DownloadForm />
        <DownloadPanel />
      </Flex>
      <Flex direction={'column'} css={{ gap: 20, width: '40%' }}>
        <DownloadQueue />
      </Flex>
    </Container>
  );
}
