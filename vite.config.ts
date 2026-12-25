import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  base: process.env.GITHUB_PAGES === "true" ? "/taiwan-name-watch/" : "/",
  build: {
    // 每次上線換過程式就把資料夾改名（a2 → a3 → …），避開瀏覽器和 CDN 暫存的舊檔
    assetsDir: "a3",
    copyPublicDir: !isSsrBuild,
  },
  plugins: [
    TanStackRouterVite({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
}));
