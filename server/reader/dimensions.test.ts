import { describe, expect, it } from 'vitest'
import { parseDimensions } from './dimensions.ts'

describe('parseDimensions', () => {
  it('reads a labelled W x D x H line', () => {
    expect(parseDimensions('W 210 x D 95 x H 83 cm')).toEqual({ width: 210, depth: 95, height: 83 })
  })

  it('reads labels on separate lines', () => {
    expect(parseDimensions('Width: 210 cm\nDepth: 95 cm\nHeight: 83 cm')).toEqual({ width: 210, depth: 95, height: 83 })
  })

  it('reads Portuguese labels', () => {
    const expected = { width: 80, depth: 40, height: 75 }
    expect(parseDimensions('Largura: 80 cm, Profundidade: 40 cm, Altura: 75 cm')).toEqual(expected)
    expect(parseDimensions('L 80 x P 40 x A 75 cm')).toEqual(expected)
  })

  it('reads Spanish labels', () => {
    const expected = { width: 80, depth: 40, height: 75 }
    expect(parseDimensions('Ancho: 80 cm, Fondo: 40 cm, Alto: 75 cm')).toEqual(expected)
    expect(parseDimensions('An 80 x F 40 x Al 75 cm')).toEqual(expected)
  })

  it('converts mm, m and inches to cm', () => {
    expect(parseDimensions('Width: 2100 mm')).toEqual({ width: 210 })
    expect(parseDimensions('Width: 2,1 m')).toEqual({ width: 210 })
    expect(parseDimensions('Width: 2.1 m')).toEqual({ width: 210 })
    expect(parseDimensions('Width: 82.7"')).toEqual({ width: 210.1 })
    expect(parseDimensions('Width: 82.7 in')).toEqual({ width: 210.1 })
  })

  it('reads decimal commas', () => {
    expect(parseDimensions('Height: 83,5 cm')).toEqual({ height: 83.5 })
  })

  it('returns unlabelled numbers when the order is unclear', () => {
    expect(parseDimensions('210x95x83 cm')).toEqual({ unlabeled: [210, 95, 83] })
    expect(parseDimensions('Size: 210 × 95 × 83 cm')).toEqual({ unlabeled: [210, 95, 83] })
  })

  it('returns nothing for text without dimensions', () => {
    expect(parseDimensions('A comfortable three-seat sofa in grey.')).toEqual({})
    expect(parseDimensions('')).toEqual({})
  })

  it('prefers the plain label over a qualified one', () => {
    expect(parseDimensions('Seat height: 45 cm\nHeight: 83 cm')).toEqual({ height: 83 })
    expect(parseDimensions('Height: 83 cm\nSeat height: 45 cm')).toEqual({ height: 83 })
  })

  it('ignores qualified labels on their own', () => {
    expect(parseDimensions('Seat height: 45 cm')).toEqual({})
  })

  it('accepts overall and total as qualifiers', () => {
    expect(parseDimensions('Overall width: 210 cm')).toEqual({ width: 210 })
    expect(parseDimensions('Altura total: 83 cm')).toEqual({ height: 83 })
  })

  it('reads several labels on one line', () => {
    expect(parseDimensions('Width: 210 cm Depth: 95 cm Height: 83 cm')).toEqual({ width: 210, depth: 95, height: 83 })
  })

  it('ignores labelled values without a unit', () => {
    expect(parseDimensions('Width: 3 seats')).toEqual({})
  })

  it('reads a unit on every part, two-part sizes and non-breaking spaces', () => {
    expect(parseDimensions('W 210 cm x D 95 cm x H 83 cm')).toEqual({ width: 210, depth: 95, height: 83 })
    expect(parseDimensions('2,1 x 0,95 m')).toEqual({ unlabeled: [210, 95] })
    expect(parseDimensions(`Ancho: 80${String.fromCharCode(0xa0)}cm`)).toEqual({ width: 80 })
  })

  it('lets a plain label beat a qualified sequence', () => {
    expect(parseDimensions('Seat: W 50 x D 50 x H 45 cm\nWidth: 210 cm, Depth: 95 cm, Height: 83 cm')).toEqual({ width: 210, depth: 95, height: 83 })
    expect(parseDimensions('Seat height: W 50 x D 50 x H 45 cm\nHeight: 83 cm')).toEqual({ height: 83 })
  })

  it('ignores package sizes but reads headed item sizes', () => {
    expect(parseDimensions('Package dimensions: 100 x 60 x 50 cm\nW 210 x D 95 x H 83 cm')).toEqual({ width: 210, depth: 95, height: 83 })
    expect(parseDimensions('Dimensões do produto: L 80 x P 40 x A 75 cm')).toEqual({ width: 80, depth: 40, height: 75 })
    expect(parseDimensions('Medidas: 160 x 230 cm')).toEqual({ unlabeled: [160, 230] })
    expect(parseDimensions('Weighs 12 kg. W 210 x D 95 x H 83 cm')).toEqual({ width: 210, depth: 95, height: 83 })
  })

  it('reads a plain label after a qualified one on the same line', () => {
    expect(parseDimensions('Seat height: 45 cm Height: 83 cm')).toEqual({ height: 83 })
  })

  it('does not read area or volume units as lengths', () => {
    expect(parseDimensions('Height: 83 m2')).toEqual({})
    expect(parseDimensions('Width: 3 m²')).toEqual({})
  })

  it('ignores number sequences without a unit', () => {
    expect(parseDimensions('Available in 3 colours, 2 x 4 packs')).toEqual({})
  })

  it('reads a letter after each value and a spelled-out unit', () => {
    expect(parseDimensions('Item Dimensions D x W x H\n273D x 175W x 66H centimetres'))
      .toEqual({ width: 175, depth: 273, height: 66 })
    expect(parseDimensions('Size: 1.2L x 0.6W x 0.75H metres')).toEqual({ width: 60, depth: 120, height: 75 })
  })

  it('reads labels in brackets after a sequence', () => {
    expect(parseDimensions('Overall dimensions: 60 x 50 x 40 cm (L x W x H).')).toEqual({ width: 50, depth: 60, height: 40 })
  })

  it('leaves a sequence unlabelled when the letters in brackets are not W, D, L or H', () => {
    expect(parseDimensions('Dimensões: 241 × 151 × 58 cm (C × P × A)')).toEqual({ unlabeled: [241, 151, 58] })
  })

  it('reads table rows with the unit in the label', () => {
    expect(parseDimensions('Largura (em cm)\n241\nAltura (em mm)\n580')).toEqual({ width: 241, height: 58 })
    expect(parseDimensions('Profundidade (em cm) : 64.3')).toEqual({ depth: 64.3 })
  })

  it('ignores packaged-product rows', () => {
    expect(parseDimensions('Produto embalado: largura (em cm)\n77.5')).toEqual({})
  })

  it.each([
    ['a long run of digits', '1'.repeat(100_000), {}],
    ['a number then a long run of spaces', '1' + ' '.repeat(100_000), {}],
    ['a short label then a long run of spaces', 'L' + ' '.repeat(100_000), {}],
    ['a long label then a long run of spaces', 'Width' + ' '.repeat(100_000), {}],
    // The clause starts out of isPlain's reach (#176), so the size isn't read: only the time matters here.
    ['a long run of digits before a size', '1'.repeat(100_000) + ' Size 80 x 40 cm', {}],
  ])('reads %s without slowing down', (_, text, expected) => {
    // The size patterns used to backtrack over the whole run at every position: quadratic (#182).
    const started = performance.now()
    expect(parseDimensions(text)).toEqual(expected)
    expect(performance.now() - started).toBeLessThan(500)
  }, 120_000)

  it('reads a long run of sizes with no separators without slowing down', () => {
    // Every match used to rescan its whole clause back to the start: quadratic in the text length (#176).
    const text = '1x2cm '.repeat(20_000)
    const started = performance.now()
    expect(parseDimensions(text)).toEqual({ unlabeled: [1, 2] })
    expect(performance.now() - started).toBeLessThan(500)
  }, 120_000)

  it('still reads the words before a size in a long clause', () => {
    // "Package" is far back in the clause, past where the parser looks: still not the item's own size.
    expect(parseDimensions('Package ' + 'of the '.repeat(40) + '80 x 40 x 75 cm')).toEqual({})
    expect(parseDimensions('x'.repeat(300) + '\nWidth: 210 cm')).toEqual({ width: 210 })
    expect(parseDimensions('Seat height: 45 cm ' + 'z'.repeat(300) + ' Width: 210 cm')).toEqual({})
  })

  // #209: a number too large for a double became Infinity, which is null in JSON.
  it.each([
    ['a sequence with a huge number', '1'.repeat(400) + 'x2cm'],
    ['a label with a huge number', 'Width: ' + '9'.repeat(400) + ' cm'],
    ['a sequence beyond any real item', '1000000 x 2 cm'],
    ['a label beyond any real item', 'Height: 2000 m'],
    ['a zero size', 'Width: 0 cm'],
  ])('skips %s', (_, text) => {
    expect(parseDimensions(text)).toEqual({})
  })

  it('still reads the largest real sizes', () => {
    expect(parseDimensions('Width: 100000 cm')).toEqual({ width: 100_000 })
    expect(parseDimensions('Width: 1000 m')).toEqual({ width: 100_000 })
    expect(parseDimensions('Width: 1 mm')).toEqual({ width: 0.1 })
  })
})
