import { defineConfig } from "vite";

// Repository name on GitHub (used as the Pages project path).
const REPO_NAME = "Ascii-Pixel";

// GitHub Pages project sites are served from https://<user>.github.io/<repo>/,
// so production builds need every asset URL prefixed with the repo name.
// `npm run dev` keeps base "/" so local development is unaffected.
export default defineConfig(({ command }) => ({
  base: command === "build" ? `/${REPO_NAME}/` : "/",
}));
