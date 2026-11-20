import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/*
  Link previews (WhatsApp, X, LinkedIn, iMessage…) need full URLs for the page and image.
  Vercel provides the production domain at build time; SITE_URL overrides it (e.g. a custom domain).
*/
const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  ''
).replace(/\/$/, '')

const siteUrlPlugin = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
}

export default defineConfig({
  plugins: [react(), siteUrlPlugin],
})
