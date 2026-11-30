import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://bryankiansarmen.vercel.app",
  output: "server",
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
  vite: {
    envPrefix: ['PUBLIC_', 'VITE_WEB3FORMS_ACCESS_KEY'],
    esbuild: { jsx: "automatic" },
    ssr: { noExternal: ["styled-components"] },
  },
});
