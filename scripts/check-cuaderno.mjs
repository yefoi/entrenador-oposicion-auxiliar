import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { activeQuestions, theoryQuestions } from '../src/data/questions/active.ts'
import { scenarios, topics } from '../src/data/syllabus.ts'

const dir = resolve(process.argv[2] ?? 'revision')
const ruta = resolve(dir, 'Plaza-TAI-2026-cuaderno.html')
const datos = nombre => JSON.parse(readFileSync(resolve(dir, 'Plaza-TAI-2026-' + nombre + '.json'), 'utf8'))
const html = readFileSync(ruta, 'utf8')
const { window } = new JSDOM(html, { url: pathToFileURL(ruta).href, runScripts: 'outside-only' })
const doc = window.document
const get = id => doc.getElementById(id)
const todos = selector => [...doc.querySelectorAll(selector)]
const elegir = (id, valor) => {
  get(id).value = valor
  assert.equal(get(id).value, valor)
  get(id).dispatchEvent(new window.Event('input', { bubbles: true }))
}
const evento = nombre => window.dispatchEvent(new window.Event(nombre))
const pagina = () => todos('article h3').map(el => el.id)
const preguntas = new Map(activeQuestions.map(q => [q.id, q]))
const vistos = new Set()
const banco = JSON.parse(get('bank').textContent)
assert.deepEqual(datos(theoryQuestions.length + '-preguntas'), banco.teoria)
assert.deepEqual(datos('supuestos'), banco.supuestos)
assert.equal(todos('script[src], link[href], [src], iframe').length, 0)
assert.equal(/url\s*\(|@import/i.test(doc.querySelector('style').textContent), false)
// Solo se ejecuta la lógica de la plantilla del repositorio. El JSON son datos.
const plantilla = readFileSync(new URL('./cuaderno.html', import.meta.url), 'utf8')
// El analizador HTML normaliza los saltos de línea de la copia de Windows.
const codigo = plantilla.match(/<script>([\s\S]*?)<\/script>/)[1].replace(/\r\n?/g, '\n')
assert.equal(doc.querySelector('script:not([type])').textContent, codigo)
window.HTMLElement.prototype.scrollIntoView = () => {}
window.eval(codigo)

let opciones = 0
for (const modo of ['theory', '0', '1']) {
  elegir('mode', modo)
  const caso = modo === 'theory' ? null : scenarios[Number(modo)]
  const lote = caso ? activeQuestions.filter(q => q.scenarioId === caso.id) : theoryQuestions
  assert.equal(get('docs').hidden, !caso)
  assert.deepEqual(todos('#docs pre').map(el => el.textContent), caso?.materials.map(d => d.body) ?? [])
  assert.equal(get('topic').options.length - 1, new Set(lote.map(q => q.topicId)).size)
  const lista = []
  do {
    lista.push(...pagina())
    for (const article of todos('article')) {
      const titulo = article.querySelector('h3')
      const q = preguntas.get(titulo.id)
      assert.equal(titulo.textContent, q.statement)
      assert.equal(article.querySelector('.source a').href, q.sourceUrl)
      vistos.add(q.id)
      const buttons = [...article.querySelectorAll('.options button')]
      assert.equal(buttons.length, 4)
      for (const [i, boton] of buttons.entries()) {
        assert.equal(boton.lastElementChild.textContent, q.options[i])
        boton.click()
        assert.equal(article.querySelectorAll('.options .chosen').length, 1)
        assert.equal(article.querySelector('.options .correct'), buttons[q.correctIndex])
        assert.equal(article.querySelector('details').open, true)
        assert.equal(article.querySelectorAll('.reason')[i].lastElementChild.textContent,
          i === q.correctIndex ? 'Correcta. ' + q.explanation : q.optionNotes[i])
        opciones++
      }
    }
    if (get('next').disabled) break
    get('next').click()
  } while (lista.length <= lote.length)
  assert.deepEqual(lista, lote.map(q => q.id))
  const ultimas = pagina()
  for (const mostrar of [false, true]) {
    elegir('printmode', mostrar ? 'full' : 'plain')
    evento('beforeprint')
    assert.deepEqual(pagina(), lista)
    assert.equal(todos('article details[open]').length, mostrar ? lote.length : 0)
    assert.equal(todos('article details[hidden]').length, mostrar ? 0 : lote.length)
    assert.equal(todos('.options .correct, .options .chosen').length, 0)
    assert.equal(todos('#docs details[open]').length, caso?.materials.length ?? 0)
    evento('afterprint')
    assert.deepEqual(pagina(), ultimas)
    assert.equal(todos('.options .chosen').length, ultimas.length)
    assert.equal(todos('#docs details[open]').length, 0)
  }
}
assert.equal(vistos.size, preguntas.size)
elegir('mode', 'theory')
for (const tema of topics) {
  elegir('block', tema.blockId)
  elegir('topic', tema.id)
  const total = theoryQuestions.filter(q => q.topicId === tema.id).length
  for (const [nivel, n] of [['', total], ['Fácil', total / 4], ['Media', total / 2], ['Difícil', total / 4]]) {
    elegir('level', nivel)
    const filtradas = new Set()
    do {
      for (const id of pagina()) {
        assert.ok(id.startsWith(tema.id))
        assert.ok(!filtradas.has(id))
        filtradas.add(id)
      }
      if (get('next').disabled) break
      get('next').click()
    } while (filtradas.size <= n)
    assert.equal(filtradas.size, n)
  }
}
elegir('search', 'sin coincidencias posibles')
assert.equal(pagina().length, 0)
assert.equal(get('print').disabled, true)
get('filters').reset()
await Promise.resolve()
assert.equal(pagina().length, 12)
elegir('search', 'b2-t06-q37')
assert.deepEqual(pagina(), ['B2-T06-Q37'])
window.close()
console.log(`Cuaderno validado sin red. ${vistos.size} preguntas, ${opciones} opciones, ${topics.length} temas, dos casos y dos modos de impresión.`)
