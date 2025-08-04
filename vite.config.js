import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      src: path.resolve(__dirname, './src'),
    },
  },

  // --- INI KONFIGURASI YANG BENAR UNTUK KASUS ANDA ---
  // Secara eksplisit memberitahu Vite untuk menggunakan loader 'jsx'
  // untuk semua file yang berakhiran .js di dalam folder /src
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.js$/,
    exclude: [],
  },
});