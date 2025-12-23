import { styled } from '@/theme';

export const Badge = styled('span', {
  padding: '$rem$0_25 $rem$0_5',
  borderRadius: '$px$4',
  fontSize: '$rem$0_68',
  fontWeight: '$fontWeight$bold',
  border: '$px$1 solid',

  variants: {
    status: {
      completed: {
        backgroundColor: '$green25',
        color: '$green',
        borderColor: '$green26',
      },
      error: {
        backgroundColor: '$red1',
        color: '$red2',
        border: '$px$1 solid $red3',
      },
      info: {
        backgroundColor: '$blue11',
        color: '$blue4',
        borderColor: '$blue1',
      },
    },
  },

  defaultVariants: {
    status: 'info',
  },
});
