import { createServer } from 'vite'

const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  cacheDir: 'node_modules/.vite-verify',
  appType: 'custom',
})
try {
  await server.ssrLoadModule('/scripts/verify.ts')
} finally {
  await server.close()
}
