"use client";
import { styled } from "@/theme/stitches.config";

const Header = styled("header", {
  p: "16px",
  textAlign: "center",
  fontSize: "$fontSize$64",
  backgroundColor: "$background",
  color: "red",
  fontWeight: "$fontWeight$extrabold",
});

export default function AppHeader() {
  return <Header>Theme Fixed</Header>;
}
