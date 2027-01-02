import { describe, expect, it, beforeEach, afterEach } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'
import { createDefaultState, loadTrainerState, ONBOARDING_KEY, STORAGE_KEY } from './lib/storage'
import { MIN_QUESTIONS_PER_TOPIC, scenarios, topics } from './data/syllabus'
import { seoTopicById } from './data/seoTopics'
import { questionById } from './data/questions'
import { archivedQuestions } from './data/questions/archive'
import { createPracticeSession } from './lib/session'

const setSearch = (search: string) => {
  window.history.replaceState({}, '', `/${search}`)
}

describe('App smoke flow', () => {
  beforeEach(() => {
    localStorage.clear()
    localStorage.setItem(ONBOARDING_KEY, 'true')
    setSearch('')
  })

  afterEach(() => {
    setSearch('')
  })

  it.each(['III', 'IV'] as const)('reanuda un caso anterior del bloque %s con sus seis documentos originales', async (block) => {
    const previous = archivedQuestions.find((question) => question.scenarioId === block)!
    const session = createPracticeSession(archivedQuestions, {
      wrongQuestionIds: [previous.id],
      count: 1,
    })
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...createDefaultState(), sessions: [session],
    }))
    setSearch('?vista=practica')
    render(<App />)
    expect(await screen.findByText(previous.statement)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /materiales del supuesto.*6 documentos/i }))
    expect(screen.getByText(block === 'III'
      ? 'Estado del repositorio y de la integración'
      : 'Plan de direccionamiento de la sede')).toBeInTheDocument()
    expect(screen.queryByText(/Piloto de detección de duplicados y cola|Monitorización y propuesta/)).toBeNull()
  })

  it('muestra los seis intervalos de repaso al entrar por enlace directo', async () => {
    setSearch('?vista=repasos')
    const { container } = render(<App />)
    expect(await screen.findByText('60 días')).toBeInTheDocument()
    const intervalos = container.querySelectorAll('.interval-step strong')
    expect(Array.from(intervalos, (item) => item.textContent)).toEqual([
      '1 día', '3 días', '7 días', '14 días', '30 días', '60 días',
    ])
    expect(screen.getByRole('button', { name: 'Empezar repaso' })).toBeDisabled()
  })

  it('muestra los ajustes con persistencia local', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Ajustes' }))
    expect(
      await screen.findByRole('heading', { name: /tu preparación, bajo control/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('Guardado local')).toBeInTheDocument()
  })

  it('muestra el panel y permite navegar al temario y minijuegos', async () => {
    render(<App />)
    // El h1 de la portada tiene que decir de que va el sitio: durante meses fue
    // un eslogan sin una sola palabra del tema, y es la pagina con mas
    // impresiones en el buscador.
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /entrenador de oposiciones tai/i,
      }),
    ).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Temario' }))
    expect(
      await screen.findByRole('heading', { name: /el temario, sin perder el hilo/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('34', { exact: true })).toBeInTheDocument()
    fireEvent.click(screen.getAllByRole('button', { name: 'Minijuegos' })[0])
    expect(
      await screen.findByRole('heading', { name: /minijuegos para practicar/i }),
    ).toBeInTheDocument()
  })

  it('abre la práctica filtrada por el tema del enlace profundo', async () => {
    const target = topics[12]
    setSearch(`?tema=${target.id}&vista=practica`)
    render(<App />)
    expect(
      await screen.findByRole('heading', {
        name: seoTopicById(target.id)?.[1],
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Por tema' }),
    ).toHaveClass('is-active')
    expect(
      screen.getByRole('button', { name: new RegExp(target.focus, 'i') }),
    ).toHaveClass('is-selected')
  })

  it('pasa de la guía de IA al test completo y explica el fallo con su fuente', async () => {
    localStorage.clear()
    setSearch('?tema=B2-T06&vista=practica')
    render(<App />)
    fireEvent.click(await screen.findByRole('button', { name: 'Empezar ' + MIN_QUESTIONS_PER_TOPIC + ' preguntas' }))
    expect(await screen.findByText('Pregunta 1 de ' + MIN_QUESTIONS_PER_TOPIC)).toBeInTheDocument()
    const [session] = loadTrainerState().state.sessions
    const selected = session.questions.map((q) => questionById.get(q.questionId)!)
    expect(selected).toHaveLength(MIN_QUESTIONS_PER_TOPIC)
    expect(selected.every((q) => q.topicId === 'B2-T06' && !q.scenarioId)).toBe(true)
    const first = selected[0]
    const radios = screen.getAllByRole('radio')
    fireEvent.click(radios[(first.correctIndex + 1) % 4])
    expect(screen.getByText('Revisa esta idea')).toBeInTheDocument()
    expect(radios[first.correctIndex].closest('label')).toHaveClass('is-correct')
    expect(screen.getByRole('link', { name: /^Fuente/ })).toHaveAttribute('href', first.sourceUrl)
    expect(screen.getAllByRole('definition')).toHaveLength(3)
    fireEvent.click(screen.getByRole('button', { name: /Cambiar a blanco/ }))
    expect(screen.queryByText('Revisa esta idea')).toBeNull()
    expect(radios[first.correctIndex].closest('label')).not.toHaveClass('is-correct')
  })

  it.each(['III', 'IV'] as const)('desde la guía II + %s abre su caso y sus documentos', async (block) => {
    setSearch(`?supuesto=${block}`)
    render(<App />)
    const scenario = scenarios.find((item) => item.id === block)!
    const option = await screen.findByRole('button', { name: new RegExp(scenario.title) })
    expect(option).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(screen.getByRole('button', { name: /Estudiar el supuesto/i }))
    expect(await screen.findByText('Pregunta 1 de 20')).toBeInTheDocument()
    const [session] = loadTrainerState().state.sessions
    expect(session.questions.every((entry) =>
      questionById.get(entry.questionId)?.scenarioId === block,
    )).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: /Materiales del supuesto/ }))
    for (const doc of scenario.materials) expect(screen.getByText(doc.title)).toBeInTheDocument()
  })

  it('oculta las soluciones del simulacro hasta el envío para los cuatro botones', async () => {
    setSearch('?vista=simulacro')
    render(<App />)
    fireEvent.click(await screen.findByRole('checkbox', { name: /100 preguntas/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Comenzar simulacro' }))
    expect(await screen.findByText('Pregunta 1 de 100')).toBeInTheDocument()
    for (const radio of screen.getAllByRole('radio')) {
      fireEvent.click(radio)
      expect(radio.closest('label')).toHaveClass('is-selected')
      expect(document.querySelector('.is-correct, .is-wrong, .explanation-box')).toBeNull()
      expect(screen.queryByRole('link', { name: /^Fuente/ })).toBeNull()
    }
    fireEvent.click(screen.getByRole('button', { name: 'Revisar y enviar' }))
    fireEvent.click(screen.getByRole('button', { name: 'Enviar y ver resultado' }))
    expect(await screen.findByText('Corrección explicada')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /^Fuente/ })).toHaveLength(100)
  })

  it('abre el temario desde el enlace de una página estática', async () => {
    setSearch('?vista=temario')
    render(<App />)
    expect(
      await screen.findByRole('heading', { name: /el temario, sin perder el hilo/i }),
    ).toBeInTheDocument()
  })

  it('encuentra un tema sin tildes y da acceso a su guía y su test', async () => {
    setSearch('?vista=temario')
    render(<App />)
    fireEvent.change(await screen.findByLabelText('Buscar en el temario'), {
      target: { value: 'aprendizaje automatico' },
    })
    expect(screen.getByRole('link', { name: /Guía y test resuelto de Inteligencia artificial/ }))
      .toHaveAttribute('href', './temas/inteligencia-artificial-oltp-olap-tai.html')
    fireEvent.click(screen.getByRole('button', { name: /Practicar Inteligencia artificial/ }))
    expect(await screen.findByRole('button', { name: 'Empezar ' + MIN_QUESTIONS_PER_TOPIC + ' preguntas' })).toBeVisible()
  })

  it.each([
    ['Fácil', 'easy', MIN_QUESTIONS_PER_TOPIC / 4],
    ['Media', 'medium', MIN_QUESTIONS_PER_TOPIC / 2],
    ['Difícil', 'hard', MIN_QUESTIONS_PER_TOPIC / 4],
  ] as const)('aplica el nivel %s dentro del último tema con selección adaptativa', async (name, level, count) => {
    setSearch('?tema=B4-T10')
    render(<App />)
    fireEvent.click(await screen.findByRole('button', { name }))
    fireEvent.click(screen.getByRole('button', { name: 'Adaptativo' }))
    fireEvent.click(screen.getByRole('button', { name: `Empezar ${count} preguntas` }))
    expect(await screen.findByText(`Pregunta 1 de ${count}`)).toBeInTheDocument()
    const [session] = loadTrainerState().state.sessions
    for (const item of session.questions) {
      expect(questionById.get(item.questionId)).toMatchObject({ topicId: 'B4-T10', difficulty: level })
    }
  })

  it('permite pasar desde la guía a una ronda de cinco o al tema completo', async () => {
    setSearch('?tema=B4-T02&vista=practica&cantidad=5')
    render(<App />)
    expect(await screen.findByRole('button', { name: 'Empezar 5 preguntas' })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: String(MIN_QUESTIONS_PER_TOPIC) }))
    expect(screen.getByRole('button', { name: 'Empezar ' + MIN_QUESTIONS_PER_TOPIC + ' preguntas' })).toBeVisible()
  })

  it('ofrece el repaso del tema dentro de la práctica', async () => {
    const target = topics[5]
    setSearch(`?tema=${target.id}&vista=practica`)
    render(<App />)
    const summary = await screen.findByText('Repaso de este tema')
    expect(summary.closest('details')).toBeInTheDocument()
  })

  it('ignora un enlace profundo con un tema inexistente', async () => {
    setSearch('?tema=B9-T99&vista=practica')
    render(<App />)
    expect(
      await screen.findByRole('heading', { name: /entrena lo que sabes/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Mixto' })).toHaveClass(
      'is-active',
    )
  })
})
