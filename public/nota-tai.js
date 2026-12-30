const form = document.getElementById('nota-tai')
const numberFormat = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 })

function calcular() {
  for (const parte of form.querySelectorAll('fieldset')) {
    const campos = Array.from(parte.querySelectorAll('input'))
    const salida = parte.querySelector('output')
    const limite = Number(campos[0].max)
    const [aciertos, errores] = campos.map((campo) => Number(campo.value))
    const blancos = limite - aciertos - errores
    const invalido = campos.some((campo) => !campo.validity.valid) || blancos < 0
    campos.forEach((campo) => campo.setAttribute('aria-invalid', String(invalido)))
    if (invalido) {
      salida.textContent = 'Usa enteros de 0 a ' + limite + ' cuya suma no supere ' + limite + '.'
    } else {
      const netas = numberFormat.format((3 * aciertos - errores) / 3)
      salida.textContent = blancos + ' en blanco · ' + netas + ' netas de ' + limite
    }
  }
}

form.addEventListener('input', calcular)
form.addEventListener('submit', (event) => event.preventDefault())
// Con un clic real, el navegador puede procesar las microtareas de reset
// antes de restablecer los campos. Leerlos en la siguiente tarea.
form.addEventListener('reset', () => setTimeout(calcular, 0))
document.getElementById('ejemplo-nota').addEventListener('click', () => {
  const ejemplo = [54, 15, 14, 3]
  form.querySelectorAll('input').forEach((campo, i) => { campo.value = String(ejemplo[i]) })
  calcular()
})
calcular()
