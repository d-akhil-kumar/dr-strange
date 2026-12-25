import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Social-share images must be absolute URLs. Resolve the site origin at build time:
 * SITE_URL (set it in Vercel for a custom domain) -> Vercel's production domain -> empty (dev).
 */
function siteUrl(mode: string): Plugin {
  const env = loadEnv(mode, '.', '')
  const host = env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || ''
  const origin = host ? (host.startsWith('http') ? host : `https://${host}`).replace(/\/$/, '') : ''
  return {
    name: 'site-url',
    transformIndexHtml: html => html.replaceAll('%SITE_URL%', origin),
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), siteUrl(mode)],
}))
