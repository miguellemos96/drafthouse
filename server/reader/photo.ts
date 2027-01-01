// Decodes a product photo (JPEG, PNG or WebP) to a small RGBA thumbnail and returns its main colour.
// The image stays in memory only for this call: it is never stored or returned.

import sharp, { type Metadata } from 'sharp'
import { mainColour } from './colour.ts'

// One libvips thread per image and no operation cache: a photo's memory is freed once its colour is known (#142).
sharp.concurrency(1)
sharp.cache(false)

// libvips picks a loader from the bytes, before the format can be checked. Block every loader but these three, so a
// page can't feed an SVG, TIFF, GIF or AVIF to a native parser (#329). This holds for the whole process.
sharp.block({ operation: ['VipsForeignLoad'] })
sharp.unblock({ operation: ['VipsForeignLoadJpegBuffer', 'VipsForeignLoadPngBuffer', 'VipsForeignLoadWebpBuffer'] })

const FORMATS = new Set(['jpeg', 'png', 'webp'])
/**
 * Refuse images that would decode to more pixels than this (decompression bombs). 4096 × 4096 is above any
 * product photo a shop page links (IKEA and Amazon serve at most about 3000 px a side).
 */
export const MAX_INPUT_PIXELS = 4096 * 4096
const MB = 1024 * 1024
/** Refuse images whose decoded pixels take more bytes than this: 4096 × 4096 in 8-bit RGBA, but not in 16-bit. */
const MAX_DECODED_BYTES = 64 * MB
/**
 * The same for interlaced PNGs and progressive JPEGs. The decoder holds those whole in memory instead of reading them
 * row by row, and a progressive JPEG at twice its pixel bytes. A 3000 × 3000 photo is 26 MB.
 */
const MAX_DECODED_BYTES_WHOLE = 32 * MB
/** The colour is counted on a thumbnail at most this many pixels on a side. */
const THUMBNAIL = 200

const fitsInMemory = ({ width, height, channels, depth, isProgressive }: Metadata): boolean => {
  // JPEG, PNG and WebP decode to 8 or 16 bits per sample.
  const bytes = width * height * channels * (depth === 'uchar' ? 1 : 2)
  return bytes <= (isProgressive ? MAX_DECODED_BYTES_WHOLE : MAX_DECODED_BYTES)
}

/** Settles when the newest photo is done. Never rejects, because `decode` doesn't. */
let last: Promise<unknown> = Promise.resolve()

/**
 * The main colour of the photo in `bytes`, or undefined if it isn't a JPEG, PNG or WebP that decodes within the
 * limits. Decodes one photo at a time, so photos read at once never add up in memory (#328).
 */
export const photoColour = (bytes: Uint8Array): Promise<string | undefined> => {
  const colour = last.then(() => decode(bytes))
  last = colour
  return colour
}

const decode = async (bytes: Uint8Array): Promise<string | undefined> => {
  try {
    const image = sharp(bytes, { limitInputPixels: MAX_INPUT_PIXELS, failOn: 'error', sequentialRead: true })
    const metadata = await image.metadata()
    if (!FORMATS.has(metadata.format) || !fitsInMemory(metadata)) return undefined
    const pixels = await image
      // Downscaled first: JPEG and WebP shrink while they decode, and the colour is counted on the thumbnail.
      // Nearest neighbour keeps real pixel colours instead of blending edges into new ones.
      .resize(THUMBNAIL, THUMBNAIL, { fit: 'inside', withoutEnlargement: true, kernel: 'nearest' })
      .ensureAlpha()
      .raw()
      .toBuffer()
    return mainColour(new Uint8Array(pixels.buffer, pixels.byteOffset, pixels.byteLength))
  } catch {
    return undefined
  }
}
