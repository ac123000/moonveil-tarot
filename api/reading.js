import { handler } from '../lib/handler.js'
import { getReading } from '../lib/reading.js'

export default handler((body) => getReading(body))
