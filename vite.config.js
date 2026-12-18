import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { previewChat } from "./scripts/preview-chat.mjs";

export default defineConfig({
  base: "/",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "portfolio-notes",
      configureServer: previewChat,
      configurePreviewServer: previewChat,
    },
  ],
  assetsInclude: ["**/*.md"],
  server: {
    fs: {
      deny: [
        ".env",
        ".env.*",
        ".dev.vars*",
        "*.{crt,pem}",
        "**/.git/**",
        "**/.wrangler/**",
      ],
    },
  },
});
