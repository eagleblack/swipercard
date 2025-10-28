import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // allows access from your local network (0.0.0.0)
    port: 5173, // optional, default is 5173
    allowedHosts: ["localhost", "127.0.0.1", "https://307a89361856.ngrok-free.app", "your-ip"], // 👈 optional
  },
});
