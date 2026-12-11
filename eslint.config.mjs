import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default [
  {
    ignores: [
      ".agents/**",
      ".aws/**",
      ".codex/**",
      ".astro/**",
      ".vercel/**",
      "dist/**",
      "maintenance/**",
      "playwright-report/**",
      "public/**",
      "test-results/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    files: ["**/*.astro"],
    languageOptions: {
      parserOptions: { parser: tseslint.parser },
    },
  },
];
