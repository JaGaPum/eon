// Genera «tecnologia-global1.html»: cuadernillo de repaso para el global de Tecnología de 2.º ESO (1.ª evaluación,
// solo Electricidad). Los problemas, el vocabulario y las soluciones salen de los mismos ficheros que usa la web
// (src/tecnologia/global1/datos.ts y src/lib/electricidad.ts); los circuitos los dibuja el mismo código que en la web.
// El programa se para si alguna solución del parcial no coincide con la de la profesora.
// Uso, desde la raíz del repositorio: node apuntes-fuente/tecnologia-global1.gen.mjs
import { writeFileSync } from 'node:fs'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const server = await createServer({ configFile: false, esbuild: { jsx: 'automatic' }, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const D = await server.ssrLoadModule('/src/tecnologia/global1/datos.ts')
const E = await server.ssrLoadModule('/src/lib/electricidad.ts')
const G = await server.ssrLoadModule('/src/tecnologia/electricidad/debuxos.tsx')
await server.close()

const fallos = []
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const n = (x) => E.num(x)
const svg = (el, ancho) => `<div class="dib" style="max-width:${ancho}mm">${renderToStaticMarkup(el)}</div>`
const dibujo = (p, ancho = 80) => {
  const rotulo = p.receptor ? `V = ${n(p.V)} V · I = ${n(p.I)} A` : p.I !== undefined ? `ITOTAL = ${n(p.I)} A` : undefined
  return svg(createElement(G.Esquema, { c: p.c, V: p.V, interruptor: !!p.receptor, conValores: !p.receptor, rotulo }), E.elementos(p.c).length > 3 || ('serie' in p.c && p.c.serie.length > 2) ? ancho + 15 : ancho)
}
const simbolo = (s) => svg(createElement(G.SimboloSvg, { s, tam: 70 }), 20)

// Comprobación con la solución de la profesora.
D.PARCIAL.forEach((p, i) => {
  const dado = D.respuestas(p).map(([, v]) => Math.round(v * 1000) / 1000)
  if (String(dado) !== String(D.SOLUCION_PROFESORA[i])) fallos.push(`${p.n}: sale ${dado} y la profesora da ${D.SOLUCION_PROFESORA[i]}`)
})

let nEj = 0
const parte = (clase, titulo) => ({ clase, titulo, bloques: [] })
const PARTES = [parte('t1', 'Los problemas (como en el parcial)'), parte('t2', 'La teoría que entra'), parte('t3', 'Vocabulary (se contesta en inglés)')]
const bloque = (p, titulo, como, etq) => {
  const b = { titulo, como, etq, ejs: [] }
  p.bloques.push(b)
  return b
}
const ej = (b, nivel, enunciado, solucion) => b.ejs.push({ n: ++nEj, nivel, enunciado, solucion })
const ul = (xs) => `<ul>${xs.map((x) => `<li>${x}</li>`).join('')}</ul>`
const taboa = (cab, filas, clase = '') => `<table class="${clase}"><tr>${cab.map((c) => `<th>${c}</th>`).join('')}</tr>${filas.map((f) => `<tr>${f.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`
const [PR, TE, VO] = PARTES

/** El enunciado bilingüe con sus apartados. */
const enunciado = (p) => {
  const aps = p.pide.map((q, i) => {
    const t = D.textoPide(q, p)
    return `${p.pide.length > 1 ? `<b>${D.LETRAS[i]})</b> ` : ''}${esc(t.en)} <i class="gris">${esc(t.es)}</i>`
  })
  return `${p.receptor ? '' : `${esc(D.INTRO.en)} <i class="gris">${esc(D.INTRO.es)}</i> `}<span class="datos">${esc(D.datosDibujo(p))}</span>${p.pide.length > 1 ? `<div class="aps">${aps.map((a) => `<div>${a}</div>`).join('')}</div>` : ` ${aps[0]}`}`
}
/** La solución renglón a renglón, separada por apartados, con los resultados recuadrados. */
const solucion = (p) => {
  const rs = E.resolverExamen(p)
  return p.pide
    .map((_, i) => {
      const ls = rs.filter((r) => r.apartado === i).map((r) => `<div class="${r.resultado ? 'res' : 'ren'}">${esc(r.linea).replace(/ (Ω|A|V)$/, '&nbsp;$1')}</div>`)
      return `<div class="ap">${p.pide.length > 1 ? `<b>${D.LETRAS[i]})</b>` : ''}<div>${ls.join('')}</div></div>`
    })
    .join('')
}

// ============================== LOS PROBLEMAS ==============================

bloque(
  PR,
  'Cómo se resuelven',
  `<ol class="items">${D.METODO.map((m) => `<li>${esc(m)}</li>`).join('')}</ol>
  <div class="ollo"><b>Fallos típicos:</b> ${D.FALLOS.map(esc).join(' · ')}</div>`,
)
for (const p of D.PARCIAL) {
  const b = bloque(
    PR,
    `${p.n} del parcial (${p.puntos} ${p.puntos === 1 ? 'point' : 'points'}), resuelto`,
    `<div class="g2 grid"><div>${enunciado(p)}</div><div>${dibujo(p)}</div></div><div class="sol-ej">${solucion(p)}</div>`,
    'Así lo resuelve la profesora',
  )
  b.parcial = true
}
{
  const b = bloque(PR, 'Ahora tú: ejercicios iguales con otros números', '<p>Resuélvelos en el cuaderno con los mismos renglones que el parcial. Las soluciones, al final.</p>', 'Practica')
  for (const p of D.PARECIDOS) ej(b, p.n.includes('3') || p.n.includes('4') ? 2 : 1, `<div class="g2 grid"><div>${enunciado(p)}</div><div>${dibujo(p, 70)}</div></div>`, solucion(p))
}

// ============================== TEORÍA ==============================

{
  const b = bloque(
    TE,
    'La corriente eléctrica y su sentido',
    `${ul([
      '<b>Corriente eléctrica</b> (electric current): movimiento ordenado de electrones a través de un conductor.',
      'El <b>átomo</b> tiene un <b>núcleo</b> con protones (+) y neutrones (sin carga); alrededor, los <b>electrones</b> (−), que son los responsables de la corriente.',
      'La <b>carga eléctrica</b> se mide en culombios (C).',
      '<b>Conductor</b>: deja pasar los electrones (cobre). <b>Aislante</b>: lo impide (plástico, madera).',
    ])}
    <div class="g2 grid"><div class="caixa"><h4>Sentido real</h4>El de los electrones: del polo − al polo +.</div><div class="caixa"><h4>Sentido convencional</h4>El que se dibuja: del polo + al polo − por fuera del generador.</div></div>`,
  )
  ej(b, 1, '¿Qué es la corriente eléctrica? ¿Qué partícula es la responsable?', 'El movimiento ordenado de electrones a través de un conductor. Los <b>electrones</b> (carga −).')
  ej(b, 1, '¿Qué diferencia hay entre el sentido real y el convencional de la corriente?', 'Real: el de los electrones, del <b>− al +</b>. Convencional (el que se dibuja): del <b>+ al −</b>.')
  ej(b, 1, 'Di si son conductores o aislantes: cobre, plástico, madera.', 'Cobre: <b>conductor</b>. Plástico y madera: <b>aislantes</b>.')
}
{
  const b = bloque(
    TE,
    'Magnitudes y ley de Ohm',
    `${taboa(
      ['Magnitud', 'Símbolo', 'Unidad', 'English'],
      D.MAGNITUDES.map((m) => [m.es, `<b>${m.simbolo}</b>`, m.unidad, `${m.en} · ${m.unidadEn}`]),
    )}
    <div class="formula">I = V / R &nbsp;&nbsp;·&nbsp;&nbsp; V = I · R &nbsp;&nbsp;·&nbsp;&nbsp; R = V / I</div>
    <div class="truco">«Resistencia equivalente» y «resistencia total» (RTOT) son lo mismo.</div>`,
  )
  ej(b, 1, '¿En qué unidad se mide la intensidad? ¿Y el voltaje? ¿Y la resistencia?', 'Intensidad: <b>amperios (A)</b>. Voltaje: <b>voltios (V)</b>. Resistencia: <b>ohmios (Ω)</b>.')
  ej(b, 1, 'Escribe la ley de Ohm y despeja V y R.', '<b>I = V / R</b>; V = I · R; R = V / I.')
}
{
  const R = (nombre, r) => ({ nombre, r })
  const b = bloque(
    TE,
    'Serie, paralelo y mixto',
    `<div class="g2 grid">
      <div class="caixa"><h4>En serie (series circuit)</h4>${svg(createElement(G.Esquema, { c: { serie: [R('R1', 5), R('R2', 15)] }, V: 10 }), 60)}${ul(['Una a continuación de otra.', '<b>Misma intensidad</b>: I1 = I2 = ITOT.', 'RTOT = R1 + R2.', 'El voltaje se reparte: V1 = R1 · I1.'])}</div>
      <div class="caixa"><h4>En paralelo (parallel circuit)</h4>${svg(createElement(G.Esquema, { c: { paralelo: [R('R1', 15), R('R2', 10)] }, V: 20 }), 60)}${ul(['Entre los mismos dos puntos.', '<b>Mismo voltaje</b>: V1 = V2.', '1/R1,2 = 1/R1 + 1/R2.', 'La intensidad se reparte: I1 = V1 / R1.'])}</div>
    </div>
    <p><b>Mixto</b> (mixed / combination circuit): combina agrupaciones en serie y en paralelo.</p>`,
  )
  ej(b, 1, '¿Verdadero o falso? a) En serie, la intensidad es la misma en todas. b) En paralelo, la resistencia equivalente es la suma. c) En paralelo, el voltaje es el mismo en todas.', '<b>a) V</b>. <b>b) F</b>: en paralelo se suman los inversos. <b>c) V</b>.')
}
{
  const b = bloque(
    TE,
    'Los símbolos',
    `<div class="simbolos">${[
      ['pila', 'Pila / batería', 'Cell / Battery'],
      ['lampara', 'Bombilla / lámpara', 'Light bulb / Lamp'],
      ['motor', 'Motor', 'Motor'],
      ['zumbador', 'Zumbador / timbre', 'Buzzer / Bell'],
      ['resistencia', 'Resistencia', 'Resistor'],
      ['interruptor', 'Interruptor', 'Switch'],
      ['pulsador', 'Pulsador', 'Push button'],
      ['conmutador', 'Conmutador', 'Two-way switch'],
      ['conexion', 'Conexión', 'Connection'],
      ['cruce', 'Cruce', 'Crossing'],
    ]
      .map(([s, es, en]) => `<div class="sim">${simbolo(s)}<b>${es}</b><span>${en}</span></div>`)
      .join('')}</div>`,
  )
  ej(b, 1, 'Dibuja el esquema de un circuito con una pila, un interruptor y dos bombillas en paralelo.', 'La pila y el interruptor en el camino principal; las dos bombillas en dos ramas que salen de un punto (con punto de conexión) y se juntan en otro.')
}

// ============================== VOCABULARY ==============================

const tablaVoc = (s) => taboa(['Español', 'English', 'Significado'], D.VOCABULARIO.filter((w) => w.seccion === s).map((w) => [`<b>${esc(w.es)}</b>`, esc(w.en.join(' / ')), esc(w.significado)]), 'voc')
bloque(VO, `1. ${D.SECCIONES[1]}`, tablaVoc(1), 'Glosario')
bloque(VO, `2. ${D.SECCIONES[2]}`, tablaVoc(2), 'Glosario')
bloque(VO, `3. ${D.SECCIONES[3]}`, `${tablaVoc(3)}<p class="gris">Y también: ${D.VOCABULARIO.filter((w) => w.seccion === 0).map((w) => `${esc(w.es.toLowerCase())} = <b>${esc(w.en[0].toLowerCase())}</b>`).join(', ')}.</p>`, 'Glosario')
{
  const b = bloque(VO, '4. Expresiones de los enunciados', ul(D.EXPRESIONES.map((e) => `<b>${esc(e.en)}</b><br><span class="gris">${esc(e.es)}</span>`)), 'Glosario')
  // Ejercicios de traducir, con todas las palabras repartidas en tandas.
  const tandas = [1, 2, 3].map((s) => D.VOCABULARIO.filter((w) => w.seccion === s))
  tandas.forEach((ws, k) => {
    ej(b, 1, `Write in English (apartado ${k + 1} del glosario): ${ws.map((w, i) => `<b>${i + 1}.</b> ${esc(w.es)}`).join(' &nbsp; ')}`, `<ol class="items cols">${ws.map((w) => `<li>${esc(w.en.join(' / '))}</li>`).join('')}</ol>`)
  })
  const mezcla = D.VOCABULARIO.filter((w) => w.seccion > 0).filter((_, i) => i % 3 === 1)
  ej(b, 2, `¿Qué significa en castellano? ${mezcla.map((w, i) => `<b>${i + 1}.</b> ${esc(w.en[0])}`).join(' &nbsp; ')}`, `<ol class="items cols">${mezcla.map((w) => `<li>${esc(w.es)}</li>`).join('')}</ol>`)
}

// ---------- Página ----------
const NIVEL = { 1: '<span class="nv n1">★ Básico</span>', 2: '<span class="nv n2">★★ Avanzado</span>' }
const cuerpo = PARTES.map(
  (p) => `<h2 class="${p.clase}">${p.titulo}</h2>
${p.bloques.map((b) => `<h3>${b.titulo}</h3><div class="como${b.parcial ? ' parcial' : ''}"><div class="etq">${b.etq ?? 'Cómo se hace'}</div>${b.como}</div>${b.ejs.map((e) => `<div class="ej"><span class="num">${e.n}</span> ${NIVEL[e.nivel]} ${e.enunciado}</div>`).join('')}`).join('')}`,
).join('')
const soluciones = PARTES.filter((p) => p.bloques.some((b) => b.ejs.length))
  .map((p) => `<h2 class="${p.clase}">Soluciones · ${p.titulo}</h2>${p.bloques.flatMap((b) => b.ejs).map((e) => `<div class="sol"><span class="num">${e.n}</span><div>${e.solucion}</div></div>`).join('')}`)
  .join('')

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Repaso global Tecnología</title>
<style>
  @page { size: A4; margin: 13mm 12mm 13mm 12mm; }
  * { box-sizing: border-box; }
  body { font-family: "Segoe UI", Arial, sans-serif; font-size: 10.4pt; line-height: 1.4; color: #1e293b; margin: 0; }
  h1 { font-size: 21pt; margin: 0 0 1.5mm; color: #312e81; }
  h2 { font-size: 14pt; margin: 5mm 0 2.5mm; padding: 1.5mm 3mm; border-radius: 2mm; color: #fff; background: #4338ca; break-after: avoid; }
  h2.t1 { background: #c2410c; } h2.t2 { background: #0f766e; } h2.t3 { background: #1d4ed8; }
  h3 { font-size: 12pt; margin: 4mm 0 1.5mm; color: #312e81; break-after: avoid; border-bottom: 0.4mm solid #c7d2fe; padding-bottom: 0.5mm; }
  p { margin: 1mm 0 1.5mm; } ul, ol { margin: 1mm 0 1.5mm; padding-left: 5mm; } li { margin: 0.6mm 0; }
  .sub { color: #475569; font-size: 10pt; margin-bottom: 3mm; }
  .grid { display: grid; gap: 2.5mm; } .g2 { grid-template-columns: 1fr 1fr; align-items: center; }
  .como { border: 0.4mm solid #c7d2fe; background: #f8faff; border-radius: 2mm; padding: 2mm 3mm; margin: 1.5mm 0 2.5mm; break-inside: avoid; }
  .como.parcial { border-color: #fdba74; background: #fff7ed; }
  .etq { font-size: 8.5pt; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #4338ca; margin-bottom: 1mm; }
  .caixa { border: 0.4mm solid #ddd6fe; border-radius: 2mm; padding: 1.8mm 2.5mm; background: #fff; break-inside: avoid; }
  .caixa h4 { margin: 0 0 1mm; font-size: 10.2pt; color: #5b21b6; }
  .truco { background: #fef3c7; border-left: 1.2mm solid #f59e0b; padding: 1.5mm 3mm; border-radius: 1mm; margin: 2mm 0; break-inside: avoid; }
  .ollo { background: #fee2e2; border-left: 1.2mm solid #dc2626; padding: 1.5mm 3mm; border-radius: 1mm; margin: 2mm 0; break-inside: avoid; font-size: 9.6pt; }
  .formula { text-align: center; font-family: Consolas, monospace; font-size: 13pt; font-weight: 700; color: #4c1d95; background: #ede9fe; border-radius: 2mm; padding: 1.5mm; margin: 2mm 0; }
  table { border-collapse: collapse; width: 100%; margin: 1.5mm 0 2mm; font-size: 9.8pt; }
  table.voc td:first-child { width: 30%; } table.voc td:nth-child(2) { width: 27%; color: #1d4ed8; font-weight: 600; }
  tr { break-inside: avoid; }
  th, td { border: 0.3mm solid #cbd5e1; padding: 1mm 2mm; text-align: left; vertical-align: top; }
  th { background: #e0e7ff; color: #312e81; }
  .ej { margin: 2mm 0 3mm; break-inside: avoid; }
  .num { display: inline-flex; align-items: center; justify-content: center; min-width: 6.5mm; height: 6.5mm; border-radius: 50%; background: #312e81; color: #fff; font-weight: 800; font-size: 9.5pt; margin-right: 1mm; }
  .nv { font-size: 8pt; font-weight: 800; border-radius: 1mm; padding: 0.3mm 1.5mm; margin-right: 1mm; }
  .n1 { background: #dcfce7; color: #166534; } .n2 { background: #fee2e2; color: #991b1b; }
  ol.items { margin: 1mm 0 0 8mm; } ol.items li { margin: 0.6mm 0; }
  ol.cols { columns: 2; column-gap: 8mm; }
  .gris { color: #64748b; } .datos { display: block; font-weight: 700; color: #7c2d12; margin: 1mm 0; }
  .aps div { margin: 0.6mm 0; }
  .dib { margin: 0 auto; } .dib svg { width: 100%; height: auto; }
  .sol-ej { margin-top: 1.5mm; border-top: 0.3mm dashed #fdba74; padding-top: 1.5mm; }
  .ap { display: flex; gap: 2mm; margin: 0.8mm 0; } .ap > b { min-width: 4mm; }
  .ren, .res { font-family: Consolas, monospace; font-size: 9.6pt; margin: 0.4mm 0; }
  .res { display: table; border: 0.4mm solid #15803d; border-radius: 1mm; padding: 0 1.5mm; background: #f0fdf4; font-weight: 700; }
  .simbolos { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2mm; }
  .sim { border: 0.3mm solid #ddd6fe; border-radius: 2mm; background: #fff; text-align: center; padding: 1mm; font-size: 9pt; }
  .sim b, .sim span { display: block; } .sim span { color: #1d4ed8; }
  .sol { display: flex; gap: 2mm; margin: 1.5mm 0; padding-bottom: 1.5mm; border-bottom: 0.3mm solid #e2e8f0; break-inside: avoid; }
  .sol > div { flex: 1; } .sol ol.items { margin-left: 5mm; } .sol ol.items li { margin: 0.3mm 0; }
  .salto { break-before: page; }
  .check li { list-style: "☐  "; }
  .pe { font-size: 8.5pt; color: #64748b; margin-top: 4mm; border-top: 0.3mm solid #e2e8f0; padding-top: 1.5mm; }
  .portada { border: 0.5mm solid #c7d2fe; border-radius: 3mm; padding: 3mm 4mm; background: #eef2ff; margin-bottom: 3mm; }
</style>
</head>
<body>
<h1>Tecnología · Repaso del global</h1>
<p class="sub">1.ª evaluación, 2.º ESO. Solo entra el tema de Electricidad (el diseño 3D se evalúa con las prácticas).</p>
<div class="portada">
  <b>Cómo usar este cuadernillo:</b> empieza por los <b>cuatro ejercicios del parcial resueltos</b> como los resuelve la profesora; luego haz en el cuaderno los ejercicios iguales con otros números. El examen viene <b>en inglés y en castellano</b>: el ejercicio de <b>vocabulario se contesta en inglés</b> y el resto, como quieras. Las <b>soluciones están al final</b>.
</div>
${cuerpo}

<h2>Antes del examen, sé…</h2>
<ul class="check">
  <li>Calcular la resistencia de un grupo en paralelo con fracciones (1/R1,2 = …) y darle la vuelta al final.</li>
  <li>Calcular RTOT, ITOT = VTOT / RTOT y VTOT = ITOT · RTOT.</li>
  <li>Saber que en serie la intensidad es la misma (I1,2 = I3 = ITOT) y en paralelo el voltaje es el mismo (V1 = V2 = V1,2).</li>
  <li>Calcular el voltaje de cada resistencia (V = R · I) y la intensidad de una del grupo (I1 = V1 / R1).</li>
  <li>Explicar qué es la corriente eléctrica, su sentido real y convencional, y las magnitudes con sus unidades.</li>
  <li>Dibujar y reconocer los símbolos de los componentes.</li>
  <li>Escribir en inglés todas las palabras del glosario.</li>
</ul>
<p class="pe">Para practicar y hacer el simulacro con nota: Eón → Mateo → 2.º ESO → Tecnoloxía e Dixitalización → Global 1.ª evaluación → «Simulacro del global».</p>

<h1 class="salto">Soluciones</h1>
${soluciones}
</body>
</html>
`

if (fallos.length) {
  console.error('Hay soluciones que no cuadran:\n' + fallos.join('\n'))
  process.exit(1)
}
writeFileSync(new URL('./tecnologia-global1.html', import.meta.url), html)
console.log(`Hecho: ${nEj} ejercicios.`)
