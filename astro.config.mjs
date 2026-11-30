import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://bryankiansarmen.vercel.app",
  output: "static",
  vite: {
    envPrefix: ['PUBLIC_', 'VITE_WEB3FORMS_ACCESS_KEY'],
    esbuild: { jsx: "automatic" },
    ssr: { noExternal: ["styled-components"] },
  },
});
