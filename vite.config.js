import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const mountApi = (server) => {
  server.middlewares.use(async (req, res, next) => {
    if (!req.url || !req.url.startsWith('/api')) return next();
    const { handler } = await import('./server/index.js');
    return handler(req, res);
  });
};

const apiPlugin = {
  name: 'jobs-lagbe-api',
  configureServer(server) { mountApi(server); },
  configurePreviewServer(server) { mountApi(server); }
};

export default defineConfig({
  plugins: [react(), apiPlugin],
  root: '.',
  publicDir: 'client/public',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
