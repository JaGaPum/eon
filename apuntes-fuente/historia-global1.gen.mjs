// Genera «historia-global1.html»: apuntamentos para o global de Xeografía e Historia (1.ª avaliación).
// Toma os do parcial (Roma + tema 1, «historia-parcial1.html») e engade o tema 2 (feudalismo, sociedade estamental,
// románico e Camiño de Santiago) co mesmo contido da web (src/historia/tema2/) e os mesmos debuxos.
// Uso, dende a raíz do repositorio: node apuntes-fuente/historia-global1.gen.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const server = await createServer({ configFile: false, esbuild: { jsx: 'automatic' }, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const D = await server.ssrLoadModule('/src/historia/tema2/debuxos.tsx')
await server.close()

const debuxo = (C, ancho) => `<div class="dib" style="max-width:${ancho}mm;margin:0 auto">${renderToStaticMarkup(createElement(C, {}))}</div>`

let html = readFileSync(new URL('./historia-parcial1.html', import.meta.url), 'utf8')
const cambia = (de, a) => {
  if (!html.includes(de)) throw new Error(`Non atopo: ${de.slice(0, 60)}`)
  html = html.replace(de, a)
}

cambia('h2.medievo { background: #1d4ed8; }', 'h2.medievo { background: #1d4ed8; }\n  h2.feudal { background: #047857; }\n  .dib svg { max-height: 62mm; }\n  .xunto { break-inside: avoid; }')
cambia('<title>Apuntamentos Xeografía e Historia</title>', '<title>Apuntamentos Xeografía e Historia · Global</title>')
cambia(/<h1>[^<]*<\/h1>/.exec(html)[0], '<h1>Xeografía e Historia · Global 1.ª avaliación</h1>')
cambia(
  /<p class="sub">[\s\S]*?<\/p>/.exec(html)[0],
  '<p class="sub">Roma, tema 1 (Bizancio, o Islam e o Imperio carolinxio) e tema 2 (o feudalismo, a sociedade estamental, o románico e o Camiño de Santiago). Feito a partir dos apuntamentos, presentacións e documentos do profesor. Exame: martes 1 de decembro, de 9:20 a 10:40.</p>',
)

const TEMA2 = `
<!-- ======================= TEMA 2 ======================= -->
<h2 class="feudal salto">TEMA 2 · 1. O sistema feudal</h2>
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

<h2 class="feudal">TEMA 2 · 2. A sociedade estamental</h2>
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

<h2 class="feudal">TEMA 2 · 3. A arte románica</h2>
<ul>
  <li>Desenvólvese nos séculos <span class="data">XI – XII</span>.</li>
  <li>Inspírase na arte de Roma e toma elementos bizantinos e carolinxios.</li>
  <li>O gran modelo é a <b>abadía de Cluny</b> (Francia), dende onde se estende por Europa.</li>
  <li>Arte <b>relixiosa</b> (igrexas e mosteiros): o triunfo do cristianismo en Europa.</li>
</ul>
<div class="truco">💡 As igrexas románicas son «<b>biblias de pedra</b>»: como a maioría da xente non sabía ler, as esculturas e pinturas contaban a fe en imaxes.</div>
<div class="grid g2 xunto">
  <div>
    <h3>🏛️ Arquitectura (o máis importante)</h3>
    <ul>
      <li><b>Pedra</b>, <b>muros grosos</b> e <b>ventás estreitas</b>: pouca luz, para o recollemento.</li>
      <li><b>Contrafortes</b> por fóra, para soster os muros.</li>
      <li>Plantas: <b>cruz latina</b> (a máis usada), cruz grega e basilical.</li>
      <li>Exemplo: San Martín de Frómista. Igrexa de peregrinación: <b>Santiago de Compostela</b>.</li>
    </ul>
  </div>
  ${debuxo(D.IgrexaRomanica, 72)}
</div>
<div class="grid g2 xunto">
  ${debuxo(D.PlantaCruzLatina, 72)}
  <div>
    <h3>A planta de cruz latina</h3>
    <p>Vista dende arriba, a igrexa ten forma de cruz cun brazo longo (a <b>nave</b>) e un curto (o <b>cruceiro</b>).</p>
    <p><b>Igrexas de peregrinación</b> (como a de Santiago): máis grandes, con naves laterais e un <b>deambulatorio</b> arredor da ábsida, para que os peregrinos puidesen camiñar e ver as reliquias sen interromper a misa.</p>
  </div>
</div>
<div class="grid g2 xunto">
  <div class="caixa"><h4>🗿 Escultura</h4>Sobre todo en <b>portadas</b> e <b>capiteis</b>, de pedra, marfil ou madeira. Figuras <b>desproporcionadas</b> que se adaptan ao espazo (a <b>lei do marco</b>). Exemplos: Portada das Praterías e <b>Pórtico da Gloria</b>, en Santiago.</div>
  <div class="caixa"><h4>🎨 Pintura</h4><b>Mural</b>, sobre todo nos <b>ábsides</b>. <b>Cores vivas e liñas grosas</b>, figuras <b>hieráticas</b> (ríxidas e sen expresión). Deus aparece como <b>Pantocrátor</b>: exemplo, o de <b>Tahull</b>.</div>
</div>

<h2 class="feudal">TEMA 2 · 4. O Camiño de Santiago</h2>
<div class="grid g2 xunto">
  <div>
    <ul>
      <li>No <span class="data">século IX</span> atopáronse os restos do apóstolo <b>Santiago</b>.</li>
      <li>No <span class="data">século XI</span> comezou a construírse a <b>Catedral de Santiago</b>, sobre a igrexa primitiva, para venerar a súa tumba.</li>
      <li>Santiago converteuse nun gran centro de peregrinación.</li>
      <li>O Camiño era a ruta dos peregrinos cristiáns da Península e de Europa: comezaba en <b>Roncesvalles</b> e chegaba a <b>Compostela</b> (Roncesvalles → Pamplona → Burgos → León → Santiago).</li>
      <li>A meta, despois dunha viaxe dura, era chegar a Santiago para cumprir unha <b>penitencia</b> ou unha <b>promesa</b>.</li>
    </ul>
  </div>
  ${debuxo(D.Camino, 76)}
</div>
<table>
  <tr><th colspan="2">Que favoreceu o Camiño?</th></tr>
  <tr><td><b>Cidades</b></td><td>Nacen poboacións e florecen as cidades do Camiño: Pamplona, Burgos, León.</td></tr>
  <tr><td><b>Hospitais</b></td><td>Casas de hóspedes, hospitais e igrexas para atender aos peregrinos.</td></tr>
  <tr><td><b>Comercio</b></td><td>Aparecen artesáns e mercaderes.</td></tr>
  <tr><td><b>Ideas</b></td><td>Expándese o románico e chegan ideas e costumes de Europa.</td></tr>
</table>
`
cambia('<h2 class="salto">Todas as datas, en orde</h2>', `${TEMA2}\n<h2 class="salto">Todas as datas, en orde</h2>`)

