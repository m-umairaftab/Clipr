import { styled } from '@/theme';
import { Box } from './Box';
import { TProgressBarProps } from './types';

const ProgressBarBg = styled(Box, {
  width: '$percent$100',
  height: '$px$6',
  backgroundColor: '$slate1',
  borderRadius: '$px$3',
  overflow: 'hidden',
});

const ProgressBarFill = styled(Box, {
  height: '$percent$100',
  transition: 'width 0.3s ease',
  backgroundColor: '$green',
});

export function ProgressBar({ progress = 100 }: TProgressBarProps) {
  return (
    <ProgressBarBg>
      <ProgressBarFill style={{ width: `${progress}%` }} />
    </ProgressBarBg>
  );
}
