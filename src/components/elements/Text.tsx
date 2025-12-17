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
        fontSize: "$rem$3",
        lineHeight: "$px$38",
      },
      h2: {
        fontSize: "$rem$2",
        lineHeight: "$px$38",
      },
      h3: {
        fontSize: "$rem$1_75",
        lineHeight: "$px$38",
      },
      h4: {
        fontSize: "$rem$1_31",
        lineHeight: "$px$28",
      },
      h5: {
        fontSize: "$rem$0_93",
        lineHeight: "$px$26",
      },
      h6: {
        fontSize: "$rem$0_68",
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
