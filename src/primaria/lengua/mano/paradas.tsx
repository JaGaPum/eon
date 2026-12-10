// Lengua Castellana de 3.º (Olivia), temas 3 y 4: palabras polisémicas, el sonido J, sonidos y letras, palabras
// colectivas, el sonido R fuerte y las palabras según sus sílabas. Las respuestas de ortografía las calcula el código.
import type { ReactNode } from 'react'
import { Clasifica, Ordena, Proba, SerieDeletrea, Une, VerdadeiroFalso, barallar, type Pregunta } from '../../pezas'
import { elixe } from '../../paisaxes/preguntas'
import { Parada } from '../../../historia/parcial1/roma'
import {
  ABECEDARIO,
  cambiaJ,
  conHuecoJ,
  conHuecoR,
  empiezaPorVocal,
  huecoJ,
  huecoR,
  huecosJ,
  letrasDeMas,
  ordenAlfabetico,
  reglaJ,
  reglaR,
  sonidoC,
  terminaEnVocal,
  type LugarR,
} from '../../../lib/ortografia'
import { fonemas, porSilabas, separar, silabas, type PorSilabas } from '../../../lib/silabas'
import {
  AVISO,
  CADA_CASO,
  CAMBIA_R,
  CLASIFICA_R,
  COLECTIVAS,
  COMPLETA_R,
  CON_G,
  CON_J,
  EJEMPLOS_J,
  EN_BUENA_COMPANIA,
  FORMA_R,
  FRASES_G,
  ISRAEL,
  LETRAS_SONIDOS,
  PALABRAS_C,
  PALABRAS_SILABAS,
  PARECIDAS,
  POLISEMICAS,
} from './datos'

type PropsParada = { ruta: string; modo?: string }
const U = 'mano'
const Practica = ({ preguntas, acabar }: { preguntas: Pregunta[]; acabar: () => void }) => <Proba practica cantas={8} preguntas={preguntas} acabar={acabar} />
const azar = <T,>(xs: readonly T[], n: number) => barallar(xs).slice(0, n)
const Caja = ({ children, cor = 'border-violet-200 bg-white' }: { children: ReactNode; cor?: string }) => <div className={`rounded-2xl border-2 p-3 ${cor}`}>{children}</div>
const dibujo = (e?: string) =>
  e ? (
    <span className="block text-center text-7xl" aria-hidden="true">
      {e}
    </span>
  ) : undefined
const Hueco = ({ t }: { t: string }) => <span className="font-mono tracking-wider">{t.replace('_', '＿')}</span>
/** La palabra con la parte que importa en rosa: ti<b>j</b>eras. */
const Marca = ({ antes, letra, despues }: { antes: string; letra: string; despues: string }) => (
  <>
    {antes}
    <b className="text-rose-600">{letra}</b>
    {despues}
  </>
)

// ===================================================================================================
// 1. Palabras polisémicas
// ===================================================================================================

const todosSentidos = POLISEMICAS.flatMap((p) => p.significados.map((s) => s.sentido))

/** La frase con la palabra destacada (en «cartas» u «hojas» también). */
function Destacada({ frase, palabra }: { frase: string; palabra: string }) {
  const i = frase.toLowerCase().indexOf(palabra.toLowerCase())
  if (i < 0) return <>{frase}</>
  const fin = frase.slice(i).search(/[\s.,]/)
  const j = fin < 0 ? frase.length : i + fin
  return (
    <>
      «{frase.slice(0, i)}
      <b className="text-rose-600 underline decoration-2 underline-offset-4">{frase.slice(i, j)}</b>
      {frase.slice(j)}»
    </>
  )
}

const POLISEMICAS_PREG: Pregunta[] = [
  ...POLISEMICAS.flatMap(({ palabra, significados }) =>
    significados.map((s) => {
      const otrosSuyos = significados.filter((x) => x !== s).map((x) => x.sentido)
      const ajeno = azar(
        todosSentidos.filter((x) => !significados.some((y) => y.sentido === x)),
        3 - Math.min(otrosSuyos.length, 2),
      )
      return elixe(
        <>
          <Destacada frase={s.frase} palabra={palabra.slice(0, -1)} /> ¿Qué significa «{palabra}» en esta oración?
        </>,
        s.sentido,
        [...otrosSuyos.slice(0, 2), ...ajeno],
        <>
          «{palabra[0].toUpperCase() + palabra.slice(1)}» tiene varios significados: {significados.map((x) => x.sentido.toLowerCase()).join(' o ')}. Aquí significa «{s.sentido.toLowerCase()}».
        </>,
      )
    }),
  ),
  ...POLISEMICAS.map(({ palabra, significados }) => {
    const [a, b] = significados
    const otra = azar(
      POLISEMICAS.filter((p) => p.palabra !== palabra),
      3,
    ).map((p) => p.palabra)
    return elixe(
      <>
        ¿Qué palabra sirve en las dos oraciones? «{a.frase.replace(new RegExp(palabra.slice(0, -1) + '\\p{L}*', 'iu'), '___')}» y «{b.frase.replace(new RegExp(palabra.slice(0, -1) + '\\p{L}*', 'iu'), '___')}»
      </>,
      palabra,
      otra,
      <>
        «{palabra}» es polisémica: aquí significa {a.sentido.toLowerCase()} y {b.sentido.toLowerCase()}.
      </>,
    )
  }),
  elixe('¿Qué son las palabras polisémicas?', 'Palabras que tienen varios significados', ['Palabras que significan lo contrario', 'Palabras que nombran a un grupo', 'Palabras que tienen una sola sílaba'], 'Polisémica: que tiene varios significados, como «planta» (piso o ser vivo).'),
  elixe('«Planta» es una palabra polisémica porque…', 'Tiene varios significados', ['Tiene muchas letras', 'Significa lo contrario de «árbol»', 'Nombra a un grupo de plantas'], 'Planta puede ser el piso de un edificio o un ser vivo.'),
]

