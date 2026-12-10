import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

function localEnquiryApiPlugin(mode) {
  return {
    name: 'local-enquiry-api',
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), '')
      for (const key of ['GMAIL_USER', 'GMAIL_APP_PASSWORD', 'ENQUIRY_TO_EMAIL']) {
        if (!process.env[key] && env[key]) {
          process.env[key] = env[key]
        }
      }

      server.middlewares.use('/api/send-enquiry', async (req, res) => {
        try {
          const chunks = []
          for await (const chunk of req) {
            chunks.push(chunk)
          }
          const rawBody = Buffer.concat(chunks).toString('utf8')
          let parsedBody = {}
          if (rawBody) {
            try {
              parsedBody = JSON.parse(rawBody)
            } catch {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: false, error: 'Invalid JSON payload.' }))
              return
            }
          }

          const { default: handler } = await import('./api/send-enquiry.js')
          const resAdapter = {
            status(code) {
              res.statusCode = code
              return resAdapter
            },
            json(payload) {
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(payload))
              return resAdapter
            },
          }

          await handler({ method: req.method, body: parsedBody }, resAdapter)
        } catch (error) {
          console.error('Local enquiry API error:', error)
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Local email handler error.' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localEnquiryApiPlugin(mode)],
  build: {
    // Three.js WebGL core (~690 kB minified, ~244 kB gzip) is lazy-loaded asynchronously
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('node_modules/@react-three')) {
            return 'vendor-three'
          }
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion')) {
            return 'vendor-motion'
          }
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) {
            return 'vendor-react'
          }
        },
      },
    },
  },
}))
