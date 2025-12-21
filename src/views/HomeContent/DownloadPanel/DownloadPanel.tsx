import { useState } from 'react';
import {
  ThumbnailContainer,
  ToggleContainer,
  ToggleButton,
  Content,
  Row,
  Label,
  OverLayDetail,
  Select,
  DownloadPannelContainer,
} from './style';
import { Badge, Box, Button, Text } from '@/components/elements';
import { useTranslation } from 'react-i18next';
import { DownloadIcon } from '@/components/svgs';
import { FileFormat } from '@/utils/enums/formats';

export function DownloadPanel() {
  const { t } = useTranslation();
  const [format, setFormat] = useState<FileFormat>(FileFormat.MP4);
  return (
    <DownloadPannelContainer css={{ overflow: 'hidden' }}>
      <ThumbnailContainer>
        <OverLayDetail>
          <Badge status={'error'}>YouTube</Badge>
          <Text fontWeight={'bold'} heading={'h4'}>
            Advance JavaScript
          </Text>
        </OverLayDetail>
      </ThumbnailContainer>

      <Content>
        <Row>
          <Box style={{ flex: 1 }}>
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

          <Box style={{ flex: 1 }}>
            <Label>{t('quality')}</Label>
            <Select>
              <option>1080p (Full HD)</option>
              <option>720p (HD)</option>
              <option>480p</option>
            </Select>
          </Box>
        </Row>

        <Button
          size={'sm'}
          variant={'green'}
          css={{ width: '95%', display: 'flex', alignItems: 'center', gap: 5 }}
        >
          <DownloadIcon color="text" size="lg" />
          {t('download')}
        </Button>
      </Content>
    </DownloadPannelContainer>
  );
}
