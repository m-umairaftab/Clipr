import { Flex } from '@/components/elements';
import { styled } from '@/theme';

export const DownloadCardContainer = styled(Flex, {
  gap: '$rem$0_62',
  padding: '$rem$0_62',
  borderRadius: '$px$5',
  border: '$px$1 solid $border',
});

export const CardMeta = styled(Flex, {
  gap: '$rem$0_37',
  color: '$muted',
});
