// This common.ts is file for tocken like the common things that will same both in dark and light theme

import { montserrat } from "./font";
import type * as Stitches from "@stitches/react";

export const defaultTokens = {
  fonts: {
    Montserrat: montserrat.style.fontFamily,
  },
  fontSize: {
    8: "0.5rem",
    9: "0.5625rem",
    10: "0.625rem",
    11: "0.6875rem",
    12: "0.75rem",
    13: "0.8125rem",
    14: "0.875rem",
    15: "0.9375rem",
    16: "1rem",
    17: "1.0625rem",
    18: "1.125rem",
    19: "1.1875rem",
    20: "1.25rem",
    24: "1.5rem",
    26: "1.625rem",
    28: "1.75rem",
    32: "2rem",
    48: "3rem",
    64: "4rem",
  },

  fontWeight: {
    hairline: 100,
    thin: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },
  sizes: {
    12: "2rem",
    14: "2.5rem",
    16: "16rem",
  },

  radius: {
    4: "4px",
    5: "5px",
    8: "8px",
    10: "10px",
    12: "12px",
    13: "13px",
    15: "15px",
    16: "16px",
    20: "20px",
    23: "23px",
    29: "29px",
    30: "30px",
    33: "33px",
    40: "40px",
    44: "44px",
    48: "48px",
    rounded: "50px",
    full: "100%",
    pill: "9999px",
  },

  spacing: {
    1: "0.0625rem", // 1px
    2: "0.125rem", // 2px
    3: "0.1875rem", // 3px
    4: "0.25rem", // 4px
    5: "0.3125rem", // 5px
    6: "0.375rem", // 6px
    7: "0.4375rem", // 7px
    8: "0.5rem", // 8px
    9: "0.5625rem", // 9px
    10: "0.625rem", // 10px
    12: "0.75rem", // 12px
    13: "0.833125rem", // 13.33px
    14: "0.875rem", // 14px
    15: "0.9375rem", // 15px
    16: "1rem", // 16px
    17: "1.0625rem", // 17px
    18: "1.125rem", // 18px
    19: "1.1875rem", // 19px
    20: "1.25rem", // 20px
    21: "1.3125rem", // 21px
    22: "1.375rem", // 22px
    23: "1.4375rem", // 23px
    24: "1.5rem", // 24px
    25: "1.5625rem", // 25px
    26: "1.625rem", // 26px
    28: "1.75rem", // 28px
    30: "1.875rem", // 30px
    32: "2rem", // 32px
    35: "2.1875rem", // 35px
    36: "2.25rem", // 36px
    37: "2.3125rem", // 37px
    40: "2.5rem", // 40px
    42: "2.625rem", // 42px
    44: "2.75rem", // 44px
    45: "2.8125rem", // 45px
    48: "3rem", // 48px
    50: "3.125rem", // 50px
    55: "3.4375rem", // 55px
    62: "3.875rem", // 62px
    70: "4.375rem", // 70px
    80: "5rem", // 80px
    90: "5.625rem", // 90px
    100: "6.25rem", // 100px
    120: "7.5rem", // 120px
    130: "8.125rem", // 130px
    140: "8.75rem", // 140px
    180: "11.25rem", // 180px
  },
  height: {
    10: "1.111vh", // 10px
    20: "2.222vh", // 20px
    28: "3.111vh", // 28px
    32: "3.556vh", // 32px
    35: "3.889vh", // 35px
    40: "4.444vh", // 40px
    46: "5.111vh", // 46px
    48: "5.333vh", // 48px
    50: "5.556vh", // 50px
    55: "6.111vh", // 55px
    60: "6.667vh", // 60px
    62: "6.889vh", // 62px
    64: "7.111vh", // 64px
    70: "7.778vh", // 70px
    80: "8.889vh", // 80px
    90: "10vh", // 90px
    120: "13.333vh", // 120px
    160: "17.778vh", // 160px
    170: "18.889vh", // 170px
    240: "26.667vh", // 240px
    260: "28.889vh", // 260px
    280: "31.111vh", // 280px
    300: "33.333vh", // 300px
    320: "35.556vh", // 320px
    340: "37.778vh", // 340px
    350: "38.889vh", // 350px
    360: "40vh", // 360px
  },

  width: {
    10: "0.694vw", // 10px
    40: "2.778vw", // 40px
    48: "3.333vw", // 48px
    55: "3.819vw", // 55px
    64: "4.444vw", // 64px
    70: "4.861vw", // 70px
    80: "5.556vw", // 80px
    90: "6.25vw", // 90px
    100: "6.944vw", // 100px
    120: "8.333vw", // 120px
    220: "15.278vw", // 220px
    280: "19.444vw", // 280px
    340: "23.611vw", // 340px
    400: "27.778vw", // 400px
    440: "30.556vw", // 440px
    480: "33.333vw", // 480px
    640: "44.444vw", // 640px
    860: "59.722vw", // 860px
  },

  maxWidth: {
    40: "40px",
    48: "48px",
    64: "64px",
    70: "70px",
    80: "80px",
    90: "90px",
    120: "120px",
    220: "220px",
    280: "280px",
    340: "340px",
    400: "400px",
    450: "450px",
    480: "480px",
    440: "440px",
    640: "640px",
    860: "860px",
  },
  minWidth: {
    40: "40px",
    24: "24px",
    48: "48px",
    64: "64px",
    70: "70px",
    80: "80px",
    90: "90px",
    120: "120px",
    220: "220px",
    280: "280px",
    340: "340px",
    400: "400px",
    480: "480px",
    440: "440px",
    640: "640px",
    860: "860px",
  },
  lineHeight: {
    1: "1px",
    1.1: "1.1px",
    1.2: "1.2px",
    1.3: "1.3px",
    1.4: "1.4px",
    9: "9px",
    10: "10px",
    16: "16px",
    20: "20px",
    22: "22px",
    24: "24px",
    26: "26px",
    28: "28px",
    29: "29px",
    30: "30px",
    33: "33px",
    38: "38px",
    56: "56px",
    "140%": "140%",
    normal: "normal",
  },

  breakpoints: {
    xxs: "380px",
    xs: "420px",
    sm: "576px",
    md: "768px",
    lg: "1000px",
    xl: "1200px",
    xxl: "1440px",
    xxxl: "1780px",
  },
};
const defaultColors = {
  // generic colors
  white: "#ffffff",
  black: "#000000",
  orange: "#FFAB00",
  yellow: "#fece00",
  green: "#11dd7b",
  lightGreenColor: "#45d245",
  deepPink: "#FF008A",
};

