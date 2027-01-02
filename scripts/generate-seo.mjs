import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { blockPages, intentPages } from './seo-content.mjs'
import { topicNotes } from './seo-topic-notes.mjs'
import { topicPractice, topicSeo } from './seo-topics.mjs'
import { guides, withStudyAd } from './study-ads.mjs'

const dist = resolve(process.env.SEO_OUT_DIR ?? 'dist')
const readIfExists = async (target) => {
  try {
    return await readFile(target, 'utf8')
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}
// El generador también puede probarse con páginas aisladas. Un volcado
// dañado debe detener la compilación, para que no se publique a medias.
const samplesPath = resolve(dist, 'seo-muestras.json')
const samplesJson = await readIfExists(samplesPath)
const banco = samplesJson === null ? { total: 0, temas: {} } : JSON.parse(samplesJson)
const defaultSiteUrl = 'https://www.oposiciones-tai.app/'
const siteUrl = (banco.siteUrl ?? process.env.SITE_URL ?? defaultSiteUrl).replace(/\/$/, '') + '/'
// Un archivo de fuentes descargado puede no incluir .git. En ese caso
// conservamos la revisión registrada, incluso al probar guías aisladas.
const revisionDePortada = (html) =>
  html?.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})"/)?.[1]
const revisionBase = banco.revisadoEl ?? revisionDePortada(
  await readIfExists(resolve('index.html')),
)
const adsenseClient = (banco.adsenseClient ?? process.env.VITE_ADSENSE_CLIENT)?.trim()
const adsenseSnippet = adsenseClient
  ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}" crossorigin="anonymous"></script>`
  : ''
// Distintivo de CodeHype. Va en el pie de las paginas generadas, que son las
// que se indexan, y en el de la aplicacion. Enlaza a la ficha del proyecto.
const codehypeBadge = `<a class="site-badge" href="https://codehype.ai/product/plaza-tai?utm_source=codehype_badge" target="_blank" rel="noopener noreferrer"><img src="https://codehype.ai/badges/plaza-tai.svg?variant=find-us&amp;v=20" alt="Destacado en CodeHype" width="180" height="65" loading="lazy" decoding="async" /></a>`
// Bandera de Espana dibujada con un degradado, igual que en la aplicacion.
const flagEs = `<span class="flag-es" aria-hidden="true"></span> `
const staticPages = [
  { path: '', priority: '1.0' },
  { path: 'calculadora-nota-tai.html', priority: '0.9', revisada: '2026-12-30' },
  { path: 'guia-tai.html', priority: '0.8', revisada: '2027-01-02' },
  { path: 'minijuegos-tai.html', priority: '0.8', revisada: '2026-12-30' },
  { path: 'preguntas-frecuentes-tai.html', priority: '0.7', revisada: '2027-01-02' },
  // Quien publica y con que criterio: un revisor de AdSense no puede valorar
  // un sitio que no dice quien esta detras ni como se escribio el contenido.
  { path: 'sobre-el-proyecto.html', priority: '0.5', revisada: '2027-01-02' },
  { path: 'aviso-legal.html', priority: '0.2', revisada: '2027-01-02' },
  { path: 'privacidad.html', priority: '0.2', revisada: '2027-01-02' },
  { path: 'cookies.html', priority: '0.2', revisada: '2027-01-02' },
]
const blockMeta = [
  ['Bloque 1', 'Organización del Estado y administración electrónica'],
  ['Bloque 2', 'Tecnología básica'],
  ['Bloque 3', 'Desarrollo de sistemas'],
  ['Bloque 4', 'Sistemas, seguridad y comunicaciones'],
]
// Cada ejemplo tiene que poder resolverse únicamente con los documentos que
// lo acompañan. Los identificadores son estables aunque cambie la selección
// aleatoria de la app o se incorporen más preguntas.
const casePages = {
  III: {
    path: 'supuesto-tai-desarrollo.html',
    title: 'Supuesto práctico TAI de desarrollo resuelto | II + III',
    h1: 'Supuesto práctico de desarrollo para TAI',
    description: 'Resuelve un caso de TAI sobre un portal de trámites. Practica consultas SQL, solicitudes duplicadas, UML y Git con documentos y respuestas explicadas.',
    intro: 'El equipo de un portal de trámites detecta solicitudes repetidas. Tienes que interpretar el modelo de datos, comprobar el detector de duplicados y revisar una corrección de código antes del despliegue.',
    sections: [
      ['Cómo leer el caso del portal', 'Empieza por REQ-05 y REQ-07. En la tabla, distingue el identificador de cada solicitud del par formado por el ciudadano y el trámite. El piloto de detección utiliza un lote independiente. Para las preguntas de Git, sigue las líneas del grafo desde cada rama hacia atrás.'],
    ],
    sample: ['B2-T06-Q51', 'B3-T04-Q51', 'B3-T03-Q51', 'B3-T03-Q52', 'B3-T09-Q52'],
    topics: ['B2-T06', 'B3-T03', 'B3-T04', 'B3-T09'],
    keywords: ['supuesto TAI desarrollo', 'ejercicios SQL', 'caso práctico TAI'],
  },
  IV: {
    path: 'supuesto-tai-sistemas.html',
    title: 'Supuesto práctico TAI de sistemas resuelto | II + IV',
    h1: 'Supuesto práctico de sistemas y redes para TAI',
    description: 'Diagnostica una incidencia en un caso práctico TAI de sistemas. Calcula subredes, interpreta registros y comprueba la recuperación con cinco ejercicios resueltos.',
    intro: 'En la sede de un organismo se detectan problemas de conexión y lentitud. Usa el inventario de red, los registros del servidor y el plan de copias para decidir qué revisar y cómo medir la recuperación.',
    sections: [
      ['Cómo investigar la incidencia INC-4471', 'Localiza primero la VLAN y el equipo que describe cada pregunta. Al comparar las salidas del servidor con los registros DNS, separa el nombre del servicio de la dirección donde escucha el proceso. En el plan de copias, identifica qué trabajo cubre los ficheros y cuál protege la base de datos.'],
    ],
    sample: ['B2-T01-Q51', 'B4-T04-Q51', 'B4-T02-Q51', 'B4-T02-Q52', 'B4-T05-Q51'],
    topics: ['B2-T01', 'B4-T04', 'B4-T02', 'B4-T05'],
    keywords: ['supuesto TAI sistemas', 'ejercicio de subredes', 'caso práctico redes'],
  },
}
const related = [
  ['Convocatoria TAI 2026', 'convocatoria-tai-2026.html'],
  ['Temario TAI', 'temario-tai.html'],
  ['Test gratis TAI', 'test-oposiciones-tai.html'],
  ['Simulacro TAI', 'simulacro-tai.html'],
  ['Caso de desarrollo', casePages.III.path],
  ['Caso de sistemas', casePages.IV.path],
  ['Cómo estudiar TAI', 'como-estudiar-tai.html'],
  ['Plan de 16 semanas', 'guia-tai.html'],
  ['Calculadora de nota TAI', 'calculadora-nota-tai.html'],
  ['Preguntas frecuentes', 'preguntas-frecuentes-tai.html'],
  ...blockPages.map((page) => [page.title.split('|')[0].trim(), page.path]),
]
const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const list = (items, root = './') =>
  items
    .map(
      ([label, path]) =>
        `<li><a href="${root}${path}">${escapeHtml(label)}</a></li>`,
    )
    .join('\n          ')

