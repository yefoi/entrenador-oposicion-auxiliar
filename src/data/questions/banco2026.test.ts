import { describe, expect, it } from 'vitest'
import type { Attempt } from '../../domain/types'
import { selectAdaptiveQuestionIds } from '../../lib/adaptive'
import { getMasteryReport } from '../../lib/mastery'
import { createMinigameSession } from '../../lib/minigames'
import { regradeState } from '../../lib/regrade'
import { scoreQuestions } from '../../lib/scoring'
import { createExamSession, createPracticeSession, drawScenario } from '../../lib/session'
import { createDefaultState, parseImportedState } from '../../lib/storage'
import { MIN_QUESTIONS_PER_TOPIC, topics } from '../syllabus'
import { archivedQuestions } from './archive'
import {
  activeQuestions,
  loadQuestionArchive,
  needsQuestionArchive,
  questionById,
  questionsByTopic,
  theoryQuestions,
} from './index'

const bank = [...activeQuestions, ...archivedQuestions]
const prompts = (text: string) => text.toLocaleLowerCase('es').replace(/\s+/g, ' ').trim()

describe('Banco de ingreso libre de 2026', () => {
  it('mantiene en cada tanda de los 34 temas las dificultades 3/6/3 y tres claves de cada letra', () => {
    expect(questionsByTopic.size).toBe(34)
    expect([12, 24, 36, 48, 60]).toContain(MIN_QUESTIONS_PER_TOPIC)
    expect(theoryQuestions).toHaveLength(MIN_QUESTIONS_PER_TOPIC * 34)
    for (const { id, blockId } of topics) {
      const pool = questionsByTopic.get(id)!
      expect(pool, id).toHaveLength(MIN_QUESTIONS_PER_TOPIC)
      expect(pool.every((q) => !q.scenarioId && q.blockId === blockId), id).toBe(true)
      for (let offset = 0; offset < pool.length; offset += 12) {
        const batch = pool.slice(offset, offset + 12)
        expect(batch.map(q => q.id)).toEqual(Array.from({ length: 12 }, (_, i) => {
          const ordinal = 31 + offset + i
          // Los dos supuestos gratuitos ya utilizan el tramo Q51-Q54.
          return id + '-Q' + (ordinal < 51 ? ordinal : ordinal + 4)
        }))
        expect(['easy', 'medium', 'hard'].map((d) =>
          batch.filter((q) => q.difficulty === d).length,
        ), id).toEqual([3, 6, 3])
        expect([0, 1, 2, 3].map((i) =>
          batch.filter((q) => q.correctIndex === i).length,
        ), id).toEqual([3, 3, 3, 3])
      }
    }
  })

  it('separa enunciados, claves y referencias del banco histórico', () => {
    expect(activeQuestions).toHaveLength(34 * MIN_QUESTIONS_PER_TOPIC + 50)
    expect(new Set(bank.map((q) => q.id)).size).toBe(bank.length)
    const seen = new Set(archivedQuestions.map((q) => prompts(q.statement)))
    for (const q of activeQuestions) {
      const key = prompts(q.statement)
      expect(seen.has(key), q.id).toBe(false)
      seen.add(key)
      expect(q.legalReference?.trim(), q.id).toBeTruthy()
      expect(new URL(q.sourceUrl!).protocol, q.id).toBe('https:')
      expect(q.explanation.trim(), q.id).toBeTruthy()
      expect(q.optionNotes, q.id).toHaveLength(4)
      expect(q.optionNotes?.[q.correctIndex], q.id).toBe('')
      expect(q.optionNotes?.filter((note) => note.trim()), q.id).toHaveLength(3)
      expect(new Set(q.options.map(prompts)).size, q.id).toBe(4)
    }
  })

  it('puntúa las cuatro alternativas y el blanco de cada pregunta', () => {
    for (const q of activeQuestions) {
      const part = q.scenarioId ? 2 : 1
      const entry = [{ questionId: q.id, part } as const]
      for (const choice of [0, 1, 2, 3, undefined]) {
        const answers = choice === undefined ? {} : { [q.id]: choice }
        const score = scoreQuestions(entry, answers, questionById, part)
        const blank = choice === undefined
        const hit = choice === q.correctIndex
        expect([score.correct, score.wrong, score.blank, score.direct], q.id)
          .toEqual(blank ? [0, 0, 1, 0] : hit ? [1, 0, 0, 1] : [0, 1, 0, -0.3])
      }
    }
  })

  it.each(['III', 'IV'] as const)('compone 100 simulacros II + %s sin cruces ni duplicados', (block) => {
    for (let i = 0; i < 100; i++) {
      const exam = createExamSession(bank, block)
      const theory = exam.questions.filter((q) => q.part === 1)
      const scenario = exam.questions.filter((q) => q.part === 2)
      const theoryExtra = exam.reserveQuestionIds!
      const scenarioExtra = exam.scenarioReserveQuestionIds!
      expect(exam.immediateFeedback).toBe(false)
      expect(Date.parse(exam.expiresAt!) - Date.parse(exam.startedAt)).toBe(120 * 60_000)
      expect([theory.length, scenario.length, theoryExtra.length, scenarioExtra.length])
        .toEqual([80, 20, 5, 5])
      const ids = [...exam.questions.map((q) => q.questionId), ...theoryExtra, ...scenarioExtra]
      expect(new Set(ids).size).toBe(110)
      expect(ids.every((id) => questionById.get(id)?.active)).toBe(true)
      const first = theory.map((q) => questionById.get(q.questionId)!)
      expect(new Set(first.map((q) => q.topicId)).size).toBe(34)
      expect(first.every((q) => !q.scenarioId)).toBe(true)
      expect(theoryExtra.every((id) => !questionById.get(id)?.scenarioId)).toBe(true)
      const second = scenario.map((q) => questionById.get(q.questionId)!)
      expect(second.filter((q) => q.blockId === 'II')).toHaveLength(4)
      expect(second.filter((q) => q.blockId === block)).toHaveLength(16)
      expect(second.every((q) => q.scenarioId === block)).toBe(true)
      expect(scenarioExtra.every((id) => questionById.get(id)?.scenarioId === block)).toBe(true)
    }
    expect(() => drawScenario(theoryQuestions, block)).toThrow(/Faltan preguntas/)
  })

  it('limita la práctica normal, el modo adaptativo y los minijuegos a teoría vigente', () => {
    const valid = new Set(theoryQuestions.map((q) => q.id))
    const session = createPracticeSession(bank, { count: bank.length })
    expect(new Set(session.questions.map((q) => q.questionId))).toEqual(valid)
    expect(new Set(selectAdaptiveQuestionIds(bank, [], [], bank.length))).toEqual(valid)
    for (const type of ['flashcards', 'speedrun', 'weakness', 'discard'] as const) {
      const game = createMinigameSession(bank, type)
      expect(game.questions.length).toBeGreaterThan(0)
      expect(game.questions.every((q) => valid.has(q.questionId))).toBe(true)
    }
  })

  it('recupera respuestas antiguas al importar sin contar su contenido como teoría nueva', async () => {
    const q = archivedQuestions[1]
    const attempt: Attempt = {
      id: 'anterior', sessionId: 'original', title: 'Historial', mode: 'practice',
      completedAt: '2026-03-10T09:00:00Z', durationSeconds: 50,
      questions: [{ questionId: q.id, part: 1 }],
      answers: { [q.id]: q.correctIndex }, scores: [], flagged: [], reviewTopicIds: [],
    }
    const state = parseImportedState(JSON.stringify({ ...createDefaultState(), attempts: [attempt] }))
    expect(needsQuestionArchive(state)).toBe(true)
    await loadQuestionArchive()
    expect(needsQuestionArchive(state)).toBe(false)
    const { attempts } = regradeState(state)
    expect(attempts[0].scores[0].correct).toBe(1)
    expect(getMasteryReport(attempts).cobertura.preguntasVistas).toBe(0)
    const review = createPracticeSession(bank, { count: 1, wrongQuestionIds: [q.id] })
    expect(review.questions[0].questionId).toBe(q.id)
  })
})
