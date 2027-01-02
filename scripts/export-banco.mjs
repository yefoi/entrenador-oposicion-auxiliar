import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { activeQuestions, theoryQuestions } from '../src/data/questions/active.ts'
import { scenarios, topics } from '../src/data/syllabus.ts'
import { topicSeo } from './seo-topics.mjs'

// Conservar en la exportación el mismo orden de respuestas que ve el opositor.
const letras = 'ABCD'
const porLetra = (valores) =>
  Object.fromEntries(valores.map((valor, i) => [letras[i], valor]))
const niveles = { easy: 'fácil', medium: 'media', hard: 'difícil' }
const temario = new Map(topics.map((tema) => [tema.id, tema]))

function exportarPregunta(pregunta) {
  const tema = temario.get(pregunta.topicId)
  const motivos = pregunta.options.map((_, i) =>
    i === pregunta.correctIndex ? pregunta.explanation : pregunta.optionNotes?.[i],
  )
  if (!tema || !pregunta.sourceUrl || !pregunta.legalReference ||
    motivos.length !== 4 || motivos.some((motivo) => !motivo?.trim())) {
    throw new Error(`Revisa el tema, la fuente y las explicaciones de ${pregunta.id}.`)
  }
  return {
    id: pregunta.id,
    bloque: pregunta.blockId,
    tema: tema.number,
    títuloTema: tema.title,
    dificultad: niveles[pregunta.difficulty],
    enunciado: pregunta.statement,
    opciones: porLetra(pregunta.options),
    correcta: letras[pregunta.correctIndex],
    revisada: pregunta.reviewedOn,
    explicación: porLetra(motivos),
    fuente: { referencia: pregunta.legalReference, url: pregunta.sourceUrl },
  }
}

const directorio = resolve(process.argv[2] ?? 'revision')
await mkdir(directorio, { recursive: true })
const teoria = theoryQuestions.map(exportarPregunta)
const supuestos = scenarios.map((caso) => ({
  bloques: 'II + ' + caso.id,
  título: caso.title,
  contexto: caso.context,
  documentos: caso.materials.map(({ title, body }) => ({ título: title, contenido: body })),
  preguntas: activeQuestions.filter((q) => q.scenarioId === caso.id).map(exportarPregunta),
}))
for (const [nombre, datos] of [[teoria.length + '-preguntas', teoria], ['supuestos', supuestos]]) {
  const ruta = resolve(directorio, 'Plaza-TAI-2026-' + nombre + '.json')
  await writeFile(ruta, JSON.stringify(datos, null, 2) + '\n', 'utf8')
  console.log(ruta)
}

// El cuaderno de revisión se puede abrir como archivo local. Evitar que una
// etiqueta de ejemplo en una pregunta se interprete como parte del documento.
// Generar los mismos bytes aunque Git haya usado CRLF en Windows.
const plantilla = (await readFile(new URL('./cuaderno.html', import.meta.url), 'utf8'))
  .replace(/\r\n?/g, '\n')
  .replace('<!--TOTAL-->', new Intl.NumberFormat('es-ES', { useGrouping: 'always' }).format(teoria.length))
const datos = JSON.stringify({
  teoria, supuestos, temas: Object.fromEntries(topicSeo.map(([id, titulo]) => [id, titulo])),
  revision: activeQuestions.map((q) => q.reviewedOn).sort().at(-1),
}).replaceAll('<', '\\u003c')
const cuaderno = resolve(directorio, 'Plaza-TAI-2026-cuaderno.html')
await writeFile(cuaderno, plantilla.replace('<!--BANCO-->', () => datos), 'utf8')
console.log(cuaderno)
