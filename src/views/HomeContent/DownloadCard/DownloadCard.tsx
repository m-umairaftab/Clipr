import {
  AppImage,
  Badge,
  Box,
  Button,
  Flex,
  ProgressBar,
  Text,
} from '@/components/elements';
import { DownloadCardContainer } from './style';
import { TDownloadCardProps } from '@/utils/types';
import { DOWNLOAD_STATUS_CONFIG } from '@/constants';
import { removeDownload } from '@/store/global';
import { useAppDispatch } from '@/store/store';
import { cancelDownloadRequest } from '@/services/api';

export function DownloadCard({ download }: TDownloadCardProps) {
  const { videoInfo, format, quality, status, progress, id } = download;
  const dispatch = useAppDispatch();
  const handleDelete = () => {
    cancelDownloadRequest(id);
    dispatch(removeDownload(id));
  };

  const statusConfig = DOWNLOAD_STATUS_CONFIG[status];

  return (
    <DownloadCardContainer align={'center'}>
      <Box css={{ flexShrink: 0 }}>
        {videoInfo.thumbnail ? (
          <AppImage
            borderRadius={6}
            size={60}
            src={videoInfo.thumbnail}
            alt={videoInfo.title}
          />
        ) : null}
      </Box>

      <Flex direction={'column'} flex={'1'} gap={'6'}>
        <Flex align={'center'} justify={'between'} gap={'6'}>
          <Text fontWeight="bold" textEllipsis={'1'} title={videoInfo.title}>
            {videoInfo.title}
          </Text>
          <Flex gap={'10'} direction={'column'}>
            <Badge status={statusConfig.badgeStatus}>
              {statusConfig.label}
            </Badge>
            <Button onClick={handleDelete} variant={'red'} size={'sm'}>
              Remove
            </Button>
          </Flex>
        </Flex>

        <Flex gap={'6'} css={{ color: '$muted' }}>
          <Text>
            {quality} • {format.toUpperCase()}
          </Text>
        </Flex>
        {(status === 'downloading' || status === 'pending') && (
          <>
            <ProgressBar progress={Math.floor(progress.progress)} />
            <Flex>
              <Text>{Math.floor(progress.progress)}%</Text>
              {progress.speed && <Text> • {progress.speed}</Text>}
              {progress.eta && <Text> • ETA {progress.eta}</Text>}
            </Flex>
          </>
        )}
        {status === 'failed' && download.error && (
          <Text css={{ fontSize: '$px$6', marginTop: '$px$1' }}>
            {download.error}
          </Text>
        )}
      </Flex>
    </DownloadCardContainer>
  );
}
