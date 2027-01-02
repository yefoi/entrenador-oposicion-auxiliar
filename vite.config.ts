import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { topicReadings } from './scripts/seo-readings.mjs'

const defaultSiteUrl = 'https://www.oposiciones-tai.app/'
/** Número de preguntas que se pueden resolver en la guía de cada tema. */
const SAMPLE_PER_TOPIC = 4
// Los cuatro ejercicios del test inicial son distintos de los de las guías.
const initialQuiz = ['B1-T03-Q32', 'B2-T02-Q36', 'B3-T02-Q35', 'B4-T05-Q35']

export const adsenseSnippet = (client: string) =>
  `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.SITE_URL ?? defaultSiteUrl).replace(/\/$/, '') + '/'
  const adsenseClient = env.VITE_ADSENSE_CLIENT?.trim()
  return {
    base: './',
    plugins: [
      react(),
      {
        name: 'replace-site-url',
        transformIndexHtml(html) {
          const withSite = html.replaceAll(defaultSiteUrl, siteUrl)
          if (!adsenseClient) return withSite
          return withSite.replace('</head>', `  ${adsenseSnippet(adsenseClient)}\n  </head>`)
        },
      },
      {
        // El generador estático recibe las muestras y la misma configuración
        // pública que la portada, incluidas las opciones definidas en .env.
        name: 'volcar-muestras-del-banco',
        apply: 'build',
        async closeBundle() {
          const { theoryQuestions, activeQuestions, questionsByTopic } = await import('./src/data/questions/active.ts')
          const { scenarios } = await import('./src/data/syllabus.ts')
          const diagnostico = initialQuiz.map((id) => {
            const pregunta = theoryQuestions.find((q) => q.id === id)
            if (!pregunta) throw new Error(`Falta la pregunta ${id} del test inicial.`)
            return pregunta
          })
          const temas: Record<string, unknown> = {}
          for (const [topicId, todas] of questionsByTopic) {
            // Una fácil, dos medias y una difícil con el banco de 2026.
            const tanda = todas.slice(-12).filter(q => !initialQuiz.includes(q.id))
            const elegidas = [
              ...tanda.filter(q => q.difficulty === 'easy').slice(0, 1),
              ...tanda.filter(q => q.difficulty === 'medium').filter((_, i) => i === 0 || i === 3),
              ...tanda.filter(q => q.difficulty === 'hard').slice(0, 1),
            ]
            if (elegidas.length !== SAMPLE_PER_TOPIC) throw new Error('Muestra incompleta de ' + topicId)
            temas[topicId] = {
              total: todas.length,
              lecturas: topicReadings[topicId].map(([id, titulo]) => {
                const pregunta = todas.find((q) => q.id === id)
                if (!pregunta?.sourceUrl || !pregunta.legalReference) {
                  throw new Error(`La guía de ${topicId} necesita la referencia de ${id}.`)
                }
                return { titulo, url: pregunta.sourceUrl, referencia: pregunta.legalReference }
              }),
              muestras: elegidas.map((q) => ({
                id: q.id,
                statement: q.statement,
                options: q.options,
                correctIndex: q.correctIndex,
                optionNotes: q.optionNotes ?? [],
                explanation: q.explanation,
                sourceUrl: q.sourceUrl,
                legalReference: q.legalReference,
              })),
            }
          }
          const { mkdir, writeFile } = await import('node:fs/promises')
          const { resolve } = await import('node:path')
          const revisadoEl = activeQuestions
            .map((q) => q.reviewedOn)
            .filter(Boolean)
            .sort()
            .at(-1)
          await mkdir(resolve('dist'), { recursive: true })
          await writeFile(
            resolve('dist', 'seo-muestras.json'),
            JSON.stringify({
              siteUrl,
              adsenseClient,
              total: theoryQuestions.length,
              revisadoEl,
              temas,
              diagnostico,
              supuestos: scenarios.map((scenario) => ({
                ...scenario,
                preguntas: activeQuestions.filter((q) => q.scenarioId === scenario.id),
              })),
            }),
          )
        },
      },
    ],
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              ...Array.from({ length: 4 }, (_, n) =>
                Array.from({ length: 4 }, (_, b) => ({
                  name: 'practica-' + (n + 1) + '-' + (b + 1),
                  test: new RegExp('practica' + (n + 1) + 'Bloque' + (b + 1) + '\\.ts$'),
                })),
              ).flat(),
              { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
              // El banco de preguntas pesa mas que todo el codigo de la
              // aplicacion junto, y crece cada vez que se anaden preguntas. En
              // fragmentos por bloque, cada uno queda holgadamente por debajo
              // del aviso de tamano y solo se invalida el bloque que cambia.
              { name: 'banco-1', test: /questions[\\/]banco2026Bloque1\.ts/ },
              { name: 'banco-2', test: /questions[\\/]banco2026Bloque2\.ts/ },
              { name: 'banco-3', test: /questions[\\/]banco2026Bloque3\.ts/ },
              { name: 'banco-4', test: /questions[\\/]banco2026Bloque4\.ts/ },
              { name: 'archivo-1', test: /questions[\\/]block1\.ts/ },
              { name: 'archivo-2', test: /questions[\\/]block2\.ts/ },
              { name: 'archivo-3', test: /questions[\\/]block3\.ts/ },
              { name: 'archivo-4', test: /questions[\\/]block4\.ts/ },
            ],
          },
        },
      },
    },
  }
})
