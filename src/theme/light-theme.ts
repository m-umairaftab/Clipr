import { slate, blackAlpha, blue, blueDark } from "./colors";
const lightThemeOpt = {
  colors: {
    text: "#black",
    background: "#FBFBFB",
    border: "rgba(15, 15, 15, 0.1)",
    selectorHover: "#ddd7d7ff",
    ...blackAlpha,
    ...slate,
    ...blueDark,
    ...blue,
  },
  opacity: {
    mid: "$rawValue$0.9",
  },
};

export default lightThemeOpt;
