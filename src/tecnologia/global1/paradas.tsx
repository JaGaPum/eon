// Tecnología 2.º ESO, global de la 1.ª evaluación: el parcial resuelto como lo resuelve la profesora (con ejercicios
// parecidos), el vocabulario en inglés del glosario y la teoría que entra (corriente, sentido, magnitudes, ley de Ohm,
// serie y paralelo, y símbolos). Los datos están en datos.ts y las soluciones las calcula src/lib/electricidad.ts.
import type { ReactNode } from 'react'
import { Fr as En, Ordena, Proba, SerieDeletrea, Une, VerdadeiroFalso, barallar, type Pregunta, type Tarxeta, type Xogo } from '../../primaria/pezas'
import { elixe } from '../../primaria/paisaxes/preguntas'
import { Caixa, Lista, Parada, Truco, b } from '../../historia/parcial1/roma'
import { esElemento, elementos, num, req, resolverExamen, type Circuito } from '../../lib/electricidad'
import { EjemploResuelto, ResuelveConmigo, type PasoGuiado, type ProblemaGuiado } from '../electricidad/Resuelve'
import { Esquema, Frac, NOMBRE_SIMBOLO, SimboloSvg, Triangulo, type Simbolo } from '../electricidad/debuxos'
import { EXPRESIONES, FALLOS, INTRO, LETRAS, MAGNITUDES, METODO, PARCIAL, PARECIDOS, SECCIONES, VOCABULARIO, datosDibujo, respuestas, respuestasEn, textoPide, type Palabra, type ProbGlobal } from './datos'

type PropsParada = { ruta: string; modo?: string }
const U = 'tecno2'
const Practica = ({ preguntas, acabar }: { preguntas: Pregunta[]; acabar: () => void }) => <Proba practica cantas={6} preguntas={preguntas} acabar={acabar} />
const Formula = ({ children }: { children: ReactNode }) => <div className="my-2 rounded-2xl bg-violet-50 p-3 text-center font-mono text-2xl font-bold text-violet-900">{children}</div>

// ===================================================================================================
// 1. El parcial resuelto
// ===================================================================================================

/** El dibujo del enunciado. Si se da la intensidad total, se escribe debajo del generador, como en el examen. */
export function Dibujo({ p, c = p.c, max }: { p: ProbGlobal; c?: Circuito; max?: number }) {
  const rotulo = p.receptor ? `V = ${num(p.V!)} V · I = ${num(p.I!)} A` : p.I !== undefined ? `ITOTAL = ${num(p.I)} A` : undefined
  return <Esquema c={c} V={p.V} interruptor={!!p.receptor} conValores={!p.receptor} rotulo={rotulo} max={max} />
}

/** El circuito con el grupo en paralelo ya cambiado por su resistencia (como lo vuelve a dibujar la profesora). */
function simplificado(c: Circuito): Circuito | null {
  if (esElemento(c) || !('serie' in c) || c.serie.every(esElemento)) return null
  return { serie: c.serie.map((x) => (esElemento(x) ? x : { nombre: `R${elementos(x).map((e) => e.nombre.slice(1)).join(',')}`, r: req(x), equivalente: true })) }
}

/** Enunciado bilingüe con sus apartados; `solo` marca el apartado que se pregunta. */
function enunciado(p: ProbGlobal, solo?: number): ReactNode {
  return (
    <span className="block space-y-1">
      <b className="block text-violet-800">
        {p.n}
        {p.puntos ? ` (${p.puntos} ${p.puntos === 1 ? 'point' : 'points'})` : ''}
      </b>
      {!p.receptor && (
        <span className="block">
          {INTRO.en} <i className="text-slate-500">{INTRO.es}</i>
        </span>
      )}
      <span className="block font-bold text-orange-800">{datosDibujo(p)}</span>
      {p.pide.map((q, i) => {
        const t = textoPide(q, p)
        const marca = solo === i
        return (
          <span key={i} className={`block rounded-lg px-1 ${marca ? 'bg-amber-100 font-bold' : solo !== undefined ? 'text-slate-400' : ''}`}>
            {p.pide.length > 1 && `${LETRAS[i]}) `}
            {t.en} <i className={marca || solo === undefined ? 'text-slate-500' : ''}>{t.es}</i>
          </span>
        )
      })}
    </span>
  )
}

