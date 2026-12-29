import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the site at /daily-driver/, so production builds need
// that prefix. Local dev (npm run dev) stays at the root.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/daily-driver/" : "/",
  plugins: [react()],
}));
