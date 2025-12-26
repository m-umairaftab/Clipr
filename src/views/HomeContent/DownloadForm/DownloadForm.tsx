'use client';
import { Box, Button, Card, Input, Text } from '@/components/elements';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { TDownloadFormProps } from '@/utils/types';
import toast from 'react-hot-toast';

export function DownloadForm({
  onVideoFetched,
  loading,
  error,
}: TDownloadFormProps) {
  const { t } = useTranslation();
  const [url, setUrl] = useState('');

  const handleFetch = async () => {
    const trimmedUrl = url.trim();
    const isValidFormat =
      /^(https?:\/\/)/.test(trimmedUrl) && trimmedUrl.length > 10;
    if (!isValidFormat) {
      toast.error('Please enter a valid video link');
      return;
    }
    try {
      await onVideoFetched(url);
      setUrl('');
    } catch (err) {
      //console.error('Error in onVideoFetched:', err);
      toast.error('Error in onVideoFetched: ' + err);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !loading) {
      handleFetch();
    }
  };
  return (
    <Card
      css={{ padding: '$px$15 $px$20', gap: '$px$17' }}
      layout={'flexColumn'}
      align={'center'}
    >
      <Text heading={'h3'} fontWeight={'bold'} css={{ textAlign: 'center' }}>
        {t('heading')}
      </Text>
      <Box>
        <Input
          placeholder={t('inputText')}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={handleKeyPress}
          disabled={loading}
          contentRight={
            <Button
              onClick={handleFetch}
              disabled={loading || !url.trim()}
              size="md"
              variant="green"
            >
              {loading ? `${t('fetching')}` : `${t('fetch')}`}
            </Button>
          }
        />
      </Box>
      <Text color={'error'}>{error}</Text>
      <Box>
        <Text
          heading={'h6'}
          color={'muted'}
          css={{ textAlign: 'center', display: 'block', width: '$percent$100' }}
        >
          {t('supportedPlatforms')}
        </Text>
      </Box>
    </Card>
  );
}
