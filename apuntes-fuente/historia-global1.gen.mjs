// Genera «historia-global1.html»: apuntamentos para o global de Xeografía e Historia (1.ª avaliación).
// Segundo o profesor, no global só entran o Islam (do tema 1) e o feudalismo (do tema 2, coa sociedade estamental).
// O Islam tómase tal cal dos apuntamentos do parcial («historia-parcial1.html»); o feudalismo, co mesmo contido da web
// (src/historia/tema2/) e a mesma pirámide feudal.
// Uso, dende a raíz do repositorio: node apuntes-fuente/historia-global1.gen.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const server = await createServer({ configFile: false, esbuild: { jsx: 'automatic' }, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const D = await server.ssrLoadModule('/src/historia/tema2/debuxos.tsx')
await server.close()

const debuxo = (C, ancho) => `<div class="dib" style="max-width:${ancho}mm;margin:0 auto">${renderToStaticMarkup(createElement(C, {}))}</div>`
const parcial = readFileSync(new URL('./historia-parcial1.html', import.meta.url), 'utf8')
const anaco = (desde, ata) => {
  const i = parcial.indexOf(desde)
  const j = parcial.indexOf(ata, i)
  if (i < 0 || j < 0) throw new Error(`Non atopo: ${i < 0 ? desde : ata}`)
  return parcial.slice(i, j)
}

const cabeza = anaco('<!doctype html>', '<body>')
  .replace('h2.medievo { background: #1d4ed8; }', 'h2.medievo { background: #1d4ed8; }\n  h2.feudal { background: #047857; }\n  .xunto { break-inside: avoid; }')
  .replace('<title>Apuntamentos Xeografía e Historia</title>', '<title>Apuntamentos Xeografía e Historia · Global</title>')
const ISLAM = anaco('<h2 class="medievo">TEMA 1 · 2. O Islam: orixe e doutrina</h2>', '<h2 class="medievo">TEMA 1 · 4. O Imperio carolinxio</h2>')
  .replace('TEMA 1 · 2. O Islam: orixe e doutrina', 'O ISLAM · 1. Orixe e doutrina')
  .replace('TEMA 1 · 3. O Islam: economía, sociedade e cultura', 'O ISLAM · 2. Economía, sociedade e cultura')
const TEMA2 = `
<!-- ======================= O FEUDALISMO ======================= -->
<h2 class="feudal salto">O FEUDALISMO · 1. O sistema feudal</h2>
<h3>Os antecedentes: a crise de Roma</h3>
<p>O feudalismo ten as súas raíces na <b>crise do Imperio romano</b>, que provocou crise económica e inestabilidade política:</p>
<table>
  <tr><th>Crise</th><th>Que provocou</th></tr>
  <tr><td><b>Crise económica</b></td><td>Falta diñeiro: soben os impostos, hai inflación e suben os prezos.</td></tr>
  <tr><td><b>Inestabilidade política</b></td><td>Corrupción e presión dos bárbaros.</td></tr>
  <tr><td><b>Crise urbana</b></td><td>As cidades decaen e a xente marcha ao campo: <b>ruralización</b>.</td></tr>
  <tr><td><b>Crise comercial</b></td><td>Cae o comercio e cada zona produce só o que necesita: <b>autoabastecemento</b>.</td></tr>
  <tr><td><b>Crise do escravismo</b></td><td>Xa non hai escravos abondo: aparece o <b>colonato</b>.</td></tr>
</table>
<h3>A orixe (séculos IX – X)</h3>
<ul>
  <li>Nace en <b>Europa occidental</b> nos séculos <b>IX – X</b>.</li>
  <li>Coa <b>división do Imperio carolinxio</b> (Tratado de Verdún, <span class="data">843</span>) ningún herdeiro de Carlomagno puido frear os ataques de <b>normandos (vikingos)</b>, musulmáns e húngaros.</li>
  <li>Hai <b>inestabilidade e inseguridade</b>: os reis non poden controlar as fronteiras.</li>
  <li>O rei necesita axuda e búscaa nos <b>nobres</b>, que teñen os seus propios exércitos: o <b>pacto feudo-vasalático</b>.</li>
</ul>
<div class="grid g2 xunto">
  <div class="caixa"><h4>🤝 O pacto feudo-vasalático</h4>
    Un <b>vínculo</b> (acordo) entre o <b>señor</b> (o rei) e o <b>vasalo</b> (un nobre):
    <ul><li>👑 O señor dá unha terra: o <b>feudo</b>.</li><li>🛡️ O vasalo dá <b>fidelidade</b>: axuda militar e consello.</li></ul>
    Os nobres queren terras e o rei necesita os seus exércitos: os dous gañan.</div>
  <div class="caixa"><h4>Dúas cerimonias</h4>
    <ul>
      <li><b>🏰 Investidura:</b> o señor concede ao vasalo un <b>feudo</b> para que o administre no seu beneficio. Se o vasalo non cumpre, o señor pode quitarllo.</li>
      <li><b>🤝 Homenaxe:</b> o vasalo <b>xura fidelidade</b> ao señor: axudarao sempre que o necesite e darálle consello.</li>
    </ul></div>
</div>
<div class="truco">💡 <b>Investidura</b> = o vasalo <b>recibe</b> (o feudo). <b>Homenaxe</b> = o vasalo <b>xura</b> (fidelidade).</div>
<p><b>Feudalismo:</b> o <b>sistema político, social e económico</b> baseado nas <b>relacións de vasalaxe</b>, que domina Europa durante boa parte da Idade Media. O rei é o señor supremo, pero dá feudos aos seus vasalos, e eses nobres fan o mesmo con outros de menor rango: así se forma a <b>pirámide feudal</b>.</p>

<h2 class="feudal">O FEUDALISMO · 2. A sociedade estamental</h2>
<div class="grid g2 xunto">
  <div>
    <p>A sociedade feudal é <b>desigual por lei</b>. Divídese en <b>estamentos</b>: grupos <b>pechados</b> aos que se pertence <b>por nacemento</b>.</p>
    <table>
      <tr><th>Estamento</th><th>Función</th></tr>
      <tr><td><b>⚔️ Nobreza</b> (privilexiada)</td><td>A guerra e o goberno.</td></tr>
      <tr><td><b>✝️ Clero</b> (privilexiado)</td><td>Orar e coidar dos pobres.</td></tr>
      <tr><td><b>🌾 Non privilexiados</b> (o futuro «terceiro estado»)</td><td>Traballar, pagar impostos e manter aos outros dous.</td></tr>
    </table>
    <div class="truco">💡 <b>Privilexiados</b> = non pagan impostos, teñen tribunais especiais e gobernan.</div>
  </div>
  ${debuxo(D.PiramideFeudal, 72)}
</div>
<div class="grid g3">
  <div class="caixa"><h4>⚔️ A nobreza</h4><ul>
    <li>O <b>rei</b>: «<b>primus inter pares</b>», o primeiro entre iguais. A Igrexa dicía que era o representante de Deus na Terra.</li>
    <li><b>Alta nobreza:</b> duques, marqueses e condes. Axudaban ao rei a gobernar, dirixían a guerra, facían xustiza e cobraban impostos.</li>
    <li><b>Baixa nobreza:</b> os segundos fillos, xeralmente vizcondes, baróns e cabaleiros. Gobernaban os seus feudos: a <b>xurisdición señorial</b>.</li></ul></div>
  <div class="caixa"><h4>✝️ O clero</h4><ul>
    <li><b>Secular</b>: vive entre a xente. O <b>Papa</b> á cabeza; cardeais, arcebispos e bispos (alto clero) e sacerdotes de parroquia (baixo clero).</li>
    <li><b>Regular</b>: vive segundo unha <b>regra</b>, en mosteiros, abadías e conventos. Abades e abadesas (alto clero); frades, monxes e monxas (baixo clero).</li></ul></div>
  <div class="caixa"><h4>🌾 Os non privilexiados</h4><ul>
    <li>Traballaban para os privilexiados, pagaban impostos e rendas pola terra a cambio de protección, e podían ser xulgados por eles.</li>
    <li><b>Campesiños</b>: a inmensa maioría.</li>
    <li><b>Artesáns</b> e <b>comerciantes</b>: moi poucos.</li>
    <li>Abaixo de todo, os <b>marxinados</b>: pobres, enfermos, orfos… Vivían da caridade e da esmola.</li></ul></div>
</div>

`

