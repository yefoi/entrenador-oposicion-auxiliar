import { createHash } from 'node:crypto'
import { guides } from '../scripts/study-ads.mjs'
import { documents } from './firestore.mjs'
import { reportFailure } from './http.mjs'

const formatter = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid', dateStyle: 'short' })
export const madridDay = (now = new Date()) => formatter.format(now)
export const shift = (day, offset) => new Date(Date.parse(day + 'T12:00Z') + offset * 86400000).toISOString().slice(0, 10)
const hash = value => createHash('sha256').update('plaza-actividad-v1/' + value).digest('hex').slice(0, 32)
const guideNames = new Map(Array.from(guides, name => ['g' + hash(name).slice(0, 12), name]))
const label = name => 'g' + hash(name).slice(0, 12)
const collection = 'actividadDiaria'
const control = 'controles/actividad'
const dailyPath = day => documents + '/' + collection + '/' + day
const stored = (name, value) => ({ update: { name, fields: { informe: {stringValue: JSON.stringify(value)} } } })
const unpack = doc => JSON.parse(doc?.fields?.informe?.stringValue || '{}')
const array = (fieldPath, value) => ({ fieldPath, appendMissingElements: {values: [{stringValue:value}]} })
const guest = id => 'v' + hash('invitado/' + id)
const member = id => 'u' + hash('cuenta/' + id)
const device = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i

// Esquema cerrado. Nunca se persisten el cuerpo de la petición, una URL libre,
// el correo, el agente de usuario, la respuesta ni el identificador de pregunta.
export function validEvent(data) {
  const keys = Object.keys(data).sort().join(',')
  if (data.event === 'vista') return keys === 'event,guia' && guides.has(data.guia)
  if (data.event !== 'respuesta' || keys !== 'equipo,event,guia') return false
  return typeof data.equipo === 'string' && device.test(data.equipo) &&
    (data.guia === '' || guides.has(data.guia))
}

export function registerWrite(data, day, uid) {
  if (!validEvent(data)) throw new TypeError('Evento no válido')
  const fieldTransforms = []
  if (data.event === 'vista') {
    fieldTransforms.push({fieldPath:label(data.guia), increment:{integerValue:'1'}})
  } else {
    const actor = uid ? member(uid) : guest(data.equipo)
    fieldTransforms.push(array('activos', actor + '.' + (data.guia ? label(data.guia) : 'app')))
    if (uid) fieldTransforms.push(array('enlaces', guest(data.equipo) + '.' + actor))
  }
  return { transform:{document:dailyPath(day), fieldTransforms} }
}

const items = field => (field?.arrayValue?.values ?? []).map(item => item.stringValue.split('.'))
export function decodeDays(records) {
  return records.map(doc => {
    const { activos, enlaces, ...rest } = doc.fields || {}
    const views = Object.fromEntries(Object.entries(rest)
      .filter(([key]) => guideNames.has(key)).map(([key,v]) => [key, Number(v.integerValue)]))
    return { day: doc.name.split('/').pop(), views, active: items(activos), aliases:items(enlaces) }
  })
}

const intersect = (first, next) => [...first].filter(id => next.has(id)).length
function weekly(first, next) {
  const returned = intersect(first, next)
  return { iniciales:first.size, siguientes:next.size, vuelven:returned,
    porcentaje:first.size ? Math.round(1000 * returned / first.size) / 10 : null }
}

export function calculate(days, today, started) {
  const start = shift(today, -30)
  const end = shift(today, -1)
  const monday = shift(today, -(new Date(today + 'T12:00Z').getUTCDay()+6)%7)
  const prev = shift(monday, -14)
  const last = shift(monday, -7)
  const period = days.filter(d => d.day >= start && d.day <= end)
  const aliases = new Map()
  for (const day of period) for (const [guestId, account] of day.aliases) {
    // Si dos cuentas comparten un navegador no se funden entre sí.
    if (!aliases.has(guestId) || aliases.get(guestId) === account) aliases.set(guestId, account)
    else aliases.set(guestId, null)
  }
  const who = id => aliases.get(id) || id
  const audience = (from, until, guide) => new Set(period.filter(d => d.day >= from && d.day < until)
    .flatMap(d => d.active.filter(([,page]) => !guide || page === guide).map(([id]) => who(id))))
  const active = audience(start, today)
  const users = [...active].filter(id => id.startsWith('u')).length
  const next = audience(last, monday)
  const pages = Array.from(guideNames, ([key,name]) => ({
    guia:name,
    vistas:period.reduce((n, d) => n + (d.views[key] || 0), 0),
    participantes:audience(start, today, key).size,
    retorno:weekly(audience(prev,last,key),next),
  })).sort((a,b) => b.participantes - a.participantes || b.vistas - a.vistas)
  const views = pages.reduce((n, p) => n + p.vistas, 0)
  const complete = Boolean(started && started < start)
  return {
    desde:start, hasta:end, primerDiaMedido: started || null, periodoCompleto:complete,
    activos:active.size, cuentas:users, navegadoresInvitados:active.size-users, vistas:views,
    objetivoActivos:complete && active.size >= 1000, umbralGuias:complete && views >= 25000,
    semanal:{ desde:prev, hasta:shift(monday,-1), semanasCompletas:Boolean(started && started < prev),
      ...weekly(audience(prev,last), next) },
    guias:pages,
  }
}

export async function readReport(store, day = madridDay()) {
  const docs = await store.list(collection)
  const state = unpack(await store.get(control))
  const current = calculate(decodeDays(docs),day,state.inicio)
  const previous = unpack(await store.get('informes/' + shift(day,-31)))
  return { actual:current, anterior:previous.desde ? previous : null }
}

// Firestore Spark no ofrece TTL sin facturación. En la primera petición de
// cada día cerramos el informe anterior y eliminamos las marcas caducadas.
// El comando de mantenimiento usa exactamente el mismo procedimiento.
export async function maintain(store, today = madridDay()) {
  const state = unpack(await store.get(control))
  if (state.cierre >= today) return
  const docs = await store.list(collection)
  const start = state.inicio || today
  const days = decodeDays(docs)
  const writes = []
  const from = state.cierre ? shift(state.cierre,1) : today
  // Al reanudarse después de un periodo largo no hay tráfico entre cierres.
  const earliest = shift(today,-36)
  for (let date = from < earliest ? earliest : from; date <= today; date = shift(date,1)) {
    writes.push(stored(documents + '/informes/' + shift(date,-1), calculate(days,date,start)))
  }
  for (const day of days) if (day.day < shift(today,-34)) writes.push({delete:dailyPath(day.day)})
  writes.push(stored(documents + '/' + control, { inicio:start, cierre:today }))
  await store.commit(writes)
}

let latest
export async function record(store, data, uid, day = madridDay()) {
  if (latest !== day) {
    try { await maintain(store,day); latest = day } catch (error) { reportFailure(error) }
  }
  await store.commit([registerWrite(data,day,uid)])
}
