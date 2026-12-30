import type {
  BlockId,
  Difficulty,
  ExamPart,
  Question,
  SessionQuestion,
  SessionMode,
  TrainerSession,
} from '../domain/types'
import { blocks, examRules, topics } from '../data/syllabus'

export interface PracticeOptions {
  difficulty?: Difficulty
  blockIds?: BlockId[]
  topicIds?: string[]
  count: number
  mode?: Extract<SessionMode, 'practice' | 'review'>
  immediateFeedback?: boolean
  wrongQuestionIds?: string[]
  questionIds?: string[]
  selectionStrategy?: 'random' | 'adaptive'
  title?: string
  now?: Date
}

export function makeId(prefix: string): string {
  const random =
    globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)
  return `${prefix}-${random}`
}

export function shuffle<T>(items: T[], random = Math.random): T[] {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    const current = copy[index]
    const swap = copy[swapIndex]
    if (current !== undefined && swap !== undefined) {
      copy[index] = swap
      copy[swapIndex] = current
    }
  }
  return copy
}

function takeRandom<T>(items: T[], count: number, random = Math.random): T[] {
  return shuffle(items, random).slice(0, count)
}

function toSessionQuestions(
  questions: Question[],
  part: ExamPart,
): SessionQuestion[] {
  return questions.map((question) => ({ questionId: question.id, part }))
}

export function createPracticeSession(
  allQuestions: Question[],
  options: PracticeOptions,
): TrainerSession {
  const now = options.now ?? new Date()
  const blockSet = new Set(options.blockIds ?? [])
  const topicSet = new Set(options.topicIds ?? [])
  const wrongSet = new Set(options.wrongQuestionIds ?? [])
  const questionSet = new Set(options.questionIds ?? [])
  const filtered = allQuestions.filter((question) => {
    // Solo se vuelve al banco anterior al repetir un fallo de un intento guardado.
    if (!question.active && !wrongSet.has(question.id)) return false
    if (question.scenarioId && !options.questionIds && !options.wrongQuestionIds) {
      return false
    }
    if (options.blockIds && !blockSet.has(question.blockId)) return false
    if (options.topicIds && !topicSet.has(question.topicId)) return false
    if (options.difficulty && question.difficulty !== options.difficulty) return false
    if (options.wrongQuestionIds && !wrongSet.has(question.id)) return false
    if (options.questionIds && !questionSet.has(question.id)) return false
    return true
  })
  const selected = options.questionIds
    ? [...questionSet]
        .map((questionId) =>
          filtered.find((question) => question.id === questionId),
        )
        .filter((question): question is Question => Boolean(question))
        .slice(0, options.count)
    : takeRandom(filtered, options.count)
  return {
    id: makeId('practice'),
    mode: options.mode ?? 'practice',
    title: options.title ?? 'Sesión de práctica',
    selectionStrategy: options.selectionStrategy ?? 'random',
    createdAt: now.toISOString(),
    startedAt: now.toISOString(),
    questions: toSessionQuestions(selected, 1),
    answers: {},
    flagged: [],
    immediateFeedback: options.immediateFeedback ?? true,
    submitted: false,
  }
}

// Reparto editorial para practicar ambos bloques. El BOE no fija un cupo
// por bloque. El orden de los documentos se conserva al estudiar el caso.
export function drawScenario(allQuestions: Question[], block: 'III' | 'IV') {
  const linked = allQuestions.filter((q) => q.active && q.scenarioId === block)
  const basic = shuffle(linked.filter((q) => q.blockId === 'II'))
  const specialty = shuffle(linked.filter((q) => q.blockId === block))
  const basicCount = 4
  const mainCount = examRules.scenarioQuestions - basicCount
  if (
    basic.length < basicCount + 1 ||
    specialty.length < mainCount + examRules.scenarioReserves - 1
  ) {
    throw new Error(`Faltan preguntas o reservas del supuesto II + ${block}.`)
  }
  const picked = new Set([
    ...basic.slice(0, basicCount),
    ...specialty.slice(0, mainCount),
  ])
  return {
    selected: linked.filter((q) => picked.has(q)),
    reserves: shuffle([
      ...basic.slice(basicCount, basicCount + 1),
      ...specialty.slice(mainCount, mainCount + examRules.scenarioReserves - 1),
    ]),
  }
}

export function createExamSession(
  allQuestions: Question[],
  scenarioBlock: 'III' | 'IV',
  now = new Date(),
): TrainerSession {
  const { selected: scenarioSelected, reserves: scenarioReserves } =
    drawScenario(allQuestions, scenarioBlock)
  const available = allQuestions.filter((q) => q.active && !q.scenarioId)
  // Una pregunta de cada tema y el resto al azar dentro del mismo bloque.
  const weights: Record<BlockId, number> = { I: 22, II: 13, III: 20, IV: 25 }
  const theory: Question[] = []
  const remaining: Question[] = []
  for (const { id } of blocks) {
    const pool = shuffle(available.filter((q) => q.blockId === id))
    const sample = new Set<Question>()
    for (const topic of topics.filter((t) => t.blockId === id)) {
      const first = pool.find((q) => q.topicId === topic.id)
      if (!first) throw new Error(`Faltan preguntas de teoría en ${topic.id}.`)
      sample.add(first)
    }
    const extra = weights[id] - sample.size
    const others = pool.filter((q) => !sample.has(q))
    theory.push(...sample, ...others.slice(0, extra))
    remaining.push(...others.slice(extra))
  }
  if (
    theory.length !== examRules.theoryQuestions ||
    remaining.length < examRules.theoryReserves
  ) {
    throw new Error('El banco de teoría no permite completar el simulacro.')
  }
  const reserves = takeRandom(remaining, examRules.theoryReserves)
  const expiresAt = new Date(
    now.getTime() + examRules.durationMinutes * 60_000,
  ).toISOString()

  return {
    id: makeId('exam'),
    mode: 'exam',
    title: `Simulacro orientativo · ${scenarioBlock === 'III' ? 'Desarrollo' : 'Sistemas y comunicaciones'}`,
    createdAt: now.toISOString(),
    startedAt: now.toISOString(),
    expiresAt,
    scenarioBlock,
    questions: [
      ...toSessionQuestions(shuffle(theory), 1),
      ...toSessionQuestions(scenarioSelected, 2),
    ],
    reserveQuestionIds: reserves.map((question) => question.id),
    scenarioReserveQuestionIds: scenarioReserves.map((question) => question.id),
    answers: {},
    flagged: [],
    immediateFeedback: false,
    submitted: false,
  }
}

export function getSessionProgress(session: TrainerSession): {
  answered: number
  total: number
  percent: number
} {
  const total = session.questions.length
  const answered = session.questions.filter(
    (entry) => session.answers[entry.questionId] !== undefined,
  ).length
  return {
    answered,
    total,
    percent: total === 0 ? 0 : Math.round((answered / total) * 100),
  }
}

export function getRemainingSeconds(
  session: TrainerSession,
  now = Date.now(),
): number {
  if (!session.expiresAt) return Number.POSITIVE_INFINITY
  return Math.max(
    0,
    Math.ceil((new Date(session.expiresAt).getTime() - now) / 1000),
  )
}

export function formatTimer(seconds: number): string {
  if (!Number.isFinite(seconds)) return 'Sin límite'
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const rest = seconds % 60
  return [hours, minutes, rest]
    .map((value) => String(value).padStart(2, '0'))
    .join(':')
}
