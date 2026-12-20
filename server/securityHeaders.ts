// Security headers for every response: the Node server sends them, and so does `vite preview`,
// so the end-to-end tests run the app under the same Content Security Policy (#132).

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  // Shop photo thumbnails and measurement drawings load straight from the shop.
  // data: lets a page decode an inline image, as the e2e screenshot checks do; it can't load anything remote.
  "img-src 'self' https: data:",
  "connect-src 'self'",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'content-security-policy': CSP,
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
  'x-frame-options': 'DENY',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
}