export function Polisemicas(p: PropsParada) {
  return (
    <Parada
      {...p}
      unidade={U}
      id="polisemicas"
      titulo="Palabras polisémicas"
      tarxetas={[
        {
          titulo: '¿Qué son?',
          texto: (
            <>
              <p>
                Las <b>palabras polisémicas</b> son palabras que tienen <b>varios significados</b>.
              </p>
              <p>Para saber qué significan, fíjate en la oración.</p>
            </>
          ),
          visual: dibujo('🏢 🌱'),
        },
        {
          titulo: 'Los ejemplos de la libreta',
          texto: (
            <div className="grid gap-2">
              {POLISEMICAS.slice(0, 3).map((x) => (
                <Caja key={x.palabra}>
                  <b className="text-xl text-rose-600">{x.palabra}</b>
                  <ul className="mt-1 space-y-1">
                    {x.significados.map((s) => (
                      <li key={s.sentido}>
                        <Destacada frase={s.frase} palabra={x.palabra.slice(0, -1)} /> → <b>{s.sentido.toLowerCase()}</b>
                      </li>
                    ))}
                  </ul>
                </Caja>
              ))}
            </div>
          ),
        },
        {
          titulo: 'Más palabras polisémicas',
          texto: (
            <div className="grid gap-2 sm:grid-cols-2">
              {POLISEMICAS.slice(3).map((x) => (
                <Caja key={x.palabra}>
                  <b className="text-lg text-rose-600">{x.palabra}</b>: {x.significados.map((s) => s.sentido.toLowerCase()).join(' · ')}
                </Caja>
              ))}
            </div>
          ),
          visual: dibujo('🐭 🖱️'),
        },
      ]}
      xogos={[
        {
          id: 'une',
          titulo: 'Une cada oración',
          icono: '🔗',
          explica: 'Cada oración con lo que significa la palabra.',
          crear: (acabar) => (
            <Une
              axuda="Toca una oración y después lo que significa la palabra destacada."
              pares={azar(POLISEMICAS, 3).flatMap((x) => x.significados.slice(0, 2).map((s) => ({ palabra: s.frase, significado: s.sentido })))}
              acabar={acabar}
            />
          ),
        },
        {
          id: 'vf',
          titulo: '¿Verdadero o falso?',
          icono: '🤔',
          explica: '¿Qué significa en cada oración?',
          crear: (acabar) => (
            <VerdadeiroFalso
              frases={azar(POLISEMICAS, 6).map((x, i) => {
                const s = x.significados[i % x.significados.length]
                const certa = i % 2 === 0
                const otro = x.significados.find((y) => y !== s)!
                return { texto: `«${s.frase}» Aquí, «${x.palabra}» significa: ${(certa ? s : otro).sentido.toLowerCase()}.`, certa, explica: `Significa ${s.sentido.toLowerCase()}.` }
              })}
              acabar={acabar}
            />
          ),
        },
        { id: 'practica', titulo: '¿Qué significa?', icono: '✏️', explica: 'Como el ejercicio de la página 45.', crear: (acabar) => <Practica preguntas={POLISEMICAS_PREG} acabar={acabar} /> },
      ]}
      preguntas={POLISEMICAS_PREG}
    />
  )
}

// ===================================================================================================
// 2. El sonido J
// ===================================================================================================

const CASO_DE: Record<string, string> = Object.fromEntries(CADA_CASO.map((w) => [huecoJ(w).silaba, w]))
const SILABAS_J = ['ja', 'jo', 'ju', 'je', 'ji', 'ge', 'gi']

const J_PREG: Pregunta[] = [
  // ¿j o g? Delante de a, o, u solo puede ir j; delante de e, i hay que saberse la palabra.
  ...[...CON_J, ...CON_G].map((w): Pregunta => {
    const h = huecoJ(w)
    return {
      ...elixe(
        <>
          ¿j o g? <Hueco t={conHuecoJ(w)} />
        </>,
        h.grafia,
        [h.grafia === 'j' ? 'g' : 'j'],
        <>
          Se escribe «<Marca antes={h.antes} letra={h.grafia} despues={h.despues} />». {reglaJ(h)}
        </>,
      ),
      oir: w,
    }
  }),
  // ¿Cómo se escribe? Solo las de e, i: con a, o, u la g sonaría distinta.
  ...[...CON_J, ...CON_G]
    .filter((w) => /[eéií]/.test(huecoJ(w).silaba[1] ?? ''))
    .map((w): Pregunta => ({ ...elixe('¿Cómo se escribe?', w, [cambiaJ(w)], <>Se escribe «{w}». {reglaJ(huecoJ(w))}</>), oir: w })),
  ...FRASES_G.flatMap(({ frase, palabras }) =>
    palabras.map(([w, n]) => {
      const h = huecoJ(w, n)
      const hueca = frase.replace(w, conHuecoJ(w, n))
      return elixe(
        <>
          Completa: <Hueco t={hueca} />
        </>,
        h.grafia,
        [h.grafia === 'j' ? 'g' : 'j'],
        <>
          Se escribe «{w}». {w === 'jengibre' ? 'Jengibre empieza con j, y la segunda J se escribe con g: jen-gi-bre.' : reglaJ(h)}
        </>,
      )
    }),
  ),
  ...CADA_CASO.map((w) => {
    const s = huecoJ(w).silaba
    return elixe(<>¿Qué sílaba con sonido J tiene «{w}»?</>, s, azar(SILABAS_J.filter((x) => x !== s), 3), <>«{separar(w)}»: tiene «{s}».</>)
  }),
  ...['equipaje', 'lejano', 'gimnasio', 'tijeras', 'jirafa', 'gelatina', 'mejilla', 'alergia'].map((w) => {
    const ss = silabas(w)
    const desorden = barallar(ss)
    const malas = new Set<string>()
    for (let i = 0; malas.size < 2 && i < 30; i++) {
      const m = barallar(ss).join('')
      if (m !== w) malas.add(m)
    }
    return elixe(<>Ordena las sílabas y forma una palabra: {desorden.join(' · ')}</>, w, [...malas], <>Se forma «{separar(w)}».</>)
  }),
  elixe('¿Cómo se escribe el sonido J delante de a, o, u?', 'Siempre con j', ['Siempre con g', 'Unas veces con j y otras con g'], 'Jardín, trabajo, justo: delante de a, o, u siempre j.'),
  elixe('¿Cómo se escribe el sonido J delante de e, i?', 'Unas veces con j y otras con g', ['Siempre con j', 'Siempre con g'], 'Lenguaje y mejilla van con j; recogedor y página, con g.'),
  ...AVISO.flatMap((frase) => {
    const ws = frase.replace(/[¡!.]/g, '').split(' ')
    const conJ = ws.filter((w) => huecosJ(w).length > 0)
    const sinJ = AVISO.join(' ').replace(/[¡!.]/g, '').split(' ').filter((w) => w.length > 3 && huecosJ(w).length === 0)
    return conJ.map((w) => elixe(<>En el aviso, ¿qué palabra tiene el sonido J?</>, w.toLowerCase(), azar([...new Set(sinJ.map((x) => x.toLowerCase()))], 3), <>«{w.toLowerCase()}» tiene el sonido J, escrito con {huecoJ(w).grafia}.</>))
  }),
]

