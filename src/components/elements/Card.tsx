import { styled } from '@/theme';
import { Box } from './Box';

export const Card = styled(Box, {
  border: '$px$1 solid $border',
  backgroundColor: '$card',
  borderRadius: '$px$10',
  boxShadow: '$shadows$card',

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
