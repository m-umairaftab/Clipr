import { AppImage, Badge, ProgressBar, Text } from '@/components/elements';
import {
  CardAction,
  CardContent,
  CardHeader,
  CardLeft,
  CardMeta,
  DownloadCardContainer,
} from './style';
import { DownloadIcon } from '@/components/svgs/DownloadIcon';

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
          <Text fontWeight={'bold'}>Advance JavaScript</Text>
          <Badge status="completed">DOWNLOADING</Badge>
        </CardHeader>

        <CardMeta>
          <Text>1080p</Text>
          <Text>•</Text>
          <Text>MP4</Text>
        </CardMeta>

        <ProgressBar status="completed" progress={90} />
      </CardContent>

      <CardAction>
        <DownloadIcon size="lg" />
      </CardAction>
    </DownloadCardContainer>
  );
}