// Táboa final de datas, en orde cronolóxica (de arriba abaixo, primeiro a columna da esquerda).
const DATAS = [
  ['753 a.C.', 'Fundación de Roma: Monarquía'], ['509 a.C.', 'República'], ['218 a.C.', 'Os romanos chegan a Hispania'],
  ['133 a.C.', 'Caída de Numancia'], ['44 a.C.', 'Asasinato de Xulio César'], ['27 a.C.', 'Augusto: Imperio'],
  ['19 a.C.', 'Remata a conquista de Hispania'], ['395', 'División do Imperio (Teodosio)'], ['476', 'Cae Occidente: comeza a Idade Media'],
  ['s. VI', 'Xustiniano: esplendor de Bizancio'], ['622', 'Héxira: calendario musulmán'], ['632', 'Morte de Mahoma'],
  ['661 – 750', 'Califato omeia (Damasco)'], ['732', 'Poitiers: Marca Hispánica'], ['750 – 1258', 'Califato abasí (Bagdad)'],
  ['800', 'Coroación de Carlomagno'], ['843', 'Tratado de Verdún'], ['s. IX', 'Atópanse os restos de Santiago'],
  ['s. IX – X', 'Nace o feudalismo'], ['s. XI', 'Cisma de Oriente'], ['s. XI', 'Comeza a Catedral de Santiago'],
  ['s. XI – XII', 'Arte románica'], ['1453', 'Os turcos toman Constantinopla'],
]
const metade = Math.ceil(DATAS.length / 2)
const celas = (d) => (d ? `<td class="data">${d[0]}</td><td>${d[1]}</td>` : '<td></td><td></td>')
const filas = Array.from({ length: metade }, (_, k) => `  <tr>${celas(DATAS[k])}${celas(DATAS[k + metade])}</tr>`).join('\n')
cambia(
  /<h2 class="salto">Todas as datas, en orde<\/h2>\s*<table>[\s\S]*?<\/table>/.exec(html)[0],
  `<h2 class="salto">Todas as datas, en orde</h2>
<table>
  <tr><th>Data</th><th>Que pasou</th><th>Data</th><th>Que pasou</th></tr>
${filas}
</table>`,
)

cambia(
  '<li>Sei Poitiers, Carlomagno, Aquisgrán, condados e marcas e Verdún.</li>',
  '<li>Sei Poitiers, Carlomagno, Aquisgrán, condados e marcas e Verdún.</li>\n' +
    '  <li>Sei os antecedentes e a orixe do feudalismo, o pacto feudo-vasalático e a diferenza entre investidura e homenaxe.</li>\n' +
    '  <li>Sei os tres estamentos, quen está en cada un, a súa función, e o clero secular e regular.</li>\n' +
    '  <li>Sei as características da arquitectura, escultura e pintura románicas e as partes da igrexa.</li>\n' +
    '  <li>Sei como empezou o Camiño de Santiago, a ruta e o que favoreceu.</li>',
)
cambia(
  /<p class="pe">[\s\S]*?<\/p>/.exec(html)[0],
  '<p class="pe">Para practicar con xogos e simulacro con nota: Eón → Mateo → 2.º ESO → Xeografía e Historia → «Parcial 1.ª avaliación» (Roma e tema 1) e «Tema 2 · O feudalismo e o románico».</p>',
)

writeFileSync(new URL('./historia-global1.html', import.meta.url), html)
console.log('historia-global1.html feito')
