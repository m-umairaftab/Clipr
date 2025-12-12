import { styled } from "@/theme/stitches.config";

export const Text = styled("span", {
  margin: "0",
  fontWeight: 400,

  variants: {
    color: {
      gray: {
        color: "$gray",
      },
      darkGreen: {
        color: "#125629",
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
       dim: {
        color: "#b0b0c0",
      },
    },
    heading: {
      h1: {
        fontSize: "$fontSize$48",
        lineHeight: "$lineHeight$38",
      },
      h2: {
        fontSize: "$fontSize$32",
        lineHeight: "$lineHeight$38",
      },
      h3: {
        fontSize: "$fontSize$28",
        lineHeight: "$lineHeight$38",
      },
      h4: {
        fontSize: "$fontSize$19",
        lineHeight: "$lineHeight$28",
      },
      h5: {
        fontSize: "$fontSize$15",
        lineHeight: "$lineHeight$26",
      },
      h6: {
        fontSize: "$fontSize$12",
        lineHeight: "$lineHeight$28",
      },
      paragraph: {
        fontSize: "$fontSize$16",
        lineHeight: "$lineHeight$140%",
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
        letterSpacing: "1px",
      },
      secondary: {
        letterSpacing: "2px",
      },
    },
  },
  defaultVariants: {
    color: "primary",
  },
});