export function SonidoJ(p: PropsParada) {
  const huecos = J_PREG.filter((q) => q.tipo === 'elixe' && (q.correcta === 'j' || q.correcta === 'g'))
  return (
    <Parada
      {...p}
      unidade={U}
      id="sonidoj"
      titulo="El sonido J"
      tarxetas={[
        {
          titulo: 'La regla de la libreta',
          texto: (
            <ul className="space-y-2">
              <li className="rounded-xl bg-white p-2">
                El sonido J se escribe con <b className="text-rose-600">j</b> delante de <b>a, o, u</b>. Por ejemplo: {EJEMPLOS_J.aou.join(', ')}.
              </li>
              <li className="rounded-xl bg-white p-2">
                Delante de <b>e, i</b> se escribe unas veces con <b className="text-rose-600">j</b> y otras con <b className="text-rose-600">g</b>. Por ejemplo: {EJEMPLOS_J.ei.join(', ')}.
              </li>
            </ul>
          ),
          visual: dibujo('🦒 🌻'),
        },
        {
          titulo: 'Una palabra para cada caso',
          texto: (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SILABAS_J.map((s) => {
                const w = CASO_DE[s]
                const h = huecoJ(w)
                return (
                  <span key={s} className="rounded-xl bg-white px-3 py-1.5 text-center">
                    <b className="text-rose-600">{s}</b>: <Marca antes={h.antes} letra={h.grafia + h.despues[0]} despues={h.despues.slice(1)} />
                  </span>
                )
              })}
            </div>
          ),
        },
        {
          titulo: '¿Con j o con g?',
          texto: (
            <>
              <p>Delante de e, i hay que aprenderse cada palabra:</p>
              <div className="grid gap-2 sm:grid-cols-2">
                <Caja cor="border-sky-200 bg-sky-50">
                  <b>Con j:</b> traje, tijeras, cojín, jefe, jinete, lejía, mejilla, oleaje, rejilla, jilguero, jersey.
                </Caja>
                <Caja cor="border-pink-200 bg-pink-50">
                  <b>Con g:</b> genio, magia, gelatina, gimnasio, alergia, página, recogedor, protegido, coger.
                </Caja>
              </div>
              <p className="rounded-2xl bg-amber-50 p-3 text-amber-900">
                ¡Ojo con <b>jengibre</b>! Tiene las dos: <b>j</b>en<b>g</b>ibre.
              </p>
            </>
          ),
        },
      ]}
      xogos={[
        {
          id: 'clasifica',
          titulo: '¿j o g?',
          icono: '🗂️',
          explica: 'Palabras con j y palabras con g que suena J.',
          crear: (acabar) => (
            <Clasifica
              caixas={[
                { id: 'j', nome: 'Con j', cor: 'border-sky-300 bg-sky-100' },
                { id: 'g', nome: 'Con g', cor: 'border-pink-300 bg-pink-100' },
              ]}
              elementos={[...azar(CON_J, 5), ...azar(CON_G, 4)].map((w) => ({ texto: w, caixa: huecoJ(w).grafia }))}
              acabar={acabar}
            />
          ),
        },
        { id: 'completa', titulo: 'Completa', icono: '🧩', explica: '¿j o g? Escucha la palabra 🔊.', crear: (acabar) => <Practica preguntas={huecos} acabar={acabar} /> },
        { id: 'escribe', titulo: 'Escribe la palabra', icono: '✏️', explica: 'Forma las palabras de la ficha.', crear: (acabar) => <SerieDeletrea palabras={azar(['jinete', 'lejía', 'traje', 'cojín', 'tijeras', 'jefe', 'oleaje', 'rejilla', 'jilguero', 'tejido', 'gelatina', 'gimnasio'], 6).map((w) => ({ palabra: w }))} acabar={acabar} /> },
        { id: 'practica', titulo: 'Repaso', icono: '⭐', explica: 'De todo un poco.', crear: (acabar) => <Practica preguntas={J_PREG} acabar={acabar} /> },
      ]}
      preguntas={J_PREG}
    />
  )
}

// ===================================================================================================
// 3. Sonidos y letras: el abecedario
// ===================================================================================================

