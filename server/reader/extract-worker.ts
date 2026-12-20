// Runs extractProduct in a worker thread, for extractWithin (extract-limit.ts). One page per worker.
import { parentPort } from 'node:worker_threads'
import { extractProduct } from './extract.ts'

parentPort?.once('message', ({ html, url }: { html: string; url: string }) => {
  parentPort?.postMessage(extractProduct(html, url))
})
