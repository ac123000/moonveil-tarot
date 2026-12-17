import { handler } from '../lib/handler.js'
import { getDirections } from '../lib/reading.js'

export default handler((body) => getDirections(body))