const VOCALES = ['a', 'e', 'i', 'o', 'u']
/** La palabra con las vocales tapadas: b✱rr✱. */
const tapada = (w: string) => w.replace(/[aeiouáéíóú]/g, '✱')
/** Otras palabras con las mismas consonantes y otras vocales (para equivocarse). */
function otrasVocales(w: string): string[] {
  const r = new Set<string>()
  for (let k = 1; r.size < 2 && k < 5; k++) r.add(w.replace(/[aeiou]/g, (v) => VOCALES[(VOCALES.indexOf(v) + k) % 5]))
  return [...r]
}
const contar = (w: string) => `«${w}» tiene ${w.length} letras y ${fonemas(w)} sonidos`

const LETRAS_PREG: Pregunta[] = [
  ...EN_BUENA_COMPANIA.map(({ palabra, frase }) =>
    elixe(
      <>
        Cambia los ✱ por vocales: <b className="font-mono text-xl tracking-wider">{tapada(palabra)}</b>. «{frase}»
      </>,
      palabra,
      otrasVocales(palabra),
      <>Es «{palabra}». «{frase.replace('___', palabra)}»</>,
    ),
  ),
  ...PALABRAS_C.map((w): Pregunta => {
    const s = sonidoC(w)
    return { ...elixe(<>¿Qué sonido tiene la c de «{w}»?</>, `Sonido ${s}`, [`Sonido ${s === 'K' ? 'Z' : 'K'}`], s === 'Z' ? 'Delante de e, i, la c suena Z.' : 'Delante de a, o, u (o de consonante), la c suena K.'), oir: w }
  }),
  ...LETRAS_SONIDOS.filter((w) => w.length > fonemas(w)).map((w) => {
    const iguales = azar(
      LETRAS_SONIDOS.filter((x) => x.length === fonemas(x)),
      2,
    )
    return elixe('¿Qué palabra tiene más letras que sonidos?', w, iguales, <>{contar(w)}: {letrasDeMas(w).join('; ')}.</>)
  }),
  ...LETRAS_SONIDOS.filter(empiezaPorVocal).map((w) =>
    elixe('¿Qué palabra empieza por vocal?', w, azar(LETRAS_SONIDOS.filter((x) => !empiezaPorVocal(x)), 2), <>«{w}» empieza por «{w[0]}», que es una vocal (a, e, i, o, u).</>),
  ),
  ...azar(
    LETRAS_SONIDOS.filter((w) => !terminaEnVocal(w)),
    6,
  ).map((w) => elixe('¿Qué palabra termina en consonante?', w, azar(LETRAS_SONIDOS.filter(terminaEnVocal), 2), <>«{w}» termina en «{w[w.length - 1]}», que es una consonante.</>)),
  ...ABECEDARIO.slice(1, -1).map((l, i) => {
    const sig = ABECEDARIO[i + 2]
    return elixe(<>En el abecedario, ¿qué letra va después de la «{l}»?</>, sig, azar(ABECEDARIO.filter((x) => x !== sig && x !== l), 3), <>…{l}, <b>{sig}</b>…</>)
  }),
  ...[
    ['luna', 'mapa', 'sol'],
    ['burro', 'amigo', 'detalle'],
    ['nube', 'ñu', 'oso'],
    ['hormiga', 'gato', 'isla'],
    ['vistas', 'tierra', 'uva'],
    ['camino', 'cielo', 'cumbre'],
    ['perro', 'pato', 'pico'],
    ['roca', 'remo', 'rosa'],
  ].map((ws) => {
    const [primera, ...resto] = ordenAlfabetico(ws)
    const mismaLetra = new Set(ws.map((w) => w[0])).size === 1
    return elixe(
      <>En orden alfabético (como en el diccionario), ¿cuál va primero? {ws.join(', ')}</>,
      primera,
      resto,
      mismaLetra ? <>Empiezan por la misma letra: se mira la segunda. Orden: {ordenAlfabetico(ws).join(', ')}.</> : <>Orden: {ordenAlfabetico(ws).join(', ')}.</>,
    )
  }),
  elixe('¿Cuántas letras tiene el abecedario?', '27', ['26', '5', '30'], 'a, b, c, d, e, f, g, h, i, j, k, l, m, n, ñ, o, p, q, r, s, t, u, v, w, x, y, z: 27 letras.'),
  elixe('¿Cuáles son las vocales?', 'a, e, i, o, u', ['a, b, c, d, e', 'b, c, d, f, g'], 'Las demás letras son consonantes.'),
]

const Abecedario = () => (
  <div className="flex flex-wrap justify-center gap-1.5">
    {ABECEDARIO.map((l) => (
      <span key={l} className={`flex h-10 w-10 items-center justify-center rounded-lg text-xl font-bold ${VOCALES.includes(l) ? 'bg-rose-500 text-white' : 'bg-white text-slate-800'}`}>
        {l}
      </span>
    ))}
  </div>
)

