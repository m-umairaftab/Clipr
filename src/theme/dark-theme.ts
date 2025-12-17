import { slate, blackAlpha, blue, blueDark } from "./colors";

const darkThemeOpt = {
  colors: {
    text: "white",
    background: "#0e1729",
    border: "rgba(138,138,138,0.1)",
    selectorHover: "#1a2436",
    card: "#1b2336",
    ...slate,
    ...blackAlpha,
    ...blue,
    ...blueDark,
  },
  opacity: {
    mid: "$rawValue$0.5",
  },
};

export default darkThemeOpt;
