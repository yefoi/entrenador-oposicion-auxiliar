import { blockPages } from './seo-content.mjs'
import { topicSeo } from './seo-topics.mjs'

// Los dos identificadores están en el código público del bloque de display.
// No se debe asociar el bloque de Plaza TAI con otro editor o dominio.
const publisher = 'ca-pub-9757010029304189'
const slot = '9619320082'
const production = 'https://www.oposiciones-tai.app/'
export const guides = new Set([
  ...topicSeo.map(([, , , slug]) => `temas/${slug}.html`),
  ...blockPages.map(({ path }) => path),
  'temario-tai.html',
  'convocatoria-tai-2026.html',
  'como-estudiar-tai.html',
  'guia-tai.html',
  'preguntas-frecuentes-tai.html',
])

// Estas dos variables de despliegue no son VITE_* ni se leen desde el navegador.
// Solo se habilitan tras revisar el informe real, el alojamiento y la aprobación.
export function studyAdsEnabled(env = process.env) {
  const views = env.TAI_STUDY_VIEWS_30D ?? ''
  return env.TAI_STUDY_ADS === 'approved' &&
    /^[1-9]\d{0,8}$/.test(views) && Number(views) >= 25_000
}

// El script de la cabecera carga AdSense una sola vez. El tamaño del bloque
// adaptable se fija en site.css. Se inserta fuera de los tests y la navegación.
export function withStudyAd(html, path, siteUrl, client) {
  // El generador también puede volver a ejecutarse sobre HTML ya generado.
  html = html.replace(/<aside class="study-ad" aria-label="Publicidad">[\s\S]*?<\/aside>\s*/g, '')
  html = html.replace(/<script\b[^>]*\bsrc="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"]*"[^>]*><\/script>\s*/g, '')
  if (!studyAdsEnabled() || client !== publisher || siteUrl !== production || !guides.has(path)) return html
  if (html.includes('data-ad-slot=')) return html
  html = html.replace('</head>', `  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}" crossorigin="anonymous"></script>\n  </head>`)
  return html.replace('</body>', `  <aside class="study-ad" aria-label="Publicidad">
      <ins class="adsbygoogle study-banner" data-ad-client="${publisher}" data-ad-slot="${slot}"></ins>
      <script>
        if (location.origin === 'https://www.oposiciones-tai.app') {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }
      </script>
    </aside>
  </body>`)
}
