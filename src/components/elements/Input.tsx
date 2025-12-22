import * as React from 'react';
import { styled } from '@/theme';
import { TInputFieldProps } from './types';

const InputGroup = styled('div', {
  position: 'relative',
  width: '$percent$100',
  display: 'flex',
  alignItems: 'center',
});

const StyledInput = styled('input', {
  color: '$foreground',
  borderRadius: '$px$8',
  backgroundColor: '$background',
  width: '$percent$100',
  border: '$px$1 solid $border',
  outline: '1px solid $border',

  variants: {
    inputSize: {
      sm: { padding: '$rem$0_37 $rem$0_75', fontSize: '$rem$0_75' },
      md: { padding: '$rem$1 $rem$1', fontSize: '$rem$0_87' },
      lg: { padding: '$rem$1_25 $rem$1', fontSize: '$rem$1_06' },
    },
  },
  defaultVariants: { inputSize: 'md' },

  '&.has-left': { paddingLeft: '$px$40' },
  '&.has-right': { paddingRight: '$px$90' },
});

const InputSlot = styled('div', {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  display: 'flex',
  alignItems: 'center',
  zIndex: 2,
  variants: {
    side: {
      left: { left: '$px$5' },
      right: { right: '$px$5' },
    },
  },
});

export const Input = React.forwardRef<HTMLInputElement, TInputFieldProps>(
  ({ contentLeft, contentRight, inputSize, ...props }, ref) => {
    const className = [contentLeft && 'has-left', contentRight && 'has-right']
      .filter(Boolean)
      .join(' ');

    return (
      <InputGroup>
        {contentLeft && <InputSlot side="left">{contentLeft}</InputSlot>}

        <StyledInput
          ref={ref}
          className={className}
          inputSize={inputSize}
          {...props}
        />

        {contentRight && <InputSlot side="right">{contentRight}</InputSlot>}
      </InputGroup>
    );
  },
);

Input.displayName = 'Input';
