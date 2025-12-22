import { styled } from '@/theme';
import { TDownloadIconProps } from './types';

const StyledDownload = styled('svg', {
  flexShrink: 0,

  variants: {
    size: {
      sm: { width: '$px$12', height: '$px$12' },
      md: { width: '$px$16', height: '$px$16' },
      lg: { width: '$px$20', height: '$px$20' },
    },

    color: {
      text: { color: '$foreground' },
      primary: { color: '$green' },
      muted: { color: '$muted' },
    },
  },

  defaultVariants: {
    size: 'md',
    color: 'muted',
  },
});

export function DownloadIcon({ size, color }: TDownloadIconProps) {
  return (
    <StyledDownload
      size={size}
      color={color}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v10" />
      <path d="M7 10l5 5 5-5" />

      <path d="M5 21h14" />
    </StyledDownload>
  );
}
