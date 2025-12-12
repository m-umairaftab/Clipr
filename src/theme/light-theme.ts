import { slate, blackAlpha, blue, blueDark } from "./color";
const lightThemeOpt = {
  colors: {
    text: "#black",
    background: "#FBFBFB",
    border: "rgba(15, 15, 15, 0.1)",
    ...blackAlpha,
    ...slate,
    ...blueDark,
    ...blue,
  },
  opacity: {
    mid: "0.9",
  },
};

export default lightThemeOpt;