export function SonidosLetras(p: PropsParada) {
  return (
    <Parada
      {...p}
      unidade={U}
      id="letras"
      titulo="Sonidos y letras: el abecedario"
      tarxetas={[
        {
          titulo: 'El abecedario',
          texto: (
            <>
              <p>
                El abecedario tiene <b>27 letras</b>. Las <b className="text-rose-600">vocales</b> son a, e, i, o, u; las demás son <b>consonantes</b>.
              </p>
              <Abecedario />
            </>
          ),
        },
        {
          titulo: 'Orden alfabético',
          texto: (
            <>
              <p>En el diccionario, las palabras van en el orden del abecedario.</p>
              <Caja>
                luna, mapa, sol → <b>l</b>una va antes que <b>m</b>apa, y <b>m</b>apa antes que <b>s</b>ol.
              </Caja>
              <Caja cor="border-amber-200 bg-amber-50">
                Si empiezan igual, se mira la segunda letra: p<b>a</b>to, p<b>e</b>rro, p<b>i</b>co.
              </Caja>
            </>
          ),
          visual: dibujo('📖'),
        },
        {
          titulo: 'Más letras que sonidos',
          texto: (
            <>
              <p>Algunas palabras tienen más letras que sonidos:</p>
              <ul className="space-y-1.5">
                <li className="rounded-xl bg-white p-2">
                  La <b>h</b> no suena: <b>h</b>ormiga, <b>h</b>ielo.
                </li>
                <li className="rounded-xl bg-white p-2">
                  <b>qu</b> y <b>gu</b> (delante de e, i): la u no suena. <b>qu</b>eso, <b>gu</b>itarra, <b>gu</b>epardo.
                </li>
                <li className="rounded-xl bg-white p-2">
                  <b>rr, ll, ch</b>: dos letras y un solo sonido. bu<b>rr</b>o, deta<b>ll</b>e, <b>ch</b>ocolate.
                </li>
              </ul>
            </>
          ),
        },
        {
          titulo: 'La letra c: sonido K o sonido Z',
          texto: (
            <div className="grid gap-2 sm:grid-cols-2">
              <Caja cor="border-sky-200 bg-sky-50">
                <b>Sonido K</b> (ca, co, cu): cansado, camino, cumbre, saco.
              </Caja>
              <Caja cor="border-pink-200 bg-pink-50">
                <b>Sonido Z</b> (ce, ci): cielo, cereza, ciruela, agridul<b>ce</b>.
              </Caja>
            </div>
          ),
          visual: dibujo('🍒'),
        },
      ]}
      xogos={[
        {
          id: 'ordena',
          titulo: 'Como en el diccionario',
          icono: '🔤',
          explica: 'Ordena las palabras por orden alfabético.',
          crear: (acabar) => (
            <Ordena
              frases={[
                ['burro', 'hormiga', 'mirador', 'vistas'],
                ['amigo', 'cielo', 'detalle', 'saco'],
                ['camino', 'jirafa', 'luna', 'perro'],
                ['nube', 'ñu', 'oso', 'roca'],
                ['pato', 'perro', 'pico', 'pulpo'],
              ].map((ws) => ({ palabras: ordenAlfabetico(ws), traducion: 'Ordénalas como en el diccionario' }))}
              acabar={acabar}
            />
          ),
        },
        {
          id: 'c',
          titulo: 'La letra c',
          icono: '👂',
          explica: '¿Suena K o suena Z? Como el ejercicio 4.',
          crear: (acabar) => (
            <Clasifica
              caixas={[
                { id: 'K', nome: 'Sonido K', cor: 'border-sky-300 bg-sky-100' },
                { id: 'Z', nome: 'Sonido Z', cor: 'border-pink-300 bg-pink-100' },
              ]}
              elementos={PALABRAS_C.map((w) => ({ texto: w, caixa: sonidoC(w), pista: 'Mira la vocal que va después de la c.' }))}
              acabar={acabar}
            />
          ),
        },
        { id: 'vocales', titulo: 'Pon las vocales', icono: '✱', explica: 'Forma las palabras de «En buena compañía».', crear: (acabar) => <SerieDeletrea palabras={EN_BUENA_COMPANIA.map(({ palabra }) => ({ palabra, pista: tapada(palabra) }))} acabar={acabar} /> },
        { id: 'practica', titulo: 'Repaso', icono: '⭐', explica: 'Letras, sonidos y abecedario.', crear: (acabar) => <Practica preguntas={LETRAS_PREG} acabar={acabar} /> },
      ]}
      preguntas={LETRAS_PREG}
    />
  )
}

// ===================================================================================================
// 4. Palabras colectivas
// ===================================================================================================

const separables = (a: string, b: string) => !PARECIDAS.some((p) => p.includes(a) && p.includes(b))

const COLECTIVAS_PREG: Pregunta[] = [
  ...COLECTIVAS.map(({ colectivo, grupo, dibujo: d }) =>
    elixe(
      <>¿Cómo se llama un grupo de {grupo}?</>,
      colectivo,
      azar(
        COLECTIVAS.filter((x) => x.colectivo !== colectivo && separables(x.colectivo, colectivo)),
        3,
      ).map((x) => x.colectivo),
      <>
        Un grupo de {grupo}: {colectivo}.
      </>,
      dibujo(d),
    ),
  ),
  ...COLECTIVAS.map(({ colectivo, grupo }) =>
    elixe(
      <>¿Qué nombra la palabra «{colectivo}»?</>,
      `Un grupo de ${grupo}`,
      azar(
        COLECTIVAS.filter((x) => x.colectivo !== colectivo && separables(x.colectivo, colectivo)),
        2,
      ).map((x) => `Un grupo de ${x.grupo}`),
      <>«{colectivo[0].toUpperCase() + colectivo.slice(1)}»: un grupo de {grupo}.</>,
    ),
  ),
  ...azar(COLECTIVAS, 8).map(({ colectivo }) =>
    elixe(
      '¿Qué palabra es colectiva?',
      colectivo,
      azar(
        COLECTIVAS.filter((x) => x.colectivo !== colectivo),
        2,
      ).map((x) => x.uno),
      <>«{colectivo}» nombra a un grupo aunque esté en singular.</>,
    ),
  ),
  elixe('¿Qué son las palabras colectivas?', 'Las que en singular nombran a un grupo de seres u objetos', ['Las que tienen varios significados', 'Las que están en plural', 'Las que significan lo contrario'], 'Por ejemplo: tribu, jauría, enjambre.'),
  elixe('¿Está en singular o en plural la palabra «rebaño»?', 'En singular, pero nombra a muchas ovejas', ['En plural'], 'Las palabras colectivas están en singular y nombran a un grupo.'),
]

