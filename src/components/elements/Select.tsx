"use client";

import { useState, useRef, useEffect } from "react";
import { Check, Globe } from "lucide-react";
import { styled } from "@/theme";
import { TSelectComponentProps } from "./types";
import { ChevronIcon } from "@/components/svgs";

const SelectWrapper = styled("div", {
  position: "relative",
  display: "inline-block",
});

const SelectButton = styled("button", {
  display: "flex",
  alignItems: "center",
  gap: "$rem$8",
  padding: "$rem$8 $rem$12",
  backgroundColor: "transparent",
  border: "none",
  borderRadius: "$px$8",
  cursor: "pointer",
  fontSize: "$rem$14",
  fontWeight: "$fontWeight$medium",
  color: "$text",
  transition: "all 0.2s ease",
  outline: "none",

  "&:hover": {
    backgroundColor: "$selectorHover",
  },

  "&:active": {
    transform: "scale(0.98)",
  },
});

const SelectText = styled("span", {
  fontSize: "$rem$14",
  fontWeight: "$fontWeight$semibold",
  color: "$text",
  userSelect: "none",
});

const DropdownContainer = styled("div", {
  position: "absolute",
  top: "calc(100% + $px$8)",
  right: 0,
  minWidth: "$px$180",
  backgroundColor: "$white",
  border: "$px$1 solid $border",
  borderRadius: "$px$12",
  boxShadow: "0 $px$4 $px$16 rgba(0, 0, 0, 0.12)",
  padding: "$rem$8",
  zIndex: "$zIndex$9",
  opacity: 0,
  visibility: "hidden",
  transform: "translateY(-$px$8)",
  transition: "all 0.2s ease",

  variants: {
    isOpen: {
      true: {
        opacity: "1",
        visibility: "visible",
        transform: "translateY(0)",
      },
    },
  },
});

const DropdownList = styled("ul", {
  listStyle: "none",
  margin: 0,
  padding: 0,
});

const DropdownItem = styled("li", {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "$rem$12 $rem$14",
  borderRadius: "$px$8",
  cursor: "pointer",
  fontSize: "$rem$14",
  fontWeight: "bold",
  color: "$black",
  transition: "background-color 0.15s ease",
  userSelect: "none",

  "&:hover": {
    backgroundColor: "$background",
    color: "$text",
  },

  variants: {
    isSelected: {
      true: {
        backgroundColor: "$background",
        color: "$text",
        fontWeight: "$fontWeight$semibold",
      },
    },
  },
});

const ItemText = styled("span", {
  fontSize: "$rem$14",
  fontWeight: "inherit",
  color: "inherit",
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

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <SelectWrapper ref={wrapperRef}>
      <SelectButton
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        {showIcon && <Globe />}
        <SelectText>{selected ? getLabel(selected) : "Select"}</SelectText>
        <ChevronIcon isOpen={isOpen} size="md" color="text" />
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
              {selected === item && <Check />}
            </DropdownItem>
          ))}
        </DropdownList>
      </DropdownContainer>
    </SelectWrapper>
  );
}
