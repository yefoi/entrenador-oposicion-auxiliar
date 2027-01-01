// Las guías se pueden leer sin scripts. Con JavaScript cada lista se convierte
// en una prueba local. Se usa la misma clave que marca la solución visible.
export function prepararTest(section) {
  const { ownerDocument: document } = section
  const questions = section.querySelectorAll('.site-question')
  const result = section.querySelector('.quiz-result')
  const answers = new Map()
  if (result) {
    result.setAttribute('role', 'status')
    result.hidden = false
    result.textContent = `0 de ${questions.length} respondidas`
  }
  const instructions = document.createElement('p')
  instructions.className = 'note'
  instructions.textContent = 'Pulsa una opción para comprobarla. Esta prueba breve no modifica tu progreso en el entrenador.'
  section.querySelector('p').after(instructions)
  for (const article of questions) {
    const list = article.querySelector('.site-choices')
    const solution = article.querySelector('.site-solution')
    const correct = Array.from(solution.querySelectorAll('.site-options > li'))
      .findIndex((item) => item.classList.contains('is-correct'))
    if (correct < 0 || !list.children[correct]) continue
    const feedback = document.createElement('p')
    feedback.className = 'site-feedback'
    feedback.setAttribute('role', 'status')
    solution.before(feedback)
    list.setAttribute('aria-labelledby', article.querySelector('h3').id)
    const buttons = Array.from(list.children, (item, i) => {
      const button = document.createElement('button')
      button.type = 'button'
      const letter = document.createElement('span')
      letter.textContent = String.fromCharCode(65 + i)
      const text = document.createElement('span')
      text.textContent = item.textContent
      button.append(letter, text)
      button.setAttribute('aria-pressed', 'false')
      button.addEventListener('click', () => {
        if (!answers.has(article.id)) {
          const win = document.defaultView
          if (win) win.dispatchEvent(new win.Event('plaza:respuesta'))
        }
        answers.set(article.id, i === correct)
        buttons.forEach((choice, index) => {
          choice.setAttribute('aria-pressed', String(i === index))
          choice.classList.toggle('is-correct', index === correct)
          choice.classList.toggle('is-wrong', i === index && i !== correct)
        })
        feedback.classList.toggle('is-wrong', i !== correct)
        feedback.textContent = i === correct
          ? '¡Acierto! La respuesta es la ' + letter.textContent + '.'
          : 'Has marcado la ' + letter.textContent + '. La correcta es la ' + String.fromCharCode(65 + correct) + '.'
        solution.open = true
        if (result) {
          const hits = [...answers.values()].filter(Boolean).length
          const misses = answers.size - hits
          const net = (hits - misses / 3).toLocaleString('es-ES', { maximumFractionDigits: 2 })
          result.textContent = `${answers.size} de ${questions.length} respondidas · Aciertos ${hits} · Fallos ${misses} · Puntos netos ${net}`
        }
      })
      item.replaceChildren(button)
      return button
    })
    list.classList.add('is-interactive')
  }
}

if (typeof document !== 'undefined') {
  for (const section of document.querySelectorAll('.site-questions')) prepararTest(section)
}
