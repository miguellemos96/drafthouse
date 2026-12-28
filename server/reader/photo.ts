// Decodes a product photo (JPEG, PNG or WebP) to a small RGBA thumbnail and returns its main colour.
// The image stays in memory only for this call: it is never stored or returned.

import sharp from 'sharp'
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
 * product photo a shop page links (IKEA and Amazon serve at most about 3000 px a side), and its RGBA is 64 MB.
 */
export const MAX_INPUT_PIXELS = 4096 * 4096
/** The colour is counted on a thumbnail at most this many pixels on a side. */
const THUMBNAIL = 200

/** The main colour of the photo in `bytes`, or undefined if it isn't a JPEG, PNG or WebP that decodes. */
export const photoColour = async (bytes: Uint8Array): Promise<string | undefined> => {
  try {
    const image = sharp(bytes, { limitInputPixels: MAX_INPUT_PIXELS, failOn: 'error', sequentialRead: true })
    const { format } = await image.metadata()
    if (!format || !FORMATS.has(format)) return undefined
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
