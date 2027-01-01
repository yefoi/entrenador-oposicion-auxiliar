import { StoreError } from './firestore.mjs'

const origins = new Set(['https://www.oposiciones-tai.app', 'https://oposiciones-tai.app'])
export const reply = (status, data) => new Response(data === undefined ? null : JSON.stringify(data), {
  status,
  headers: {
    'Cache-Control': 'private, no-store, max-age=0',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex',
    'Content-Type': 'application/json; charset=utf-8',
  },
})

export function jsonPost(handle, maxBytes = 512) {
  return async request => {
    const { headers, method } = request
    if (method !== 'POST') return reply(405)
    if (!origins.has(headers.get('origin')) || ![null, 'same-origin'].includes(headers.get('sec-fetch-site'))) return reply(403)
    if (headers.get('content-type')?.split(';')[0] !== 'application/json') return reply(415)
    if (Number(headers.get('content-length')) > maxBytes) return reply(413)
    let data
    try {
      const raw = await request.text()
      if (Buffer.byteLength(raw) > maxBytes) return reply(413)
      data = JSON.parse(raw)
      if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(400)
    } catch { return reply(400) }
    try {
      return await handle(data, headers)
    } catch (error) {
      reportFailure(error)
      return reply(503)
    }
  }
}

export function reportFailure(error) {
  // Las excepciones de los proveedores pueden incluir cabeceras y credenciales.
  const reason = error instanceof StoreError ? 'datos' : 'servicio'
  console.warn('Plaza TAI', reason, Number(error.status || error.response?.status) || 0)
}
