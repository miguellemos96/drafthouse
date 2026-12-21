import { describe, expect, it } from 'vitest'
import { extractWithin } from './extract-limit.ts'

describe('extractWithin', () => {
  it('parses only the first maxChars characters of the page (#142)', async () => {
    const page = '<html><head><meta property="og:title" content="Oak sofa"></head><body>' + 'x'.repeat(5000) +
      '<meta property="og:image" content="/late.jpg"></body></html>'
    expect(await extractWithin(page, 'https://shop.example/p', 3000, 1000)).toEqual({ name: 'Oak sofa', templateGuess: 'sofa' })
    expect(await extractWithin(page, 'https://shop.example/p', 3000, page.length))
      .toMatchObject({ name: 'Oak sofa', photoUrl: 'https://shop.example/late.jpg' })
  })
})
