import { styled } from "@/theme";

export const Container = styled("div", {
  flexShrink: 0,
  marginLeft: "auto",
  marginRight: "auto",

  "@md_max": {
    padding: "0 $rem$10 0 $rem$10",
  },
  "@sm_max": {
    padding: "0px",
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
          width: "$width$full",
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
