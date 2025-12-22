import { AppImage, Badge, ProgressBar, Text } from '@/components/elements';
import {
  CardContent,
  CardHeader,
  CardLeft,
  CardMeta,
  DownloadCardContainer,
} from './style';
import { BadgeStatus } from '@/utils/enums';

export function DownloadCard() {
  return (
    <DownloadCardContainer>
      <CardLeft>
        <AppImage
          borderRadius={6}
          size={50}
          src="/test.jpg"
          alt="Advance JavaScript"
        />
      </CardLeft>

      <CardContent>
        <CardHeader>
          <Text fontWeight="bold" truncate title="Advance TypeScript Video">
            Advance TypeScript Video
          </Text>
          <Badge status={BadgeStatus.Completed}>
            {BadgeStatus.Downloading}
          </Badge>
        </CardHeader>

        <CardMeta>
          <Text>1080p</Text>
          <Text>•</Text>
          <Text>MP4</Text>
        </CardMeta>

        <ProgressBar status="completed" progress={90} />
      </CardContent>
    </DownloadCardContainer>
  );
}
