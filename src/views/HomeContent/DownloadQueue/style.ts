import { Box, Text } from '@/components/elements';
import { styled } from '@/theme';

export const QueueHeader = styled(Box, {
  display: 'flex',
  justifyContent: 'space-between',
  width: '$percent$100',
});
export const EmptyQueueContainer = styled(Box, {
  border: '$px$2 dashed $border',
  minHeight: '$px$220',
  borderRadius: '$px$8',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',
  gap: '$px$5',
});
export const DownloadQueueContainer = styled(Box, {
  minHeight: '$px$220',
  maxHeight: '$px$220',
  borderRadius: '$px$8',
  padding: '$rem$0_31 $rem$0_5',
  display: 'flex',
  flexDirection: 'column',
  gap: '$px$5',
  overflowY: 'auto',
});

export const CountText = styled(Text, {
  padding: '$rem$0_12 $rem$0_37',
  backgroundColor: '$border',
  borderRadius: '$px$10',
});
