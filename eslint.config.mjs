import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,

  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),

  {
    plugins: {
      "no-unused-imports": require("eslint-plugin-no-unused-imports"),
      "@stitches": require("@stitches/eslint-plugin"),
    },

    rules: {
      // ❌ No warnings — build should fail
      "no-warning-comments": "error",

      // ❌ No console logs
      "no-console": "error",

      // ❌ No unused vars / imports
      "@typescript-eslint/no-unused-vars": "error",
      "no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",

      // ❌ Cannot use `any`
      "@typescript-eslint/no-explicit-any": "error",

      // ❌ No index key in .map()
      "react/no-array-index-key": "error",

      // ❌ Cannot use <img> tag directly
      "no-restricted-elements": [
        "error",
        {
          element: "img",
          message: "Use <Image /> from next/image instead of <img>",
        },
      ],

      // ❌ Cannot use <a> tag directly
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXOpeningElement[name.name='a']",
          message: "Use <Link /> from next/link instead of <a>",
        },
      ],

      // ❌ Cannot use non-theme values for styling (Stitches utils)
      // "@stitches/no-unsafe-tokens": "error",

      // ❌ Cannot use direct HTML elements like div, h1, p
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXOpeningElement[name.name='div']",
          message: "Use a styled component instead of <div>",
        },
        {
          selector: "JSXOpeningElement[name.name='h1']",
          message: "Use a styled component instead of <h1>",
        },
        {
          selector: "JSXOpeningElement[name.name='p']",
          message: "Use a styled component instead of <p>",
        },
      ],
    },
  },
]);
