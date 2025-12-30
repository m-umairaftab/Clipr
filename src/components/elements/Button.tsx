import { styled } from '@/theme';

export const Button = styled('button', {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '$percent$100',
  padding: '$rem$0_62',
  fontSize: '$rem$0_93',
  fontWeight: '$fontWeight$semibold',
  borderRadius: '$px$8',
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  userSelect: 'none',
  lineHeight: '$px$1',

  '&:disabled': {
    opacity: '$ul$0.5',
    cursor: 'not-allowed',
  },

  variants: {
    variant: {
      theme: {
        backgroundColor: '$background',
        color: '$foreground',
        border: '$px$1 solid $border',
      },
      green: {
        backgroundColor: '$green',
        color: '$foreground',
        border: '$px$1 solid $border',
      },
      red: {
        backgroundColor: '$red3',
        color: '$foreground',
        border: '$px$1 solid $border',
      },
    },

    size: {
      sm: {
        padding: '$rem$0_5 $rem$0_75',
        fontSize: '$rem$0_75',
        borderRadius: '$px$4',
      },
      md: {
        padding: '$rem$1 $rem$1',
        fontSize: '$rem$0_87',
      },
      lg: {
        padding: '$rem$1_37 $rem$1_31',
        fontSize: '$rem$1',
      },
    },
  },

  defaultVariants: {
    size: 'md',
  },
});
