import { styled } from '@/theme';
import { Box } from './Box';

export const Card = styled(Box, {
  border: '$px$1 solid $border',
  backgroundColor: '$card',
  borderRadius: '$px$10',
  boxShadow: '0 $px$2 $px$2 rgba(0,0,0,0.3)',

  variants: {
    variant: {
      primary: {
        display: 'flex',
        flexDirection: 'row',
      },
      secondary: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      },
    },
  },
});
