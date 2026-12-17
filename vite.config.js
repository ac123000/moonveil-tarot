import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import directions from './api/directions.js'
import reading from './api/reading.js'

const functions = { directions, reading }

// Runs the /api functions locally, so `npm run dev` works without the Vercel CLI.
const localApi = () => {
  const attach = (server) => {
    server.middlewares.use(async (req, res, next) => {
      const name = req.url?.match(/^\/api\/(directions|reading)$/)?.[1]
      if (!name) return next()
      let raw = ''
      for await (const chunk of req) raw += chunk
      try {
        req.body = raw ? JSON.parse(raw) : {}
      } catch {
        req.body = {}
      }
      functions[name](req, res)
    })
  }
  return { name: 'local-api', configureServer: attach, configurePreviewServer: attach }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const k of ['GEMINI_API_KEY', 'GEMINI_MODEL']) if (env[k]) process.env[k] ??= env[k]
  return { plugins: [react(), localApi()] }
})
