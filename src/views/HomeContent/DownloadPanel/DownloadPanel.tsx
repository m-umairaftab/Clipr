import { useState } from 'react';
import {
  ThumbnailContainer,
  ToggleContainer,
  ToggleButton,
  Row,
  Label,
  OverLayDetail,
  Select,
} from './style';
import { Badge, Box, Button, Card, Text } from '@/components/elements';
import { useTranslation } from 'react-i18next';
import { DownloadIcon } from '@/components/svgs';
import { FileFormat } from '@/utils/enums';
import { resolution } from '@/constants/resolutions';

export function DownloadPanel() {
  const { t } = useTranslation();
  const [format, setFormat] = useState<FileFormat>(FileFormat.MP4);
  return (
    <Card css={{ overflow: 'hidden' }}>
      <ThumbnailContainer css={{ backgroundImage: 'url(/test.jpg)' }}>
        <OverLayDetail align={'start'} direction={'column'}>
          <Badge status={'error'}>YouTube</Badge>
          <Text fontWeight={'bold'} heading={'h4'}>
            Advance JavaScript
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
            <Label>{t('quality')}</Label>
            <Select>
              {Object.entries(resolution).map(([key, value]) => (
                <option key={key} value={key}>
                  {value}
                </option>
              ))}
            </Select>
          </Box>
        </Row>

        <Button size={'sm'} variant={'green'}>
          <DownloadIcon color="text" size="lg" />
          {t('download')}
        </Button>
      </Box>
    </Card>
  );
}
