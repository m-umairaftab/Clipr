import { styled } from '@/theme';
import { Box } from './Box';

export const Card = styled(Box, {
  border: '$px$1 solid $border',
  backgroundColor: '$card',
  borderRadius: '$px$10',
  boxShadow: '$shadow$card',

  variants: {
    layout: {
      block: {
        display: 'block',
      },
      flexRow: {
        display: 'flex',
        flexDirection: 'row',
      },
      flexColumn: {
        display: 'flex',
        flexDirection: 'column',
      },
    },

    align: {
      start: { justifyContent: 'flex-start' },
      center: { justifyContent: 'center' },
      between: { justifyContent: 'space-between' },
    },
  },

  defaultVariants: {
    layout: 'block',
  },
});
