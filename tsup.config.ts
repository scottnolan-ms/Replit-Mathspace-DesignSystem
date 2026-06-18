import { defineConfig } from "tsup";
import { copyFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Build config for the consumable @mathspace/design-system package.
 *
 * Outputs to dist-pkg/ (the app itself builds to dist/, so these never collide).
 * react / react-dom are externalised — consumers provide them as peers.
 */
export default defineConfig({
  entry: {
    index: "client/src/design-system/index.ts",
    tokens: "client/src/design-system/tokens/tokens.ts",
  },
  outDir: "dist-pkg",
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom", "react/jsx-runtime"],
  // Use the automatic JSX runtime so the bundle imports react/jsx-runtime
  // instead of relying on a global `React` (which only exists in the Vite app).
  esbuildOptions(options) {
    options.jsx = "automatic";
  },
  // esbuild emits the bundled component+token styles as dist-pkg/index.css.
  loader: { ".css": "css" },
  onSuccess: async () => {
    // Also expose the raw tokens-only stylesheet for CSS-only consumers.
    copyFileSync(
      resolve("client/src/design-system/tokens/tokens.css"),
      resolve("dist-pkg/tokens.css"),
    );
  },
});
