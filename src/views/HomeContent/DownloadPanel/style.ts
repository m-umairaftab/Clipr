import { Box, Button, Card } from '@/components/elements';
import { styled } from '@/theme';

export const ThumbnailContainer = styled(Box, {
  width: '$percent$100',
  backgroundImage: 'url(/test.jpg)',
  aspectRatio: '16 / 9',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  position: 'relative',
  height: '$px$200',
});

export const OverLayDetail = styled(Box, {
  position: 'absolute',
  bottom: '$px$5',
  left: '$px$5',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '$px$8',
  backgroundColor: '$overlay',
  borderRadius: '$px$4',
});

export const ToggleContainer = styled(Box, {
  display: 'flex',
  backgroundColor: '$background',
  padding: '$px$3',
  border: '$px$1 solid $border',
  width: '$percent$100',
  borderRadius: '8px',
});

export const ToggleButton = styled(Button, {
  flex: 1,
  padding: '$px$12',
  border: 'none',
  borderRadius: '$px$8',
  cursor: 'pointer',
  fontSize: '$rem$0_81',
  fontWeight: 'bold',
  transition: 'all 0.2s ease',
  backgroundColor: 'transparent',
  color: '$text',

  variants: {
    active: {
      true: {
        backgroundColor: '$card',
        color: '$text',
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
      },
    },
  },
});

export const Select = styled('select', {
  width: '$percent$100',
  fontSize: '$rem$0_81',
  padding: '$px$11',
  backgroundColor: '$background',
  color: '$text',
  border: '1px solid $border',
  borderRadius: '$px$8',
  appearance: 'none',
  cursor: 'pointer',
  outline: 'none',
});

export const DownloadPannelContainer = styled(Card, {
  overflow: 'hidden',
  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
});

export const Content = styled(Box, {
  padding: '$rem$0_68',
});

export const Label = styled('label', {
  display: 'block',
  fontSize: '$px$10',
  fontWeight: 'bold',
  marginBottom: '$rem$1',
  textTransform: 'uppercase',
});

export const Row = styled(Box, {
  display: 'flex',
  gap: '$rem$1',
  marginBottom: '$rem$1_25',
  alignItems: 'center',
  justifyContent: 'space-between',
});
