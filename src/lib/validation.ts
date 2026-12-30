import type { BlockId, Question } from '../domain/types'
import { blocks, MIN_QUESTIONS_PER_TOPIC, topics } from '../data/syllabus'

export interface ContentValidation {
  valid: boolean
  blockCounts: Record<BlockId, number>
  topicCount: number
  questionCount: number
  errors: string[]
}

export function validateContent(allQuestions: Question[]): ContentValidation {
  const errors: string[] = []
  const blockCounts: Record<BlockId, number> = { I: 0, II: 0, III: 0, IV: 0 }
  const topicById = new Map(topics.map((topic) => [topic.id, topic]))
  const topicCounts = new Map<string, number>()
  const ids = new Set<string>()
  const statements = new Set<string>()
  const answerCounts = [0, 0, 0, 0]

  for (const question of allQuestions) {
    if (question.blockId in blockCounts) blockCounts[question.blockId] += 1
    if (question.active && !question.scenarioId) {
      topicCounts.set(
        question.topicId,
        (topicCounts.get(question.topicId) ?? 0) + 1,
      )
    }
    if (ids.has(question.id)) errors.push(`ID duplicado: ${question.id}`)
    ids.add(question.id)
    if (statements.has(question.statement))
      errors.push(`Enunciado duplicado: ${question.id}`)
    statements.add(question.statement)
    if (!/^B[1-4]-T\d{2}-Q\d{2}$/.test(question.id))
      errors.push(`ID inválido: ${question.id}`)
    const expectedTopic = topicById.get(question.topicId)
    if (!expectedTopic) errors.push(`Tema desconocido: ${question.id}`)
    if (expectedTopic && expectedTopic.blockId !== question.blockId)
      errors.push(`Bloque incorrecto: ${question.id}`)
    if (expectedTopic && !question.id.startsWith(`${expectedTopic.id}-Q`))
      errors.push(`ID no asociado al tema: ${question.id}`)
    if (question.options.length !== 4)
      errors.push(`Número de opciones inválido: ${question.id}`)
    if (question.options.some((option) => !option.trim()))
      errors.push(`Opción vacía: ${question.id}`)
    if (
      new Set(
        question.options.map((option) => option.trim().toLocaleLowerCase('es')),
      ).size !== question.options.length
    ) {
      errors.push(`Opciones duplicadas: ${question.id}`)
    }
    if (
      !Number.isInteger(question.correctIndex) ||
      question.correctIndex < 0 ||
      question.correctIndex > 3
    ) {
      errors.push(`Índice inválido: ${question.id}`)
    } else {
      answerCounts[question.correctIndex] += 1
    }
    if (!question.explanation.trim())
      errors.push(`Explicación vacía: ${question.id}`)
    if (question.active) {
      if (!question.legalReference?.trim() || !URL.canParse(question.sourceUrl ?? '') ||
          !question.sourceUrl?.startsWith('https://')) {
        errors.push(`Falta la referencia o su enlace HTTPS: ${question.id}`)
      }
      const notes = question.optionNotes
      if (notes?.length !== 4 || notes[question.correctIndex] !== '' ||
          notes.filter((note) => note.trim()).length !== 3) {
        errors.push(`Deben explicarse las tres alternativas incorrectas: ${question.id}`)
      }
    }
    if (!question.sourceLabel.trim()) errors.push(`Fuente vacía: ${question.id}`)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(question.reviewedOn))
      errors.push(`Revisión inválida: ${question.id}`)
    if (
      question.source === 'generated' &&
      !question.sourceLabel.toLocaleLowerCase('es').includes('no oficial')
    ) {
      errors.push(`Fuente no oficial sin etiquetar: ${question.id}`)
    }
  }

  for (const topic of topics) {
    const count = topicCounts.get(topic.id) ?? 0
    if (count < MIN_QUESTIONS_PER_TOPIC)
      errors.push(
        `${topic.id}: se esperaban al menos ${MIN_QUESTIONS_PER_TOPIC} preguntas, hay ${count}`,
      )
  }
  if (blocks.length !== 4) errors.push('El temario debe tener 4 bloques')
  if (topics.length !== 34) errors.push('El temario debe tener 34 temas')
  const minimumQuestionCount = topics.length * MIN_QUESTIONS_PER_TOPIC
  if (allQuestions.length < minimumQuestionCount)
    errors.push(
      `El banco debe tener al menos ${minimumQuestionCount} preguntas, tiene ${allQuestions.length}`,
    )
  if (allQuestions.length > 0) {
    const largestAnswerGroup = Math.max(...answerCounts)
    if (largestAnswerGroup / allQuestions.length > 0.4) {
      errors.push('Las respuestas están demasiado concentradas en una posición')
    }
  }

  return {
    valid: errors.length === 0,
    blockCounts,
    topicCount: topics.length,
    questionCount: allQuestions.length,
    errors,
  }
}
