import { globalCss } from "./stitches.config";

export const globalStyles = globalCss({
  "*": { margin: 0, padding: 0, boxSizing: "border-box" },
  "html, body": {
    backgroundColor: "$background",
    color: "$text",
    minHeight: "$height$fullPage",
  },
});
