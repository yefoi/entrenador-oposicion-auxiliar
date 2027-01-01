// Se instala únicamente en la web compilada, también en las guías estáticas.
// Si el almacenamiento o la red fallan, la práctica permanece disponible.
export const preferenceKey = 'plaza:medicion:v1'
const expiry = 180 * 86400000
function choice(win) {
  try {
    const data = JSON.parse(win.localStorage.getItem(preferenceKey))
    if (data && Number.isFinite(data.at) && Date.now() - data.at < expiry &&
      (data.allow === false || (data.allow === true && typeof data.device === 'string'))) return data
    if (data) win.localStorage.removeItem(preferenceKey)
  } catch { /* Sin permiso para guardar, la medición queda apagada. */ }
  return null
}

export function startMeasurement(win, guide, enabled) {
  const doc = win.document
  let countedView = false
  let dayAnswered = ''
  let identity
  const allowed = () => enabled && doc.visibilityState === 'visible' && !doc.prerendering &&
    !win.navigator.webdriver && !win.navigator.globalPrivacyControl &&
    !/bot|crawler|spider|preview|headless|lighthouse|prerender/i.test(win.navigator.userAgent) &&
    !new URLSearchParams(win.location.search).has('interno') && choice(win)?.allow === true

  async function send(event) {
    if (!allowed()) return
    const device = choice(win)?.device
    const payload = {event, guia:guide}
    const headers = { 'Content-Type':'application/json' }
    try {
      if (event === 'respuesta') {
        payload.equipo = device
        const proof = await identity?.()
        if (proof) headers.Authorization = 'Bearer ' + proof
      }
      if (!allowed() || device !== choice(win)?.device) return
      await win.fetch('/api/actividad', {
        method:'POST', headers, body:JSON.stringify(payload), cache:'no-store',
        keepalive:true, referrerPolicy:'no-referrer', credentials:'omit',
      })
    } catch { /* No se encolan ni se reproducen eventos sin conexión. */ }
  }

  function view() {
    if (guide && !countedView && allowed()) {
      countedView = true
      void send('vista')
    }
  }

  function answer() {
    if (!allowed()) return
    const day = new Intl.DateTimeFormat('sv-SE', { timeZone:'Europe/Madrid', dateStyle:'short' }).format()
    if (day === dayAnswered) return
    dayAnswered = day
    void send('respuesta')
  }

  function render() {
    const preference = choice(win)
    for (const slot of doc.querySelectorAll('[data-medicion]')) {
      const manage = slot.dataset.medicion === 'ajustes'
      slot.replaceChildren()
      slot.hidden = Boolean(preference) && !manage
      if (slot.hidden) continue
      const box = doc.createElement('section')
      box.className = 'plaza-medir'
      box.setAttribute('aria-label','Medición de uso')
      const copy = doc.createElement('div')
      const heading = doc.createElement('strong')
      heading.textContent = preference ? 'Medición ' + (preference.allow ? 'activada' : 'desactivada') : '¿Nos ayudas a mejorar los tests?'
      const note = doc.createElement('p')
      note.textContent = 'Con tu permiso contamos las visitas a las guías y los días que practicas mediante un código aleatorio. No guardamos tus respuestas ni tus notas en la medición. '
      const link = doc.createElement('a')
      link.href = '/cookies.html#medicion'
      link.textContent = 'Más información'
      note.append(link)
      copy.append(heading,note)
      const actions = doc.createElement('div')
      for (const allow of [false,true]) {
        if (preference?.allow === allow) continue
        const button = doc.createElement('button')
        button.type = 'button'
        button.textContent = allow ? 'Aceptar medición' : preference ? 'Retirar permiso' : 'Rechazar medición'
        button.onclick = () => {
          try {
            const value = {allow, at:Date.now()}
            if (allow) value.device = win.crypto.randomUUID()
            win.localStorage.setItem(preferenceKey, JSON.stringify(value))
            dayAnswered = ''
            render()
            view()
            const status = doc.createElement('span')
            status.setAttribute('role','status')
            status.setAttribute('tabindex','-1')
            status.className = 'plaza-confirmacion'
            status.textContent = allow ? 'Medición activada. Puedes cambiarla en Cookies.' : 'Medición desactivada. Puedes seguir practicando.'
            slot.hidden = false
            slot.append(status)
            status.focus({preventScroll:true})
          } catch {
            note.textContent = 'Este navegador no permite guardar la decisión. La medición está desactivada.'
          }
        }
        actions.append(button)
      }
      box.append(copy,actions)
      slot.append(box)
    }
  }
  doc.addEventListener('visibilitychange',view)
  doc.addEventListener('prerenderingchange',view)
  win.addEventListener('storage',e => { if (!e.key || e.key === preferenceKey) render() })
  win.addEventListener('plaza:respuesta',answer)
  win.addEventListener('plaza:preferencias',render)
  win.addEventListener('plaza:identidad',event => {
    identity = event.detail
    dayAnswered = ''
  })
  render()
  view()
}

if (typeof document !== 'undefined') {
  const tag = document.querySelector('script[data-guia]')
  if (tag) startMeasurement(window,tag.dataset.guia,
    ['www.oposiciones-tai.app','oposiciones-tai.app'].includes(location.hostname))
}
