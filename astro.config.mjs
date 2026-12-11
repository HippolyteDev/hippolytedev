import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  vite: {
    envDir: false,
    plugins: [tailwindcss()],
  },
});
