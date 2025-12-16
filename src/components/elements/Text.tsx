import { styled } from "@/theme";

export const Text = styled("span", {
  margin: "0",
  fontWeight: 400,

  variants: {
    color: {
      gray: {
        color: "$gray",
      },
      white: {
        color: "$white",
      },
      black: {
        color: "$black",
      },
      theme: {
        color: "$text",
      },
    },
    heading: {
      h1: {
        fontSize: "$rem$48",
        lineHeight: "$px$38",
      },
      h2: {
        fontSize: "$rem$32",
        lineHeight: "$px$38",
      },
      h3: {
        fontSize: "$rem$28",
        lineHeight: "$px$38",
      },
      h4: {
        fontSize: "$rem$19",
        lineHeight: "$px$28",
      },
      h5: {
        fontSize: "$rem$15",
        lineHeight: "$px$26",
      },
      h6: {
        fontSize: "$rem$12",
        lineHeight: "$px$28",
      },
    },
    fontWeight: {
      thin: { fontWeight: "$fontWeight$thin" },
      light: { fontWeight: "$fontWeight$light" },
      normal: { fontWeight: "$fontWeight$normal" },
      medium: { fontWeight: "$fontWeight$medium" },
      semibold: { fontWeight: "$fontWeight$semibold" },
      bold: { fontWeight: "$fontWeight$bold" },
      extrabold: { fontWeight: "$fontWeight$extrabold" },
      black: { fontWeight: "$fontWeight$black" },
    },
    textSpacing: {
      primary: {
        letterSpacing: "$px$1",
      },
      secondary: {
        letterSpacing: "$px$2",
      },
    },
  },
  defaultVariants: {
    color: "primary",
  },
});
