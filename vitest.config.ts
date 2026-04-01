import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true, // describe/it sans import
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
