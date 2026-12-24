import eslintConfigAstro from "@fshowalter/eslint-config-astro";
import { defineConfig } from "eslint/config";

export default defineConfig(
  eslintConfigAstro({ tsconfigRootDir: import.meta.dirname }),
  {
    files: ["./scripts/*.ts"],
    rules: {
      "no-restricted-imports": "off",
    },
  },
);
