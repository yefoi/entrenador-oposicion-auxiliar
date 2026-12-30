import { readFileSync } from 'node:fs'
import { beforeEach, describe, expect, it } from 'vitest'

describe('calculadora pública de nota TAI', () => {
  beforeEach(() => {
    const html = readFileSync('public/calculadora-nota-tai.html', 'utf8')
    document.body.innerHTML = new DOMParser().parseFromString(html, 'text/html').body.innerHTML
    const script = readFileSync('public/nota-tai.js', 'utf8')
    new Function('document', script)(document)
  })

  function calcular(...valores: string[]) {
    const campos = document.querySelectorAll('input')
    valores.forEach((value, i) => { campos[i]!.value = value })
    campos[0]!.dispatchEvent(new Event('input', { bubbles: true }))
    return Array.from(document.querySelectorAll('output'), salida => salida.textContent)
  }

  it('coincide con el ejemplo, respeta blancos y permite limpiar', async () => {
    document.getElementById('ejemplo-nota')!.click()
    expect(calcular()).toEqual(['11 en blanco · 49 netas de 80', '3 en blanco · 13 netas de 20'])
    document.querySelector('form')!.reset()
    await Promise.resolve()
    expect(calcular()).toEqual(['80 en blanco · 0 netas de 80', '20 en blanco · 0 netas de 20'])
  })
  it('conserva los tercios incluidos los negativos y los dos máximos', () => {
    expect(calcular('0', '2', '1', '1')).toEqual(['78 en blanco · -0,67 netas de 80', '18 en blanco · 0,67 netas de 20'])
    expect(calcular('80', '', '20', '0')).toEqual(['0 en blanco · 80 netas de 80', '0 en blanco · 20 netas de 20'])
  })
  it('rechaza sumas imposibles, fracciones y números negativos en cada parte', () => {
    expect(calcular('79', '2', '1', '1')[0]).toContain('no supere 80')
    expect(calcular('0', '-1', '1.5', '2')[0]).toContain('Usa enteros')
    expect(calcular()[1]).toContain('Usa enteros')
    expect(calcular('60', '0', '20', '1')[1]).toContain('no supere 20')
  })
})
