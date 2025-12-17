import { styled } from "@/theme";

export const Container = styled("div", {
  flexShrink: 0,
  marginLeft: "auto",
  marginRight: "auto",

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
          width: "$percent$100",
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
