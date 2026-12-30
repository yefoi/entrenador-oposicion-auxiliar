import type { Question, Scenario, TrainerState } from '../../domain/types'
import { scenarios } from '../syllabus'
import { activeQuestions } from './active'

export { activeQuestions, theoryQuestions, questionsByBlock, questionsByTopic } from './active'

export const questionById = new Map(
  activeQuestions.map((question) => [question.id, question]),
)

let previousScenarios: Scenario[] = []

// Las dos ediciones comparten la especialidad, pero las filas y los registros
// de sus documentos son distintos. Cada intento conserva los de su edición.
export function scenarioForQuestion(question?: Question) {
  if (!question?.scenarioId) return undefined
  const edition = question.active ? scenarios : previousScenarios
  return edition.find((item) => item.id === question.scenarioId)
}

// Al abrir una copia antigua, el historial tiene que estar disponible antes
// de recalcular puntuaciones. Un visitante nuevo evita descargar los 4 bloques.
export function needsQuestionArchive(state: TrainerState): boolean {
  return [...state.sessions, ...state.attempts].some((entry) =>
    entry?.questions?.some?.((item) => !questionById.has(item.questionId)),
  )
}

export async function loadQuestionArchive(): Promise<void> {
  const { archivedQuestions, archivedScenarios } = await import('./archive')
  previousScenarios = archivedScenarios
  for (const question of archivedQuestions) {
    if (!questionById.has(question.id)) questionById.set(question.id, question)
  }
}
