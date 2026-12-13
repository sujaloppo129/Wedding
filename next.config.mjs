import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('.', import.meta.url))
export default {
  output: 'export',
  outputFileTracingRoot: root,
  turbopack: { root },
  devIndicators: false,
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
}
