import { db } from '../server/firestore.mjs'
import { jsonPost, reply, reportFailure } from '../server/http.mjs'
import { validEvent, record } from '../server/metrics.mjs'

const automatic = /bot|crawler|spider|preview|headless|playwright|puppeteer|lighthouse|prerender|monitor|curl\/|wget\//i

export function activity(store, verify) {
  const post = jsonPost(async (event, headers) => {
    if (!validEvent(event)) return reply(400)
    if (!headers.get('user-agent') || automatic.test(headers.get('user-agent')) ||
      /prefetch|prerender/.test((headers.get('purpose') || '') + (headers.get('sec-purpose') || ''))) return reply(204)
    const uid = headers.has('authorization') && verify ? await verify(headers) : null
    if (headers.has('authorization') && !uid) return reply(401)
    await record(store,event,uid)
    return reply(204)
  })
  return async request => {
    if (request.method !== 'HEAD') return post(request)
    // Prueba operativa sin registrar visitas, devolver datos ni hacer escrituras.
    try {
      await store.get('controles/actividad')
      return reply(204)
    } catch (error) {
      reportFailure(error)
      return reply(503)
    }
  }
}

export default { fetch:activity(db) }
