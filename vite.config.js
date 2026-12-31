import process from 'node:process';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { movieApi } from './movie-api.mjs';

export default defineConfig(({ mode }) => {
  const { TMDB_READ_TOKEN } = loadEnv(mode, process.cwd(), 'TMDB_');
  const configure = server => { server.middlewares.use(movieApi(TMDB_READ_TOKEN)); };
  return { plugins: [react(), {
    name: 'local-movie-api', configureServer: configure, configurePreviewServer: configure
  }] };
});