export function Colectivas(p: PropsParada) {
  return (
    <Parada
      {...p}
      unidade={U}
      id="colectivas"
      titulo="Palabras colectivas"
      tarxetas={[
        {
          titulo: '¿Qué son?',
          texto: (
            <>
              <p>
                Las <b>palabras colectivas</b> son las que <b>en singular</b> nombran a un <b>grupo de seres u objetos</b>. Por ejemplo: <b>tribu</b>.
              </p>
              <Caja>
                <b>Una</b> abeja… <b>muchas</b> abejas → <b className="text-rose-600">un enjambre</b>.
              </Caja>
            </>
          ),
          visual: dibujo('🐝🐝🐝'),
        },
        {
          titulo: 'Grupos de animales',
          texto: (
            <div className="grid grid-cols-2 gap-2 text-lg">
              {COLECTIVAS.slice(0, 7).map((x) => (
                <span key={x.colectivo} className="rounded-xl bg-white px-3 py-1.5">
                  {x.dibujo} {x.grupo} → <b>{x.colectivo}</b>
                </span>
              ))}
            </div>
          ),
        },
        {
          titulo: 'Otros grupos',
          texto: (
            <div className="grid grid-cols-2 gap-2 text-lg">
              {COLECTIVAS.slice(7).map((x) => (
                <span key={x.colectivo} className="rounded-xl bg-white px-3 py-1.5">
                  {x.grupo} → <b>{x.colectivo}</b>
                </span>
              ))}
            </div>
          ),
        },
      ]}
      xogos={[
        { id: 'animales', titulo: 'Grupos de animales', icono: '🐑', explica: 'Une como en la libreta.', crear: (acabar) => <Une axuda="Toca los animales y después cómo se llama su grupo." pares={azar(COLECTIVAS.slice(0, 7), 6).map((x) => ({ palabra: x.grupo, significado: x.colectivo }))} acabar={acabar} /> },
        { id: 'otros', titulo: 'Otros grupos', icono: '💐', explica: 'Dientes, islas, flores…', crear: (acabar) => <Une axuda="Toca una palabra colectiva y después lo que nombra." pares={azar(COLECTIVAS.slice(7).filter((x) => x.colectivo !== 'banda'), 6).map((x) => ({ palabra: x.colectivo, significado: x.grupo }))} acabar={acabar} /> },
        {
          id: 'vf',
          titulo: '¿Verdadero o falso?',
          icono: '🤔',
          explica: 'Cuidado con los grupos cambiados.',
          crear: (acabar) => (
            <VerdadeiroFalso
              frases={azar(COLECTIVAS, 6).map((x, i) => {
                const otro = COLECTIVAS[(COLECTIVAS.indexOf(x) + 3) % COLECTIVAS.length]
                const certa = i % 2 === 0
                return { texto: `«${x.colectivo[0].toUpperCase() + x.colectivo.slice(1)}» es un grupo de ${certa ? x.grupo : otro.grupo}.`, certa, explica: `«${x.colectivo}» es un grupo de ${x.grupo}.` }
              })}
              acabar={acabar}
            />
          ),
        },
        { id: 'practica', titulo: 'Repaso', icono: '✏️', explica: 'Preguntas sobre las palabras colectivas.', crear: (acabar) => <Practica preguntas={COLECTIVAS_PREG} acabar={acabar} /> },
      ]}
      preguntas={COLECTIVAS_PREG}
    />
  )
}

// ===================================================================================================
// 5. El sonido R fuerte
// ===================================================================================================

const NOMBRE_LUGAR: Record<LugarR, string> = { principio: 'Al principio de palabra', consonante: 'Después de consonante', vocales: 'Entre vocales' }

/** Dibujos propios para «¿Qué son? Escribe sus nombres». */
const svg = (aria: string, children: ReactNode) => (
  <svg viewBox="0 0 100 100" width="120" height="120" role="img" aria-label={aria}>
    {children}
  </svg>
)
const DIBUJOS_R: Record<string, ReactNode> = {
  torre: svg(
    'torre',
    <g fill="#e2e8f0" stroke="#334155" strokeWidth="3" strokeLinejoin="round">
      <path d="M28 92 V30 H72 V92 Z" />
      <path d="M24 30 V16 H34 V22 H44 V16 H56 V22 H66 V16 H76 V30 Z" />
      <rect x="38" y="42" width="8" height="12" rx="2" fill="#475569" />
      <rect x="54" y="42" width="8" height="12" rx="2" fill="#475569" />
      <path d="M40 92 V74 A10 10 0 0 1 60 74 V92" fill="#94a3b8" />
    </g>,
  ),
  rueda: svg(
    'rueda',
    <g stroke="#1e293b" strokeWidth="3">
      <circle cx="50" cy="50" r="40" fill="#334155" />
      <circle cx="50" cy="50" r="24" fill="#cbd5e1" />
      <circle cx="50" cy="50" r="7" fill="#64748b" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={50 + 15 * Math.cos((a * Math.PI) / 180)} cy={50 + 15 * Math.sin((a * Math.PI) / 180)} r="3" fill="#475569" strokeWidth="1" />
      ))}
    </g>,
  ),
  raqueta: svg(
    'raqueta',
    <g stroke="#334155" strokeWidth="3" strokeLinecap="round">
      <ellipse cx="40" cy="38" rx="26" ry="30" fill="#fef9c3" transform="rotate(-35 40 38)" />
      <path d="M22 26 L58 50 M18 38 L52 60 M30 16 L62 38 M28 54 L52 20 M40 62 L64 30 M18 46 L42 14" stroke="#94a3b8" strokeWidth="1.5" />
      <path d="M58 62 L86 90" strokeWidth="8" stroke="#b45309" />
    </g>,
  ),
  jarra: svg(
    'jarra',
    <g stroke="#334155" strokeWidth="3" strokeLinejoin="round">
      <path d="M28 20 H66 L70 30 C74 50, 72 74, 64 88 H34 C26 74, 24 50, 28 30 Z" fill="#e0f2fe" />
      <path d="M30 46 C40 42, 58 50, 70 46 C72 60, 70 76, 64 88 H34 C28 76, 26 60, 30 46 Z" fill="#fb923c" stroke="none" />
      <path d="M70 34 C90 34, 90 66, 68 70" fill="none" strokeWidth="5" />
      <path d="M28 20 L20 24" />
    </g>,
  ),
}
const QUE_SON: { palabra: string; visual: ReactNode }[] = [
  { palabra: 'torre', visual: DIBUJOS_R.torre },
  { palabra: 'rosa', visual: dibujo('🌹') },
  { palabra: 'rueda', visual: DIBUJOS_R.rueda },
  { palabra: 'raqueta', visual: DIBUJOS_R.raqueta },
  { palabra: 'jarra', visual: DIBUJOS_R.jarra },
  { palabra: 'perro', visual: dibujo('🐕') },
]

