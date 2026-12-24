import frankAstro from "@fshowalter/eslint-config-astro";
import { defineConfig } from "@fshowalter/eslint-config-typed";

export default defineConfig(
  frankAstro({ tsconfigRootDir: import.meta.dirname }),
  {
    files: ["./scripts/*.ts"],
    rules: {
      "no-restricted-imports": "off",
    },
  },
);
