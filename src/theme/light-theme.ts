import { slate, blackAlpha, blue, blueDark } from "./colors";
const lightThemeOpt = {
  colors: {
    text: "#black",
    background: "#FBFBFB",
    border: "rgba(15, 15, 15, 0.1)",
    selectorHover: "#ddd7d7ff",
    card: "#fafafa",
    ...blackAlpha,
    ...slate,
    ...blueDark,
    ...blue,
  },
  opacity: {
    mid: "$ul$0.9",
  },
};

export default lightThemeOpt;
