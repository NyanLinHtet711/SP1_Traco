import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  assetsInclude: ["**/*.glb"], // Include .glb files as assets
  plugins: [react()],
  build: {
    outDir: "dist", // Explicitly set the output directory (Vercel expects this)
  },
});
