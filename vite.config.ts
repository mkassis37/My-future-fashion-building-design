import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: [],
    manifest: {
      name: 'MY FUTURE FASHION–BUILDING DESIGN',
      short_name: 'MY FUTURE',
      description: 'A combined 3D fashion and building design studio',
      theme_color: '#171323',
      background_color: '#171323',
      display: 'standalone',
      start_url: '/'
    }
  })]
});