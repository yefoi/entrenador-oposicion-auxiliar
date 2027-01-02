import { Suspense, lazy, useCallback, useMemo, useState } from 'react'
import type { AppView } from './domain/types'
import {
  activeQuestions,
  loadQuestionArchive,
  needsQuestionArchive,
  questionById,
  theoryQuestions,
} from './data/questions'
import { useTrainer } from './hooks/useTrainer'
import { hasSeenOnboarding, loadTrainerState } from './lib/storage'
import { currentSearch, readDeepLink } from './lib/deeplink'
import {
  createExamSession,
  createPracticeSession,
  drawScenario,
  type PracticeOptions,
} from './lib/session'
import { createMinigameSession, type MinigameOptions } from './lib/minigames'
import { Button, Modal } from './components/UI'
import { AppShell } from './components/AppShell'
import { Onboarding } from './components/Onboarding'
import { RouteLoading } from './components/RouteLoading'
import { RouteErrorBoundary } from './components/RouteErrorBoundary'
import { DashboardPage } from './pages/DashboardPage'

const ExamSetupPage = lazy(() =>
  import('./pages/ExamSetupPage').then((m) => ({ default: m.ExamSetupPage })),
)
const PlanPage = lazy(() =>
  import('./pages/PlanPage').then((m) => ({ default: m.PlanPage })),
)
const PracticeSetupPage = lazy(() =>
  import('./pages/PracticeSetupPage').then((m) => ({
    default: m.PracticeSetupPage,
  })),
)
const ResultsPage = lazy(() =>
  import('./pages/ResultsPage').then((m) => ({ default: m.ResultsPage })),
)
const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage })),
)
const MinigamesPage = lazy(() =>
  import('./pages/MinigamesPage').then((m) => ({ default: m.MinigamesPage })),
)
const MinigameSessionPage = lazy(() =>
  import('./pages/MinigameSessionPage').then((m) => ({
    default: m.MinigameSessionPage,
  })),
)
const SessionPage = lazy(() =>
  import('./pages/SessionPage').then((m) => ({ default: m.SessionPage })),
)
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
)
const StatisticsPage = lazy(() =>
  import('./pages/StatisticsPage').then((m) => ({ default: m.StatisticsPage })),
)
const SyllabusPage = lazy(() =>
  import('./pages/SyllabusPage').then((m) => ({ default: m.SyllabusPage })),
)

type PendingStart =
  | { kind: 'practice'; options: PracticeOptions }
  | { kind: 'exam'; scenario: 'III' | 'IV' }
  | { kind: 'minigame'; options: MinigameOptions }

type InitialProgress = ReturnType<typeof loadTrainerState>

const WithHistory = lazy(async () => {
  await loadQuestionArchive()
  return { default: TrainerApp }
})

function App() {
  const [initial] = useState(loadTrainerState)
  const [history] = useState(() => needsQuestionArchive(initial.state))
  if (!history) return <TrainerApp initial={initial} />
  return (
    <RouteErrorBoundary>
      <Suspense fallback={<RouteLoading label="Recuperando tu historial" />}>
        <WithHistory initial={initial} />
      </Suspense>
    </RouteErrorBoundary>
  )
}

function practiceSession(options: PracticeOptions) {
  const bank = options.wrongQuestionIds ? [...questionById.values()] : activeQuestions
  return createPracticeSession(bank, options)
}

