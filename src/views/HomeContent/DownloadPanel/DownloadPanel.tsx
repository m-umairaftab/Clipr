import { useEffect, useState } from 'react';
import {
  ThumbnailContainer,
  ToggleContainer,
  ToggleButton,
  Row,
  Label,
  OverLayDetail,
  Select,
} from './style';
import { Badge, Box, Button, Card, Flex, Text } from '@/components/elements';
import { useTranslation } from 'react-i18next';
import { DownloadIcon } from '@/components/svgs';
import { FileFormat } from '@/utils/enums';
import { useDownload } from '@/hooks/useDownload';
import type { TDownloadFormat, TDownloadPanelProps } from '@/utils/types';
import { formatDuration } from '@/constants';
import toast from 'react-hot-toast';

export function DownloadPanel({
  videoInfo,
  onDownloadStart,
}: TDownloadPanelProps) {
  const { t } = useTranslation();
  const [format, setFormat] = useState<TDownloadFormat>('mp4');
  const { initiateDownload } = useDownload();
  const [isDownloading, setIsDownloading] = useState(false);

  const [quality, setQuality] = useState(
    videoInfo.availableQualities.length > 0
      ? videoInfo.availableQualities[0].value
      : '',
  );
  useEffect(() => {
    if (videoInfo.availableQualities.length > 0) {
      setQuality(videoInfo.availableQualities[0].value);
    }
  }, [videoInfo]);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await initiateDownload({
        videoInfo,
        format,
        quality,
      });
      // Clear video info to allow new fetch
      onDownloadStart();
    } catch {
      // console.error('DownloadPanel: Download failed:', error);
      toast.error('Download failed');
    } finally {
      setIsDownloading(false);
    }
  };
  const safeUrl = encodeURI(videoInfo.thumbnail);
  return (
    <Card css={{ overflow: 'hidden' }}>
      <ThumbnailContainer css={{ backgroundImage: `url(${safeUrl})` }}>
        <OverLayDetail align={'start'} direction={'column'}>
          <Flex gap={'6'}>
            <Badge status={'error'}>{videoInfo.platform.toUpperCase()}</Badge>
            <Badge>{formatDuration(videoInfo.duration)}</Badge>
          </Flex>

          <Text fontWeight={'bold'} heading={'h4'}>
            {videoInfo.title} by {videoInfo.uploader}
          </Text>
        </OverLayDetail>
      </ThumbnailContainer>

      <Box css={{ padding: '$rem$0_68' }}>
        <Row align={'center'} justify={'between'}>
          <Box css={{ flex: 1 }}>
            <Label>{t('format')}</Label>
            <ToggleContainer>
              <ToggleButton
                active={format === FileFormat.MP4}
                onClick={() => setFormat(FileFormat.MP4)}
              >
                MP4
              </ToggleButton>

              <ToggleButton
                active={format === FileFormat.MP3}
                onClick={() => setFormat(FileFormat.MP3)}
              >
                MP3
              </ToggleButton>
            </ToggleContainer>
          </Box>

          <Box css={{ flex: 1 }}>
            {format === 'mp4' && (
              <>
                <Label>{t('quality')}</Label>
                <Select
                  value={quality}
                  onChange={(e) => setQuality(e.target.value)}
                >
                  {videoInfo.availableQualities.map((qualityOption) => (
                    <option
                      key={qualityOption.value}
                      value={qualityOption.value}
                    >
                      {qualityOption.label}
                    </option>
                  ))}
                </Select>
              </>
            )}
          </Box>
        </Row>

        <Button
          size={'sm'}
          variant={'green'}
          onClick={handleDownload}
          disabled={isDownloading}
        >
          <DownloadIcon color="text" size="lg" />
          {isDownloading ? t('startingDownload') : t('download')}
        </Button>
      </Box>
    </Card>
  );
}
