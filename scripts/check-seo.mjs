import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { JSDOM } from 'jsdom'
import { topicPractice, topicSeo } from './seo-topics.mjs'
import { topicNotes } from './seo-topic-notes.mjs'
import { guides, studyAdsEnabled } from './study-ads.mjs'
import { theoryQuestions, questionsByTopic } from '../src/data/questions/active.ts'

// Examina la respuesta HTML, sin ejecutar React ni pedir recursos externos.
// Así detectamos enlaces rotos que el fallback de una SPA ocultaría con un 200.
const dir = resolve(process.env.SEO_OUT_DIR ?? 'dist')
const { prepararTest } = await import(pathToFileURL(resolve(dir, 'test-breve.js')).href)
const read = (file) => readFileSync(resolve(dir, file), 'utf8')
const issues = []
const check = (condition, message) => {
  if (!condition) issues.push(message)
}
const sitemap = new JSDOM(read('sitemap.xml'), { contentType: 'text/xml' })
const urls = [...sitemap.window.document.querySelectorAll('url')].map((node) => ({
  loc: node.querySelector('loc')?.textContent,
  date: node.querySelector('lastmod')?.textContent,
}))
const root = new URL(urls[0].loc)
const paths = new Set(urls.map(({ loc }) => loc))
const topics = new Map(topicSeo.map(([id, , , slug]) => [id, 'temas/' + slug + '.html']))
check(root.protocol === 'https:', 'La URL raíz debe ser HTTPS')
check(paths.size === urls.length, 'El sitemap repite direcciones')
check(read('robots.txt').includes('Sitemap: ' + root.href + 'sitemap.xml'), 'robots.txt no apunta al sitemap')
check(!existsSync(resolve(dir, 'seo-muestras.json')), 'Se publicó el volcado de trabajo')
const htmlFiles = readdirSync(dir, { recursive: true })
  .filter((name) => name.endsWith('.html')).map((name) => name.replaceAll('\\', '/'))