/** Medidas reales de un PNG, leidas de su cabecera. */
const pngSize = (file) => {
  try {
    const bytes = readFileSync(resolve('public', 'capturas', file))
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) }
  } catch {
    return {}
  }
}

const renderFigure = (image, root) => {
  // Las medidas se leen del propio fichero: escribirlas a mano es justo el
  // dato que se queda obsoleto en cuanto se recorta una captura.
  const size = pngSize(image.file)
  const width = image.width ?? size.width ?? 1280
  const height = image.height ?? size.height ?? 860
  return `<figure class="site-figure">
        <img src="${root}capturas/${image.file}" alt="${escapeHtml(image.alt)}" width="${width}" height="${height}" loading="lazy" decoding="async" />
        <figcaption>${escapeHtml(image.caption)}</figcaption>
      </figure>`
}

// Tanto las opciones como las soluciones se leen y se despliegan sin JavaScript.
const renderSamples = (muestras, { title, intro, mixed = false }) => `<section class="site-card site-questions" id="preguntas">
  <h2>${escapeHtml(title)}</h2>
  <p>${escapeHtml(intro)}</p>
        ${muestras
          .map(
            (question, index) => `<article class="site-question" id="${escapeHtml(question.id)}">
          ${mixed ? `<p class="eyebrow">Bloque ${question.blockId} · Tema ${Number(question.topicId.slice(-2))}</p>` : ''}
          <h3 id="${escapeHtml(question.id)}-enunciado">${index + 1}. ${escapeHtml(question.statement)}</h3>
          <ol class="site-choices" type="A">
            ${question.options.map((option) => `<li>${escapeHtml(option)}</li>`).join('\n            ')}
          </ol>
          <details class="site-solution">
          <summary>Ver respuesta y explicación</summary>
          <p class="site-answer"><strong>Respuesta ${String.fromCharCode(65 + question.correctIndex)}</strong> · ${escapeHtml(question.explanation)}</p>
          <ul class="site-options">
            ${question.options
              .map((option, index) => {
                const correct = index === question.correctIndex
                const note = question.optionNotes?.[index]
                return `<li class="${correct ? 'is-correct' : 'is-wrong'}">
              <span class="site-option-letter">${String.fromCharCode(65 + index)}</span>
              <span class="site-option-text">${escapeHtml(option)}</span>
              ${correct ? '<span class="site-option-tag">Correcta</span>' : ''}
              ${!correct && note ? `<p class="site-option-note">${escapeHtml(note)}</p>` : ''}
            </li>`
              })
              .join('\n            ')}
          </ul>
          ${question.sourceUrl && question.legalReference ? `<p class="note">Fuente · <a href="${escapeHtml(question.sourceUrl)}" rel="noreferrer">${escapeHtml(question.legalReference)}</a> · ${escapeHtml(question.id)}</p>` : ''}
          </details>
          ${mixed ? renderReviewLink(question.topicId) : ''}
        </article>`,
          )
          .join('\n        ')}
        ${mixed ? '<div class="quiz-result" hidden></div>' : ''}
      </section>`

const renderWorkedExample = (example) => `<section class="site-card site-example" id="caso">
  <h2>${escapeHtml(example.title)}</h2>
  <p>${escapeHtml(example.premise)}</p>
  <details class="site-solution">
    <summary>Ver la solución paso a paso</summary>
    <ol>${example.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('\n      ')}</ol>
    <p class="note">Fuente · <a href="${escapeHtml(example.url)}" rel="noreferrer">${escapeHtml(example.source)}</a></p>
  </details>
</section>`

