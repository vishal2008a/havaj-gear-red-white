import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies static assets, robots.txt, and sitemap.xml into dist/ so
      // root-relative URLs resolve identically in development and production builds.
      {
        name: 'copy-unbundled-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const copyTargets = [
            {from: 'src/assets', to: 'src/assets'},
            {from: 'assets/images', to: 'assets/images'},
            {from: 'robots.txt', to: 'robots.txt'},
            {from: 'sitemap.xml', to: 'sitemap.xml'},
          ];
          for (const target of copyTargets) {
            const srcPath = path.resolve(__dirname, target.from);
            const destPath = path.resolve(distDir, target.to);
            if (fs.existsSync(distDir) && fs.existsSync(srcPath)) {
              fs.cpSync(srcPath, destPath, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          contact: path.resolve(__dirname, 'contact.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