const R_PREG: Pregunta[] = [
  ...COMPLETA_R.map((w): Pregunta => {
    const h = huecoR(w)
    return {
      ...elixe(
        <>
          ¿r o rr? <Hueco t={conHuecoR(w)} />
        </>,
        h.grafia,
        [h.grafia === 'r' ? 'rr' : 'r'],
        <>
          Se escribe «<Marca antes={h.antes} letra={h.grafia} despues={h.despues} />». {reglaR(h.lugar)}
        </>,
      ),
      oir: w,
    }
  }),
  ...CLASIFICA_R.map((w) => {
    const l = huecoR(w).lugar
    return elixe(<>¿Dónde está el sonido R fuerte en «{w}»?</>, NOMBRE_LUGAR[l], Object.values(NOMBRE_LUGAR).filter((x) => x !== NOMBRE_LUGAR[l]), reglaR(l))
  }),
  ...CAMBIA_R.map(([de, a]) =>
    elixe(
      <>Cambia una letra de «{de}» y forma una palabra con el sonido R fuerte.</>,
      a,
      azar(
        CAMBIA_R.filter(([, x]) => x !== a),
        2,
      ).map(([, x]) => x),
      <>
        {de} → {a}. {reglaR(huecoR(a).lugar)}
      </>,
    ),
  ),
  ...ISRAEL.map(({ frase, correcta, otras }) => elixe(<>¿Qué lleva puesto Israel? «{frase}» Elige la palabra con R fuerte.</>, correcta, otras, <>«{correcta}» tiene el sonido R fuerte. {reglaR(huecoR(correcta).lugar)}</>)),
  ...FORMA_R.map(([a, b]) => {
    const w = a + b
    const mal = b.startsWith('rr') ? a + b.replace('rr', 'r') : a.replace('r', 'rr') + b
    return elixe(<>Junta «{a}» y «{b}». ¿Cómo se escribe la palabra?</>, w, [mal], <>{a} + {b} = {w}. {reglaR(huecoR(w).lugar)}</>)
  }),
  elixe('¿Cuándo se escribe rr?', 'Entre vocales, cuando suena fuerte', ['Al principio de palabra', 'Después de n, l, s'], 'tierra, cachorro, carruaje. Al principio y después de consonante se escribe una sola r.'),
  elixe('¿Cómo se escribe el sonido R fuerte al principio de palabra?', 'Con una r', ['Con rr'], 'roca, reina, remo, riachuelo. Nunca se empieza una palabra con rr.'),
]

export function RFuerte(p: PropsParada) {
  return (
    <Parada
      {...p}
      unidade={U}
      id="rfuerte"
      titulo="El sonido R fuerte"
      tarxetas={[
        {
          titulo: 'r o rr',
          texto: (
            <>
              <p>El sonido R fuerte (el de «perro») se escribe así:</p>
              <ul className="space-y-2">
                <li className="rounded-xl bg-white p-2">
                  <b className="text-rose-600">r</b> al <b>principio de palabra</b>: roca, reina, remo, riachuelo.
                </li>
                <li className="rounded-xl bg-white p-2">
                  <b className="text-rose-600">r</b> después de <b>consonante</b> (n, l, s): sonrisa, honrado, enroscar, alrededor, Israel.
                </li>
                <li className="rounded-xl bg-white p-2">
                  <b className="text-rose-600">rr</b> <b>entre vocales</b>: cachorro, tierra, carruaje.
                </li>
              </ul>
            </>
          ),
          visual: dibujo('🐶'),
        },
        {
          titulo: '¿Suena fuerte o suave?',
          texto: (
            <div className="grid gap-2 sm:grid-cols-2">
              <Caja cor="border-sky-200 bg-sky-50">
                <b>pero</b> (suave) y <b>perro</b> (fuerte)
              </Caja>
              <Caja cor="border-pink-200 bg-pink-50">
                <b>caro</b> (suave) y <b>carro</b> (fuerte)
              </Caja>
            </div>
          ),
          visual: dibujo('🚗'),
        },
        {
          titulo: 'Forma palabras',
          texto: (
            <div className="grid grid-cols-3 gap-2 text-lg">
              {FORMA_R.map(([a, b]) => (
                <span key={a + b} className="rounded-xl bg-white px-2 py-1.5 text-center">
                  {a} + {b} = <b>{a + b}</b>
                </span>
              ))}
            </div>
          ),
        },
      ]}
      xogos={[
        {
          id: 'clasifica',
          titulo: 'Clasifica',
          icono: '🗂️',
          explica: '¿Dónde está la R fuerte? Como el ejercicio 1.',
          crear: (acabar) => (
            <Clasifica
              caixas={[
                { id: 'principio', nome: NOMBRE_LUGAR.principio, cor: 'border-emerald-300 bg-emerald-100' },
                { id: 'consonante', nome: NOMBRE_LUGAR.consonante, cor: 'border-sky-300 bg-sky-100' },
                { id: 'vocales', nome: NOMBRE_LUGAR.vocales, cor: 'border-pink-300 bg-pink-100' },
              ]}
              elementos={CLASIFICA_R.map((w) => ({ texto: w, caixa: huecoR(w).lugar, pista: `Mira qué hay justo antes de la r en «${w}».` }))}
              acabar={acabar}
            />
          ),
        },
        { id: 'completa', titulo: 'Completa', icono: '🧩', explica: '¿r o rr? Escucha la palabra 🔊.', crear: (acabar) => <Practica preguntas={R_PREG.slice(0, COMPLETA_R.length)} acabar={acabar} /> },
        { id: 'queson', titulo: '¿Qué son?', icono: '✏️', explica: 'Mira el dibujo y escribe su nombre.', crear: (acabar) => <SerieDeletrea palabras={QUE_SON} acabar={acabar} /> },
        { id: 'practica', titulo: 'Repaso', icono: '⭐', explica: 'De todo un poco.', crear: (acabar) => <Practica preguntas={R_PREG} acabar={acabar} /> },
      ]}
      preguntas={R_PREG}
    />
  )
}

