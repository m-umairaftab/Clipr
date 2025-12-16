import { styled } from "@/theme";

export const Button = styled("button", {
  all: "unset",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "$width$full",
  padding: "$rem$10",
  fontSize: "$rem$15",
  fontWeight: "$fontWeight$semibold",
  borderRadius: "$px$5",
  textAlign: "center",
  cursor: "pointer",
  transition: "all 0.3s ease",
  userSelect: "none",
  lineHeight: "$px$1",

  "&:disabled": {
    opacity: "0.5",
    cursor: "not-allowed",
  },

  variants: {
    variant: {
      theme: {
        backgroundColor: "$background",
        color: "$text",
        border: "$px$1 solid $border",
      },
    },

    size: {
      sm: {
        padding: "$rem$6 $rem$12",
        fontSize: "$rem$12",
      },
      md: {
        padding: "$rem$10 $rem$16",
        fontSize: "$rem$14",
      },
      lg: {
        padding: "$rem$14 $rem$20",
        fontSize: "$rem$16",
      },
    },
  },

  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});
