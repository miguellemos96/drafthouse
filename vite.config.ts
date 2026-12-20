import { defineConfig } from 'vitest/config'
import { SECURITY_HEADERS } from './server/securityHeaders.ts'

export default defineConfig({
  server: { proxy: { '/api': 'http://localhost:8787' } },
  // The built site under the server's own headers and CSP, so the e2e tests catch anything it blocks.
  preview: { headers: { ...SECURITY_HEADERS } },
  build: { chunkSizeWarningLimit: 1000 }, // three.js alone is ~550 kB
  test: { include: ['src/**/*.test.ts', 'server/**/*.test.ts'], passWithNoTests: true },
})