const defaultMedia = {
  xs: "(max-width: 652px)",
  sm: `(min-width: 960px )`,
  md: `(min-width: 1280px )`,
  lg: `(min-width: 1400px)`,
  xl: `(min-width: 1600px)`,
  max_1550: `(max-width: 1550px)`,
  max_1400: `(max-width: 1400px)`,
  max_1300: `(max-width: 1300px)`,
  max_1100: `(max-width: 1100px)`,

  max_640: `(max-width: 640px)`,
  xxs_max: `(max-width: ${defaultTokens.breakpoints.xxs})`,
  xs_max: `(max-width: ${defaultTokens.breakpoints.xs})`,
  sm_max: `(max-width: ${defaultTokens.breakpoints.sm})`,
  md_max: `(max-width: ${defaultTokens.breakpoints.md})`,
  lg_max: `(max-width: ${defaultTokens.breakpoints.lg})`,
  xl_max: `(max-width: ${defaultTokens.breakpoints.xl})`,
  xxl_max: `(max-width: ${defaultTokens.breakpoints.xxl})`,

  motion: "(prefers-reduced-motion: reduce)",
  dark: "(prefers-color-scheme: dark)",
  light: "(prefers-color-scheme: light)",
};

const defaultUtils = {
  p: (value: Stitches.PropertyValue<"padding">) => ({
    padding: value,
  }),
  pt: (value: Stitches.PropertyValue<"paddingTop">) => ({
    paddingTop: value,
  }),
  pr: (value: Stitches.PropertyValue<"paddingRight">) => ({
    paddingRight: value,
  }),
  pb: (value: Stitches.PropertyValue<"paddingBottom">) => ({
    paddingBottom: value,
  }),
  pl: (value: Stitches.PropertyValue<"paddingLeft">) => ({
    paddingLeft: value,
  }),
  px: (value: Stitches.PropertyValue<"paddingLeft">) => ({
    paddingLeft: value,
    paddingRight: value,
  }),
  py: (value: Stitches.PropertyValue<"paddingTop">) => ({
    paddingTop: value,
    paddingBottom: value,
  }),

  m: (value: Stitches.PropertyValue<"margin">) => ({
    margin: value,
  }),
  mt: (value: Stitches.PropertyValue<"marginTop">) => ({
    marginTop: value,
  }),
  mr: (value: Stitches.PropertyValue<"marginRight">) => ({
    marginRight: value,
  }),
  mb: (value: Stitches.PropertyValue<"marginBottom">) => ({
    marginBottom: value,
  }),
  ml: (value: Stitches.PropertyValue<"marginLeft">) => ({
    marginLeft: value,
  }),
  mx: (value: Stitches.PropertyValue<"marginLeft">) => ({
    marginLeft: value,
    marginRight: value,
  }),
  my: (value: Stitches.PropertyValue<"marginTop">) => ({
    marginTop: value,
    marginBottom: value,
  }),

  bgColor: (value: Stitches.PropertyValue<"backgroundColor">) => ({
    backgroundColor: value,
  }),

  size: (value: Stitches.PropertyValue<"width">) => ({
    width: value,
    height: value,
  }),
  bgClip: (value: Stitches.PropertyValue<"backgroundClip">) => ({
    WebkitBackgroundClip: value,
    backgroundClip: value,
  }),
  bs: (value: Stitches.PropertyValue<"boxShadow">) => ({ boxShadow: value }),

  dflex: (value: Stitches.PropertyValue<"alignItems">) => ({
    display: "flex",
    alignItems: value,
    justifyContent: value,
  }),
  fd: (value: Stitches.PropertyValue<"flexDirection">) => ({
    flexDirection: value,
  }),
  fw: (value: Stitches.PropertyValue<"flexWrap">) => ({ flexWrap: value }),
  fg: (value: Stitches.PropertyValue<"flexGrow">) => ({ flexGrow: value }),
  fs: (value: Stitches.PropertyValue<"flexShrink">) => ({
    flexShrink: value,
  }),
  fb: (value: Stitches.PropertyValue<"flexBasis">) => ({ flexBasis: value }),

  ai: (value: Stitches.PropertyValue<"alignItems">) => ({
    alignItems: value,
  }),
  ac: (value: Stitches.PropertyValue<"alignContent">) => ({
    alignContent: value,
  }),
  as: (value: Stitches.PropertyValue<"alignSelf">) => ({ alignSelf: value }),
  ji: (value: Stitches.PropertyValue<"justifyItems">) => ({
    justifyItems: value,
  }),
  jc: (value: Stitches.PropertyValue<"justifyContent">) => ({
    justifyContent: value,
  }),

  w: (value: Stitches.PropertyValue<"width">) => ({ width: value }),
  h: (value: Stitches.PropertyValue<"height">) => ({ height: value }),

  minSize: (value: Stitches.PropertyValue<"minWidth">) => ({
    minWidth: value,
    minHeight: value,
  }),
  maxSize: (value: Stitches.PropertyValue<"maxWidth">) => ({
    maxWidth: value,
    maxWeight: value,
  }),
  ox: (value: Stitches.PropertyValue<"overflowX">) => ({ overflowX: value }),
  oy: (value: Stitches.PropertyValue<"overflowY">) => ({ overflowY: value }),

  br: (value: Stitches.PropertyValue<"borderRadius">) => ({
    borderRadius: value,
  }),
  btrr: (value: Stitches.PropertyValue<"borderTopRightRadius">) => ({
    borderTopRightRadius: value,
  }),
  bbrr: (value: Stitches.PropertyValue<"borderBottomRightRadius">) => ({
    borderBottomRightRadius: value,
  }),
  bblr: (value: Stitches.PropertyValue<"borderBottomLeftRadius">) => ({
    borderBottomLeftRadius: value,
  }),
  btlr: (value: Stitches.PropertyValue<"borderTopLeftRadius">) => ({
    borderTopLeftRadius: value,
  }),

  ta: (value: Stitches.PropertyValue<"textAlign">) => ({ textAlign: value }),
  tt: (value: Stitches.PropertyValue<"textTransform">) => ({
    textTransform: value,
  }),
  lh: (value: Stitches.PropertyValue<"lineHeight">) => ({
    lineHeight: value,
  }),

  pe: (value: Stitches.PropertyValue<"pointerEvents">) => ({
    pointerEvents: value,
  }),
  us: (value: Stitches.PropertyValue<"userSelect">) => ({
    WebkitUserSelect: value,
    userSelect: value,
  }),

  linearGradient: (value: Stitches.PropertyValue<"backgroundImage">) => ({
    backgroundImage: `linear-gradient(${value})`,
  }),
  textGradient: (value: Stitches.PropertyValue<"backgroundImage">) => ({
    backgroundImage: `linear-gradient(${value})`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    "&::selection": {
      WebkitTextFillColor: "$colors$text",
    },
  }),
};

const commonTheme = {
  theme: {
    ...defaultTokens,
    colors: defaultColors,
  },
  media: defaultMedia,
  utils: defaultUtils,
};

export default commonTheme;