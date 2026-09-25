import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    tailwindcss(),
    svgr({
      // svgr options: https://react-svgr.com/docs/options/
      svgrOptions: {
        exportType: "default",
        ref: true,
        svgo: false,
        titleProp: true,
      },
      include: "**/*.svg",
    }),
  ],
  css: {
    preprocessorOptions: {
      scss: {
        //global variables
        additionalData: `@use "/src/app/styles/variables.scss" as *;`,
      },
    },
  },
  server: {
    cors: true,
    allowedHosts: [
      "*",
      "affably-striving-suricate.cloudpub.ru",
      "seriously-calm-rockfish.cloudpub.ru",
      "timidly-nimble-garfish.cloudpub.ru",
      "doubly-upbeat-gobbler.cloudpub.ru",
      "functionally-showy-lion.cloudpub.ru",
      "localhost:5001",
      "ponderously-musical-ringtail.cloudpub.ru",
      "pungently-tough-eland.cloudpub.ru",
      "shiftily-preferred-mealworm.cloudpub.ru"
    ],
  },
});
