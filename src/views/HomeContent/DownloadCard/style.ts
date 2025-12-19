import { Box } from '@/components/elements';
import { styled } from '@/theme';

export const DownloadCardContainer = styled(Box, {
  display: 'flex',
  alignItems: 'center',
  gap: '$rem$0_62',
  padding: '$rem$0_62',
  borderRadius: '$px$5',
  border: '$px$1 solid $border',
});

export const CardLeft = styled(Box, {
  flexShrink: 0,
});

export const CardContent = styled(Box, {
  display: 'flex',
  flexDirection: 'column',
  gap: '$rem$0_37',
  flex: 1,
});

export const CardHeader = styled(Box, {
  display: 'flex',
  alignItems: 'center',
  gap: '$rem$0_37',
  justifyContent: 'space-between',
});

export const CardMeta = styled(Box, {
  display: 'flex',
  gap: '$rem$0_37',
  color: '$muted',
});

export const CardAction = styled(Box, {
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
});
