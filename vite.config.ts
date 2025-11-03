import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration for React + TypeScript + styled-components + Vitest
export default defineConfig({
  plugins: [
    react({
      // This makes styled-components show better names in DevTools
      babel: {
        plugins: ["babel-plugin-styled-components"],
      },
    }),
  ],

  // Optional: customize aliases
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
