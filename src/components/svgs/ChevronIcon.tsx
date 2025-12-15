import { styled } from "@/theme/stitches.config";

const StyledChevron = styled("svg", {
  width: "$px$16",
  height: "$px$16",
  color: "$text",
  transition: "transform 0.2s ease",
  flexShrink: 0,

  variants: {
    isOpen: {
      true: {
        transform: "rotate(180deg)",
      },
    },
  },
});

type ChevronIconProps = {
  isOpen?: boolean;
};

export function ChevronIcon({ isOpen = false }: ChevronIconProps) {
  return (
    <StyledChevron
      isOpen={isOpen}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </StyledChevron>
  );
}
