import { styled } from "@/theme";

export const Button = styled("button", {
  all: "unset",
  display: "inline-flex",
  ai: "center",
  jc: "center",
  w: "$width$full",
  p: "$MPS$10",
  fontSize: "$fontSize$15",
  fontWeight: "$fontWeight$semibold",
  br: "$radius$5",
  ta: "center",
  cursor: "pointer",
  transition: "all 0.3s ease",
  us: "none",
  lh: "$lineHeight$1.2",

  "&:disabled": {
    opacity: 0.5,
    cursor: "not-allowed",
  },

  variants: {
    variant: {
      theme: {
        backgroundColor: "$background",
        color: "$text",
        border: "1px solid $border",
      },
    },

    size: {
      sm: {
        padding: "$MPS$6 $MPS$12",
        fontSize: "$fontSize$12",
      },
      md: {
        padding: "$MPS$10 $MPS$1",
        fontSize: "$fontSize$14",
      },
      lg: {
        padding: "$MPS$14 $MPS$20",
        fontSize: "$fontSize$16",
      },
    },
  },

  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});
