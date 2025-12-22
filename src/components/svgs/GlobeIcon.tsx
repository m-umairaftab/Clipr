import { styled } from '@/theme';
import { TGlobeIconProps } from './types';

const StyledGlobe = styled('svg', {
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

export function GlobeIcon({ size, color }: TGlobeIconProps) {
  return (
    <StyledGlobe
      size={size}
      color={color}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 0 20a15.3 15.3 0 0 1 0-20z" />
    </StyledGlobe>
  );
}
