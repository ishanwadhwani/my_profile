import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Legacy v1 files, safe to delete (see README)
    "components/About/**",
    "components/Contact/**",
    "components/Experience/**",
    "components/Footer/**",
    "components/Hero/**",
    "components/MobileDivider/**",
    "components/Navbar/**",
    "components/Project/**",
    "components/ProjectModal/**",
    "components/ScrollProgress/**",
    "components/SectionDivider/**",
    "components/Skills/**",
    "utils/**",
    "app/head.tsx",
    "tailwind.config.js",
  ]),
]);

export default eslintConfig;
