import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages serves the site from this sub path
  base: "/nft-app-showcase/",
  plugins: [react()],
});
