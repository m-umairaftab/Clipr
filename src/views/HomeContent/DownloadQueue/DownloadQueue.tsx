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

export function DownloadQueue() {
  const { t } = useTranslation();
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
        <CountText>1</CountText>
      </Flex>
      <EmptyQueueContainer
        direction={'column'}
        align={'center'}
        justify={'center'}
      >
        <FolderOpenIcon color="muted" size="lg" />
        <Text color={'muted'}>{t('queueText')}</Text>
      </EmptyQueueContainer>
      <DownloadQueueContainer direction={'column'}>
        <DownloadCard />
      </DownloadQueueContainer>
    </Card>
  );
}
