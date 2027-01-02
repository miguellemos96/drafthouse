// What one link read costs, counted rather than timed, so a slow machine can't change the result (#348).

import { HTMLElement } from 'node-html-parser'
import { Worker } from 'node:worker_threads'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { extractProduct } from './extract.ts'
import { extractWithin, MAX_KEPT_CHARS } from './extract-limit.ts'

vi.mock('node:worker_threads', async (original) => {
  const threads = await original<typeof import('node:worker_threads')>()
  return { ...threads, Worker: vi.fn(threads.Worker) }
})

const PAGE = 'https://shop.example/p'
const named = (name: string) => `<meta property="og:title" content="${name}">`
// Never closed: the parser's repair of unclosed tags is quadratic in their depth (#174).
const SLOW_PAGE = '<html><body>' + '<i>x<u>x'.repeat(30_000) + '</body></html>'

const started = vi.mocked(Worker)

afterEach(() => {
  started.mockClear()
  vi.restoreAllMocks()
})

describe('extraction workers', () => {
  it('pages read one after another share a worker, and each gets its own product', async () => {
    for (const name of ['Oak one', 'Oak two', 'Oak three', 'Oak four']) {
      expect(await extractWithin(named(name), PAGE)).toEqual({ name })
    }
    expect(started.mock.calls.length).toBeLessThanOrEqual(1)
  })

  it('pages read at the same time each have their own worker, and one worker is kept afterwards', async () => {
    const names = ['Oak one', 'Oak two', 'Oak three']
    const products = await Promise.all(names.map((name) => extractWithin(named(name), PAGE)))
    expect(products).toEqual(names.map((name) => ({ name })))
    // One may be left over from the test before.
    expect(started.mock.calls.length).toBeGreaterThanOrEqual(2)
    started.mockClear()
    await Promise.all(names.map((name) => extractWithin(named(name), PAGE)))
    expect(started).toHaveBeenCalledTimes(2)
  })

  it('a worker stopped by the time limit is not used again', async () => {
    expect(await extractWithin(SLOW_PAGE, PAGE, 200)).toBe('timeout')
    started.mockClear()
    expect(await extractWithin(named('Oak five'), PAGE)).toEqual({ name: 'Oak five' })
    expect(started).toHaveBeenCalledTimes(1)
  })

  it('a worker that read a huge page is stopped, so it holds no memory while idle', async () => {
    const huge = named('Oak seven') + 'x'.repeat(MAX_KEPT_CHARS)
    expect(await extractWithin(huge, PAGE)).toEqual({ name: 'Oak seven' })
    started.mockClear()
    expect(await extractWithin(named('Oak eight'), PAGE)).toEqual({ name: 'Oak eight' })
    expect(started).toHaveBeenCalledTimes(1)
  })
})

it('the page is searched for meta tags once, however many are read', () => {
  const search = vi.spyOn(HTMLElement.prototype, 'querySelectorAll')
  const html = named('Oak six') + '<meta property="product:price:amount" content="5"><meta property="product:price:currency" content="EUR">'
  expect(extractProduct(html, PAGE)).toMatchObject({ name: 'Oak six', price: 5, currency: 'EUR' })
  expect(search.mock.calls.filter(([selector]) => selector === 'meta')).toHaveLength(1)
})
