import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import unusedImports from "eslint-plugin-unused-imports";

export default defineConfig([
  ...nextVitals,
  prettier,
  {
    plugins: { "unused-imports": unusedImports },
    rules: {
      "no-console": ["error", { allow: ["warn", "error"] }],
      "unused-imports/no-unused-imports": "warn",
      // eslint-plugin-react-hooks 7 flags existing components; warnings until they are fixed.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/immutability": "warn",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "coverage/**"]),
]);
