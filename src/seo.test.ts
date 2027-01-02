import { describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { blockPages, intentPages } from '../scripts/seo-content.mjs'
import { topicNotes } from '../scripts/seo-topic-notes.mjs'
import { topicReadings } from '../scripts/seo-readings.mjs'
import { topicSeo } from '../scripts/seo-topics.mjs'
import { theoryQuestions } from './data/questions'
import { topics, examRules } from './data/syllabus'
import { REVIEW_INTERVALS } from './lib/statistics'
import {
  MINIGAME_LABELS,
  getMinigameQuestionCount,
} from './lib/minigames'

const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
]

function read(relativePath: string) {
  return readFileSync(resolve(process.cwd(), relativePath), 'utf8')
}

const staticContentPages = [
  'calculadora-nota-tai.html',
  'guia-tai.html',
  'minijuegos-tai.html',
  'preguntas-frecuentes-tai.html',
  'sobre-el-proyecto.html',
  'aviso-legal.html',
  'privacidad.html',
  'cookies.html',
]

describe('SEO metadata', () => {
  it('ofrece dos lecturas complementarias por tema con referencias del propio banco', () => {
    expect(Object.keys(topicReadings).sort()).toEqual(topics.map((topic) => topic.id).sort())
    for (const { id } of topics) {
      const readings = topicReadings[id]
      expect(readings).toHaveLength(2)
      const urls = readings.map(([questionId, title]) => {
        const q = theoryQuestions.find((item) => item.id === questionId)
        expect(q?.topicId).toBe(id)
        expect(title.trim().length).toBeGreaterThan(8)
        expect(q?.legalReference).toBeTruthy()
        expect(q?.sourceUrl).toMatch(/^https:\/\//)
        return q?.sourceUrl
      })
      expect(new Set(urls).size, id).toBe(2)
    }
  })

  it('usa la dirección configurada en Vite para todas las guías y el sitemap', () => {
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-base-'))
    const siteUrl = 'https://estudio.example.test/oposiciones/tai/'
    writeFileSync(resolve(outDir, 'seo-muestras.json'), JSON.stringify({ siteUrl, temas: {} }))
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SEO_OUT_DIR: outDir, SITE_URL: 'https://fallback.example.test/' },
      stdio: 'pipe',
    })
    expect(readFileSync(resolve(outDir, 'sitemap.xml'), 'utf8')).toContain(`<loc>${siteUrl}</loc>`)
    for (const [, , , slug] of topicSeo) {
      const file = 'temas/' + slug + '.html'
      const html = readFileSync(resolve(outDir, file), 'utf8')
      expect(html).toContain(`rel="canonical" href="${siteUrl}${file}"`)
      expect(html).toContain(`og:url" content="${siteUrl}${file}"`)
    }
    expect(read('.env.example')).toContain('SITE_URL=https://www.oposiciones-tai.app/')
  })

  it('no anuncia un tamano de banco que ya no es el real', () => {
    // Los recuentos estaban escritos a mano en cuatro sitios y se quedaron en
    // 264 mientras el banco crecia. Un numero viejo en la descripcion que ve
    // Google es una promesa incumplida, y no habia nada que lo detectara.
    const real = theoryQuestions.length
    // Estas si afirman el tamano del banco, asi que deben decir el real.
    const loAfirman = [
      'index.html',
      'scripts/seo-content.mjs',
      'public/preguntas-frecuentes-tai.html',
    ]
    // Esta puede no mencionarlo, pero si algun dia lo menciona no debe mentir.
    const loVigilamos = [...loAfirman, 'public/guia-tai.html']
    for (const fuente of loVigilamos) {
      const html = read(fuente)
      // Distinguir las preguntas puntuables del ejercicio y el total del banco.
      const numeros = [...html.matchAll(/(?<!de )\b(\d{3,4}) preguntas(?! puntuables)/g)].map(
        (m) => Number(m[1]),
      )
      for (const numero of numeros) {
        expect(numero, `${fuente} anuncia ${numero} preguntas y hay ${real}`).toBe(real)
      }
    }
    for (const fuente of loAfirman) {
      expect(read(fuente), `${fuente} no menciona el tamano del banco`).toContain(
        `${real} preguntas`,
      )
    }
  })

  it('incluye el distintivo de CodeHype en el HTML que se descarga', () => {
    // El distintivo es la contrapartida de un backlink, y la verificacion se
    // hace contra la pagina raiz. Si viviera solo en el pie de React, un
    // comprobador que no ejecute JavaScript no lo encontraria, asi que ademas
    // tiene que estar en el HTML estatico.
    const html = read('index.html')
    expect(html).toContain('https://codehype.ai/product/plaza-tai?utm_source=codehype_badge')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).toContain('badges/plaza-tai.svg')
    const shell = read('src/components/AppShell.tsx')
    expect(shell).toContain('codehype.ai/product/plaza-tai')
    const generador = read('scripts/generate-seo.mjs')
    expect(generador).toContain('codehype.ai/product/plaza-tai')
  })

  it('muestra una sola insignia local de Twelve Tools con y sin JavaScript', () => {
    for (const archivo of ['index.html', 'src/components/AppShell.tsx']) {
      const pagina = read(archivo)
      expect(pagina.match(/href="https:\/\/twelve\.tools\/"/g)).toHaveLength(1)
      expect(pagina).toContain('src="/twelve-tools.svg"')
      expect(pagina).toContain('alt="Directorio Twelve Tools"')
    }
    expect(read('public/twelve-tools.svg')).toContain('<title>Directorio Twelve Tools</title>')
  })

  it('includes Spanish metadata, social tags and structured data', () => {
    const html = read('index.html')
    expect(html).toContain('lang="es"')
    expect(html).toContain('Oposiciones TAI 2026 | Test gratis y simulacros · Plaza TAI')
    expect(html).toContain('name="description"')
    expect(html).toContain('rel="canonical"')
    expect(html).toContain('property="og:title"')
    expect(html).toContain('name="twitter:card"')
    expect(html).toContain('application/ld+json')
    expect(html).toContain('34 temas')
    expect(html).toContain('boot-screen')
    expect(html).toContain("classList.add('js')")
  })

  it('includes installable offline metadata and static content pages', () => {
    const html = read('index.html')
    const manifest = read('public/manifest.webmanifest')
    const serviceWorker = read('public/sw.js')
    expect(html).toContain('rel="manifest"')
    expect(manifest).toContain('"display": "standalone"')
    expect(serviceWorker).toContain("addEventListener('fetch'")
    const siteCss = read('public/site.css')
    expect(siteCss).toContain('--purple:')
    expect(siteCss).toContain('.site-card')
  for (const page of staticContentPages) {
    const content = read(`public/${page}`)
    expect(content).toContain('<h1>')
    expect(content).toContain('rel="canonical"')
    expect(content).toContain('href="./site.css"')
    expect(content).toContain('class="site-main"')
    // Un indice interno que apunte a una seccion que ya no existe manda al
    // lector a la misma pagina sin moverse, y no lo detecta nada mas.
    for (const [, ancla] of content.matchAll(/href="#([^"]+)"/g)) {
      expect(content, `${page}: el enlace #${ancla} no tiene destino`).toContain(
        `id="${ancla}"`,
      )
    }
  }
  })

  it('declares no personal data in the legal pages', () => {
    const privacidad = read('public/privacidad.html')
    const cookies = read('public/cookies.html')
    expect(privacidad).toContain('localStorage')
    expect(privacidad).toContain('sin servidor de cuentas')
    expect(cookies).toContain('localStorage')
    for (const html of [cookies, privacidad]) {
      expect(html).toContain('TCF de IAB Europe')
      expect(html).toContain('«No consentir»')
      expect(html).toContain('Configuración de privacidad y cookies')
      expect(html).toContain('anuncios limitados')
      expect(html).not.toContain('\uFFFD')
    }
  })

  it('publishes a real contact address in both legal pages', () => {
    for (const page of ['public/privacidad.html', 'public/cookies.html']) {
      const html = read(page)
      expect(html).not.toMatch(/REEMPLAZAR|PLACEHOLDER|TODO:/)
      expect(html).toMatch(/mailto:[^\s"']+@[^"\s']+/)
    }
  })

  it('covers the four blocks and the 34 syllabus topics with unique slugs', () => {
    expect(blockPages).toHaveLength(4)
    expect(intentPages.map((page) => page.path)).toEqual(expect.arrayContaining([
      'test-oposiciones-tai.html', 'temario-tai.html', 'simulacro-tai.html',
      'como-estudiar-tai.html', 'convocatoria-tai-2026.html',
    ]))
    expect(topicSeo).toHaveLength(34)
    const ids = topicSeo.map(([id]) => id)
    const slugs = topicSeo.map(([, , , slug]) => slug)
    expect(new Set(ids).size).toBe(34)
    expect(new Set(slugs).size).toBe(34)
    for (const [id, title, focus, slug] of topicSeo) {
      expect(id).toMatch(/^B[1-4]-T\d{2}$/)
      expect(title.length).toBeGreaterThan(10)
      expect(focus.length).toBeGreaterThan(15)
      expect(slug).toMatch(/^[a-z0-9-]+$/)
    }
    const blocks = new Set(topicSeo.map(([id]) => id.slice(0, 2)))
    expect([...blocks].sort()).toEqual(['B1', 'B2', 'B3', 'B4'])
  })

  it('serves ads.txt at the root for AdSense', () => {
    const ads = read('public/ads.txt')
    expect(ads).toContain('google.com, pub-9757010029304189, DIRECT')
    expect(ads.trim().split('\n')).toHaveLength(1)
  })

  it('explica el uso de AdSense y enlaza las opciones de privacidad', () => {
    const html = read('public/privacidad.html')
    expect(html).toContain('Google AdSense')
    expect(html).toContain('https://policies.google.com/privacy')
    expect(html).toContain('https://adssettings.google.com/')
    expect(html).toContain('https://www.aboutads.info/choices/')
    expect(html).toContain('Espacio Económico Europeo')
    expect(html).toContain('localStorage')
  })

  it('explains the third-party cookies in the cookie policy', () => {
    const html = read('public/cookies.html')
    expect(html).toContain('DoubleClick')
    expect(html).toContain(
      'https://policies.google.com/technologies/cookies',
    )
  })

  it('links the legal pages from the app and the static shell', () => {
    expect(read('index.html')).toContain('./privacidad.html')
    expect(read('index.html')).toContain('./cookies.html')
    const shell = read('src/components/AppShell.tsx')
    expect(shell).toContain('href="./privacidad.html"')
    expect(shell).toContain('href="./cookies.html"')
  })

  it('ships an AdSense logo in a raster format', () => {
    const logo = readFileSync(resolve(process.cwd(), 'public/logo-adsense.png'))
    expect(logo.byteLength).toBeGreaterThan(1000)
    expect(logo.subarray(1, 4).toString('ascii')).toBe('PNG')
  })

  it('evita cargar la biblioteca de publicidad en los sitios de prueba incluso con editor', () => {
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-ads-'))
    const siteUrl = 'https://www.example.test/'
    const client = 'ca-pub-9757010029304189'
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SITE_URL: siteUrl, SEO_OUT_DIR: outDir, VITE_ADSENSE_CLIENT: '' },
      stdio: 'pipe',
    })
    const withoutClient = readFileSync(
      resolve(outDir, 'temario-tai.html'),
      'utf8',
    )
    expect(withoutClient).not.toContain('adsbygoogle.js')
    expect(withoutClient).not.toContain('data-ad-slot')

    writeFileSync(
      resolve(outDir, 'guia-tai.html'),
      '<html lang="es"><head></head><body><main>x</main></body></html>',
    )
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: {
        ...process.env,
        SITE_URL: siteUrl,
        SEO_OUT_DIR: outDir,
        VITE_ADSENSE_CLIENT: client,
      },
      stdio: 'pipe',
    })
    const generated = readFileSync(
      resolve(outDir, 'temario-tai.html'),
      'utf8',
    )
    const staticPage = readFileSync(resolve(outDir, 'guia-tai.html'), 'utf8')
    for (const html of [generated, staticPage]) {
      expect(html).not.toContain('adsbygoogle.js')
      expect(html).not.toContain('data-ad-slot')
    }
  })

  it('reserva un único banner al pie de las guías y deja el examen sin publicidad', () => {
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-display-'))
    const source = resolve(process.cwd(), 'scripts/generate-seo.mjs')
    const page = (file: string) => readFileSync(resolve(outDir, file), 'utf8')
    const build = (client: string, views = '', approval = '') => execFileSync('node', [source], {
      cwd: outDir,
      env: { ...process.env, SITE_URL: 'https://www.oposiciones-tai.app/', SEO_OUT_DIR: outDir,
        VITE_ADSENSE_CLIENT: client, TAI_STUDY_ADS: approval, TAI_STUDY_VIEWS_30D: views },
      stdio: 'pipe',
    })
    build('ca-pub-1234567890123456', '25000', 'approved')
    expect(page('temario-tai.html')).not.toContain('data-ad-slot')
    for (const name of staticContentPages) writeFileSync(resolve(outDir, name), read('public/' + name))
    const client = 'ca-pub-9757010029304189'
    build(client)
    expect(page('temario-tai.html')).not.toContain('adsbygoogle.js')
    expect(page('temario-tai.html')).not.toContain('data-ad-slot')
    build(client, '25000')
    expect(page('guia-tai.html')).not.toContain('data-ad-slot')
    build(client, '24999', 'approved')
    expect(page('guia-tai.html')).not.toContain('adsbygoogle.js')
    expect(page('guia-tai.html')).not.toContain('data-ad-slot')
    build(client, '25000', 'approved')
    build(client, '25000', 'approved')
    for (const name of ['guia-tai.html', 'preguntas-frecuentes-tai.html', 'temario-tai.html',
      'temas/corona-constitucion-tai.html', 'bloque-4-sistemas-comunicaciones.html']) {
      const html = page(name)
      expect(html.match(/adsbygoogle\.js/g), name).toHaveLength(1)
      expect(html.indexOf('adsbygoogle.js')).toBeLessThan(html.indexOf('</head>'))
      expect(html).toContain('crossorigin="anonymous"')
      expect(html.match(/data-ad-slot="9619320082"/g), name).toHaveLength(1)
      expect(html.match(/\.push\(\{\}\)/g), name).toHaveLength(1)
      expect(html.indexOf('data-ad-slot'), name).toBeGreaterThan(html.indexOf('</main>'))
      expect(html).toContain('data-ad-client="' + client + '"')
      expect(html).toContain("location.origin === 'https://www.oposiciones-tai.app'")
    }
    for (const name of ['simulacro-tai.html', 'test-oposiciones-tai.html', 'minijuegos-tai.html',
      'calculadora-nota-tai.html', 'aviso-legal.html', 'privacidad.html', 'cookies.html', 'sobre-el-proyecto.html']) {
      expect(page(name), name).not.toContain('data-ad-slot')
      expect(page(name), name).not.toContain('window.adsbygoogle')
      expect(page(name), name).not.toContain('adsbygoogle.js')
    }
    expect(read('src/pages/DashboardPage.tsx')).not.toMatch(/AdSlot|VITE_ADSENSE_SLOT|data-ad-slot/)
    expect(page('privacidad.html')).toContain('"dateModified":"2027-01-02"')
    expect(page('guia-tai.html')).toContain('"dateModified":"2027-01-02"')
    expect(page('sitemap.xml')).toContain('cookies.html</loc>\n    <lastmod>2027-01-02</lastmod>')
    build(client, '25000.1', 'approved')
    expect(page('guia-tai.html')).not.toContain('adsbygoogle.js')
    expect(page('guia-tai.html')).not.toContain('data-ad-slot')
    expect(page('guia-tai.html')).not.toContain('window.adsbygoogle')
  })

  it('mantiene un banner horizontal que cabe en móvil, tableta y escritorio', () => {
    const styles = document.createElement('style')
    styles.textContent = read('public/site.css')
    document.head.append(styles)
    try {
      const rules = Array.from(styles.sheet!.cssRules)
      const banner = (list: CSSRule[]) => list.find((rule) =>
        'selectorText' in rule && rule.selectorText === '.study-banner') as CSSStyleRule | undefined
      const base = banner(rules)!.style
      const overrides = rules.filter((r): r is CSSMediaRule => 'media' in r)
        .map((r) => [r.media.mediaText, banner(Array.from(r.cssRules))?.style] as const)
        .filter((entry) => entry[1] !== undefined)
      for (const [width, w, h] of [[320, 0, 0], [339, 0, 0], [340, 320, 50], [390, 320, 50],
        [499, 320, 50], [500, 468, 60], [768, 468, 60], [799, 468, 60], [800, 728, 90], [1440, 728, 90]]) {
        const values = { width: base.width, height: base.height, display: base.display }
        for (const [query, style] of overrides) {
          const match = query.match(/\((min|max)-width:\s*(\d+)px\)/)
          if (!match || !style || (match[1] === 'min' ? width < Number(match[2]) : width > Number(match[2]))) continue
          for (const key of ['width', 'height', 'display'] as const) {
            if (style[key]) values[key] = style[key]
          }
        }
        expect(values.display === 'none' ? [0, 0] : [parseInt(values.width), parseInt(values.height)],
          'Ancho de pantalla ' + width).toEqual([w, h])
        expect(w).toBeLessThan(width)
      }
      expect(overrides.some(([q, s]) => q.includes('print') && s?.display === 'none')).toBe(true)
    } finally {
      styles.remove()
    }
  })

  it('generates a sitemap, robots and indexable pages aligned with SITE_URL', () => {
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-'))
    const siteUrl = 'https://www.example.test/'
    writeFileSync(
      resolve(outDir, 'guia-tai.html'),
      '<html lang="es"><body><main><h1>Guía</h1></main></body></html>',
    )
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SITE_URL: siteUrl, SEO_OUT_DIR: outDir },
      stdio: 'pipe',
    })

    const robots = readFileSync(resolve(outDir, 'robots.txt'), 'utf8')
    expect(robots).toContain('Allow: /')
    expect(robots).toContain('Sitemap: https://www.example.test/sitemap.xml')

    const sitemap = readFileSync(resolve(outDir, 'sitemap.xml'), 'utf8')
    const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (m) => m[1],
    )
    expect(new Set(locations).size).toBe(locations.length)
    for (const location of locations) {
      expect(location.startsWith(siteUrl)).toBe(true)
    }
    for (const page of [
      ...staticContentPages,
      ...intentPages.map((p) => p.path),
      ...blockPages.map((p) => p.path),
    ]) {
      expect(locations).toContain(`${siteUrl}${page}`)
    }
    for (const [, , , slug] of topicSeo) {
      expect(locations).toContain(`${siteUrl}temas/${slug}.html`)
    }

    const topicFiles = readdirSync(resolve(outDir, 'temas'))
    expect(topicFiles).toHaveLength(34)

    const sample = readFileSync(
      resolve(outDir, `temas/${topicSeo[0][3]}.html`),
      'utf8',
    )
    expect(sample).toContain(
      `rel="canonical" href="${siteUrl}temas/${topicSeo[0][3]}.html"`,
    )
    expect(sample).toContain(topicSeo[0][1])
    expect(sample).toContain('application/ld+json')
    expect(sample).toContain('lang="es"')
    expect(sample).toContain('href="../site.css"')
    expect(sample).toContain('../?tema=B1-T01&vista=practica')
    expect(sample).toContain('href="../temario-tai.html"')

    const blockPage = readFileSync(
      resolve(outDir, 'bloque-3-desarrollo-sistemas.html'),
      'utf8',
    )
    expect(blockPage).toContain('href="./?bloque=III&vista=practica"')
    expect(blockPage).toContain('href="./site.css"')

    const hub = readFileSync(resolve(outDir, 'guia-tai.html'), 'utf8')
    expect(hub).toContain('id="seo-hub"')
    expect(hub).toContain('bloque-4-sistemas-comunicaciones.html')
    expect(hub).toContain('test-oposiciones-tai.html')

    const generated = readFileSync(resolve(outDir, 'temario-tai.html'), 'utf8')
    expect(generated).toContain(
      'bloque-1-organizacion-administracion-electronica.html',
    )
    expect(generated).toContain('como-estudiar-tai.html')
  })

  it('la fecha visible coincide con la declarada en el marcado', () => {
    // Google pide que el marcado describa lo que el lector ve, y dateModified
    // es una senal de frescura: declarar una fecha que no aparece en la pagina
    // seria marcado enganoso.
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-fecha-'))
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SEO_OUT_DIR: outDir },
      stdio: 'pipe',
    })

    const paginas = [
      'test-oposiciones-tai.html',
      'temario-tai.html',
      'simulacro-tai.html',
      'como-estudiar-tai.html',
      'temas/corona-constitucion-tai.html',
      'bloque-4-sistemas-comunicaciones.html',
    ]

    for (const pagina of paginas) {
      const html = readFileSync(resolve(outDir, pagina), 'utf8')
      const visible = html.match(/Actualizado el (\d{1,2}) de (\w+) de (\d{4})/)
      const declarada = html.match(/"dateModified":\s*"(\d{4})-(\d{2})-(\d{2})"/)

      expect(visible, `${pagina} no muestra la fecha`).not.toBeNull()
      expect(declarada, `${pagina} no declara dateModified`).not.toBeNull()
      expect(
        Number(visible![3]),
        `${pagina}: el año visible no coincide con el declarado`,
      ).toBe(Number(declarada![1]))
      expect(
        MESES.indexOf(visible![2]!) + 1,
        `${pagina}: el mes visible no coincide con el declarado`,
      ).toBe(Number(declarada![2]))
      expect(
        Number(visible![1]),
        `${pagina}: el día visible no coincide con el declarado`,
      ).toBe(Number(declarada![3]))
    }

    // El sitemap no puede decir una fecha distinta de la que declara la pagina:
    // antes ponia la del despliegue a las 49 URLs, asi que cambiaba a diario
    // aunque el texto no se tocara, y el buscador aprende a ignorarla.
    const sitemap = readFileSync(resolve(outDir, 'sitemap.xml'), 'utf8')
    const fechas = new Map(
      [...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(
        (m) => [m[1], m[2]],
      ),
    )
    for (const pagina of paginas) {
      const html = readFileSync(resolve(outDir, pagina), 'utf8')
      const declarada = html.match(/"dateModified":\s*"(\d{4}-\d{2}-\d{2})"/)![1]
      const enSitemap = [...fechas].find(([loc]) => loc.endsWith(pagina))?.[1]
      expect(enSitemap, `${pagina} no aparece en el sitemap`).toBe(declarada)
    }
    for (const [, fecha] of fechas) {
      expect(fecha).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('no queda ninguna URL del despliegue antiguo en el marcado', () => {
    // GitHub Pages publicaba una copia entera del sitio con canonical a si
    // misma: dos versiones completas compitiendo. La URL vieja no puede volver
    // ni en la portada ni como valor por defecto de los guiones que la generan.
    const casa = read('index.html')
    expect(casa).not.toContain('yefoi.github.io')
    expect(casa).toContain('og-plaza-tai.png')
    expect(casa).not.toContain('og-image.svg')
    expect(read('vite.config.ts')).not.toContain('yefoi.github.io')
    expect(read('scripts/generate-seo.mjs')).not.toContain('yefoi.github.io')
  })

  it('todas las páginas declaran un favicon que Google admite', () => {
    // Google Search no admite SVG como favicon: admite BMP, GIF, ICO, PNG,
    // JPEG, PPM y TIFF. El sitio declaraba solo un SVG, asi que el buscador no
    // tenia ningun icono que usar. Con las paginas generadas pasaba ademas que
    // no declaraban ninguno.
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-favicon-'))
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SEO_OUT_DIR: outDir },
      stdio: 'pipe',
    })

    const aMano = [
      'index.html',
      'public/guia-tai.html',
      'public/minijuegos-tai.html',
      'public/preguntas-frecuentes-tai.html',
      'public/privacidad.html',
      'public/cookies.html',
    ].map((ruta) => [ruta, readFileSync(resolve(process.cwd(), ruta), 'utf8')] as const)

    const generadas = readdirSync(outDir, { recursive: true })
      .filter((f) => String(f).endsWith('.html'))
      .slice(0, 5)
      .map((f) => [
        String(f),
        readFileSync(resolve(outDir, String(f)), 'utf8'),
      ] as const)

    for (const [nombre, html] of [...aMano, ...generadas]) {
      expect(html, `${nombre} no declara favicon PNG`).toMatch(
        /rel="icon"[^>]*type="image\/png"/,
      )
    }
  })

  it('la página de minijuegos describe todos los que existen', () => {
    // Se anadio Descarte a la aplicacion y la pagina siguio hablando de tres
    // durante semanas. Ahora la lista de nombres sale del propio modulo.
    const pagina = readFileSync(
      resolve(process.cwd(), 'public/minijuegos-tai.html'),
      'utf8',
    )
    const filas = new Map(
      [...pagina.matchAll(/<tr>\s*<td>([^<]+)<\/td>\s*<td>(\d+)/g)].map((m) => [
        m[1]!.trim(),
        Number(m[2]),
      ]),
    )

    expect(filas.size).toBe(Object.keys(MINIGAME_LABELS).length)
    for (const [tipo, etiqueta] of Object.entries(MINIGAME_LABELS)) {
      expect(filas.has(etiqueta), `la página no describe ${etiqueta}`).toBe(true)
      expect(
        filas.get(etiqueta),
        `preguntas anunciadas para ${etiqueta}`,
      ).toBe(getMinigameQuestionCount(tipo as keyof typeof MINIGAME_LABELS))
    }
  })

  it('el marcado de la FAQ coincide con las preguntas visibles', () => {
    // Google exige que el marcado FAQPage describa contenido que el lector ve.
    // Si se anade una pregunta a la pagina y no al JSON, o al reves, esto falla.
    const faq = readFileSync(
      resolve(process.cwd(), 'public/preguntas-frecuentes-tai.html'),
      'utf8',
    )
    const visibles = [
      ...faq.matchAll(/<summary[^>]*>([^<]+)<\/summary>/g),
    ].map((m) => m[1]!.trim())
    const marcado = [...faq.matchAll(/"name":\s*"([^"]+)"/g)].map((m) =>
      m[1]!.trim(),
    )

    expect(visibles.length).toBeGreaterThanOrEqual(10)
    expect(marcado).toEqual(visibles)
  })

  it('los intervalos de repaso son los que usa la aplicación, en todas las páginas', () => {
    // Estas paginas prometen unos intervalos concretos. Si cambian en el motor
    // de repaso, estarian mintiendo al lector. La guia se escribe a mano y la
    // de como estudiar la genera el script, asi que se comprueban por separado.
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-repaso-'))
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SEO_OUT_DIR: outDir },
      stdio: 'pipe',
    })

    const paginas: [string, string][] = [
      [
        'guia-tai.html',
        readFileSync(resolve(process.cwd(), 'public/guia-tai.html'), 'utf8'),
      ],
      [
        'como-estudiar-tai.html',
        readFileSync(resolve(outDir, 'como-estudiar-tai.html'), 'utf8'),
      ],
    ]

    for (const [nombre, html] of paginas) {
      // Se leen los dias de la tabla y se comparan con los del motor, en orden:
      // asi da igual que la fila este en singular o en plural.
      const enPagina = [...html.matchAll(/<td>(\d+) días?<\/td>/g)].map((m) =>
        Number(m[1]),
      )
      expect(enPagina, `intervalos en ${nombre}`).toEqual([...REVIEW_INTERVALS])
    }
  })

  it('el temario y los bloques enlazan y cuentan todos los temas', () => {
    // Las paginas de tema no recibian ni un enlace interno: solo estaban en el
    // sitemap, y eran justo las unicas sin impresiones. Este test impide que
    // vuelvan a quedarse sin enlazar desde donde se las espera.
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-indice-'))
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SEO_OUT_DIR: outDir },
      stdio: 'pipe',
    })

    const temario = readFileSync(resolve(outDir, 'temario-tai.html'), 'utf8')
    const enlaces = new Set(
      [...temario.matchAll(/temas\/([a-z0-9-]+)\.html/g)].map((m) => m[1]),
    )
    expect(enlaces.size).toBe(topicSeo.length)
    for (const [, , , slug] of topicSeo) {
      expect(enlaces.has(slug), `el temario no enlaza ${slug}`).toBe(true)
    }

    // Y cada pagina de bloque enlaza exactamente los suyos.
    for (const [prefijo, slugBloque] of [
      ['B1', 'bloque-1-organizacion-administracion-electronica.html'],
      ['B2', 'bloque-2-tecnologia-basica.html'],
      ['B3', 'bloque-3-desarrollo-sistemas.html'],
      ['B4', 'bloque-4-sistemas-comunicaciones.html'],
    ] as const) {
      const pagina = readFileSync(resolve(outDir, slugBloque), 'utf8')
      const suyos = topicSeo.filter(([id]) => id.startsWith(prefijo))
      const puestos = new Set(
        [...pagina.matchAll(/temas\/([a-z0-9-]+)\.html/g)].map((m) => m[1]),
      )
      expect(puestos.size).toBe(suyos.length)
    }
  })

  it('las cifras del simulacro salen de las reglas del examen', () => {
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-simulacro-'))
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SEO_OUT_DIR: outDir },
      stdio: 'pipe',
    })
    const pagina = readFileSync(resolve(outDir, 'simulacro-tai.html'), 'utf8')

    expect(pagina).toContain(`hasta ${examRules.theoryQuestions} preguntas`)
    expect(pagina).toContain(`${examRules.scenarioQuestions} preguntas`)
    expect(pagina).toContain(`${examRules.scenarioReserves} preguntas de reserva`)
    expect(pagina).toContain(`${examRules.durationMinutes} minutos`)

    // Los segundos por pregunta son una division, no un dato de la convocatoria:
    // si cambia la duracion o el numero de preguntas, aqui se recalcula.
    const total = examRules.theoryQuestions + examRules.scenarioQuestions
    const segundos = Math.round((examRules.durationMinutes * 60) / total)
    expect(pagina).toContain(`${segundos} segundos`)

    // El reparto del tiempo es una propuesta, pero tiene que sumar la duracion
    // real: una tabla que no cuadra con el examen seria peor que no tenerla.
    const desde = pagina.indexOf('Reparto del tiempo propuesto')
    const tramos = [...pagina.slice(desde).matchAll(/<td>(\d+)<\/td>/g)]
      .slice(0, 4)
      .map((m) => Number(m[1]))
    expect(tramos).toHaveLength(4)
    expect(tramos.reduce((a, b) => a + b, 0)).toBe(examRules.durationMinutes)
  })

  it('las cifras por bloque de la página del test salen del banco real', () => {
    // Es una tabla de numeros escrita a mano: si el banco crece, miente. Este
    // test la ata a los datos de verdad.
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-bloques-'))
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SEO_OUT_DIR: outDir },
      stdio: 'pipe',
    })
    const pagina = readFileSync(
      resolve(outDir, 'test-oposiciones-tai.html'),
      'utf8',
    )

    const filas = [
      ...pagina.matchAll(
        /<tr><td>([IV]+)<\/td><td>[^<]*<\/td><td>(\d+)<\/td><td>(\d+)<\/td>/g,
      ),
    ]
    expect(filas.length).toBe(4)

    for (const [, bloque, temas, preguntas] of filas) {
      const reales = theoryQuestions.filter((q) => q.blockId === bloque)
      expect(Number(preguntas), `preguntas del bloque ${bloque}`).toBe(
        reales.length,
      )
      expect(Number(temas), `temas del bloque ${bloque}`).toBe(
        topics.filter((topic) => topic.blockId === bloque).length,
      )
    }
    // Y el total que anuncia la pagina tiene que ser el del banco.
    const total = theoryQuestions.length
    expect(pagina).toContain(`${total} preguntas`)
  })

  it('las medidas escritas a mano coinciden con la captura real', () => {
    // En las paginas escritas a mano el ancho y el alto estan fijos, mientras
    // que las generadas los leen del PNG. Si alguien vuelve a capturar una
    // imagen, los numeros fijos quedarian mintiendo y la pagina daria un salto
    // al cargar. Este test los ata al fichero de verdad.
    const fuentes = [
      'index.html',
      'public/guia-tai.html',
      'public/minijuegos-tai.html',
    ]
    for (const fuente of fuentes) {
      const html = readFileSync(resolve(process.cwd(), fuente), 'utf8')
      const imgs = [
        ...html.matchAll(/capturas\/([a-z0-9-]+\.png)[^>]*?width="(\d+)"\s*\n?\s*height="(\d+)"/g),
      ]
      expect(imgs.length, `${fuente} no tiene capturas`).toBeGreaterThan(0)
      for (const [, file, width, height] of imgs) {
        const bin = readFileSync(
          resolve(process.cwd(), 'public/capturas', file!),
        )
        expect(Number(width), `${fuente}: ancho declarado de ${file}`).toBe(
          bin.readUInt32BE(16),
        )
        expect(Number(height), `${fuente}: alto declarado de ${file}`).toBe(
          bin.readUInt32BE(20),
        )
      }
    }
  })

  it('el test inicial abre los cuatro bloques y lleva a los 34 temas por su URL canónica', () => {
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-test-inicial-'))
    const diagnostico = (['I', 'II', 'III', 'IV'] as const).map((block) =>
      theoryQuestions.find((q) => q.blockId === block)!,
    )
    writeFileSync(resolve(outDir, 'seo-muestras.json'), JSON.stringify({ temas: {}, diagnostico }))
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SEO_OUT_DIR: outDir },
      stdio: 'pipe',
    })
    const html = readFileSync(resolve(outDir, 'test-oposiciones-tai.html'), 'utf8')
    const doc = new DOMParser().parseFromString(html, 'text/html')
    const questions = Array.from(doc.querySelectorAll('article.site-question'))
    expect(questions.map((e) => e.id)).toEqual(diagnostico.map((q) => q.id))
    expect(doc.querySelectorAll('#temas details')).toHaveLength(4)
    expect(doc.querySelectorAll('#temas li')).toHaveLength(topics.length)
    for (const [id, , , slug] of topicSeo) {
      const li = doc.querySelector(`#temas a[href="./temas/${slug}.html"]`)?.closest('li')
      expect(li?.querySelector('.note')?.textContent).toBe(topicNotes[id].example.title)
      expect(li?.querySelector('a.button')?.getAttribute('href')).toBe(`./?tema=${id}&vista=practica`)
    }
    expect(doc.querySelector('script[src="./test-breve.js"]')).toBeTruthy()
    expect(doc.querySelector('.quiz-result')?.hasAttribute('hidden')).toBe(true)
  })

  it('publica preguntas reales del tema con la explicación de cada opción', () => {
    // Las muestras las deja el build en un JSON porque el generador no puede
    // importar TypeScript. Aqui se escriben a mano con preguntas reales del
    // banco para comprobar que el generador las pinta bien.
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-muestras-'))
    const tema = 'B1-T01'
    const delTema = theoryQuestions.filter((q) => q.topicId === tema).slice(0, 4)
    // El total va aparte de las muestras y con un numero que no sea el de
    // ningun tema real: la pagina lo decia escrito a mano ("dieciseis") y era
    // falso en todos los temas que tienen mas.
    const totalReal = 23
    writeFileSync(
      resolve(outDir, 'seo-muestras.json'),
      JSON.stringify({
        total: totalReal,
        temas: { [tema]: { total: totalReal, muestras: delTema } },
      }),
    )
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SEO_OUT_DIR: outDir },
      stdio: 'pipe',
    })

    const pagina = readFileSync(
      resolve(outDir, 'temas/corona-constitucion-tai.html'),
      'utf8',
    )
    expect(pagina).toContain(`El test completo del tema incluye ${totalReal}`)
    expect(pagina).toContain(`Practicar las ${totalReal} preguntas`)
    expect(pagina).not.toContain('El tema completo tiene dieciséis')
    const primera = delTema[0]!
    expect(pagina).toContain(primera.sourceUrl!)
    expect(pagina).toContain(primera.legalReference!)
    expect(pagina).toContain(primera.statement.slice(0, 60))
    // Cada opcion incorrecta lleva su nota, que es lo que no publica nadie mas.
    const notas = primera.optionNotes!.filter(Boolean)
    expect(notas.length).toBe(3)
    for (const nota of notas) {
      expect(pagina).toContain(nota.slice(0, 50))
    }
    expect(pagina).toContain('site-option-tag')
    expect(pagina).toContain('capturas/practica-tai-explicacion-opciones.png')
    // Y la seccion no debe quedarse con un hueco vacio sin muestras.
    expect(pagina).not.toContain('Preguntas reales de este tema\n      \n')
  })

  it('la página de tema sobrevive sin el volcado de muestras', () => {
    // El generador tiene que degradar, no romperse, si el JSON no esta.
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-sin-muestras-'))
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: { ...process.env, SEO_OUT_DIR: outDir },
      stdio: 'pipe',
    })
    const pagina = readFileSync(
      resolve(outDir, 'temas/corona-constitucion-tai.html'),
      'utf8',
    )
    expect(pagina).toContain('Lo que se pregunta')
    expect(pagina).toContain('Es inviolable y no está sujeto a responsabilidad')
    expect(pagina).not.toContain('El foco de estudio es')
    expect(pagina).not.toContain('Preguntas reales de este tema')
  })

  it('publica imagen para compartir y migas de pan en los temas', () => {
    const outDir = mkdtempSync(resolve(tmpdir(), 'tai-seo-social-'))
    writeFileSync(
      resolve(outDir, 'guia-tai.html'),
      '<html lang="es"><head><title>Guía</title></head><body><main><h1>Guía</h1></main></body></html>',
    )
    execFileSync('node', ['scripts/generate-seo.mjs'], {
      env: {
        ...process.env,
        SITE_URL: 'https://www.example.test/',
        SEO_OUT_DIR: outDir,
      },
      stdio: 'pipe',
    })

    const og = readFileSync(resolve('public/og-plaza-tai.png'))
    expect(og.subarray(1, 4).toString('ascii')).toBe('PNG')
    expect(og.readUInt32BE(16)).toBe(1200)
    expect(og.readUInt32BE(20)).toBe(630)

    const tema = readFileSync(
      resolve(outDir, 'temas/corona-constitucion-tai.html'),
      'utf8',
    )
    expect(tema).toContain(
      'og:image" content="https://www.example.test/og-plaza-tai.png',
    )
    expect(tema).toContain('og:image:width" content="1200"')
    expect(tema).toContain('twitter:card" content="summary_large_image"')
    expect(tema).toContain('class="site-breadcrumb"')
    expect(tema).toContain('Bloque I')
    expect(tema).toContain('class="site-pager"')
    expect(tema).toContain('rel="next"')

    // Las migas visibles y las declaradas tienen que contar lo mismo: cuatro
    // niveles, del inicio al tema.
    const ld = JSON.parse(
      tema.match(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
      )![1],
    )
    const migas = ld['@graph'].find(
      (nodo: { '@type': string }) => nodo['@type'] === 'BreadcrumbList',
    )
    expect(migas.itemListElement).toHaveLength(4)
    expect(migas.itemListElement[3].name).toContain('B1-T01')

    // La pagina escrita a mano recibe tambien la imagen, aunque no la traiga.
    const guia = readFileSync(resolve(outDir, 'guia-tai.html'), 'utf8')
    expect(guia).toContain('og:image')
    expect(guia).toContain('summary_large_image')
  })

  it('cada tema plantea un caso distinto, con tres pasos y una fuente consultable', () => {
    const titulos = new Set<string>()
    const enunciados = new Set<string>()
    const preguntas = new Set(theoryQuestions.map((q) => q.statement.trim()))
    for (const { id } of topics) {
      const ejemplo = topicNotes[id].example
      expect(ejemplo, id).toBeDefined()
      expect(ejemplo.title.trim(), id).not.toBe('')
      expect(ejemplo.premise.trim(), id).toMatch(/¿[^?]+\?$/)
      expect(preguntas.has(ejemplo.premise.trim()), id).toBe(false)
      expect(ejemplo.steps, id).toHaveLength(3)
      expect(new Set(ejemplo.steps.map((s) => s.trim()).filter(Boolean)).size, id).toBe(3)
      expect(ejemplo.source.trim(), id).not.toBe('')
      expect(new URL(ejemplo.url).protocol, id).toBe('https:')
      titulos.add(ejemplo.title.trim().toLowerCase())
      enunciados.add(ejemplo.premise.trim().toLowerCase())
    }
    expect(titulos.size).toBe(topics.length)
    expect(enunciados.size).toBe(topics.length)
  })

  it('cada tema tiene una nota propia y ninguna repite la plantilla', () => {
    const frases = new Set<string>()
    for (const [id] of topicSeo) {
      const nota = topicNotes[id as keyof typeof topicNotes]
      expect(nota, `${id} no tiene nota de estudio`).toBeDefined()
      expect(nota.lead.length).toBeGreaterThan(40)
      const texto = nota.paragraphs.join(' ')
      expect(texto.length, `${id} tiene una nota demasiado corta`).toBeGreaterThan(
        280,
      )
      expect(texto).not.toContain('El foco de estudio es')
      expect(texto).not.toContain('persona usuaria de un servicio público')
      expect(frases.has(texto), `${id} repite la nota de otro tema`).toBe(false)
      frases.add(texto)
    }
    expect(frases.size).toBe(topicSeo.length)
  })
})
