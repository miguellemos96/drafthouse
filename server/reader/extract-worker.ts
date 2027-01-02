// Runs extractProduct in a worker thread, for extractWithin (extract-limit.ts). One page at a time.
import { parentPort } from 'node:worker_threads'
import { extractProduct } from './extract.ts'

parentPort?.on('message', ({ html, url }: { html: string; url: string }) => {
  parentPort?.postMessage(extractProduct(html, url))
})
