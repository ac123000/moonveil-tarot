import { BadRequest } from './reading.js'

// A light brake per visitor. Each server instance keeps its own count, so set a
// spending or quota limit with your AI provider too.
const hits = new Map()
const WINDOW = 10 * 60 * 1000
const LIMIT = 30

export function allowed(ip, now = Date.now()) {
  if (hits.size > 5000) hits.clear()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW)
  if (recent.length >= LIMIT) return false
  hits.set(ip, [...recent, now])
  return true
}

export const handler = (fn) => async (req, res) => {
  const send = (code, data) => {
    res.statusCode = code
    res.setHeader('content-type', 'application/json; charset=utf-8')
    res.setHeader('cache-control', 'no-store')
    res.end(JSON.stringify(data))
  }
  if (req.method !== 'POST') return send(405, { error: 'Use POST.' })
  let body
  try {
    body = req.body // Vercel throws here if the JSON is malformed
  } catch {
    return send(400, { error: 'Invalid request.' })
  }
  const zh = body?.lang === 'zh'
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim()
  if (!allowed(ip)) return send(429, { error: zh ? '牌需要休息一下，请过几分钟再试。' : 'The cards need a short rest. Please try again in a few minutes.' })
  try {
    send(200, await fn(body))
  } catch (err) {
    if (err instanceof BadRequest) return send(400, { error: err.message })
    console.error(err)
    send(500, { error: zh ? '牌暂时没有回应，请再试一次。' : 'The cards went quiet. Please try again.' })
  }
}