export function guiado(p: ProbGlobal): ProblemaGuiado {
  const s = simplificado(p.c)
  const pasos = resolverExamen(p).map((r): PasoGuiado => {
    const titulo = p.pide.length > 1 ? `${LETRAS[r.apartado]}) ${r.titulo}` : r.titulo
    const luego = (
      <>
        <span className={`inline-block font-mono ${r.resultado ? 'rounded-lg border-2 border-emerald-600 bg-white px-2' : ''}`}>{r.linea}</span>
        {s && r.linea.startsWith('1/') && (
          <span className="mt-2 block rounded-xl bg-white p-1">
            <span className="block text-sm text-slate-500">Ahora el circuito queda así:</span>
            <Dibujo p={p} c={s} max={360} />
          </span>
        )}
      </>
    )
    if (r.correcta) return { tipo: 'elige', titulo, pregunta: r.pregunta, correcta: r.correcta, otras: r.otras!, luego }
    return { tipo: 'numero', titulo, pregunta: r.pregunta, valor: r.valor!, unidad: r.unidad!, luego }
  })
  return { enunciado: enunciado(p), visual: <Dibujo p={p} />, pasos }
}

/** Una pregunta por cada resultado: se escribe solo el número; al corregir, la solución hasta ese apartado. */
function preguntasDe(p: ProbGlobal): Pregunta[] {
  const rs = resolverExamen(p)
  const apartados = p.pide.flatMap((q, i) => (typeof q === 'object' && 'V' in q ? q.V.map(() => i) : [i]))
  return respuestas(p).map(([que, valor, unidad], k) => {
    const ap = apartados[k]
    return {
      tipo: 'numero',
      texto: (
        <span className="block w-full text-lg leading-snug font-semibold">
          {enunciado(p, ap)}
          <span className="mt-2 block rounded-xl bg-white p-2">
            <Dibujo p={p} />
          </span>
          <span className="mt-1 block text-violet-800">{que} = ?</span>
        </span>
      ),
      valor,
      unidade: unidad,
      marxe: 0.02,
      explica: (
        <span className="block space-y-0.5 font-mono text-base">
          {rs
            .filter((r) => r.apartado <= ap)
            .map((r, i) => (
              <span key={i} className="block">
                {r.linea}
              </span>
            ))}
        </span>
      ),
    }
  })
}

const PARCIAL_GUIADOS = PARCIAL.map(guiado)
const PARECIDOS_GUIADOS = PARECIDOS.map(guiado)
const PARCIAL_PREG: Pregunta[] = [...PARCIAL, ...PARECIDOS].flatMap(preguntasDe)

