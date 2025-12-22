import { styled } from '@/theme';
import { TCheckIconProps } from './types';

const StyledCheck = styled('svg', {
  flexShrink: 0,

  variants: {
    size: {
      sm: { width: '$px$12', height: '$px$12' },
      md: { width: '$px$16', height: '$px$16' },
      lg: { width: '$px$20', height: '$px$20' },
    },

    color: {
      text: { color: '$foreground' },
      primary: { color: '$primary' },
      muted: { color: '$muted' },
    },
  },

  defaultVariants: {
    size: 'md',
    color: 'text',
  },
});

export function CheckIcon({ size, color }: TCheckIconProps) {
  return (
    <StyledCheck
      size={size}
      color={color}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </StyledCheck>
  );
}
