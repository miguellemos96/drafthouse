// extractProduct off the main thread, with a hard time limit (#174).
// Some pages make the HTML parser slow (deeply nested unclosed tags are quadratic to repair). In a worker, such a page
// can't block the server for other visitors, and the worker is stopped once the limit is up.
import { Worker } from 'node:worker_threads'
import type { Product } from './extract.ts'
import { LIMITS } from './safety.ts'

export const EXTRACT_TIMEOUT_MS = 3000

/**
 * The product, or 'timeout' when extraction took longer than `ms`. Rejects if extraction throws.
 * Only the first `maxChars` characters of `html` reach the parser (#142).
 */
export const extractWithin = (
  html: string,
  url: string,
  ms = EXTRACT_TIMEOUT_MS,
  maxChars = LIMITS.maxBytes,
): Promise<Product | 'timeout'> =>
  new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./extract-worker.ts', import.meta.url))
    let settled = false
    const settle = (finish: () => void) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      void worker.terminate()
      finish()
    }
    const timer = setTimeout(() => settle(() => resolve('timeout')), ms)
    worker.once('message', (product: Product) => settle(() => resolve(product)))
    worker.once('error', (error) => settle(() => reject(error)))
    worker.once('exit', (code) => settle(() => reject(new Error(`extraction worker exited with code ${code}`))))
    worker.postMessage({ html: html.length > maxChars ? html.slice(0, maxChars) : html, url })
  })
