import { Box, Button, Flex, Text } from '@/components/elements';
import { styled } from '@/theme';

export const ThumbnailContainer = styled(Box, {
  width: '$percent$100',
  aspectRatio: '16 / 9',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  position: 'relative',
  // height: '$px$200',
});

export const OverLayDetail = styled(Flex, {
  position: 'absolute',
  bottom: '$px$5',
  left: '$px$5',
  gap: '$px$8',
  // backgroundColor: '$overlay',
  borderRadius: '$px$4',
});

export const ToggleContainer = styled(Flex, {
  backgroundColor: '$background',
  padding: '$px$3',
  border: '$px$1 solid $border',
  width: '$percent$100',
  borderRadius: '$px$8',
});

export const ToggleButton = styled(Button, {
  flex: 1,
  padding: '$px$12',
  border: 'none',
  borderRadius: '$px$8',
  cursor: 'pointer',
  fontSize: '$rem$0_81',
  fontWeight: '$fontWeight$bold',
  transition: 'all 0.2s ease',
  backgroundColor: 'transparent',
  color: '$foreground',

  variants: {
    active: {
      true: {
        backgroundColor: '$card',
        color: '$foreground',
        boxShadow: '$shadow$button',
      },
    },
  },
});

export const Select = styled('select', {
  width: '$percent$100',
  fontSize: '$rem$0_81',
  padding: '$px$11',
  backgroundColor: '$background',
  color: '$foreground',
  border: '$px$1 solid $border',
  borderRadius: '$px$8',
  appearance: 'none',
  cursor: 'pointer',
  outline: 'none',
});
export const Label = styled(Text, {
  display: 'block',
  fontSize: '$px$10',
  fontWeight: '$fontWeight$bold',
  marginBottom: '$rem$1',
  textTransform: 'uppercase',
});

export const Row = styled(Flex, {
  gap: '$rem$1',
  marginBottom: '$rem$1_25',
});
