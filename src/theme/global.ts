import { globalCss } from "./stitches.config";

export const globalStyles = globalCss({
  "*": { margin: 0, padding: 0, boxSizing: "border-box" },
  "html, body": {
    backgroundColor: "$background",
    color: "$text",
    minHeight: "$vh$fullPage",
    fontSize: "clamp(12px, 1vw, 16px)",
  },
});