// Datas, en orde cronolóxica.
const DATAS = [
  ['570 – 632', 'Vida de Mahoma'], ['622', 'Héxira: fuxida da Meca a Medina; comeza o calendario musulmán'], ['632 – 661', 'Os 5 califas ortodoxos'],
  ['661 – 750', 'Califato omeia (Damasco)'], ['750 – 1258', 'Califato abasí (Bagdad)'], ['843', 'Tratado de Verdún: divídese o Imperio carolinxio'],
  ['s. IX – X', 'Nace o feudalismo en Europa occidental'], ['1258 – 1453', 'Mongois e otomanos (Istambul)'],
]
const filas = DATAS.map(([d, q]) => `  <tr><td class="data">${d}</td><td>${q}</td></tr>`).join('\n')

const html = `${cabeza}<body>

<h1>Xeografía e Historia · Global 1.ª avaliación</h1>
<p class="sub">Entran <b>o Islam</b> (tema 1) e <b>o feudalismo</b> (tema 2). Feito a partir dos apuntamentos, presentacións e documentos do profesor. Exame: martes 1 de decembro, de 9:20 a 10:40.</p>

${ISLAM}
${TEMA2}
<h2>As datas, en orde</h2>
<table>
  <tr><th>Data</th><th>Que pasou</th></tr>
${filas}
</table>

<h2>Comprobo que o sei</h2>
<ul class="check">
  <li>Sei a diferenza entre árabe e musulmán, o lugar, o profeta e a data (héxira).</li>
  <li>Sei os 5 preceptos, xiítas e sunitas, as etapas da expansión e os cargos (califa, visir, emir, cadí, diwán).</li>
  <li>Sei a economía, a cultura e a sociedade islámica e as partes da mezquita.</li>
  <li>Sei os antecedentes e a orixe do feudalismo, o pacto feudo-vasalático e a diferenza entre investidura e homenaxe.</li>
  <li>Sei os tres estamentos, quen está en cada un, a súa función, e o clero secular e regular.</li>
</ul>
<p class="pe">Para practicar con xogos e simulacro con nota: Eón → Mateo → 2.º ESO → Xeografía e Historia → «Parcial 1.ª avaliación» (paradas do Islam) e «Tema 2 · O feudalismo e o románico» (paradas do sistema feudal e da sociedade estamental).</p>
</body>
</html>
`
writeFileSync(new URL('./historia-global1.html', import.meta.url), html)
console.log('historia-global1.html feito')