for (const name of htmlFiles) {
  check(paths.has(new URL(name === 'index.html' ? '' : name, root).href), 'Fuera del sitemap ' + name)
}
const seen = { title: new Map(), h1: new Map(), description: new Map(), questions: new Map() }
const graph = new Map()
const adSelector = 'script[src*="pagead/js/adsbygoogle.js"]'
const home = new JSDOM(read('index.html')).window.document
const publisher = home.head.querySelector('meta[name="google-adsense-account"]')?.content
const configuredPublisher = process.env.VITE_ADSENSE_CLIENT?.trim()
if (configuredPublisher) check(publisher === configuredPublisher, 'Falta la identificación de AdSense en la portada')
const studyAds = studyAdsEnabled() && publisher === 'ca-pub-9757010029304189' && root.href === 'https://www.oposiciones-tai.app/'
const adFree = new Set([
  'index.html', 'aviso-legal.html', 'privacidad.html', 'cookies.html', 'sobre-el-proyecto.html',
  'test-oposiciones-tai.html', 'calculadora-nota-tai.html', 'minijuegos-tai.html',
  'simulacro-tai.html', 'supuesto-tai-desarrollo.html', 'supuesto-tai-sistemas.html',
])
let banners = 0
const ids = new Map()
const anchors = []
let links = 0
let sources = 0
let notes = 0
let readings = 0
let workedExamples = 0
let responses = 0
const unique = (field, text, file) => {
  const key = text?.trim().toLowerCase()
  check(key && !seen[field].has(key), file + ' · ' + field + ' ausente o repetido en ' + seen[field].get(key))
  seen[field].set(key, file)
}
for (const { loc, date } of urls) {
  const url = new URL(loc)
  const file = url.pathname.substring(root.pathname.length) || 'index.html'
  if (!loc.startsWith(root.href) || !htmlFiles.includes(file) || url.hash || url.search) {
    issues.push('URL del sitemap inválida o sin fichero ' + loc)
    continue
  }
  const { window } = new JSDOM(read(file), { url: loc })
  const doc = window.document
  const all = (selector) => [...doc.querySelectorAll(selector)]
  const one = (selector) => {
    const nodes = all(selector)
    check(nodes.length === 1, file + ' · se esperaba una coincidencia de ' + selector)
    return nodes[0]
  }
  const measurement = all('script[data-guia]')
  check(measurement.length === 1 && measurement[0].dataset.guia === (guides.has(file) ? file : ''),
    file + ' · clasificación incorrecta de medición')
  if (guides.has(file)) check(all('[data-medicion]').length === 1, file + ' · falta elección de medición')
  if (['index.html','sobre-el-proyecto.html','test-oposiciones-tai.html','preguntas-frecuentes-tai.html'].includes(file)) {
    const total = new Intl.NumberFormat('es-ES', {useGrouping:'always'}).format(theoryQuestions.length)
    check(read(file).includes(total + ' preguntas'), file + ' · total de teoría desactualizado')
  }
  const topic = topicSeo.find(t => file === 'temas/' + t[3] + '.html')
  if (topic) {
    const count = questionsByTopic.get(topic[0]).length
    check(read(file).includes('Practicar las ' + count + ' preguntas'), file + ' · tamaño incorrecto del tema')
  }
  const meta = (field) => one('meta[property="' + field + '"]')?.content
  const slots = all('ins.adsbygoogle, [data-ad-slot]')
  const expected = Number(studyAds && !adFree.has(file))
  const pushes = all('script:not([src])').filter((s) => s.textContent.includes('window.adsbygoogle'))
  check(!doc.documentElement.textContent.includes('\uFFFD'), file + ' · texto dañado en UTF-8')
  check(all(adSelector).length === expected &&
    (!expected || doc.head.querySelector(adSelector)?.src === 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + publisher),
    file + ' · carga de la biblioteca de publicidad fuera de las guías autorizadas o duplicada')
  check(slots.length === expected && pushes.length === expected, file + ' · número de bloques de publicidad incorrecto')
  if (slots.length) {
    const slot = slots[0]
    check(slot.dataset.adClient === publisher && slot.dataset.adSlot === '9619320082',
      file + ' · el bloque no pertenece a las guías de Plaza TAI')
    check(slot.matches('body > aside.study-ad[aria-label="Publicidad"] > ins.adsbygoogle.study-banner') &&
      slot.parentElement === doc.body.lastElementChild && slot.nextElementSibling === pushes[0] &&
      pushes[0]?.textContent.includes("location.origin === 'https://www.oposiciones-tai.app'"),
      file + ' · posición o activación del banner incorrectas')
    banners += slots.length
  }
  unique('title', one('title')?.textContent, file)
  unique('description', one('meta[name="description"]')?.content, file)
  unique('h1', one('h1')?.textContent, file)
  check(doc.documentElement.lang.startsWith('es'), file + ' · idioma')
  check(one('link[rel="canonical"]')?.href === loc, file + ' · URL canónica')
  check(meta('og:url') === loc && meta('og:title') && meta('og:description'), file + ' · Open Graph')
  check(meta('og:image') === root.href + 'og-plaza-tai.png', file + ' · imagen social')
  check(!all('meta[name="robots"]').some((e) => /noindex|nofollow|none/i.test(e.content)), file + ' · bloqueada')
  const json = all('script[type="application/ld+json"]').flatMap((node) => {
    const parsed = JSON.parse(node.textContent)
    return parsed['@graph'] ?? [parsed]
  })
  check(json.some((item) => item.url === loc && item.dateModified === date),
    file + ' · URL o fecha del marcado distinta del sitemap')
  const hoy = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid', dateStyle: 'short' }).format()
  check(/^\d{4}-\d{2}-\d{2}$/.test(date) && date <= hoy,
    file + ' · fecha de modificación inválida')
  const targets = new Set()
  graph.set(loc, targets)
  const pageIds = all('[id]').map((e) => e.id)
  ids.set(loc, new Set(pageIds))
  check(ids.get(loc).size === pageIds.length, file + ' · id HTML repetido')
  for (const element of all('a[href], link[href], img[src], script[src]')) {
    const target = new URL(element.href || element.src, loc)
    if (target.origin !== root.origin) continue
    const hash = target.hash
    target.hash = ''
    target.search = ''
    if (!target.href.startsWith(root.href)) {
      issues.push(file + ' · fuera de la ruta base ' + target.href)
      continue
    }
    const relative = decodeURIComponent(target.pathname.slice(root.pathname.length)) || 'index.html'
    if (element.localName === 'a') {
      links++
      targets.add(target.href)
      if (hash) anchors.push([file, target.href, decodeURIComponent(hash.slice(1))])
      check(paths.has(target.href), file + ' · enlace sin página ' + target.href)
    } else {
      check(existsSync(resolve(dir, relative)), file + ' · falta el recurso ' + relative)
      if (element.localName === 'img') {
        check(element.alt && element.width && element.height, file + ' · imagen sin texto o tamaño ' + relative)
      }
    }
  }
  const articles = all('article.site-question')
  const shortLinks = all('a[href*="cantidad="]').map((link) => new URL(link.href).searchParams)
  if (file === 'temario-tai.html' || file === 'guia-tai.html' || file.startsWith('temas/')) {
    const expected = file === 'temario-tai.html' ? [...topics.keys()]
      : file === 'guia-tai.html' ? ['B1-T01', 'B2-T03', 'B3-T03', 'B4-T02']
      : [[...topics].find(([, path]) => file === path)?.[0]]
    for (const id of expected) {
      check(shortLinks.some(params => params.get('tema') === id && params.get('cantidad') === '5'
        && params.get('vista') === 'practica'), file + ' · falta la ronda breve de ' + id)
    }
  }
  const isQuiz = file === 'test-oposiciones-tai.html'
  const samples = file.startsWith('temas/') || isQuiz ? 4 : file.startsWith('supuesto-tai-') ? 5 : 0
  check(articles.length === samples, file + ' · número de ejercicios')
  if (isQuiz) {
    check(articles.map((a) => a.id.slice(0, 2)).join() === 'B1,B2,B3,B4',
      file + ' · falta un bloque en el test inicial')
    const links = all('#temas li')
    check(links.length === topics.size, file + ' · índice de temas incompleto')
    for (const [id, path] of topics) {
      const row = links.find((li) => li.querySelector('a')?.href === root.href + path)
      const link = row?.querySelector('a.button')
      const practiceUrl = link && new URL(link.href)
      check(row?.querySelector('.note')?.textContent === topicNotes[id].example.title,
        file + ' · el caso anunciado no corresponde a ' + id)
      check(practiceUrl?.searchParams.get('tema') === id && practiceUrl.searchParams.get('vista') === 'practica',
        file + ' · enlace de práctica incorrecto para ' + id)
    }
    for (const article of articles) {
      const id = article.id.slice(0, 6)
      check(article.querySelector('.quiz-review')?.href === root.href + topics.get(id),
        file + ' · enlace de repaso incorrecto para ' + id)
    }
  }
  if (file.startsWith('temas/')) {
    const sources = all('.site-readings a[href^="https:"]')
    check(sources.length === 2 && new Set(sources.map((a) => a.href)).size === 2,
      file + ' · faltan lecturas complementarias o se repiten')
    readings += sources.length
    const id = [...topics].find(([, path]) => file === path)?.[0]
    const example = topicNotes[id]?.example
    const block = one('section.site-example#caso')
    if (!example || !block) {
      issues.push(file + ' · falta el caso práctico')
    } else {
      const steps = all('#caso details ol li')
      check(block.querySelector('h2')?.textContent === example.title &&
        block.querySelector('p')?.textContent === example.premise,
        file + ' · caso de otro tema o enunciado incompleto')
      check(steps.length === 3 && steps.every((li, i) => li.textContent === example.steps[i]),
        file + ' · solución incompleta o desordenada')
      const reference = one('#caso details a[href^="https:"]')
      check(reference?.href === example.url && reference?.textContent === example.source,
        file + ' · fuente incorrecta en la solución')
      workedExamples++
    }
    check(!!id && articles.every((a) => a.id.startsWith(id + '-')), file + ' · pregunta de otro tema')
    check(all('a[href]').some((a) => new URL(a.href).searchParams.get('tema') === id),
      file + ' · sin acceso al test del tema')
    for (const related of topicPractice[id].slice(1)) {
      check(targets.has(root.href + topics.get(related)), file + ' · falta el enlace a ' + related)
    }
  }
  if (samples === 5) {
    const block = file.includes('desarrollo') ? 'III' : 'IV'
    check(all('.site-document').length === 7, file + ' · materiales del supuesto incompletos')
    check(all('a[href]').some((a) => new URL(a.href).searchParams.get('supuesto') === block),
      file + ' · sin acceso al caso correcto')
  }
  for (const article of articles) {
    unique('questions', article.id, file)
    const n = (selector) => article.querySelectorAll(selector).length
    check(n('ol.site-choices li') === 4 && n('.site-solution li.is-correct') === 1 &&
      n('.site-answer') === 1 && n('.site-option-note') === 3 && n('.note a[href^="https:"]') === 1,
    file + ' · explicación incompleta ' + article.id)
    notes += n('.site-option-note')
    sources += n('.note a')
  }
  // Primero se examina todo el contenido estático. Después se prueba el mismo
  // script que recibe el navegador, incluida la corrección tras cambiar de opción.
  if (articles.length) {
    check(all('script[src$="test-breve.js"]').length === 1, file + ' · falta la prueba breve')
    for (const section of all('.site-questions')) prepararTest(section)
    for (const article of articles) {
      const buttons = [...article.querySelectorAll('.site-choices button')]
      const solution = article.querySelector('details')
      const correct = article.querySelector('.site-options .is-correct .site-option-letter')?.textContent
      check(buttons.length === 4 && !solution.open, file + ' · inicio del test breve')
      for (const button of buttons) {
        const letter = button.firstElementChild.textContent
        const message = article.querySelector('[role="status"]').textContent
        button.click()
        const feedback = article.querySelector('[role="status"]').textContent
        check(solution.open && message !== feedback && feedback.includes('la ' + correct + '.') &&
          button.getAttribute('aria-pressed') === 'true' &&
          buttons.filter((item) => item.getAttribute('aria-pressed') === 'true').length === 1 &&
          button.classList.contains(letter === correct ? 'is-correct' : 'is-wrong'),
        file + ' · corrección de la opción ' + letter + ' en ' + article.id)
        responses++
      }
    }
    if (isQuiz && articles.length === 4) {
      const summary = one('.quiz-result')
      const answer = (a, correct) => {
        const n = [...a.querySelectorAll('.site-options > li')].findIndex((li) =>
          li.classList.contains('is-correct') === correct)
        a.querySelectorAll('button')[n].click()
      }
      articles.forEach(a => answer(a, true))
      check(summary?.textContent.endsWith('Aciertos 4 · Fallos 0 · Puntos netos 4'),
        file + ' · resultado del pleno')
      answer(articles[0], false)
      check(summary?.textContent === '4 de 4 respondidas · Aciertos 3 · Fallos 1 · Puntos netos 2,67',
        file + ' · un cambio debe sustituir la respuesta y aplicar la penalización')
    }
  }
  window.close()
}
for (const [file, target, hash] of anchors) {
  check(ids.get(target)?.has(hash), file + ' · no existe ' + target + '#' + hash)
}
const depths = new Map([[root.href, 0]])
for (const [url, depth] of depths) {
  for (const child of graph.get(url) ?? []) {
    if (!depths.has(child)) depths.set(child, depth + 1)
  }
}
for (const url of paths) check(depths.has(url), 'Página huérfana ' + url)
for (const route of [...topics.values(), 'supuesto-tai-desarrollo.html', 'supuesto-tai-sistemas.html',
  'calculadora-nota-tai.html', 'convocatoria-tai-2026.html']) {
  check(paths.has(root.href + route), 'Falta la página ' + route)
}
console.log(`${paths.size} URL, ${links} enlaces internos, ${depths.size} páginas alcanzables en un máximo de ${Math.max(...depths.values())} saltos.`)
console.log(`${seen.questions.size} ejercicios, ${notes} explicaciones de alternativas, ${sources} enlaces a fuentes.`)
check(workedExamples === topics.size, 'Debe haber un caso resuelto por tema')
console.log(`${workedExamples} casos resueltos y ${readings} lecturas complementarias en las guías.`)
console.log(`${responses} opciones comprobadas en los tests breves.`)
console.log(`${banners} páginas con un banner de estudio y ${paths.size - banners} sin bloques de anuncios.`)
if (issues.length) {
  console.error(issues.join('\n'))
  process.exitCode = 1
} else {
  console.log('SEO verificado en el HTML compilado.')
}
