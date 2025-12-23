import { Box } from '@/components/elements';
import { styled } from '@/theme';

export const HeaderWrapper = styled(Box, {
  borderBottom: '$px$1 solid $border',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '$rem$0_93 $rem$3_12',
  zIndex: '$ul$900',
  backgroundColor: '$background',

  '@sm_max': {
    padding: '$rem$0_93 $rem$1',
  },
});

export const LogoSection = styled('section', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '$rem$0_5',
});
