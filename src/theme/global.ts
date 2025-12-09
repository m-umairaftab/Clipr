//--------------------------------
//We made this component just to call the global styles (globalStyles() because before we was calling it in layout component which is )
import { globalCss } from "./stitches.config";

export const globalStyles = globalCss({
  "*": { margin: 0, padding: 0, boxSizing: "border-box" },
  body: {
    fontFamily: "$sans",
    backgroundColor: "$background",
    color: "$text",
    minHeight: "100vh",
    // transition: "background 0.3s ease, color 0.3s ease",
  },
});
