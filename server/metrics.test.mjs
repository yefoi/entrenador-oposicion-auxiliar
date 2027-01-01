import { test } from 'node:test'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { activity } from '../api/actividad.mjs'
import { startMeasurement, preferenceKey } from '../public/medicion.js'
import { calculate, madridDay, validEvent, registerWrite, maintain, decodeDays } from './metrics.mjs'

const guia = 'temario-tai.html'
const sample = { event:'respuesta', guia, equipo:'8184c7fe-5515-4db4-b54a-5ec74ab41f70' }
const day = '2027-01-11'
const visit = {event:'vista',guia}

test('la fecha local cambia en la medianoche de Madrid, incluidos los cambios de hora',() => {
  assert.equal(madridDay(new Date('2027-01-01T22:59Z')), '2027-01-01')
  assert.equal(madridDay(new Date('2027-01-01T23:00Z')), '2027-01-02')
  assert.equal(madridDay(new Date('2027-07-01T22:00Z')), '2027-07-02')
})
test('un invitado que contesta muchas veces no multiplica la audiencia y dos equipos de la misma cuenta se unifican',() => {
  const anonymous = registerWrite(sample,day)
  const linked = [sample,{...sample,equipo:'6803c9cc-ef8c-445e-b511-4030acf77ab5'}].map(e=>registerWrite(e,day,'uid-1'))
  const extract = (write,i) => write.transform.fieldTransforms[i].appendMissingElements.values[0]
  const [record] = decodeDays([{name:anonymous.transform.document,fields:{
    activos:{arrayValue:{values:[extract(anonymous,0),extract(anonymous,0),...linked.map(x=>extract(x,0))]}},
    enlaces:{arrayValue:{values:linked.map(x=>extract(x,1))}},
    [registerWrite(visit,day).transform.fieldTransforms[0].fieldPath]:{integerValue:'6'},
  }}])
  const report = calculate([record],'2027-01-12')
  assert.equal(report.activos,1)
  assert.equal(report.cuentas,1)
  assert.equal(report.vistas,6)
  assert.equal(report.guias.length,43)
  assert.equal(report.guias[0].participantes,1)
  assert.equal(report.semanal.porcentaje,null)
  assert.ok(!JSON.stringify(linked).includes(sample.equipo))
  assert.ok(!JSON.stringify(report).includes('uid-1'))
})
test('80 y 90 con 140 distintos producen 30 retornos, un 37,5 %. No cuentan el día actual ni días antiguos',() => {
  const group = (date,low,count) => ({day:date,active:Array.from({length:count},(_,i)=>['v'+(low+i),'app']),views:{},aliases:[]})
  const report = calculate([group('2026-12-27',900,20),group('2026-12-28',0,80),
    group('2027-01-04',50,90), group(day,1200,5),group('2026-12-11',1500,5)],day,'2026-11-01')
  assert.equal(report.activos,160)
  assert.equal(report.semanal.vuelven,30)
  assert.equal(report.semanal.porcentaje,37.5)
  assert.equal(report.periodoCompleto,true)
})
test('el cierre elimina marcas antiguas y no exporta identificadores a los informes',async() => {
  const writes = []
  await maintain({ get:async()=>null, list:async()=>['2026-12-07','2026-12-08','2027-01-08'].map(date=>({
    name:'actividadDiaria/'+date, fields:{activos:{arrayValue:{values:[{stringValue:'visitante-de-prueba.app'}]}}}
  })),commit:async items=>writes.push(...items) },day)
  assert.deepEqual(writes.filter(w=>w.delete).map(w=>w.delete.split('/').pop()),['2026-12-07'])
  assert.ok(!JSON.stringify(writes).includes('visitante-de-prueba'))
})
test('solo se admiten eventos de la web y de la lista de guías. Se excluyen precargas, bots, datos libres y exámenes como vistas',async() => {
  for (const data of [{...sample,correo:'test'}, {...visit,guia:'simulacro-tai.html'}, {...visit,guia:'../temario-tai.html'}, {...sample,equipo:'a'}, {...visit,equipo:sample.equipo}]) assert.equal(validEvent(data),false)
  const writes = []
  const post = activity({ get:async()=>null, list:async()=>[],commit:async items=>writes.push(...items) })
  const req = async (data,options={})=> (await post(new Request('https://www.oposiciones-tai.app/api/actividad',{
    method:'POST',body:JSON.stringify(data),headers:{'user-agent':'Mozilla/5.0', 'content-type':'application/json', origin:'https://www.oposiciones-tai.app',...options}
  }))).status
  assert.equal(await req(sample,{origin:'https://otro.test'}),403)
  assert.equal(await req(sample,{'user-agent':'Googlebot'}),204)
  assert.equal(await req(sample,{'sec-purpose':'prefetch;prerender'}),204)
  assert.equal(await req({...sample,id:'a'}),400)
  assert.equal(await req(visit,{authorization:'Bearer no-valido'}),401)
  assert.equal(writes.length,0)
  assert.equal(await req(visit),204)
  assert.equal(writes.filter(w=>w.transform).length,1)
})
function user() {
  const {window:win} = new JSDOM('<div data-medicion="ajustes"></div>', {url:'https://www.oposiciones-tai.app/temario-tai.html',pretendToBeVisual:true})
  const calls = []
  win.fetch = async (_,options)=>{calls.push(JSON.parse(options.body))}
  win.localStorage.setItem('tai-entrenador:state','avance')
  startMeasurement(win,guia,true)
  const click = text=>Array.from(win.document.querySelectorAll('button')).find(b=>b.textContent===text).click()
  return {win,calls,click,answer:()=>win.dispatchEvent(new win.Event('plaza:respuesta'))}
}
test('rechazar o retirar el permiso corta el envío y conserva el progreso',async()=>{
  const {win,calls,click,answer} = user()
  answer()
  click('Rechazar medición')
  answer()
  assert.equal(calls.length,0)
  assert.equal(JSON.parse(win.localStorage.getItem(preferenceKey)).device,undefined)
  click('Aceptar medición')
  answer()
  answer()
  await Promise.resolve()
  win.document.dispatchEvent(new win.Event('visibilitychange'))
  assert.deepEqual(calls.map(c=>c.event),['vista','respuesta'])
  assert.equal(calls[0].equipo,undefined)
  click('Retirar permiso')
  answer()
  await Promise.resolve()
  assert.equal(calls.length,2)
  assert.equal(win.localStorage.getItem('tai-entrenador:state'),'avance')
  assert.ok(!win.localStorage.getItem(preferenceKey).includes('device'))
  win.close()
})
test('una pestaña invisible, una precarga y la automatización no cuentan',()=>{
  const {win,calls,click,answer} = user()
  Object.defineProperty(win.document,'visibilityState',{value:'hidden',configurable:true})
  click('Aceptar medición')
  answer()
  Object.defineProperty(win.document,'visibilityState',{value:'visible'})
  Object.defineProperty(win.navigator,'webdriver',{value:true})
  win.document.dispatchEvent(new win.Event('visibilitychange'))
  answer()
  assert.equal(calls.length,0)
  win.close()
})
