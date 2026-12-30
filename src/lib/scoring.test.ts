import { describe, expect, it } from 'vitest'
import { activeQuestions, questionById } from '../data/questions'
import { scoreQuestions, scoreSession, overallScore } from './scoring'

function entry(questionId: string, part: 1 | 2 = 1) {
  return { questionId, part }
}

describe('scoreQuestions', () => {
  it('conserva los tercios hasta el último redondeo de la práctica', () => {
    const items = activeQuestions.slice(0, 12)
    const answers = Object.fromEntries(items.map((q, i) => [
      q.id, i < 4 ? q.correctIndex : (q.correctIndex + 1) % 4,
    ]))
    const [score] = scoreSession({
      mode: 'practice', questions: items.map(q => entry(q.id)), answers,
    }, questionById)
    expect(score).toMatchObject({ correct: 4, wrong: 8, blank: 0, direct: 1.3, estimated: 11.1 })
  })

  it('suma los tercios de ambas partes antes de redondear', () => {
    const q = activeQuestions[0]!
    const scores = scoreSession({
      mode: 'exam', questions: [entry(q.id), { questionId: q.id, part: 2 }],
      answers: { [q.id]: (q.correctIndex + 1) % 4 },
    }, questionById)
    expect(overallScore(scores).direct).toBe(-0.7)
  })

  it('aplica aciertos menos un tercio de los errores', () => {
    const [first, second] = activeQuestions
    expect(first).toBeDefined()
    expect(second).toBeDefined()
    if (!first || !second) return
    const score = scoreQuestions(
      [entry(first.id), entry(second.id)],
      { [first.id]: first.correctIndex, [second.id]: (second.correctIndex + 1) % 4 },
      questionById,
      1,
    )
    expect(score.correct).toBe(1)
    expect(score.wrong).toBe(1)
    expect(score.direct).toBe(0.7)
  })

  it('no penaliza los blancos y limita la estimación a 50', () => {
    const first = activeQuestions[0]
    expect(first).toBeDefined()
    if (!first) return
    const score = scoreQuestions([entry(first.id)], {}, questionById, 1)
    expect(score.blank).toBe(1)
    expect(score.direct).toBe(0)
    expect(score.estimated).toBe(0)
    expect(score.passed).toBe(false)
  })

  it('calcula el total solo cuando todas las partes pasan', () => {
    const passing = { part: 1 as const, total: 1, correct: 1, wrong: 0, blank: 0, direct: 1, estimated: 25, threshold: 25, passed: true }
    const failing = { ...passing, estimated: 20, passed: false }
    expect(overallScore([passing, passing]).passed).toBe(true)
    expect(overallScore([passing, failing]).passed).toBe(false)
  })
})
