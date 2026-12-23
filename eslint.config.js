import { defineConfig } from "eslint-config-frank";
import frankFrontend from "eslint-config-frank-frontend";

export default defineConfig(
  frankFrontend({ tsconfigRootDir: import.meta.dirname }),
  {
    files: ["./scripts/*.ts"],
    rules: {
      "no-restricted-imports": "off",
    },
  },
);
