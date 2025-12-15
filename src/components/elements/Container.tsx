import { styled } from "@/theme";

export const Container = styled("div", {
  flexShrink: 0,
  marginLeft: "auto",
  marginRight: "auto",

  "@md_max": {
    padding: "0 $px$10 0 $px$10",
  },
  "@sm_max": {
    padding: "$px$0",
  },

  variants: {
    size: {
      xs: {
        maxWidth: "$breakpoints$xs",
      },
      sm: {
        maxWidth: "$breakpoints$sm",
      },
      md: {
        maxWidth: "$breakpoints$md",
      },
      lg: {
        maxWidth: "$breakpoints$lg",
      },
      xl: {
        width: "$breakpoints$xl",
        "@xl_max": {
          width: "100%",
        },
        "@md_max": {
          padding: "0px",
        },
      },

      fluid: {
        maxWidth: "none",
      },
    },
  },
  defaultVariants: {
    size: "fluid",
  },
});
