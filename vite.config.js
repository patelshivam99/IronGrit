import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    headers: {
      // Prevent clickjacking
      'X-Frame-Options': 'DENY',
      // Block MIME sniffing attacks
      'X-Content-Type-Options': 'nosniff',
      // Control referrer info sent to external links
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      // Restrict browser features
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      // Content Security Policy
      'Content-Security-Policy': [
        "default-src 'self'",
        // Scripts: self + Vite HMR (inline for dev)
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
        // Styles: self + Google Fonts
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        // Fonts: self + Google Fonts CDN
        "font-src 'self' https://fonts.gstatic.com",
        // Images: self + Unsplash + data URIs
        "img-src 'self' data: blob: https://images.unsplash.com",
        // Connections: self only
        "connect-src 'self' ws: wss:",
        // No embedded objects or plugins
        "object-src 'none'",
        // Base URI restricted
        "base-uri 'self'",
        // Forms submit to self only
        "form-action 'self'",
      ].join('; '),
    },
  },
})
