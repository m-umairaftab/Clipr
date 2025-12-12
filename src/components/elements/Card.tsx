import { styled } from "@/theme";

export const Card = styled("div", {
  width: "$width$full",
  padding: "$MPS$20",
  borderRadius: "$radius$5",
  backgroundColor: "$cardBg",
  border: "1px solid $border",

  "&:disabled": {
    opacity: 0.5,
    cursor: "not-allowed",
  },
});
