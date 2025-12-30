'use client';
import { Card, Flex, Text } from '@/components/elements';
import { useTranslation } from 'react-i18next';
import { DownloadCard } from '../DownloadCard';
import {
  CountText,
  DownloadQueueContainer,
  EmptyQueueContainer,
} from './style';
import { FolderOpenIcon } from '@/components/svgs';
import { useDownloadQueue } from '@/hooks';

export function DownloadQueue() {
  const { t } = useTranslation();
  const { downloads, downloadCount } = useDownloadQueue();

  const hasDownloads = downloadCount > 0;
  return (
    <Card
      layout={'flexColumn'}
      css={{
        padding: '$px$20',
        gap: '$px$20',
        '@xs_max': {
          padding: '$px$10',
          gap: '$px$10',
        },
      }}
    >
      <Flex justify={'between'} css={{ width: '$percent$100' }}>
        <Text fontWeight={'bold'}>{t('downloadText')}</Text>
        <CountText>{downloadCount}</CountText>
      </Flex>
      {!hasDownloads ? (
        <EmptyQueueContainer align={'center'} justify={'center'}>
          <FolderOpenIcon color="muted" size="lg" />
          <Text color={'muted'}>{t('queueText')}</Text>
        </EmptyQueueContainer>
      ) : (
        <DownloadQueueContainer direction={'column'}>
          {downloads.map((download) => (
            <DownloadCard key={download.id} download={download} />
          ))}
        </DownloadQueueContainer>
      )}
    </Card>
  );
}
