import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { AMA, icsText } from './src/dashboard/tokenLaunch/ama.ts';
import { X_AMA } from './src/dashboard/amaPopup/event.ts';

/** The AMAs' calendar invites (src/dashboard/tokenLaunch/ama.ts for the slider card,
 *  src/dashboard/amaPopup/event.ts for the popup), built from the same facts as what shows them:
 *  served at their paths in dev, written into dist on a build. */
function amaInvite(): Plugin {
  const events = [AMA, X_AMA];
  return {
    name: 'ama-invite',
    configureServer(server) {
      for (const e of events) {
        server.middlewares.use(e.file, (_req, res) => {
          res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
          res.end(icsText(Date.now(), e));
        });
      }
    },
    generateBundle() {
      for (const e of events) this.emitFile({ type: 'asset', fileName: e.file.slice(1), source: icsText(Date.now(), e) });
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