// ===================================================================================================
// 6. Monosílabas, bisílabas, trisílabas y polisílabas
// ===================================================================================================

const CLASES: PorSilabas[] = ['monosílaba', 'bisílaba', 'trisílaba', 'polisílaba']
const CUANTAS: Record<PorSilabas, string> = { monosílaba: 'una sílaba', bisílaba: 'dos sílabas', trisílaba: 'tres sílabas', polisílaba: 'cuatro o más sílabas' }

const SILABAS_PREG: Pregunta[] = [
  ...PALABRAS_SILABAS.map((w): Pregunta => {
    const c = porSilabas(w)
    return { ...elixe(<>¿Cómo es la palabra «{w}»?</>, c, CLASES.filter((x) => x !== c), <>{separar(w)}: tiene {CUANTAS[c]}. Es {c}.</>), oir: w }
  }),
  ...CLASES.map((c) => {
    const w = azar(
      PALABRAS_SILABAS.filter((x) => porSilabas(x) === c),
      1,
    )[0]
    const otras = CLASES.filter((x) => x !== c).map(
      (x) =>
        azar(
          PALABRAS_SILABAS.filter((y) => porSilabas(y) === x),
          1,
        )[0],
    )
    return elixe(<>¿Qué palabra es {c}?</>, w, otras, <>{separar(w)}: {CUANTAS[c]}.</>)
  }),
  ...CLASES.map((c) => elixe(<>¿Cuántas sílabas tiene una palabra {c}?</>, CUANTAS[c], Object.values(CUANTAS).filter((x) => x !== CUANTAS[c]), <>Una palabra {c} tiene {CUANTAS[c]}.</>)),
]

export function Silabas(p: PropsParada) {
  return (
    <Parada
      {...p}
      unidade={U}
      id="silabas"
      titulo="Las palabras según sus sílabas"
      tarxetas={[
        {
          titulo: 'Cuatro clases de palabras',
          texto: (
            <ul className="space-y-2">
              {CLASES.map((c) => (
                <li key={c} className="rounded-xl bg-white p-2">
                  <b className="text-rose-600">{c[0].toUpperCase() + c.slice(1)}s</b>: {CUANTAS[c]}.{' '}
                  {PALABRAS_SILABAS.filter((w) => porSilabas(w) === c)
                    .slice(0, 3)
                    .map(separar)
                    .join(', ')}
                  .
                </li>
              ))}
            </ul>
          ),
          visual: dibujo('👏'),
        },
        {
          titulo: 'Truco',
          texto: (
            <>
              <p>Di la palabra despacio y da una palmada en cada sílaba:</p>
              <Caja>
                <b>sol</b> 👏 → mono · <b>ro-ca</b> 👏👏 → bi · <b>ca-mi-no</b> 👏👏👏 → tri · <b>bi-ci-cle-ta</b> 👏👏👏👏 → poli
              </Caja>
              <p className="rounded-2xl bg-amber-50 p-3 text-amber-900">
                Mono = uno, bi = dos, tri = tres, poli = muchos.
              </p>
            </>
          ),
        },
      ]}
      xogos={[
        {
          id: 'clasifica',
          titulo: 'Clasifica',
          icono: '🗂️',
          explica: 'Da palmadas y pon cada palabra en su caja.',
          crear: (acabar) => (
            <Clasifica
              caixas={[
                { id: 'monosílaba', nome: 'Monosílabas', cor: 'border-emerald-300 bg-emerald-100' },
                { id: 'bisílaba', nome: 'Bisílabas', cor: 'border-sky-300 bg-sky-100' },
                { id: 'trisílaba', nome: 'Trisílabas', cor: 'border-amber-300 bg-amber-100' },
                { id: 'polisílaba', nome: 'Polisílabas', cor: 'border-pink-300 bg-pink-100' },
              ]}
              elementos={CLASES.flatMap((c) =>
                azar(
                  PALABRAS_SILABAS.filter((w) => porSilabas(w) === c),
                  2,
                ),
              ).map((w) => ({ texto: w, caixa: porSilabas(w), pista: `Da palmadas: ${separar(w)}.` }))}
              acabar={acabar}
            />
          ),
        },
        { id: 'practica', titulo: '¿Cómo es?', icono: '✏️', explica: 'Monosílaba, bisílaba, trisílaba o polisílaba.', crear: (acabar) => <Practica preguntas={SILABAS_PREG} acabar={acabar} /> },
      ]}
      preguntas={SILABAS_PREG}
    />
  )
}

export const PREGUNTAS_MANO: Record<string, Pregunta[]> = {
  polisemicas: POLISEMICAS_PREG,
  sonidoj: J_PREG,
  letras: LETRAS_PREG,
  colectivas: COLECTIVAS_PREG,
  rfuerte: R_PREG,
  silabas: SILABAS_PREG,
}