export function Parcial(p: PropsParada) {
  const tarjetas: Tarxeta[] = [
    {
      titulo: 'Cómo se resuelve (como la profesora)',
      texto: (
        <>
          <ol className="list-decimal space-y-1 pl-6 text-lg">
            {METODO.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ol>
          <Truco>En el examen puedes contestar en castellano o en inglés. Escribe cada renglón con la fórmula, los números y el resultado con su unidad.</Truco>
        </>
      ),
    },
    {
      titulo: 'Ojo con estos fallos',
      texto: (
        <ul className="space-y-1.5 text-lg">
          {FALLOS.map((f, i) => (
            <li key={i} className="rounded-xl bg-rose-50 p-2 text-rose-900">
              ✗ {f}
            </li>
          ))}
        </ul>
      ),
    },
    ...PARCIAL_GUIADOS.map((g, i) => ({ titulo: `${PARCIAL[i].n} del parcial, resuelto`, texto: <EjemploResuelto problema={g} /> })),
  ]
  const xogos: Xogo[] = [
    { id: 'parcial', titulo: 'El parcial, conmigo', icono: '👣', explica: 'Los cuatro ejercicios, renglón a renglón.', crear: (acabar) => <ResuelveConmigo problemas={PARCIAL_GUIADOS} acabar={acabar} fin="Así lo escribe la profesora: fórmula, números y resultado con su unidad." /> },
    { id: 'mixtos', titulo: 'Como los ejercicios 3 y 4', icono: '🧩', explica: 'Un grupo en paralelo y una resistencia en serie, con otros números.', crear: (acabar) => <ResuelveConmigo problemas={barallar(PARECIDOS_GUIADOS.filter((_, i) => PARECIDOS[i].n.includes('3') || PARECIDOS[i].n.includes('4'))).slice(0, 3)} acabar={acabar} /> },
    { id: 'faciles', titulo: 'Como los ejercicios 1 y 2', icono: '🔋', explica: 'Ley de Ohm y circuitos en serie, con otros números.', crear: (acabar) => <ResuelveConmigo problemas={barallar(PARECIDOS_GUIADOS.filter((_, i) => !PARECIDOS[i].n.includes('3') && !PARECIDOS[i].n.includes('4'))).slice(0, 3)} acabar={acabar} /> },
    { id: 'solo', titulo: 'Ahora tú solo', icono: '🎯', explica: 'Escribe solo el resultado de cada apartado.', crear: (acabar) => <Practica preguntas={PARCIAL_PREG} acabar={acabar} /> },
  ]
  return <Parada {...p} unidade={U} id="parcial" titulo="El parcial resuelto" tarxetas={tarjetas} xogos={xogos} preguntas={PARCIAL_PREG} />
}

// ===================================================================================================
// 2. Vocabulary (se contesta en inglés)
// ===================================================================================================

const enseña = (w: Palabra) => w.en.join(' / ')
const otrasEs = (w: Palabra) =>
  barallar(VOCABULARIO.filter((x) => x !== w && x.seccion === w.seccion))
    .slice(0, 3)
    .map((x) => x.es)
const otrasEn = (w: Palabra) =>
  barallar(VOCABULARIO.filter((x) => x !== w && x.seccion === w.seccion))
    .slice(0, 3)
    .map((x) => x.en[0])

/** Los símbolos del glosario, con su nombre en inglés. */
export const SIMBOLOS_EN: [Simbolo, string][] = [
  ['pila', 'Cell / Battery'],
  ['lampara', 'Light bulb / Lamp'],
  ['motor', 'Motor'],
  ['zumbador', 'Buzzer / Bell'],
  ['resistencia', 'Resistor'],
  ['interruptor', 'Switch'],
  ['pulsador', 'Push button'],
  ['conmutador', 'Two-way switch'],
  ['conexion', 'Connection'],
  ['cruce', 'Crossing'],
]

const ESCRIBE_PREG: Pregunta[] = VOCABULARIO.map((w) => ({
  tipo: 'escribe',
  texto: (
    <>
      Escribe en inglés: <b className="text-violet-800">{w.es}</b>
    </>
  ),
  respostas: respuestasEn(w),
  explica: (
    <>
      In English: <b>{enseña(w)}</b>. {w.significado}
    </>
  ),
}))
const VOCAB_PREG: Pregunta[] = [
  ...ESCRIBE_PREG,
  ...VOCABULARIO.filter((w) => w.seccion > 0).map((w) => elixe(<>¿Qué significa «{w.en[0]}»?</>, w.es, otrasEs(w), <>{w.significado}</>)),
  ...SIMBOLOS_EN.map(([s, en]) =>
    elixe(
      'What is this symbol? (en inglés)',
      en,
      SIMBOLOS_EN.filter(([x]) => x !== s)
        .map(([, e]) => e)
        .slice(0, 3),
      <>
        {NOMBRE_SIMBOLO[s]}: <b>{en}</b>.
      </>,
      <SimboloSvg s={s} tam={150} />,
    ),
  ),
]

/** Palabras sueltas para formar letra a letra (las de una sola forma, sin apóstrofos ni guiones). */
const PARA_DELETREAR = VOCABULARIO.filter((w) => w.en.length === 1 && /^[A-Za-z ]+$/.test(w.en[0]) && w.en[0].length > 3)

function TablaVocabulario({ seccion }: { seccion: number }) {
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-violet-100">
      {VOCABULARIO.filter((w) => w.seccion === seccion).map((w, i) => (
        <div key={w.es} className={`grid grid-cols-2 gap-2 px-3 py-1.5 text-lg ${i % 2 ? 'bg-white' : 'bg-violet-50/60'}`}>
          <span className="min-w-0">{w.es}</span>
          <span className="min-w-0">
            {w.en.map((e, k) => (
              <span key={e}>
                {k > 0 && ' / '}
                <En>{e}</En>
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}

export function Vocabulario(p: PropsParada) {
  const tarjetas: Tarxeta[] = [
    {
      titulo: 'El ejercicio de vocabulario',
      texto: (
        <>
          <Lista items={[<>El examen viene {b('en inglés y en castellano')}, como el parcial.</>, <>Habrá un {b('ejercicio de vocabulario que se contesta en inglés')} obligatoriamente.</>, <>El resto puedes hacerlo en castellano o en inglés.</>, <>Entra el vocabulario del {b('glosario')} que colgó la profesora: está en las tarjetas siguientes.</>]} />
          <Truco>
            No confundas <b>resistance</b> (la magnitud, en ohmios) con <b>resistor</b> (el componente). Y ojo con la ortografía de <b>nucleus</b>, <b>insulator</b>, <b>buzzer</b> y <b>voltage</b>.
          </Truco>
        </>
      ),
    },
    ...[1, 2, 3].map((s) => ({ titulo: `${s}. ${SECCIONES[s]}`, texto: <TablaVocabulario seccion={s} /> })),
    {
      titulo: 'Unidades y ejemplos',
      texto: (
        <>
          <TablaVocabulario seccion={0} />
          <p className="mt-2 text-base text-slate-600">Salen dentro de las explicaciones del glosario: el cobre es un conductor; el plástico y la madera, aislantes; el fusible, un elemento de protección.</p>
        </>
      ),
    },
    {
      titulo: '4. Expresiones de los enunciados',
      texto: (
        <ul className="space-y-2 text-lg">
          {EXPRESIONES.map((e) => (
            <li key={e.en} className="rounded-xl bg-violet-50/60 p-2">
              <En>{e.en}</En>
              <span className="block text-base text-slate-600">{e.es}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ]
  const une = (s: number, axuda: string): Xogo => ({
    id: `une${s}`,
    titulo: `Une: ${SECCIONES[s].split(' ').slice(0, 3).join(' ')}…`,
    icono: ['🔤', '⚛️', '💡', '📏'][s],
    explica: axuda,
    crear: (acabar) => <Une pares={barallar(VOCABULARIO.filter((w) => w.seccion === s)).slice(0, 6).map((w) => ({ palabra: w.en[0], significado: w.es }))} acabar={acabar} />,
  })
  const xogos: Xogo[] = [
    une(1, 'Átomo, electrón, conductor, aislante…'),
    une(2, 'Componentes del circuito.'),
    une(3, 'Magnitudes y tipos de circuito.'),
    { id: 'deletrea', titulo: 'Forma la palabra', icono: '🧩', explica: 'Letra a letra, para aprender a escribirlas.', crear: (acabar) => <SerieDeletrea palabras={barallar(PARA_DELETREAR).slice(0, 6).map((w) => ({ palabra: w.en[0].toLowerCase(), pista: w.es }))} acabar={acabar} /> },
    { id: 'escribe', titulo: 'Escríbelo en inglés', icono: '✍️', explica: 'Como en el examen: te dan la palabra en castellano.', crear: (acabar) => <Practica preguntas={ESCRIBE_PREG} acabar={acabar} /> },
    { id: 'simbolos', titulo: 'Símbolos en inglés', icono: '🔣', explica: 'El nombre en inglés de cada símbolo.', crear: (acabar) => <Practica preguntas={VOCAB_PREG.slice(-SIMBOLOS_EN.length)} acabar={acabar} /> },
    { id: 'frases', titulo: 'Ordena el enunciado', icono: '📝', explica: 'Las expresiones de los enunciados.', crear: (acabar) => <Ordena frases={barallar(EXPRESIONES).slice(0, 4).map((e) => ({ palabras: e.en.replace(/\.$/, '').split(' '), traducion: e.es }))} acabar={acabar} /> },
  ]
  return <Parada {...p} unidade={U} id="vocabulario" titulo="Vocabulary" tarxetas={tarjetas} xogos={xogos} preguntas={VOCAB_PREG} />
}

// ===================================================================================================
// 3. La teoría que entra
// ===================================================================================================

const R = (nombre: string, r: number) => ({ nombre, r })

export const REGLAS = [
  { texto: 'En serie, la intensidad es la misma en todas las resistencias.', certa: true, explica: 'Solo hay un camino: I1 = I2 = ITOT.' },
  { texto: 'En serie, el voltaje es el mismo en todas las resistencias.', certa: false, explica: 'En serie el voltaje se reparte: cada una tiene V = R · I.' },
  { texto: 'En paralelo, el voltaje es el mismo en todas las resistencias.', certa: true, explica: 'Están conectadas entre los mismos dos puntos: V1 = V2.' },
  { texto: 'En paralelo, la intensidad total se reparte entre las ramas.', certa: true, explica: 'ITOT = I1 + I2.' },
  { texto: 'En paralelo, la resistencia equivalente es la suma de las resistencias.', certa: false, explica: 'Eso es en serie. En paralelo se suman los inversos: 1/R1,2 = 1/R1 + 1/R2.' },
  { texto: 'La resistencia equivalente en paralelo es más pequeña que la más pequeña de ellas.', certa: true, explica: '15 Ω y 10 Ω en paralelo dan 6 Ω.' },
  { texto: 'Un circuito mixto combina agrupaciones en serie y en paralelo.', certa: true, explica: 'Mixed / combination circuit.' },
  { texto: 'El sentido convencional de la corriente va del polo + al polo −.', certa: true, explica: 'Es el que se dibuja; los electrones van al revés.' },
  { texto: 'Los electrones van del polo + al polo −.', certa: false, explica: 'Los electrones (carga −) van del polo − al polo +: es el sentido real.' },
  { texto: 'Un aislante permite el paso libre de electrones.', certa: false, explica: 'Eso es un conductor (el cobre). El aislante (plástico, madera) lo impide.' },
]

const TEORIA_PREG: Pregunta[] = [
  ...VOCABULARIO.filter((w) => w.seccion > 0).map((w) => elixe(<>¿Qué es? «{w.significado}»</>, w.es, otrasEs(w), <>In English: {enseña(w)}.</>)),
  ...MAGNITUDES.map((m) =>
    elixe(
      <>¿En qué unidad se mide {m.es.toLowerCase()}?</>,
      m.unidad,
      MAGNITUDES.filter((x) => x !== m)
        .map((x) => x.unidad)
        .concat('culombio (C)'),
      <>
        Símbolo {m.simbolo}; en inglés, {m.en}, en {m.unidadEn}.
      </>,
    ),
  ),
  elixe('Conoces V y R. ¿Cómo calculas I?', 'I = V / R', ['I = V · R', 'I = R / V'], 'Ley de Ohm: I = V / R.'),
  elixe('Conoces I y R. ¿Cómo calculas V?', 'V = I · R', ['V = I / R', 'V = R / I'], 'Ley de Ohm despejada: V = I · R.'),
  elixe('Conoces V e I. ¿Cómo calculas R?', 'R = V / I', ['R = V · I', 'R = I / V'], 'Ley de Ohm despejada: R = V / I.'),
  elixe('¿Qué es la corriente eléctrica?', 'El movimiento ordenado de electrones a través de un conductor', ['La energía que da la pila', 'La oposición al paso de los electrones', 'La carga de un protón'], 'Electric current.'),
  elixe('¿Qué partícula es la responsable de la corriente eléctrica?', 'El electrón', ['El protón', 'El neutrón', 'El núcleo'], 'El electrón, con carga negativa (−).'),
  ...REGLAS.map((r) => elixe(<>¿Verdadero o falso? {r.texto}</>, r.certa ? 'Verdadero' : 'Falso', [r.certa ? 'Falso' : 'Verdadero'], r.explica)),
  ...SIMBOLOS_EN.map(([s]) =>
    elixe(
      '¿Qué símbolo es?',
      NOMBRE_SIMBOLO[s],
      SIMBOLOS_EN.filter(([x]) => x !== s)
        .slice(0, 3)
        .map(([x]) => NOMBRE_SIMBOLO[x]),
      <>{NOMBRE_SIMBOLO[s]}.</>,
      <SimboloSvg s={s} tam={150} />,
    ),
  ),
]

export function Teoria(p: PropsParada) {
  const tarjetas: Tarxeta[] = [
    {
      titulo: 'La corriente eléctrica',
      texto: (
        <>
          <Formula>Movimiento ordenado de electrones a través de un conductor</Formula>
          <Lista
            items={[
              <>El átomo tiene un {b('núcleo')} con {b('protones (+)')} y {b('neutrones (sin carga)')}, y alrededor {b('electrones (−)')}.</>,
              <>Los electrones son los que se mueven: son los {b('responsables de la corriente')}.</>,
              <>La {b('carga eléctrica')} se mide en culombios (C).</>,
              <>{b('Conductor')}: deja pasar los electrones (cobre, metales). {b('Aislante')}: lo impide (plástico, madera).</>,
            ]}
          />
        </>
      ),
    },
    {
      titulo: 'El sentido de la corriente',
      texto: (
        <div className="grid gap-2 sm:grid-cols-2">
          <Caixa titulo="Sentido real">Es el de los electrones: salen del polo {b('−')} y van al polo {b('+')}.</Caixa>
          <Caixa titulo="Sentido convencional">Es el que se dibuja con la flecha: del polo {b('+')} al polo {b('−')} por fuera del generador.</Caixa>
        </div>
      ),
    },
    {
      titulo: 'Las magnitudes básicas',
      texto: (
        <>
          <div className="overflow-hidden rounded-2xl border-2 border-violet-100 text-lg">
            <div className="grid grid-cols-3 gap-2 bg-violet-100 px-3 py-1.5 font-bold text-violet-900">
              <span>Magnitud</span>
              <span>Símbolo</span>
              <span>Unidad</span>
            </div>
            {MAGNITUDES.map((m) => (
              <div key={m.simbolo} className="grid grid-cols-3 gap-2 px-3 py-1.5">
                <span className="min-w-0">
                  {m.es}
                  <span className="block text-base text-slate-500">{m.en}</span>
                </span>
                <b className="font-mono text-2xl">{m.simbolo}</b>
                <span className="min-w-0">
                  {m.unidad}
                  <span className="block text-base text-slate-500">{m.unidadEn}</span>
                </span>
              </div>
            ))}
          </div>
          <Truco>«Resistencia equivalente» y «resistencia total» (RTOT) son lo mismo.</Truco>
        </>
      ),
    },
    {
      titulo: 'La ley de Ohm',
      texto: (
        <>
          <Formula>
            I = <Frac a="V" b="R" />
          </Formula>
          <p className="text-center text-lg">
            Despejada: {b('V = I · R')} y {b('R = V / I')}. Tapa en el triángulo lo que buscas:
          </p>
          <Triangulo />
        </>
      ),
    },
    {
      titulo: 'Serie y paralelo',
      texto: (
        <div className="grid gap-2 sm:grid-cols-2">
          <Caixa titulo="En serie (series circuit)">
            <Esquema c={{ serie: [R('R1', 5), R('R2', 15)] }} V={10} max={300} />
            <Lista items={[<>Una a continuación de otra.</>, <>{b('Misma intensidad')}: I1 = I2 = ITOT.</>, <>RTOT = R1 + R2.</>, <>El voltaje se reparte: V1 = R1 · I1.</>]} />
          </Caixa>
          <Caixa titulo="En paralelo (parallel circuit)">
            <Esquema c={{ paralelo: [R('R1', 15), R('R2', 10)] }} V={20} max={300} />
            <Lista items={[<>Entre los mismos dos puntos.</>, <>{b('Mismo voltaje')}: V1 = V2.</>, <>1/R1,2 = 1/R1 + 1/R2.</>, <>La intensidad se reparte: I1 = V1 / R1.</>]} />
          </Caixa>
        </div>
      ),
    },
    {
      titulo: 'Los símbolos',
      texto: (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {SIMBOLOS_EN.map(([s, en]) => (
            <div key={s} className="rounded-2xl border-2 border-violet-100 bg-white p-2 text-center">
              <SimboloSvg s={s} tam={100} />
              <b className="block text-base">{NOMBRE_SIMBOLO[s]}</b>
              <span className="text-sm text-slate-500">{en}</span>
            </div>
          ))}
        </div>
      ),
    },
  ]
  const xogos: Xogo[] = [
    { id: 'vf', titulo: 'Verdadero o falso', icono: '✅', explica: 'Serie, paralelo, sentido de la corriente y materiales.', crear: (acabar) => <VerdadeiroFalso frases={REGLAS} acabar={acabar} /> },
    { id: 'definiciones', titulo: '¿Qué es?', icono: '📖', explica: 'Las definiciones del glosario.', crear: (acabar) => <Practica preguntas={TEORIA_PREG.slice(0, VOCABULARIO.filter((w) => w.seccion > 0).length)} acabar={acabar} /> },
    { id: 'solo', titulo: 'Un poco de todo', icono: '🎯', explica: 'Magnitudes, ley de Ohm, reglas y símbolos.', crear: (acabar) => <Practica preguntas={TEORIA_PREG.slice(VOCABULARIO.filter((w) => w.seccion > 0).length)} acabar={acabar} /> },
  ]
  return <Parada {...p} unidade={U} id="teoria" titulo="Teoría: corriente, magnitudes y ley de Ohm" tarxetas={tarjetas} xogos={xogos} preguntas={TEORIA_PREG} />
}

export const PREGUNTAS_TECNO2: Record<string, Pregunta[]> = { parcial: PARCIAL_PREG, vocabulario: VOCAB_PREG, teoria: TEORIA_PREG }
export const VOCAB_ESCRIBE = ESCRIBE_PREG
export const GUIADOS_TECNO2 = { PARCIAL_GUIADOS, PARECIDOS_GUIADOS }