const renderReviewLink = (topicId) => {
  const [, title, , slug] = topicSeo.find(([id]) => id === topicId)
  return `<a class="quiz-review" href="./temas/${slug}.html">Repasar ${escapeHtml(title)}</a>`
}

// Los enlaces de cada bloque son accesibles también sin JavaScript. Cada
// guía tiene URL propia y el botón de práctica abre el tema en el entrenador.
const renderTestPicker = () => `<nav class="site-card quiz-topics" id="temas" aria-labelledby="temas-titulo">
  <h2 id="temas-titulo">Elige un test por tema</h2>
  <p>Abre un bloque y elige un tema. Cada guía incluye un caso resuelto paso a paso y cuatro preguntas explicadas. También puedes empezar directamente el test completo en el entrenador.</p>
  ${blockMeta.map(([, title], index) => {
    const grupo = topicSeo.filter(([id]) => id.startsWith(`B${index + 1}-`))
    return `<details class="site-document">
      <summary>Bloque ${['I', 'II', 'III', 'IV'][index]} · ${escapeHtml(title)} <span>(${grupo.length} temas)</span></summary>
      <ol>${grupo.map(([id, name, , slug], i) => `<li>
        <div>
          <a href="./temas/${slug}.html">${i + 1}. ${escapeHtml(name)}</a>
          <div class="note">${escapeHtml(topicNotes[id].example.title)}</div>
        </div>
        <a class="button button-secondary" href="./?tema=${id}&amp;vista=practica" aria-label="Practicar ${banco.temas[id]?.total ?? 24} preguntas de ${escapeHtml(name)}">Practicar ${banco.temas[id]?.total ?? 24} preguntas</a>
      </li>`).join('\n')}</ol>
    </details>`
  }).join('\n')}
  <p class="note">¿Te cuesta elegir entre dos respuestas? Prueba el <a href="./minijuegos-tai.html#descarte">ejercicio de descarte</a> antes de tu siguiente test.</p>
</nav>`

const renderTestStart = () => {
  const mixed = banco.diagnostico?.length ? renderSamples(banco.diagnostico, {
    title: 'Prueba rápida de los cuatro bloques',
    intro: 'Son preguntas propias de práctica. Tras cada una puedes abrir la solución y consultar la fuente.',
    mixed: true,
  }) : ''
  return mixed + renderTestPicker()
}

/**
 * Indice de los 34 temas con enlace a cada uno y su numero de preguntas.
 *
 * Antes las paginas de tema no recibian un solo enlace interno: vivian solo en
 * el sitemap, mientras que las unicas cuatro URLs con impresiones en Search
 * Console eran justo las que si estaban enlazadas desde aqui. Ademas de servir
 * al lector, esta tabla es la via por la que el buscador las encuentra.
 */
const renderTopicIndex = (banco, soloBloque) => {
  const bloques = [
    ['B1', 'I', 'Organización del Estado y administración electrónica'],
    ['B2', 'II', 'Tecnología básica'],
    ['B3', 'III', 'Desarrollo de sistemas'],
    ['B4', 'IV', 'Sistemas y comunicaciones'],
  ].filter(([, numero]) => !soloBloque || numero === soloBloque)
  return bloques
    .map(([prefijo, numero, materias]) => {
      const temas = topicSeo.filter(([id]) => id.startsWith(prefijo))
      if (!temas.length) return ''
      const filas = temas
        .map(([id, title, focus, slug]) => {
          const total = banco.temas?.[id]?.total
          return `<tr><td><a href="./temas/${slug}.html">${escapeHtml(title)}</a></td><td>${escapeHtml(focus)}</td><td>${total ?? '—'}<br><a href="./?vista=practica&amp;tema=${id}&amp;cantidad=5" aria-label="Practicar 5 preguntas de ${escapeHtml(title)}">Practicar 5</a></td></tr>`
        })
        .join('\n            ')
      return `<h3>Bloque ${numero}. ${escapeHtml(materias)}</h3>
        <table class="site-table">
          <thead>
            <tr><th scope="col">Tema</th><th scope="col">Qué se estudia</th><th scope="col">Preguntas</th></tr>
          </thead>
          <tbody>
            ${filas}
          </tbody>
        </table>`
    })
    .join('\n        ')
}

/**
 * Entradilla de una pagina de bloque: cuantos temas y preguntas tiene y donde
 * entra en el examen. Los numeros se calculan, no se escriben, y el aviso del
 * supuesto practico solo aparece en los bloques que lo son.
 */
const renderBlockIntro = (banco, blockId) => {
  const prefijo = { I: 'B1', II: 'B2', III: 'B3', IV: 'B4' }[blockId]
  const temas = topicSeo.filter(([id]) => id.startsWith(prefijo ?? ''))
  const preguntas = temas.reduce(
    (suma, [id]) => suma + (banco.temas?.[id]?.total ?? 0),
    0,
  )
  const uso = {
    I: 'El bloque I entra en la primera parte. Practica los plazos y comprueba la referencia legal de cada respuesta.',
    II: 'El bloque II entra en la primera parte y en ambos supuestos. Combínalo con desarrollo (III) o sistemas (IV).',
    III: 'Además de la primera parte, el desarrollo de sistemas se combina con el bloque II en el supuesto del portal de trámites.',
    IV: 'Además de la primera parte, los sistemas y las comunicaciones se combinan con el bloque II en el caso de la incidencia corporativa.',
  }
  return `<section class="site-card">
        <h2>Dónde entra este bloque</h2>
        <p>El bloque ${blockId} tiene ${temas.length} temas${preguntas ? ` y ${preguntas} preguntas explicadas` : ''}. ${uso[blockId]}</p>
        <p><a href="./simulacro-tai.html">Ver el formato del simulacro de 120 minutos</a></p>
      </section>`
}

