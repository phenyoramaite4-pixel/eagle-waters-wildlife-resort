import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5173,
    // Fail clearly if another app owns this port; don't silently serve a stale app on 5173.
    strictPort: true,
  },
});
