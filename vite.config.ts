import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.NODE_ENV === "production" ? "/mdb-muse/" : "/",
  plugins: [react()],
  server: { port: 5176, strictPort: true },
  preview: { port: 5176, strictPort: true },
});
