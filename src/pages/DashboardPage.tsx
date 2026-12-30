import { useState } from 'react'
import type { CSSProperties } from 'react'
import type {
  AppView,
  Attempt,
  StudySettings,
  TopicStat,
  TrainerSession,
} from '../domain/types'
import { blocks, OFFICIAL_BOE_URL, topics } from '../data/syllabus'
import { theoryQuestions } from '../data/questions'
import { Icon } from '../components/Icons'
import { AdSlot } from '../components/Ads'
import {
  Button,
  EmptyState,
  PageHeader,
  ProgressBar,
  StatCard,
  Tag,
} from '../components/UI'
import { getBlockStats } from '../lib/statistics'

interface DashboardPageProps {
  stats: TopicStat[]
  attempts: Attempt[]
  settings: StudySettings
  weakTopics: TopicStat[]
  activeSession: TrainerSession | null
  onViewAttempt: (id: string) => void
  onPractice: (id: string) => void
  onNavigate: (view: AppView) => void
}

function percent(value: number) {
  return `${Math.round(value * 100)}%`
}

function shortDate(value: string) {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
  }).format(new Date(value))
}

export function DashboardPage({
  stats,
  attempts,
  settings,
  weakTopics,
  activeSession,
  onViewAttempt,
  onPractice,
  onNavigate,
}: DashboardPageProps) {
  const [now] = useState(() => Date.now())
  const correct = stats.reduce((sum, item) => sum + item.correct, 0)
  const wrong = stats.reduce((sum, item) => sum + item.wrong, 0)
  const blank = stats.reduce((sum, item) => sum + item.blank, 0)
  const answered = correct + wrong
  const presented = answered + blank
  const accuracy = answered === 0 ? 0 : correct / answered
  const net = presented ? (correct - wrong / 3) / presented : 0
  const blockStats = getBlockStats(stats)
  const studiedTopics = stats.filter((item) => item.correct + item.wrong > 0).length
  const focus = weakTopics[0]
  const recent = attempts.slice(-4).reverse()
  const today = new Date(now)
  const targetDate = Date.parse(settings.examDate)
  const daysLeft = Number.isFinite(targetDate)
    ? Math.max(0, Math.round((targetDate - Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000))
    : null
  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now)
    date.setDate(date.getDate() - (6 - index))
    const value = attempts.reduce((sum, attempt) => {
      const sameDay = new Date(attempt.completedAt).toDateString() === date.toDateString()
      return sameDay ? sum + attempt.questions.length : sum
    }, 0)
    return { date, value }
  })
  const targetProgress = Math.min(
    100,
    Math.round(((Math.max(0, net) * 100) / Math.max(1, settings.targetScore)) * 100),
  )

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Panel de preparación"
        title="Entrenador de oposiciones TAI"
        description={`Practica gratis los ${topics.length} temas del programa de 2026 con ${theoryQuestions.length} preguntas de teoría, dos supuestos y explicaciones para cada opción. Sin registro.`}
        action={
          <Button icon="play" onClick={() => onNavigate('practice')}>
            Empezar práctica
          </Button>
        }
      />
      {activeSession ? (
        <button
          className="active-banner"
          onClick={() =>
            onNavigate(
              activeSession.mode === 'minigame'
                ? 'minigames'
                : activeSession.mode === 'exam'
                  ? 'exam'
                  : 'practice',
            )
          }
          type="button"
        >
          <span className="active-banner-icon">
            <Icon name="clock" size={19} />
          </span>
          <span>
            <strong>Tienes una sesión a medias</strong>
            <small>
              {activeSession.title} ·{' '}
              {
                activeSession.questions.filter(
                  (item) =>
                    activeSession.answers[item.questionId] !== undefined,
                ).length
              }{' '}
              de {activeSession.questions.length} respondidas
            </small>
          </span>
          <Icon name="arrow" size={18} />
        </button>
      ) : null}
      <section className="dashboard-minigame-card">
        <div className="dashboard-minigame-icon">
          <Icon name="grid" size={22} />
        </div>
        <div>
          <span className="section-kicker">Acceso rápido</span>
          <h2>Minijuegos</h2>
          <p>Flashcards, speedrun, debilidades y descarte.</p>
        </div>
        <Button icon="grid" onClick={() => onNavigate('minigames')}>
          Abrir Minijuegos
        </Button>
      </section>
      <div className="stats-grid">
        <StatCard
          detail={`${answered} respondidas`}
          icon="target"
          label="Precisión global"
          tone="purple"
          value={percent(accuracy)}
        />
        <StatCard
          detail={`${studiedTopics} de ${topics.length} temas`}
          icon="book"
          label="Cobertura"
          tone="teal"
          value={percent(studiedTopics / topics.length)}
        />
        <StatCard
          detail={`${wrong} ${wrong === 1 ? 'error' : 'errores'} · ${blank} en blanco`}
          icon="chart"
          label="Puntuación neta"
          tone="orange"
          value={presented ? percent(net) : '—'}
        />
        <StatCard
          detail={daysLeft === null ? 'Configúrala en Plan' : 'Días hasta tu fecha objetivo'}
          icon="calendar"
          label="Plan personal"
          tone="rose"
          value={daysLeft === null ? '—' : String(daysLeft)}
        />
      </div>
      <div className="dashboard-grid">
        <section className="panel focus-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">Plan de hoy</span>
              <h2>Una sesión bien elegida vale más que diez al azar.</h2>
            </div>
            <span className="panel-icon">
              <Icon name="calendar" size={20} />
            </span>
          </div>
          {focus ? (
            <div className="focus-content">
              <div
                className="focus-ring"
                style={
                  {
                    '--ring-progress': `${Math.max(8, focus.adjustedScore * 100)}%`,
                  } as CSSProperties
                }
              >
                <strong>{percent(Math.max(0, focus.adjustedScore))}</strong>
                <span>ajustado</span>
              </div>
              <div className="focus-copy">
                <Tag tone="warning">Prioridad</Tag>
                <h3>{focus.topicId.replace('-T', ' · Tema ')}</h3>
                <p>
                  {topics.find((topic) => topic.id === focus.topicId)?.title}
                </p>
                <small>
                  {focus.presented} {focus.presented === 1 ? 'pregunta' : 'preguntas'} ·{' '}
                  {focus.correct} {focus.correct === 1 ? 'acierto' : 'aciertos'}
                </small>
                <Button variant="soft" onClick={() => onPractice(focus.topicId)}>
                  Entrenar este tema <Icon name="arrow" size={15} />
                </Button>
              </div>
            </div>
          ) : (
            <EmptyState
              description="Cuando registres respuestas, aquí aparecerá el siguiente foco de estudio."
              icon="target"
              title="Tu mapa está limpio"
              action={
                <Button
                  variant="secondary"
                  onClick={() => onNavigate('syllabus')}
                >
                  Ver temario
                </Button>
              }
            />
          )}
        </section>
        <section className="panel target-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">Objetivo de entrenamiento</span>
              <h2>Tu objetivo de puntuación neta</h2>
            </div>
            <span className="panel-icon panel-icon-teal">
              <Icon name="target" size={20} />
            </span>
          </div>
          <div className="target-number">
            <strong>{settings.targetScore}</strong>
            <span>/ 100</span>
          </div>
          <ProgressBar
            label="Progreso hacia tu objetivo"
            tone="teal"
            value={targetProgress}
          />
          <p className="muted-copy">
            El simulacro calcula aciertos menos un tercio de los errores. Los
            blancos no restan.
          </p>
          <Button
            icon="clipboard"
            onClick={() => onNavigate('exam')}
            variant="secondary"
          >
            Ver formato oficial
          </Button>
        </section>
      </div>
      <div className="dashboard-grid lower-grid">
        <section className="panel block-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">Mapa del temario</span>
              <h2>Rendimiento por bloque</h2>
            </div>
            <button
              className="text-button"
              onClick={() => onNavigate('statistics')}
              type="button"
            >
              Ver detalle <Icon name="arrow" size={14} />
            </button>
          </div>
          <div className="block-list">
            {blocks.map((block) => {
              const data = blockStats[block.id]
              const value =
                data.answered === 0
                  ? 0
                  : Math.round((data.correct / data.answered) * 100)
              return (
                <div className="block-row" key={block.id}>
                  <span
                    className="block-dot"
                    style={{ background: block.accent }}
                  />
                  <span className="block-name">
                    <strong>{block.shortTitle}</strong>
                    <small>{data.answered} preguntas</small>
                  </span>
                  <div className="block-progress">
                    <ProgressBar
                      tone={
                        block.id === 'I'
                          ? 'purple'
                          : block.id === 'II'
                            ? 'teal'
                            : block.id === 'III'
                              ? 'orange'
                              : 'rose'
                      }
                      value={value}
                    />
                  </div>
                  <strong className="block-percent">
                    {data.answered ? `${value}%` : '—'}
                  </strong>
                </div>
              )
            })}
          </div>
        </section>
        <section className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">Constancia</span>
              <h2>Últimos 7 días</h2>
            </div>
            <span className="activity-total">
              {weeklyActivity.reduce((sum, day) => sum + day.value, 0)} <small>preguntas</small>
            </span>
          </div>
          <div className="activity-chart" aria-label="Preguntas por día">
            {weeklyActivity.map(({ date, value }) => {
              return (
                <div className="activity-day" key={date.toDateString()} title={`${value} preguntas`}>
                  <div className="activity-bar-wrap">
                    <span
                      className="activity-bar"
                      style={{
                        height: `${Math.max(6, Math.min(100, value * 5))}%`,
                      }}
                    />
                  </div>
                  <small>
                    {new Intl.DateTimeFormat('es-ES', { weekday: 'short' })
                      .format(date)
                      .slice(0, 2)}
                  </small>
                </div>
              )
            })}
          </div>
        </section>
      </div>
      <section className="panel history-panel">
        <div className="panel-heading">
          <div>
            <span className="section-kicker">Historial</span>
            <h2>Últimos intentos</h2>
          </div>
          <button
            className="text-button"
            onClick={() => onNavigate('statistics')}
            type="button"
          >
            Ver todos <Icon name="arrow" size={14} />
          </button>
        </div>
        {recent.length ? (
          <div className="attempt-table">
            {recent.map((attempt) => {
              const score = attempt.scores.reduce(
                (sum, item) => sum + item.estimated,
                0,
              )
              return (
                <button
                  className="attempt-row"
                  key={attempt.id}
                  onClick={() => onViewAttempt(attempt.id)}
                  type="button"
                >
                  <span className="attempt-icon">
                    <Icon
                      name={
                        attempt.mode === 'exam'
                          ? 'clipboard'
                          : attempt.mode === 'minigame'
                            ? 'grid'
                            : 'play'
                      }
                      size={16}
                    />
                  </span>
                  <span className="attempt-name">
                    <strong>{attempt.title}</strong>
                    <small>
                      {shortDate(attempt.completedAt)} ·{' '}
                      {attempt.questions.length} preguntas
                    </small>
                  </span>
                  <span
                    className={`attempt-status ${attempt.scores.every((part) => part.passed) ? 'status-good' : 'status-warn'}`}
                  >
                    {score.toFixed(1).replace('.', ',')} / 100
                  </span>
                  <Icon name="chevron" size={16} />
                </button>
              )
            })}
          </div>
        ) : (
          <EmptyState
            description="Haz una práctica o un simulacro para construir tu historial."
            icon="clock"
            title="Aún no hay intentos"
          />
        )}
      </section>
      <section className="panel seo-content-panel">
        <div className="seo-content-copy">
          <span className="section-kicker">Guía rápida</span>
          <h2>Qué incluye el entrenador</h2>
          <p>
            Esta aplicación reúne el temario de {topics.length} temas en 4
            bloques, {theoryQuestions.length} preguntas propias, tests con
            explicación, simulacro cronometrado, repasos espaciados y minijuegos
            para transformar el estudio en práctica.
          </p>
          <p>
            El progreso se guarda en tu navegador. Para la segunda parte,
            practica el <a href="./supuesto-tai-desarrollo.html">supuesto de desarrollo</a> o
            el <a href="./supuesto-tai-sistemas.html">supuesto de sistemas</a>.
            Ambos incluyen tecnología básica y materiales propios de práctica.
          </p>
        </div>
        <div className="seo-content-actions">
          <a href={OFFICIAL_BOE_URL} rel="noreferrer" target="_blank">
            Ver convocatoria oficial <Icon name="arrow" size={14} />
          </a>
          <Button
            icon="book"
            onClick={() => onNavigate('syllabus')}
            variant="secondary"
          >
            Explorar temario
          </Button>
        </div>
      </section>
      <AdSlot slot={import.meta.env.VITE_ADSENSE_SLOT ?? ''} />
    </div>
  )
}
