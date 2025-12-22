import {
  AppImage,
  Badge,
  Flex,
  ProgressBar,
  Text,
} from '@/components/elements';
import { CardMeta, DownloadCardContainer } from './style';
import { DownloadIcon } from '@/components/svgs';
import { BadgeStatus } from '@/utils/enums';

export function DownloadCard() {
  return (
    <DownloadCardContainer align={'center'}>
      <Flex css={{ flexShrink: 0 }}>
        <AppImage
          borderRadius={6}
          size={50}
          src="/test.jpg"
          alt="Advance JavaScript"
        />
      </Flex>

      <Flex flex={'1'} direction={'column'} css={{ gap: '$rem$0_37' }}>
        <Flex align={'center'} justify={'between'}>
          <Text fontWeight={'bold'}>Advance JavaScript</Text>
          <Badge status={BadgeStatus.Completed}>
            {BadgeStatus.Downloading}
          </Badge>
        </Flex>

        <CardMeta>
          <Text>1080p</Text>
          <Text>•</Text>
          <Text>MP4</Text>
        </CardMeta>

        <ProgressBar status={BadgeStatus.Completed} progress={90} />
      </Flex>

      <Flex align={'center'} css={{ flexShrink: 0 }}>
        <DownloadIcon size="lg" />
      </Flex>
    </DownloadCardContainer>
  );
}
