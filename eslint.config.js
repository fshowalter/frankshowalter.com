import { defineConfig } from "eslint-config-frank";
import frankAstroAndTailwind from "eslint-config-frank-astro-and-tailwind";

export default defineConfig(
  frankAstroAndTailwind({ tsconfigRootDir: import.meta.dirname }),
  {
    files: ["./scripts/*.ts"],
    rules: {
      "no-restricted-imports": "off",
    },
  },
);
