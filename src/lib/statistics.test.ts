import { describe, expect, it } from 'vitest'
import { examRules } from '../data/syllabus'
import type { Attempt } from '../domain/types'
import { SECONDS_PER_SCORED_QUESTION, getPace, updateTopicReviews } from './statistics'
import { createExamSession } from './session'
import { activeQuestions, questionById, theoryQuestions } from '../data/questions'

describe('repaso por tema', () => {
  const [a, b] = theoryQuestions.filter((q) => q.topicId === theoryQuestions[0].topicId)
  const dia = new Date('2026-01-01T10:00:00Z')
  const intento: Attempt = {
    id: 'repaso', sessionId: 'repaso', title: 'Dos preguntas', mode: 'practice',
    completedAt: dia.toISOString(), durationSeconds: 30,
    questions: [a, b].map((q) => ({ questionId: q.id, part: 1 })),
    answers: { [a.id]: a.correctIndex, [b.id]: b.correctIndex },
    scores: [], flagged: [], reviewTopicIds: [],
  }

  it('avanza solo un nivel por sesión perfecta y limita el intervalo a 60 días', () => {
    let revisiones = {}
    for (const [nivel, fecha] of [
      [1, '2026-01-04'], [2, '2026-01-08'], [3, '2026-01-15'],
      [4, '2026-01-31'], [5, '2026-03-02'], [5, '2026-03-02'],
    ]) {
      revisiones = updateTopicReviews(revisiones, intento, questionById, dia)
      expect(revisiones).toMatchObject({ [a.topicId]: { level: nivel, dueAt: fecha } })
    }
  })

  it.each(['fallo', 'blanco'])('programa el tema para mañana si hay un %s antes de un acierto', (tipo) => {
    const anterior = updateTopicReviews({}, intento, questionById, dia)
    const respuestas = { ...intento.answers }
    if (tipo === 'blanco') delete respuestas[a.id]
    else respuestas[a.id] = (a.correctIndex + 1) % 4
    const siguiente = updateTopicReviews(anterior, { ...intento, answers: respuestas }, questionById, dia)
    expect(siguiente[a.topicId]).toMatchObject({ level: 0, dueAt: '2026-01-02' })
    expect(anterior[a.topicId].level).toBe(1)
  })
})

describe('ritmo respecto al examen', () => {
  it('deriva la referencia de las reglas de la convocatoria', () => {
    // El numero que se enseña al alumno no puede ser una constante suelta: si
    // una convocatoria futura cambia la duracion o el numero de preguntas, la
    // referencia tiene que moverse con ella.
    expect(SECONDS_PER_SCORED_QUESTION).toBe(
      (examRules.durationMinutes * 60) /
        (examRules.theoryQuestions + examRules.scenarioQuestions),
    )
    expect(SECONDS_PER_SCORED_QUESTION).toBe(72)
  })

  it('la referencia casa con las preguntas que trae el simulacro', () => {
    // Si el simulacro dejara de montar 80 + 20, la referencia de 72 s estaria
    // midiendo un examen que ya no se hace.
    const session = createExamSession(activeQuestions, 'III', new Date('2026-01-01'))
    expect(session.questions).toHaveLength(
      examRules.theoryQuestions + examRules.scenarioQuestions,
    )
  })

  it('calcula segundos por pregunta', () => {
    expect(getPace(7200, 100)).toBe(72)
    expect(getPace(3600, 100)).toBe(36)
    expect(getPace(4300, 100)).toBe(43)
  })

  it('se calla cuando no hay nada que medir', () => {
    // Un intento sin duracion o sin preguntas daria un cero que se leeria como
    // un ritmo perfecto, que es lo contrario de lo que paso.
    expect(getPace(0, 100)).toBeNull()
    expect(getPace(600, 0)).toBeNull()
    expect(getPace(-5, 100)).toBeNull()
  })
})
