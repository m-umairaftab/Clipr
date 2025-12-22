import { Box, Button, Card, Input, Text } from '@/components/elements';
import { useTranslation } from 'react-i18next';

export function DownloadForm() {
  const { t } = useTranslation();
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
          contentRight={
            <Button size="md" variant="green">
              {t('fetch')}
            </Button>
          }
        />
      </Box>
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
