'use client';

import { useState, useRef, useEffect } from 'react';
import { styled } from '@/theme';
import { TSelectComponentProps } from './types';
import { CheckIcon, ChevronIcon, GlobeIcon } from '@/components/svgs';
import { Box } from './Box';

const SelectWrapper = styled(Box, {
  position: 'relative',
  display: 'inline-block',
});

const SelectButton = styled('button', {
  display: 'flex',
  alignItems: 'center',
  gap: '$rem$0_5',
  padding: '$rem$0_5 $rem$0_75',
  backgroundColor: 'transparent',
  border: 'none',
  borderRadius: '$px$8',
  cursor: 'pointer',
  fontSize: '$rem$0_87',
  fontWeight: '$fontWeight$medium',
  color: '$foreground',
  transition: 'all 0.2s ease',
  outline: 'none',

  '&:hover': {
    backgroundColor: '$selectorHover',
  },

  '&:active': {
    transform: 'scale(0.98)',
  },
});

const SelectText = styled('span', {
  fontSize: '$rem$0.87',
  fontWeight: '$fontWeight$semibold',
  color: '$foreground',
  userSelect: 'none',
});

const DropdownContainer = styled(Box, {
  position: 'absolute',
  top: 'calc(100% + $px$8)',
  right: 0,
  minWidth: '$px$180',
  backgroundColor: '$white',
  border: '$px$1 solid $border',
  borderRadius: '$px$6',
  boxShadow: '0 $px$4 $px$16 rgba(0, 0, 0, 0.12)',
  padding: '$rem$0_5',
  zIndex: '$ul$800',
  opacity: '$ul$0',
  visibility: 'hidden',
  transform: 'translateY(-$px$8)',
  transition: 'all 0.2s ease',

  '@xs_max': {
    minWidth: '$px$120',
  },

  variants: {
    isOpen: {
      true: {
        opacity: '$ul$1',
        visibility: 'visible',
        transform: 'translateY(0)',
      },
    },
  },
});

const DropdownList = styled('ul', {
  listStyle: 'none',
  margin: 0,
  padding: 0,
});

const DropdownItem = styled('li', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '$rem$0_87 $rem$0_93',
  borderRadius: '$px$6',
  cursor: 'pointer',
  fontSize: '$rem$0_87',
  fontWeight: '$fontWeight$bold',
  color: '$black',
  transition: 'background-color 0.15s ease',
  userSelect: 'none',

  '&:hover': {
    backgroundColor: '$background',
    color: '$foreground',
  },
  '@xs_max': {
    padding: '$rem$0_62 $rem$0_75',
    fontSize: '$rem$0_68',
    fontWeight: '$fontWeight$bold',
  },

  variants: {
    isSelected: {
      true: {
        backgroundColor: '$background',
        color: '$foreground',
        fontWeight: '$fontWeight$semibold',
      },
    },
  },
});

const ItemText = styled('span', {
  fontSize: '$rem$0_87',
  fontWeight: 'inherit',
  color: 'inherit',
});

export function SelectComponent<T>({
  options,
  selected,
  getLabel,
  getKey,
  onChange,
  showIcon = false,
}: TSelectComponentProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <SelectWrapper ref={wrapperRef}>
      <SelectButton
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        {showIcon && <GlobeIcon size="md" color="text" />}
        <SelectText>{selected ? getLabel(selected) : 'Select'}</SelectText>
        <ChevronIcon size="md" color="text" rotate={isOpen ? 'down' : 'up'} />
      </SelectButton>

      <DropdownContainer isOpen={isOpen}>
        <DropdownList role="listbox">
          {options.map((item) => (
            <DropdownItem
              key={getKey(item)}
              isSelected={selected === item}
              onClick={() => {
                onChange(item);
                setIsOpen(false);
              }}
              role="option"
              aria-selected={selected === item}
            >
              <ItemText>{getLabel(item)}</ItemText>
              {selected === item && <CheckIcon size="md" color="text" />}
            </DropdownItem>
          ))}
        </DropdownList>
      </DropdownContainer>
    </SelectWrapper>
  );
}