const renderPage = ({
  path,
  title,
  description,
  intro,
  sections,
  jsonLd,
  header,
  actions,
  // Bloque HTML que ya viene formateado. Se usa para las muestras de preguntas,
  // que no son texto plano como el resto de secciones.
  rawHtml = '',
  practiceHtml = '',
  image,
  depth = 0,
  // En las paginas de tema el texto ya dice que es y como se practica. Repetir
  // el mismo parrafo de presentacion en las 34 seria el contenido duplicado
  // que un revisor descarta sin leer.
  pitch = true,
  // Migas de pan visibles, ya en HTML y con las rutas relativas resueltas.
  migas = '',
  // El titulo de la pestana y el encabezado visible no tienen por que ser el
  // mismo: en los temas, meter el identificador y el sufijo SEO en el h1 lo
  // alarga hasta ocupar media pantalla en el movil.
  h1 = title,
}) => {
  const root = depth ? '../' : './'
  const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${siteUrl}${path}" />
    <!-- Google Search no admite SVG como favicon: su lista es BMP, GIF, ICO,
         PNG, JPEG, PPM y TIFF. El PNG va primero y el SVG queda como mejora
         para los navegadores, que si lo aceptan. -->
    <link rel="icon" type="image/png" sizes="96x96" href="${root}favicon-96.png" />
    <link rel="icon" type="image/svg+xml" href="${root}favicon.svg" />
    <link rel="apple-touch-icon" href="${root}icon-192.png" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Plaza TAI" />
    <meta property="og:locale" content="es_ES" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${siteUrl}${path}" />
    <meta property="og:image" content="${siteUrl}og-plaza-tai.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Plaza TAI, entrenador de oposiciones TAI: practica con la explicación de cada opción descartada" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="robots" content="index,follow,max-image-preview:large" />
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
    ${(practiceHtml + rawHtml).includes('class="site-question"') ? `<script type="module" src="${root}test-breve.js"></script>` : ''}
    ${adsenseSnippet}
    <link rel="stylesheet" href="${root}site.css" />
  </head>
  <body>
    <main class="site-main">
      ${migas}
      <header class="site-card">
        <p class="eyebrow">${flagEs}${escapeHtml(header)}</p>
        <h1>${escapeHtml(h1)}</h1>
        <p class="lead">${escapeHtml(intro)}</p>
        ${renderUpdated(fechaSitio)}
        <p class="site-cta">${actions}</p>
      </header>
      ${practiceHtml}
      ${sections
        .map(([heading, body]) => {
          const paras = Array.isArray(body) ? body : [body]
          return `<section class="site-card"><h2>${escapeHtml(heading)}</h2>${paras
            .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
            .join('')}</section>`
        })
        .join('\n      ')}
      ${rawHtml}
      ${image ? renderFigure(image, root) : ''}
      ${
        pitch
          ? `<section class="site-card">
        <h2>En Plaza TAI</h2>
        <p>Plaza TAI es una plataforma de práctica libre para el Cuerpo de Técnicos Auxiliares de Informática de la AGE. Funciona en el navegador y guarda el progreso en el propio equipo, sin registro.</p>
        <p class="note">Preguntas propias, no oficiales. Consulta el <a href="https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24839">anexo V de la convocatoria TAI de 2026</a>.</p>
      </section>`
          : `<p class="note">Preguntas propias, no oficiales. Consulta el <a href="https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24839">anexo V de la convocatoria TAI de 2026</a>.</p>`
      }
      <nav class="site-card site-nav" aria-label="Páginas relacionadas">
        <h2>Ver también</h2>
        <ul>
          ${list(related.filter(([, target]) => target !== path), root)}
        </ul>
      </nav>
      <footer class="site-footer"><p>Plaza TAI · práctica de oposiciones TAI sin registro · <a href="${root}sobre-el-proyecto.html">Sobre el proyecto</a> · <a href="${root}aviso-legal.html">Aviso legal</a> · <a href="${root}privacidad.html">Privacidad</a> · <a href="${root}cookies.html">Cookies</a></p>${codehypeBadge}</footer>
    </main>
  </body>
</html>
`
  return withStudyAd(html, path, siteUrl, adsenseClient)
}
const breadcrumb = (name, path) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: siteUrl },
    { '@type': 'ListItem', position: 2, name, item: `${siteUrl}${path}` },
  ],
})

/** Fecha en castellano a partir de un ISO corto. */
const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]
const enCastellano = (iso) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso ?? '')) return ''
  const [a, m, d] = iso.split('-')
  return `${Number(d)} de ${MESES[Number(m) - 1]} de ${a}`
}

/**
 * Fecha de revision, visible y en el marcado.
 *
 * Google trata dateModified como una senal de frescura de primer orden, y la
 * visible tiene que coincidir con la declarada: si el marcado dijera una fecha
 * que el lector no ve, seria marcado enganoso.
 */
const renderUpdated = (iso) =>
  iso
    ? `<p class="site-updated">Actualizado el ${enCastellano(iso)}.</p>`
    : ''

/**
 * Migas de pan visibles. El marcado ya declaraba el BreadcrumbList desde el
 * principio, pero el lector no veia donde estaba: la ultima pieza va como texto
 * y no como enlace, porque enlazar la pagina en la que ya estas no lleva a
 * ningun sitio.
 */
const renderMigas = (niveles) => `<nav class="site-breadcrumb" aria-label="Migas de pan">${niveles
  .map(([nombre, href], indice) =>
    indice === niveles.length - 1
      ? `<span aria-current="page">${escapeHtml(nombre)}</span>`
      : `<a href="${href}">${escapeHtml(nombre)}</a><span aria-hidden="true">›</span>`,
  )
  .join('')}</nav>`

const breadcrumbDeTema = (titulo, path, numeroBloque, pathBloque) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: siteUrl },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Temario',
      item: `${siteUrl}temario-tai.html`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: `Bloque ${numeroBloque}`,
      item: `${siteUrl}${pathBloque}`,
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: titulo,
      item: `${siteUrl}${path}`,
    },
  ],
})

/**
 * Tema anterior y siguiente dentro del bloque, para poder recorrer el temario
 * sin volver al indice. rel="prev" y rel="next" ya no los usa Google para
 * rastrear, pero siguen describiendo bien el enlace.
 */
const renderPager = (anterior, siguiente) => {
  const enlace = (tema, clase, etiqueta, rel) =>
    tema
      ? `<a class="site-pager-link ${clase}" href="./${tema[3]}.html" rel="${rel}"><small>${etiqueta}</small><span>${escapeHtml(tema[1])}</span></a>`
      : ''
  const html = `${enlace(anterior, 'site-pager-prev', 'Tema anterior', 'prev')}${enlace(siguiente, 'site-pager-next', 'Tema siguiente', 'next')}`
  return html
    ? `<nav class="site-pager" aria-label="Temas del bloque">${html}</nav>`
    : ''
}

/**
 * En un clon con historial truncado, Git puede atribuir a todos los ficheros
 * la fecha del último commit disponible. Sin padre para comprobar el cambio
 * conservamos la revisión editorial documentada.
 */
const fechaDeGit = (rutas) => {
  try {
    const salida = execFileSync(
      'git',
      ['log', '-1', '--format=%cs %P', '--', ...rutas],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    ).trim()
    return salida.match(/^(\d{4}-\d{2}-\d{2}) [a-f0-9]+/)?.[1] ?? ''
  } catch {
    return ''
  }
}

/**
 * Cambiar la plantilla o añadir publicidad no revisa el contenido didáctico.
 */
const FUENTES_DEL_SITIO = [
  'src/data/questions',
  'scripts/seo-content.mjs',
  'scripts/seo-readings.mjs',
  'scripts/seo-topics.mjs',
  'scripts/seo-topic-notes.mjs',
  'src/data/syllabus.ts',
]
const revisionGuias = '2027-01-02' // Rondas breves, calendario y muestras de la ampliación.
const fechaSitio = [fechaDeGit(FUENTES_DEL_SITIO), revisionBase, revisionGuias].filter(Boolean).sort().at(-1)

/** Un unico bloque con varios nodos, sin el @context suelto de cada uno. */
const grafo = (...nodos) => ({
  '@context': 'https://schema.org',
  '@graph': nodos.map((nodo) => {
    const copia = { ...nodo }
    delete copia['@context']
    return copia
  }),
})

const webPage = (name, path, iso) => ({
  '@type': 'WebPage',
  name,
  url: `${siteUrl}${path}`,
  inLanguage: 'es',
  ...(iso ? { dateModified: iso } : {}),
  isPartOf: { '@type': 'WebSite', name: 'Plaza TAI', url: siteUrl },
  // Quien responde del contenido, con el mismo nombre que figura en el aviso
  // legal. Un buscador y un revisor de publicidad pueden comprobar que existe.
  author: { '@type': 'Person', name: 'Luis Borrego Ruiz' },
  publisher: { '@type': 'Organization', name: 'Plaza TAI', url: siteUrl },
})
await mkdir(dist, { recursive: true })
const generated = []
const actions = {
  call: [
    ['Consultar el BOE', 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24839', 'button-primary'],
    ['Ver el programa por temas', './temario-tai.html', 'button-secondary'],
  ],
  test: [
    ...(banco.diagnostico?.length ? [['Probar 4 preguntas', '#preguntas', 'button-primary']] : []),
    ['Elegir entre 34 temas', '#temas', 'button-secondary'],
    ['Abrir el entrenador', './?vista=practica', 'button-secondary'],
  ],
  exam: [
    ['Ir al simulacro', './?vista=simulacro', 'button-primary'],
    ['Practicar por bloques', './?vista=practica', 'button-secondary'],
  ],
  syllabus: [
    ['Ver los 34 temas', '#programa', 'button-primary'],
    ['Probar los cuatro bloques', './test-oposiciones-tai.html#preguntas', 'button-secondary'],
  ],
  study: [
    ['Practicar ahora', './?vista=practica', 'button-primary'],
    ['Ver el temario', './temario-tai.html', 'button-secondary'],
  ],
}
const blockAction = (id) => [
  [`Practicar el bloque ${id}`, `./?bloque=${id}&vista=practica`, 'button-primary'],
  ['Practicar otro bloque', './?vista=practica', 'button-secondary'],
]
const actionButtons = (items) =>
  items
    .map(
      ([label, href, variant]) =>
        `<a class="button ${variant}" href="${href}">${escapeHtml(label)}</a>`,
    )
    .join('\n        ')
for (const page of [...intentPages, ...blockPages]) {
  const isBlock = page.path.startsWith('bloque-')
  const header = isBlock ? 'Bloque del temario' : 'Recurso'
  const key = isBlock
    ? 'block'
    : page.path.startsWith('convocatoria-')
      ? 'call'
    : page.path.startsWith('test-')
      ? 'test'
      : page.path.startsWith('simulacro-')
        ? 'exam'
        : page.path.startsWith('temario-')
          ? 'syllabus'
          : 'study'
  await writeFile(
    resolve(dist, page.path),
    renderPage({
      ...page,
      header,
      practiceHtml: key === 'test' ? renderTestStart() : '',
      h1: page.h1 ?? page.title.replace(' | ', ' · '),
      migas: renderMigas([['Inicio', './'], [page.title.split('|')[0].trim(), page.path]]),
      // El temario lleva el indice completo y cada bloque el suyo, para que las
      // paginas de tema reciban enlaces internos desde donde se las espera.
      rawHtml:
        page.path === 'temario-tai.html'
          ? `${page.rawHtml ?? ''}\n      <section class="site-card">\n        <h2 id="programa">Los 34 temas de TAI por bloque</h2>\n        <p>Abre el nombre del tema para consultar el resumen y el caso resuelto. La última columna indica el total de preguntas y permite empezar con cinco. Si necesitas distribuir el estudio, consulta el <a href="./guia-tai.html#plan">calendario de 16 semanas</a>.</p>\n        ${renderTopicIndex(banco)}\n      </section>`
          : isBlock
            ? `${renderBlockIntro(banco, page.blockId)}\n      ${page.rawHtml ?? ''}\n      <section class="site-card">\n        <h2>Los temas de este bloque</h2>\n        ${renderTopicIndex(banco, page.blockId)}\n      </section>`
            : page.rawHtml,
      actions: actionButtons(
        isBlock ? blockAction(page.blockId) : actions[key],
      ),
      jsonLd: grafo(
        breadcrumb(page.title.split('|')[0].trim(), page.path),
        webPage(page.title.split('|')[0].trim(), page.path, fechaSitio),
      ),
    }),
  )
  generated.push({ path: page.path, priority: '0.9', fecha: fechaSitio })
}
const topicLinks = (ids, root) => list(ids.map((id) => {
  const topic = topicSeo.find(([topicId]) => topicId === id)
  if (!topic) throw new Error(`El enlace interno no identifica un tema válido: ${id}`)
  return [topic[1], topic[3] + '.html']
}), root)

for (const scenario of banco.supuestos ?? []) {
  const page = casePages[scenario.id]
  const samples = page.sample.map((id) => {
    const q = scenario.preguntas.find((item) => item.id === id)
    if (!q) throw new Error(`Falta la pregunta ${id} en el supuesto ${scenario.id}`)
    return q
  })
  const documents = scenario.materials.map(({ title, body }) =>
    `<details class="site-document"><summary>${escapeHtml(title)}</summary>
       <pre tabindex="0" role="region" aria-label="${escapeHtml(title)}">${escapeHtml(body)}</pre>
     </details>`,
  ).join('\n')
  const practice = `./?vista=simulacro&supuesto=${scenario.id}`
  const caseName = `Bloques II + ${scenario.id}`
  const crumbs = [['Inicio', './'], ['Simulacro TAI', './simulacro-tai.html'], [caseName, page.path]]
  const html = renderPage({
    ...page,
    header: `${caseName} · Ejemplo resuelto · Ingreso libre`,
    pitch: false,
    migas: renderMigas(crumbs),
    actions: actionButtons([
      ['Ver los documentos', '#documentos', 'button-primary'],
      ['Ir a las preguntas', '#preguntas', 'button-secondary'],
    ]),
    rawHtml: `<section class="site-card" id="documentos">
        <h2>${escapeHtml(scenario.title)}</h2>
        <p>Abre los documentos que necesites. Los datos del caso son ficticios. El ejercicio de práctica completo incluye veinte preguntas de los dos bloques.</p>
        ${documents}
        <p class="site-cta"><a class="button button-primary" href="${practice}">Practicar las 20 preguntas</a></p>
      </section>
      ${renderSamples(samples, {
        title: 'Preguntas resueltas del supuesto',
        intro: 'Consulta los documentos, elige una respuesta y comprueba el motivo de cada descarte.',
      })}
      <section class="site-card">
        <h2>Qué repasar después del caso</h2>
        <ul>${topicLinks(page.topics, './temas/')}</ul>
        <p>En la pantalla de simulacro, elige «Estudiar el supuesto» para resolverlo a tu ritmo o «Comenzar simulacro» para practicar ambas partes en 120 minutos.</p>
        <p class="site-cta"><a class="button button-primary" href="${practice}">Abrir el caso de los bloques II + ${scenario.id}</a>
        <a class="button button-secondary" href="./calculadora-nota-tai.html">Calcular mis netas</a></p>
      </section>`,
    jsonLd: grafo(
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, path], i) => ({
          '@type': 'ListItem', position: i + 1, name, item: new URL(path, siteUrl).href,
        })),
      },
      webPage(page.h1, page.path, fechaSitio),
    ),
  })
  await writeFile(resolve(dist, page.path), html)
  generated.push({ path: page.path, priority: '0.8', fecha: fechaSitio })
}
await mkdir(resolve(dist, 'temas'), { recursive: true })
for (const [id, title, focus, slug] of topicSeo) {
  const path = `temas/${slug}.html`
  const { muestras, total, lecturas } = banco.temas?.[id] ?? {}
  const block = blockMeta.find((_, index) => id.startsWith(`B${index + 1}`)) ?? blockMeta[0]
  const nota = topicNotes[id]
  if (!nota) {
    throw new Error(
      `El tema ${id} no tiene nota de estudio. Sin ella la pagina solo repetiria la plantilla, que es el contenido de poco valor que hay que evitar.`,
    )
  }
  const [detail, ...connections] = topicPractice[id]
  const description = `Test TAI gratis. ${detail} ${total ? `${total} preguntas explicadas.` : 'Respuestas explicadas.'}`
  const sections = [['Lo que se pregunta', nota.paragraphs]]
  const fuentes = lecturas?.length ? `<section class="site-card site-readings">
        <h2>Fuentes para ampliar el tema</h2>
        <ul>${lecturas.map(({ titulo, url, referencia }) =>
          `<li><a href="${escapeHtml(url)}" rel="noreferrer">${escapeHtml(titulo)}</a> · ${escapeHtml(referencia)}</li>`,
        ).join('\n          ')}</ul>
      </section>` : ''
  // El bloque sale del prefijo del identificador: B1 es el bloque I.
  const numeroBloque = { B1: 'I', B2: 'II', B3: 'III', B4: 'IV' }[
    id.slice(0, 2)
  ]
  const paginaBloque = blockPages.find(
    (item) => item.blockId === numeroBloque,
  )
  const enBloque = topicSeo.filter(([otroId]) =>
    otroId.startsWith(id.slice(0, 2)),
  )
  const posicion = enBloque.findIndex(([otroId]) => otroId === id)
  const anterior = enBloque[posicion - 1]
  const siguiente = enBloque[posicion + 1]
  await writeFile(
    resolve(dist, path),
    renderPage({
      path,
      title: `Test TAI · ${title}`,
      h1: `Test TAI de ${title}`,
      description,
      intro: nota.lead,
      practiceHtml: renderWorkedExample(nota.example),
      sections,
      header: `${block[0]} · Tema ${Number(id.slice(-2))} · Convocatoria 2026`,
      depth: 1,
      migas: renderMigas([
        ['Inicio', '../'],
        ['Temario', '../temario-tai.html'],
        [`Bloque ${numeroBloque}`, `../${paginaBloque?.path ?? 'temario-tai.html'}`],
        [title, path],
      ]),
      actions: actionButtons([
        [total ? `Practicar las ${total} preguntas` : 'Practicar el tema', `../?tema=${encodeURIComponent(id)}&vista=practica`, 'button-primary'],
        ...(muestras ? [[`Probar ${muestras.length} preguntas aquí`, '#preguntas', 'button-secondary']] : []),
        ['Ver los 34 temas', '../temario-tai.html', 'button-secondary'],
      ]),
      keywords: [focus, 'temario TAI', 'preguntas TAI'],
      rawHtml:
        (muestras ? renderSamples(muestras, {
          title: 'Test TAI resuelto paso a paso',
          intro: `Estas preguntas son de elaboración propia. El test completo del tema incluye ${total ?? muestras.length} preguntas con las cuatro alternativas explicadas.`,
        }) : '') +
        fuentes +
        `<section class="site-card">
          <h2>Continúa practicando</h2>
          <p class="site-cta"><a class="button button-primary" href="../?tema=${id}&amp;vista=practica&amp;cantidad=5">Practicar 5 preguntas</a>
          <a class="button button-secondary" href="../?tema=${id}&amp;vista=practica">Hacer el test completo de ${escapeHtml(title)}</a></p>
          <h3>Temas relacionados</h3>
          <ul>${topicLinks(connections, './')}</ul>
        </section>` +
        renderPager(anterior, siguiente),
      image: {
        file: 'practica-tai-explicacion-opciones.png',
        alt: 'Ejemplo de corrección de un test en Plaza TAI con las cuatro alternativas explicadas',
        caption: 'Así puedes revisar la explicación de cada alternativa al corregir un test.',
      },
      pitch: false,
      jsonLd: grafo(
        breadcrumbDeTema(
          `${title} (${id})`,
          path,
          numeroBloque,
          paginaBloque?.path ?? 'temario-tai.html',
        ),
        webPage(`${title} (${id})`, path, fechaSitio),
      ),
    }),
  )
  generated.push({ path, priority: '0.7', fecha: fechaSitio })
}
const hubLinks = [
  ['Calculadora de nota TAI', 'calculadora-nota-tai.html'],
  ['Supuesto de desarrollo', casePages.III.path],
  ['Supuesto de sistemas', casePages.IV.path],
  ...intentPages.map((page) => [page.title.split('|')[0].trim(), page.path]),
  ...blockPages.map((page) => [page.title.split('|')[0].trim(), page.path]),
]
const hubHtml = `<nav id="seo-hub" aria-label="Recursos del temario TAI">
        <h2>Recursos del temario</h2>
        <ul>
          ${list(hubLinks)}
        </ul>
      </nav>
      `
const hubTargets = ['', ...staticPages.slice(1).map((page) => page.path)]
for (const target of hubTargets) {
  const path = resolve(dist, target || 'index.html')
  const html = await readIfExists(path)
  if (!html || html.includes('id="seo-hub"') || !html.includes('</main>')) continue
  await writeFile(path, html.replace('</main>', `${hubHtml}    </main>`))
}
/**
 * La fecha del sitemap tiene que ser la de cada pagina, no la del despliegue.
 * Si no conocemos la fecha de una página, omitimos el campo opcional.
 */
const fechaDeEstatica = ({ path, revisada }) =>
  [fechaDeGit([`public/${path}`]), revisada].filter(Boolean).sort().at(-1)
// La portada transmite el número de preguntas y la edición del banco. Su
// fecha se comparte con WebApplication, incluso si se compila sin .git.
const portada = await readIfExists(resolve(dist, 'index.html'))
const fechaDeCasa = [
  fechaDeGit(['index.html']),
  '2027-01-02', // Última revisión de la portada pública.
  revisionBase,
  revisionDePortada(portada),
].filter(Boolean).sort().at(-1)
if (portada && fechaDeCasa) {
  const updated = portada.replace(/("dateModified"\s*:\s*")\d{4}-\d{2}-\d{2}"/, `$1${fechaDeCasa}"`)
  if (updated !== portada) await writeFile(resolve(dist, 'index.html'), updated)
}
const paginasEstaticas = staticPages.map((page) => ({
  ...page,
  fecha: page.path ? fechaDeEstatica(page) : fechaDeCasa,
}))
const pages = [...paginasEstaticas, ...generated]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${siteUrl}${page.path}</loc>${page.fecha ? `\n    <lastmod>${page.fecha}</lastmod>` : ''}
    <changefreq>weekly</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`
await writeFile(
  resolve(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
)
await writeFile(resolve(dist, 'sitemap.xml'), sitemap)
for (const page of paginasEstaticas.slice(1)) {
  const path = resolve(dist, page.path)
  const original = await readIfExists(path)
  if (!original) continue
  let html = original.replaceAll(defaultSiteUrl, siteUrl)
  // Las paginas escritas a mano no traen imagen para compartir, y algunas ni
  // og:title. Se completa solo lo que falta, sin duplicar lo que ya existe.
  const yaTiene = (clave) => html.includes(`"${clave}"`)
  const tituloPagina =
    html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim() ?? 'Plaza TAI'
  const descripcionPagina =
    html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? ''
  const sociales = []
  if (!yaTiene('og:type'))
    sociales.push('<meta property="og:type" content="website" />')
  if (!yaTiene('og:site_name'))
    sociales.push('<meta property="og:site_name" content="Plaza TAI" />')
  if (!yaTiene('og:locale'))
    sociales.push('<meta property="og:locale" content="es_ES" />')
  if (!yaTiene('og:title'))
    sociales.push(
      `<meta property="og:title" content="${escapeHtml(tituloPagina)}" />`,
    )
  if (!yaTiene('og:description') && descripcionPagina)
    sociales.push(
      `<meta property="og:description" content="${escapeHtml(descripcionPagina)}" />`,
    )
  if (!yaTiene('og:url'))
    sociales.push(
      `<meta property="og:url" content="${siteUrl}${page.path}" />`,
    )
  if (!yaTiene('og:image')) {
    sociales.push(
      `<meta property="og:image" content="${siteUrl}og-plaza-tai.png" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Plaza TAI, entrenador de oposiciones TAI: practica con la explicación de cada opción descartada" />',
    )
  }
  if (!yaTiene('twitter:card'))
    sociales.push(
      '<meta name="twitter:card" content="summary_large_image" />',
    )
  if (sociales.length) {
    html = html.replace(
      '</head>',
      `  ${sociales.join('\n    ')}\n  </head>`,
    )
  }
  if (adsenseSnippet && !html.includes('adsbygoogle.js')) {
    html = html.replace('</head>', `  ${adsenseSnippet}\n  </head>`)
  }
  // Estas paginas se escriben a mano y no pasan por la plantilla, asi que la
  // fecha de revision y su marcado se anaden aqui. Solo si la pagina no lo
  // trae ya, para que reejecutar el generador sea idempotente.
  // Cada pagina escrita a mano lleva la fecha de su propio fichero, que es
  // cuando se reviso su texto.
  const fechaPagina = page.fecha
  if (!html.includes('site-updated') && fechaPagina) {
    html = html.replace(
      '</main>',
      `  ${renderUpdated(fechaPagina)}\n    </main>`,
    )
  }
  if (!html.includes('"WebPage"')) {
    // El nombre se toma del propio título de la página.
    const titulo =
      html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim() ?? page.path
    const nodo = JSON.stringify(grafo(webPage(titulo, page.path, fechaPagina)))
    html = html.replace(
      '</head>',
      `  <script type="application/ld+json">${nodo}</script>\n  </head>`,
    )
  }
  await writeFile(path, withStudyAd(html, page.path, siteUrl, adsenseClient))
}
// Usamos la misma lista de guías que para el futuro banner. Las páginas de
// herramientas admiten respuestas válidas, pero no suman vistas de estudio.
for (const { path } of pages) {
  const file = resolve(dist, path || 'index.html')
  const source = await readIfExists(file)
  if (!source || source.includes('data-guia=')) continue
  const guide = guides.has(path) ? path : ''
  const root = path.includes('/') ? '../' : './'
  let html = source.replace('</head>', `  <link rel="stylesheet" href="${root}medicion.css" />
    <script type="module" src="${root}medicion.js" data-guia="${guide}"></script>
  </head>`)
  if (guide || html.includes('site-questions"')) {
    const marker = html.includes('site-questions"') ? /<section[^>]*class="[^"]*site-questions"[^>]*>/ : /<\/h1>/
    html = html.replace(marker, tag => tag.startsWith('<section')
      ? '<div data-medicion="opcional"></div>\n' + tag
      : tag + '\n<div data-medicion="opcional"></div>')
  }
  await writeFile(file, html)
}
if (samplesJson !== null) await unlink(samplesPath)
console.log(`SEO: ${pages.length} URLs en el sitemap (${generated.length} generadas)`)
