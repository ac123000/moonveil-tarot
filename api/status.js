import { geminiKey } from '../lib/reading.js'

// Open /api/status to check a deployment. It never shows the key itself.
export default function status(req, res) {
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(
    JSON.stringify({
      aiKeyFound: Boolean(geminiKey()),
      environment: process.env.VERCEL_ENV || 'local',
      version: (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7),
    }),
  )
}
