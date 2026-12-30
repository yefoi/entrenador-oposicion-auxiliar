import type { Question } from '../../domain/types'
import { block1Questions } from './block1'
import { block2Questions } from './block2'
import { block3Questions } from './block3'
import { block4Questions } from './block4'

export { archivedScenarios } from './archivedScenarios'

// Las respuestas almacenadas contienen el índice que se mostró en su día.
// Mantener intactos el orden y la rotación originales permite volver a verlas.
const rawQuestions: Question[] = [
  ...block1Questions,
  ...block2Questions,
  ...block3Questions,
  ...block4Questions,
]

function normalizeAnswerPosition(question: Question, index: number): Question {
  const offset = index % 4
  const rotate = <T,>(items: readonly T[]) =>
    [...items.slice(offset), ...items.slice(0, offset)] as T[]
  return {
    ...question,
    options: rotate(question.options) as Question['options'],
    ...(question.optionNotes
      ? { optionNotes: rotate(question.optionNotes) as Question['optionNotes'] }
      : {}),
    correctIndex: ((question.correctIndex - offset + 4) % 4) as 0 | 1 | 2 | 3,
  }
}

export const archivedQuestions = rawQuestions.map((question, index) => ({
  ...normalizeAnswerPosition(question, index),
  active: false,
}))