function TrainerApp({ initial }: { initial: InitialProgress }) {
  const trainer = useTrainer(initial)
  const deepLink = useMemo(() => readDeepLink(currentSearch()), [])
  const [showOnboarding, setShowOnboarding] = useState(
    () => !deepLink.view && !hasSeenOnboarding(),
  )
  const [view, setView] = useState<AppView>(deepLink.view ?? 'dashboard')
  const [selectedAttemptId, setSelectedAttemptId] = useState<string | null>(
    null,
  )
  const [practiceTopicId, setPracticeTopicId] = useState<string | undefined>(
    deepLink.topicId,
  )
  const [practiceBlockId, setPracticeBlockId] = useState<
    'I' | 'II' | 'III' | 'IV' | undefined
  >(deepLink.blockId)
  const [practiceCount, setPracticeCount] = useState(deepLink.count)
  const [pendingStart, setPendingStart] = useState<PendingStart | null>(null)
  const [exitPending, setExitPending] = useState(false)

  const navigate = useCallback((next: AppView) => {
    setView(next)
    if (next !== 'results') setSelectedAttemptId(null)
    if (next !== 'practice') {
      setPracticeTopicId(undefined)
      setPracticeCount(undefined)
      setPracticeBlockId(undefined)
    }
  }, [])

  const viewAttempt = (id: string) => {
    setSelectedAttemptId(id)
    navigate('results')
  }
  const practiceTopic = (id: string) => {
    setPracticeBlockId(undefined)
    setPracticeTopicId(id)
    setPracticeCount(undefined)
    setView('practice')
  }

  const startPractice = useCallback(
    (options: PracticeOptions) => {
      if (trainer.activeSession) {
        setPendingStart({ kind: 'practice', options })
        return
      }
      const session = practiceSession(options)
      trainer.addSession(session)
      setView('practice')
    },
    [trainer],
  )

  const startExam = useCallback(
    (scenario: 'III' | 'IV') => {
      if (trainer.activeSession) {
        setPendingStart({ kind: 'exam', scenario })
        return
      }
      const session = createExamSession(activeQuestions, scenario)
      trainer.addSession(session)
      setView('exam')
    },
    [trainer],
  )

  const startMinigame = useCallback(
    (options: MinigameOptions) => {
      if (trainer.activeSession) {
        setPendingStart({ kind: 'minigame', options })
        return
      }
      const session = createMinigameSession(theoryQuestions, options)
      trainer.addSession(session)
      setView('minigames')
    },
    [trainer],
  )

  const abandonActive = useCallback(() => {
    if (trainer.activeSession) trainer.discardSession(trainer.activeSession.id)
    setPendingStart(null)
  }, [trainer])

  const confirmPending = useCallback(() => {
    const pending = pendingStart
    setPendingStart(null)
    if (!pending) return
    abandonActive()
    if (pending.kind === 'practice') {
      const session = practiceSession(pending.options)
      trainer.addSession(session)
      setView('practice')
      return
    }
    if (pending.kind === 'exam') {
      const session = createExamSession(activeQuestions, pending.scenario)
      trainer.addSession(session)
      setView('exam')
      return
    }
    const session = createMinigameSession(theoryQuestions, pending.options)
    trainer.addSession(session)
    setView('minigames')
  }, [pendingStart, trainer, abandonActive])

  const resumeActive = useCallback(() => {
    setPendingStart(null)
    const mode = trainer.activeSession?.mode
    setView(
      mode === 'minigame' ? 'minigames' : mode === 'exam' ? 'exam' : 'practice',
    )
  }, [trainer.activeSession])

  /**
   * Salir de una sesion tiene que descartarla, no solo cambiar de vista: la
   * pantalla de la sesion se dibuja cuando la vista coincide con su modo y hay
   * sesion activa, asi que navegar a esa misma vista la volvia a mostrar y el
   * boton parecia no hacer nada.
   *
   * Si no se ha respondido nada no hay nada que perder y se sale sin preguntar;
   * con respuestas de por medio se pide confirmacion, porque descartar borra el
   * trabajo hecho.
   */
  const exitActive = useCallback(() => {
    const session = trainer.activeSession
    if (!session) return
    if (Object.keys(session.answers).length > 0) {
      setExitPending(true)
      return
    }
    trainer.discardSession(session.id)
    setView(
      session.mode === 'minigame'
        ? 'minigames'
        : session.mode === 'exam'
          ? 'exam'
          : 'practice',
    )
  }, [trainer])

  const confirmExit = useCallback(() => {
    const session = trainer.activeSession
    setExitPending(false)
    if (!session) return
    trainer.discardSession(session.id)
    setView(
      session.mode === 'minigame'
        ? 'minigames'
        : session.mode === 'exam'
          ? 'exam'
          : 'practice',
    )
  }, [trainer])

  const submitActive = useCallback(
    (durationSeconds: number) => {
      if (!trainer.activeSession) return
      const attempt = trainer.submitSession(
        trainer.activeSession.id,
        durationSeconds,
      )
      if (attempt) setSelectedAttemptId(attempt.id)
      setView('results')
    },
    [trainer],
  )

  const repeatWrong = useCallback(
    (questionIds: string[]) => {
      if (!questionIds.length) return
      startPractice({
        count: questionIds.length,
        wrongQuestionIds: questionIds,
        immediateFeedback: true,
        title: 'Repaso de errores',
      })
    },
    [startPractice],
  )

  /**
   * Estudiar un supuesto sin sentarse el simulacro entero: sus veinte preguntas,
   * con sus materiales, correccion inmediata y sin reloj. Las preguntas se
   * toman en el orden del caso, que va recorriendo las tareas del enunciado.
   */
  const practiceScenario = useCallback(
    (scenario: 'III' | 'IV') => {
      const questionIds = drawScenario(activeQuestions, scenario).selected.map(
        (question) => question.id,
      )
      startPractice({
        count: questionIds.length,
        questionIds,
        immediateFeedback: true,
        title: `Supuesto práctico · II + ${scenario}`,
      })
    },
    [startPractice],
  )

  const selectedAttempt = useMemo(
    () =>
      trainer.state.attempts.find(
        (attempt) => attempt.id === selectedAttemptId,
      ) ??
      trainer.state.attempts[trainer.state.attempts.length - 1] ??
      null,
    [selectedAttemptId, trainer.state.attempts],
  )
  const practiceSessionVisible =
    view === 'practice' && trainer.activeSession?.mode === 'practice'
  const examSessionVisible =
    view === 'exam' && trainer.activeSession?.mode === 'exam'
  const minigameSessionVisible =
    view === 'minigames' && trainer.activeSession?.mode === 'minigame'
  const { activeSession, answerQuestion, toggleFlag } = trainer
  const answerActive = useCallback(
    (questionId: string, answer?: number) => {
      if (!activeSession || activeSession.submitted ||
          !activeSession.questions.some(item => item.questionId === questionId)) return
      if (answer !== undefined && (!Number.isInteger(answer) || answer < 0 || answer > 3)) return
      if (answer !== undefined && activeSession.answers[questionId] === undefined) {
        window.dispatchEvent(new Event('plaza:respuesta'))
      }
      answerQuestion(activeSession.id, questionId, answer)
    },
    [activeSession, answerQuestion],
  )
  const flagActive = useCallback(
    (questionId: string) => {
      if (activeSession) toggleFlag(activeSession.id, questionId)
    },
    [activeSession, toggleFlag],
  )

  return (
    <div
      className={
        trainer.state.settings.reducedMotion ? 'app reduced-motion' : 'app'
      }
    >
      <AppShell
        activeSession={trainer.activeSession}
        onNavigate={navigate}
        view={view}
      >
        {trainer.recovered ? (
          <div className="recovery-banner">
            <strong>Recuperación local</strong>
            <span>
              Se ha restaurado una copia válida del progreso. Si no reconoces
              los datos, exporta o borra desde Ajustes.
            </span>
          </div>
        ) : null}
        {!trainer.storageAvailable ? (
          <div className="storage-banner">
            <strong>El navegador no permite guardar.</strong> La sesión seguirá
            funcionando, pero exporta tu progreso antes de cerrar.
          </div>
        ) : null}
        {trainer.storageAvailable && trainer.storageStatus === 'quota' ? (
          <div className="storage-banner">
            <strong>Almacenamiento local lleno.</strong> Exporta una copia desde
            Ajustes y borra los intentos antiguos para seguir guardando.
          </div>
        ) : null}
        {view === 'dashboard' ? (
          <DashboardPage
            activeSession={trainer.activeSession}
            attempts={trainer.state.attempts}
            onViewAttempt={viewAttempt}
            onPractice={practiceTopic}
            onNavigate={navigate}
            settings={trainer.state.settings}
            stats={trainer.stats}
            weakTopics={trainer.weakTopics}
          />
        ) : null}
        {view !== 'dashboard' ? (
          <RouteErrorBoundary>
            <Suspense fallback={<RouteLoading />}>
              {view === 'syllabus' ? (
                <SyllabusPage
                  onStart={(topicId, blockId) => {
                    setPracticeTopicId(topicId)
                    setPracticeCount(undefined)
                    setPracticeBlockId(blockId)
                    setView('practice')
                  }}
                  stats={trainer.stats}
                />
              ) : null}
              {view === 'minigames' && !minigameSessionVisible ? (
                <MinigamesPage
                  activeSession={trainer.activeSession}
                  onNavigate={navigate}
                  onStart={startMinigame}
                  reviewTopicIds={trainer.reviewQueue.map(
                    (review) => review.topicId,
                  )}
                  weakTopicIds={trainer.weakTopics
                    .filter((topic) => topic.status === 'weak')
                    .map((topic) => topic.topicId)}
                />
              ) : null}
              {view === 'minigames' &&
              minigameSessionVisible &&
              trainer.activeSession ? (
                <MinigameSessionPage
                  key={trainer.activeSession.id}
                  onAnswer={answerActive}
                  onExit={exitActive}
                  onFlag={flagActive}
                  onSubmit={submitActive}
                  questionById={questionById}
                  session={trainer.activeSession}
                />
              ) : null}
              {view === 'practice' && !practiceSessionVisible ? (
                <PracticeSetupPage
                  initialBlockId={practiceBlockId}
                  initialTopicId={practiceTopicId}
                  initialCount={practiceCount}
                  onNavigate={navigate}
                  onStart={startPractice}
                  showExplanations={trainer.state.settings.showExplanations}
                  stats={trainer.stats}
                  adaptiveQuestionIds={trainer.adaptiveQuestionIds}
                />
              ) : null}
              {view === 'practice' &&
              practiceSessionVisible &&
              trainer.activeSession ? (
                <SessionPage
                  key={trainer.activeSession.id}
                  onAnswer={answerActive}
                  onExit={exitActive}
                  onFlag={flagActive}
                  onSubmit={submitActive}
                  questionById={questionById}
                  session={trainer.activeSession}
                />
              ) : null}
              {view === 'exam' && !examSessionVisible ? (
                <ExamSetupPage
                  initialScenario={deepLink.scenario}
                  activeSession={
                    examSessionVisible
                      ? trainer.activeSession
                      : trainer.activeSession?.mode === 'exam'
                        ? trainer.activeSession
                        : null
                  }
                  onStart={startExam}
                  onPracticeScenario={practiceScenario}
                />
              ) : null}
              {view === 'exam' &&
              examSessionVisible &&
              trainer.activeSession ? (
                <SessionPage
                  key={trainer.activeSession.id}
                  onAnswer={answerActive}
                  onExit={exitActive}
                  onFlag={flagActive}
                  onSubmit={submitActive}
                  questionById={questionById}
                  session={trainer.activeSession}
                />
              ) : null}
              {view === 'reviews' ? (
                <ReviewsPage
                  allReviews={trainer.reviews}
                  onNavigate={navigate}
                  onStart={(topicIds, count) =>
                    startPractice({
                      count,
                      topicIds,
                      title: 'Repaso espaciado',
                      immediateFeedback: true,
                    })
                  }
                  reviewQueue={trainer.reviewQueue}
                  stats={trainer.stats}
                />
              ) : null}
              {view === 'statistics' ? (
                <StatisticsPage
                  activity={trainer.activity}
                  attempts={trainer.state.attempts}
                  onViewAttempt={viewAttempt}
                  onNavigate={navigate}
                  onPractice={practiceTopic}
                  stats={trainer.stats}
                />
              ) : null}
              {view === 'plan' ? (
                <PlanPage
                  onNavigate={navigate}
                  onUpdate={trainer.updateSettings}
                  settings={trainer.state.settings}
                  stats={trainer.stats}
                />
              ) : null}
              {view === 'settings' ? (
                <SettingsPage
                  onClear={trainer.clearData}
                  onImport={trainer.importData}
                  onNavigate={navigate}
                  onUpdate={trainer.updateSettings}
                  settings={trainer.state.settings}
                  state={trainer.state}
                  storageAvailable={trainer.storageAvailable}
                  storageStatus={trainer.storageStatus}
                />
              ) : null}
              {view === 'results' ? (
                <ResultsPage
                  attempt={selectedAttempt}
                  onBack={() => navigate('dashboard')}
                  onNavigate={navigate}
                  onPracticeWrong={repeatWrong}
                  questionById={questionById}
                />
              ) : null}
            </Suspense>
          </RouteErrorBoundary>
        ) : null}
      </AppShell>
      {showOnboarding ? (
        <Onboarding onComplete={() => setShowOnboarding(false)} />
      ) : null}
      {exitPending && trainer.activeSession ? (
        <Modal onClose={() => setExitPending(false)} title="¿Salir de la sesión?">
          <p className="modal-lead">
            Vas a salir de <strong>{trainer.activeSession.title}</strong> y se
            perderán las respuestas que llevas. Si prefieres continuar más
            tarde, elige seguir y retómala desde el menú.
          </p>
          <div className="modal-actions">
            <Button onClick={confirmExit} icon="x">
              Salir y descartar
            </Button>
            <Button onClick={() => setExitPending(false)} variant="secondary">
              Seguir con la sesión
            </Button>
          </div>
        </Modal>
      ) : null}
      {pendingStart && trainer.activeSession ? (
        <Modal
          onClose={() => setPendingStart(null)}
          title="Ya tienes una sesión en marcha"
        >
          <p className="modal-lead">
            <strong>{trainer.activeSession.title}</strong> sigue abierta. Puedes
            retomarla, descartarla para empezar la nueva, o seguir donde estabas.
          </p>
          <div className="modal-actions">
            <Button onClick={confirmPending} icon="play">
              Descartar y empezar la nueva
            </Button>
            <Button onClick={resumeActive} variant="secondary">
              Continuar la actual
            </Button>
          </div>
        </Modal>
      ) : null}
    </div>
  )
}

export default App
