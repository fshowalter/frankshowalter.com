import { defineConfig } from "@fshowalter/eslint-config";
import frankAstroAndTailwind from "@fshowalter/eslint-config-astro-and-tailwind";

export default defineConfig(
  frankAstroAndTailwind({ tsconfigRootDir: import.meta.dirname }),
  {
    files: ["./scripts/*.ts"],
    rules: {
      "no-restricted-imports": "off",
    },
  },
);
