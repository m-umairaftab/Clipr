import { styled } from "@/theme";

export const HeaderWrapper = styled("header", {
  borderBottom: "1px solid $border",
  display: "flex",
  ai: "center",
  jc: "space-between",
  p: "$px$15 $px$50",
  zIndex: 999,
  backgroundColor: "$background",
});

export const Logo = styled("header", {
  display: "flex",
  ai: "center",
  jc: "space-between",
  gap: "$px$8",
});
