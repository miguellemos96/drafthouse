// extractProduct off the main thread, with a hard time limit (#174).
// Some pages make the HTML parser slow (deeply nested unclosed tags are quadratic to repair). In a worker, such a page
// can't block the server for other visitors, and the worker is stopped once the limit is up.
import { Worker } from 'node:worker_threads'
import type { Product } from './extract.ts'
import { LIMITS } from './safety.ts'

export const EXTRACT_TIMEOUT_MS = 3000

/** A worker that read a longer page than this is stopped, not kept: it could hold hundreds of MB while idle. */
export const MAX_KEPT_CHARS = 1024 * 1024

/**
 * One idle worker, kept for the next page: starting one loads the parser and the extractor again, which takes far
 * longer than reading a normal page (#348). Only a worker that answered is kept, and it runs one page at a time.
 */
let spare: Worker | undefined

const takeWorker = (): Worker => {
  const worker = spare ?? new Worker(new URL('./extract-worker.ts', import.meta.url))
  spare = undefined
  worker.removeAllListeners()
  worker.ref()
  return worker
}

const keepWorker = (worker: Worker) => {
  worker.removeAllListeners()
  if (spare) return void worker.terminate()
  spare = worker
  const forget = () => {
    if (spare === worker) spare = undefined
  }
  worker.once('error', forget)
  worker.once('exit', forget)
  // An idle worker never keeps the process running.
  worker.unref()
}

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
    const worker = takeWorker()
    const page = html.length > maxChars ? html.slice(0, maxChars) : html
    let settled = false
    const settle = (finish: () => void, answered = false) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      if (answered && page.length <= MAX_KEPT_CHARS) keepWorker(worker)
      else void worker.terminate()
      finish()
    }
    const timer = setTimeout(() => settle(() => resolve('timeout')), ms)
    worker.once('message', (product: Product) => settle(() => resolve(product), true))
    worker.once('error', (error) => settle(() => reject(error)))
    worker.once('exit', (code) => settle(() => reject(new Error(`extraction worker exited with code ${code}`))))
    worker.postMessage({ html: page, url })
  })
