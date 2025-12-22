import { Flex, Text } from '@/components/elements';
import { styled } from '@/theme';

export const EmptyQueueContainer = styled(Flex, {
  border: '$px$2 dashed $border',
  minHeight: '$px$220',
  borderRadius: '$px$8',
  gap: '$px$5',
});
export const DownloadQueueContainer = styled(Flex, {
  minHeight: '$px$220',
  maxHeight: '$px$220',
  borderRadius: '$px$8',
  padding: '$rem$0_31 $rem$0_5',
  gap: '$px$5',
  overflowY: 'auto',
});

export const CountText = styled(Text, {
  padding: '$rem$0_12 $rem$0_37',
  backgroundColor: '$border',
  borderRadius: '$px$10',
});
