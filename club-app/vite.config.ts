import { fileURLToPath } from "node:url";
import { defineConfig, searchForWorkspaceRoot } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    fs: {
      allow: [
        searchForWorkspaceRoot(process.cwd()),
        fileURLToPath(new URL("../shared/club-membership-tiers.json", import.meta.url)),
        fileURLToPath(new URL("../shared/returns-policy.json", import.meta.url)),
        fileURLToPath(new URL("../scripts/store-functions/store-preview/church.mjs", import.meta.url))
      ]
    }
  }
});
