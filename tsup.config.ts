import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true, // génère les types .d.ts
  clean: true, // supprime dist/ avant build
});
