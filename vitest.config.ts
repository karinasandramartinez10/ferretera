import path from "path";
import { defineConfig } from "vitest/config";
import { transformWithEsbuild } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    {
      name: "treat-js-as-jsx",
      async transform(code, id) {
        if (/\.js$/.test(id) && code.includes("<")) {
          return transformWithEsbuild(code, id + "?ext=.jsx", {
            loader: "jsx",
            jsx: "automatic",
          });
        }
      },
    },
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/__tests__/setup.ts",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
