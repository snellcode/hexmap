import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import packageJson from "./package.json";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    "import.meta.env.VITE_BUILD_TIME": Math.ceil(Date.now() / 1000),
    "import.meta.env.VITE_VERSION": JSON.stringify(packageJson.version),
  },
  resolve: {
    alias: {
      src: resolve(__dirname, "./src"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern",
      },
    },
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
});
