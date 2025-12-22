import { styled } from '@/theme';
import { TFolderIconProps } from './types';

const StyledFolder = styled('svg', {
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
    color: 'muted',
  },
});

export function FolderOpenIcon({ size, color }: TFolderIconProps) {
  return (
    <StyledFolder
      size={size}
      color={color}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2" />
      <path d="M3 9h18l-2 10a2 2 0 0 1-2 1H7a2 2 0 0 1-2-1L3 9z" />
    </StyledFolder>
  );
}
