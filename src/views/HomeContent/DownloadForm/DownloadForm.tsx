import {
  Box,
  Card,
  Input,
  InputButton,
  InputWrapper,
  Text,
} from '@/components/elements';
import { useTranslation } from 'react-i18next';

export function DownloadForm() {
  const { t } = useTranslation();
  return (
    <Card
      css={{ padding: '$px$15 $px$20', gap: '$px$17' }}
      variant={'secondary'}
    >
      <Text heading={'h3'} fontWeight={'bold'} css={{ textAlign: 'center' }}>
        {t('heading')}
      </Text>
      <Box>
        <InputWrapper>
          <Input type="text" placeholder={t('inputText')} size={'md'} />
          <InputButton size={'md'}>Fetch</InputButton>
        </InputWrapper>
      </Box>
      <Box>
        <Text
          heading={'h6'}
          color={'muted'}
          css={{ textAlign: 'center', display: 'block', width: '100%' }}
        >
          {t('supportedPlatforms')}
        </Text>
      </Box>
    </Card>
  );
}
