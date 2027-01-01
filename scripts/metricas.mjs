import { execSync } from 'node:child_process'
import { firestore } from '../server/firestore.mjs'
import { readReport, maintain } from '../server/metrics.mjs'

// Exclusivamente en el equipo del editor. No se publica un panel con datos
// de usuarios ni se distribuyen credenciales con la aplicación.
const token = execSync('gcloud auth print-access-token --quiet', {encoding:'utf8', windowsHide:true}).trim()
const store = firestore(() => token)
if (process.argv.includes('--cerrar')) await maintain(store)
const data = await readReport(store)
if (process.argv.includes('--json')) console.log(JSON.stringify(data,null,2))
else {
  for (const [label, report] of Object.entries(data)) {
    if (!report) { console.log('Todavía no hay un intervalo anterior comparable.'); continue }
    console.log(label, report.desde, '→', report.hasta,
      report.periodoCompleto ? '(30 días cerrados)' : '(medición parcial)')
    console.log('Activos estimados', report.activos, '/ 1.000 · cuentas',report.cuentas,
      '· invitados por navegador',report.navegadoresInvitados)
    console.log('Vistas de las guías',report.vistas,'/ 25.000')
    console.log('Retorno de lunes a domingo', report.semanal)
    console.table(report.guias.filter(page => page.vistas || page.participantes).map(page => ({
      guia:page.guia, vistas:page.vistas, participantes:page.participantes,
      vuelven:page.retorno.vuelven, porcentaje:page.retorno.porcentaje ?? 'Sin base',
    })))
  }
  console.log('Solo actividad consentida. Una persona invitada puede usar varios navegadores o compartir uno.')
}
