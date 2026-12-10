import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { AMA, icsText } from './src/dashboard/tokenLaunch/ama.ts';

/** The AMA's calendar invite (src/dashboard/tokenLaunch/ama.ts), built from the same facts as the
 *  card: served at its path in dev, written into dist on a build. */
function amaInvite(): Plugin {
  return {
    name: 'ama-invite',
    configureServer(server) {
      server.middlewares.use(AMA.file, (_req, res) => {
        res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
        res.end(icsText());
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: AMA.file.slice(1), source: icsText() });
    },
  };
}

export default defineConfig({
  plugins: [react(), amaInvite()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/')) return 'three';
          if (id.includes('node_modules/gsap/')) return 'gsap';
          return undefined;
        },
      },
    },
  },
});
