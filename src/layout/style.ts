import { styled } from "@/theme";

export const HeaderWrapper = styled("header", {
  borderBottom: "$px$1 solid $border",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "$rem$0_93 $rem$3_12",
  zIndex: "$rawValue$900",
  backgroundColor: "$background",
});

export const LogoSection = styled("header", {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "$rem$0_5",
});
