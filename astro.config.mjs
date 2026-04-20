import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  fonts: [
    {provider: fontProviders.google(), name: "Roboto", cssVariable: "--font-roboto"},
    {provider: fontProviders.google(), name: "Work Sans", cssVariable: "--font-work-sans"},
    {
      provider: fontProviders.google(),
      name: "Gloock",
      cssVariable: "--font-gloock",
    }
  ]
});