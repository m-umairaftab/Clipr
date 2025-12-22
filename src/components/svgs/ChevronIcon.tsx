import { styled } from '@/theme';
import { TChevronIconProps } from './types';

const StyledChevron = styled('svg', {
  transition: 'transform 0.2s ease',
  flexShrink: 0,

  variants: {
    rotate: {
      up: { transform: 'rotate(0deg)' },
      down: { transform: 'rotate(180deg)' },
    },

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

export function ChevronIcon({ size, color, rotate }: TChevronIconProps) {
  return (
    <StyledChevron
      size={size}
      color={color}
      rotate={rotate}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </StyledChevron>
  );
}
