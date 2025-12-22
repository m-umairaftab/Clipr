'use client';
import { Card, Text } from '@/components/elements';
import { useTranslation } from 'react-i18next';
import { DownloadCard } from '../DownloadCard';
import { CountText, DownloadQueueContainer, QueueHeader } from './style';

export function DownloadQueue() {
  const { t } = useTranslation();
  return (
    <Card
      layout={'flexColumn'}
      css={{
        padding: '20px',
        gap: 20,
        '@xs_max': {
          padding: ' 10px',
          gap: 10,
        },
      }}
    >
      <QueueHeader>
        <Text fontWeight={'bold'}>{t('downloadText')}</Text>
        <CountText>1</CountText>
      </QueueHeader>
      {/* <EmptyQueueContainer>
        <FolderOpenIcon color="muted" size="lg" />
        <Text color={"muted"}>{t("queueText")}</Text>
      </EmptyQueueContainer> */}
      <DownloadQueueContainer>
        <DownloadCard />
      </DownloadQueueContainer>
    </Card>
  );
}
