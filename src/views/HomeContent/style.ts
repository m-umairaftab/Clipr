import { styled } from '@/theme';
import { Container, Flex } from '@/components/elements';

export const HomeContainer = styled(Container, {
  padding: '$px$15 $percent$10',
  display: 'flex',
  gap: '$px$20',

  '@max_1300': {
    padding: '$px$15 $px$40',
  },
  '@max_1100': {
    padding: '$px$15 $px$30',
  },
  '@md_max': {
    flexDirection: 'column',
    padding: '$px$15 $px$20',
  },
  '@xs_max': {
    padding: '$px$15 $px$10',
  },
});

export const LeftColumn = styled(Flex, {
  gap: '$px$10',
  width: '$percent$60',
  flex: '1 1 auto',
  minWidth: 0,

  '@md_max': {
    width: '$percent$100',
  },
});

export const RightColumn = styled(Flex, {
  gap: '$px$20',
  width: '$percent$40',
  minWidth: '$px$360',
  flexShrink: 0,

  '@md_max': {
    width: '$percent$100',
    minWidth: 'auto',
  },
});
