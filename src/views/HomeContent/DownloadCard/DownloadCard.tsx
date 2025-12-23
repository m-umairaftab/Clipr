import {
  AppImage,
  Badge,
  Box,
  Flex,
  ProgressBar,
  Text,
} from '@/components/elements';
import { DownloadCardContainer } from './style';
import { BadgeStatus } from '@/utils/enums';

export function DownloadCard() {
  return (
    <DownloadCardContainer align={'center'}>
      <Box css={{ flexShrink: 0 }}>
        <AppImage
          borderRadius={6}
          size={50}
          src="/test.jpg"
          alt="Advance JavaScript"
        />
      </Box>

      <Flex direction={'column'} flex={'1'} gap={'6'}>
        <Flex align={'center'} justify={'between'} gap={'6'}>
          <Text
            fontWeight="bold"
            textEllipsis={'1'}
            title="Advance TypeScript Video"
          >
            Advance TypeScript
          </Text>
          <Badge status={BadgeStatus.Completed}>
            {BadgeStatus.Downloading}
          </Badge>
        </Flex>

        <Flex gap={'6'} css={{ color: '$muted' }}>
          <Text>1080p • MP4</Text>
        </Flex>

        <ProgressBar status={BadgeStatus.Completed} progress={90} />
      </Flex>
    </DownloadCardContainer>
  );
}
