// third-party libraries
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// vite config
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
});
