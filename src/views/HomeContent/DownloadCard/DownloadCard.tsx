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

      <Flex direction={'column'} flex={'1'} css={{ gap: '$rem$0_37' }}>
        <Flex align={'center'} justify={'between'} css={{ gap: '$rem$0_37' }}>
          <Text fontWeight="bold" truncate title="Advance TypeScript Video">
            Advance TypeScript Video
          </Text>
          <Badge status={BadgeStatus.Completed}>
            {BadgeStatus.Downloading}
          </Badge>
        </Flex>

        <Flex css={{ gap: '$rem$0_37', color: '$muted' }}>
          <Text>1080p</Text>
          <Text>•</Text>
          <Text>MP4</Text>
        </Flex>

        <ProgressBar status="completed" progress={90} />
      </Flex>
    </DownloadCardContainer>
  );
}
