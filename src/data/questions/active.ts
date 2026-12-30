import type { Question } from '../../domain/types.ts'
import { banco2026Bloque1 } from './banco2026Bloque1.ts'
import { banco2026Bloque2 } from './banco2026Bloque2.ts'
import { banco2026Bloque3 } from './banco2026Bloque3.ts'
import { banco2026Bloque4 } from './banco2026Bloque4.ts'
import { supuestos2026 } from './supuestos2026.ts'

// Las opciones de 2026 ya vienen equilibradas y no se vuelven a girar.
export const theoryQuestions: Question[] = [
  ...banco2026Bloque1,
  ...banco2026Bloque2,
  ...banco2026Bloque3,
  ...banco2026Bloque4,
].filter((question) => question.active)

export const activeQuestions = [
  ...theoryQuestions,
  ...supuestos2026.filter((question) => question.active),
]
export const questionsByBlock = {
  I: theoryQuestions.filter((question) => question.blockId === 'I'),
  II: theoryQuestions.filter((question) => question.blockId === 'II'),
  III: theoryQuestions.filter((question) => question.blockId === 'III'),
  IV: theoryQuestions.filter((question) => question.blockId === 'IV'),
}

export const questionsByTopic = new Map<string, Question[]>()
for (const question of theoryQuestions) {
  const current = questionsByTopic.get(question.topicId) ?? []
  current.push(question)
  questionsByTopic.set(question.topicId, current)
}
