import { styled } from "@/theme";

export const HeaderWrapper = styled("header", {
  borderBottom: "$px$1 solid $border",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "$px$15 $px$50",
  zIndex: '$zIndex$10',
  backgroundColor: "$background",
});

export const LogoSection = styled("header", {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "$px$8",
});
