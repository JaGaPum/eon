// Tecnología 2.º ESO, global de la 1.ª evaluación: solo entra Electricidad. El parcial resuelto con el método de la
// profesora, el vocabulario en inglés, la teoría y un simulacro como el examen (vocabulario en inglés y problemas).
import type { ComponentType } from 'react'
import { motion } from 'motion/react'
import type { Progreso } from '../../lib/progreso'
import { estrellas } from '../../componentes/Prueba'
import { IdiomaUnidade, PREGUNTAS_PROBA, Proba, barallar, notaSobre10, type Pregunta } from '../../primaria/pezas'
import { BANCOS as BANCOS1, PARADAS as PARADAS1, RUTA_ELECTRICIDAD } from '../electricidad/Unidade'
import { PREGUNTAS_TECNO2, Parcial, Teoria, VOCAB_ESCRIBE, Vocabulario } from './paradas'

export const RUTA_TECNO2 = '#/2eso/tecnoloxia/tecno2'

const PARADAS: { id: string; titulo: string; resumen: string; icono: string; Compoñente: ComponentType<{ ruta: string; modo?: string }> }[] = [
  { id: 'parcial', titulo: 'El parcial resuelto', resumen: 'Los cuatro ejercicios como los resuelve la profesora, y otros iguales con otros números.', icono: '📝', Compoñente: Parcial },
  { id: 'vocabulario', titulo: 'Vocabulary', resumen: 'El glosario español-inglés: se contesta en inglés.', icono: '🔤', Compoñente: Vocabulario },
  { id: 'teoria', titulo: 'Teoría', resumen: 'Corriente y su sentido, magnitudes, ley de Ohm, serie y paralelo, y símbolos.', icono: '💡', Compoñente: Teoria },
]

/** Del tema 1 entran los ejercicios de Ohm, los circuitos y los esquemas (la resistencia de un hilo, no). */
const DEL_TEMA = ['ohm', 'circuitos', 'esquemas', 'carga']

// Simulacro como el examen: un ejercicio de vocabulario en inglés y luego problemas y teoría.
const CANTAS: [Pregunta[], number][] = [
  [VOCAB_ESCRIBE, 8],
  [PREGUNTAS_TECNO2.parcial, 8],
  [PREGUNTAS_TECNO2.teoria, 4],
  [BANCOS1.circuitos, 3],
  [BANCOS1.ohm, 2],
  [BANCOS1.esquemas, 3],
]
export const PREGUNTAS_GLOBAL = CANTAS.reduce((t, [, n]) => t + n, 0)
const xerarGlobal = (): Pregunta[] => CANTAS.flatMap(([banco, n]) => barallar(banco).slice(0, n))

const clave = (parada: string) => `tecno2/${parada}`

export function avanceTecno2(progreso: Progreso): string {
  const n = PARADAS.reduce((t, p) => t + estrellas(progreso.pruebas[clave(p.id)], PREGUNTAS_PROBA), 0)
  return `★ ${n} de ${PARADAS.length * 3} estrellas`
}

function Tarjeta({ href, icono, titulo, resumen, n }: { href: string; icono: string; titulo: string; resumen: string; n?: number }) {
  return (
    <motion.a href={href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -4 }} className="cristal flex gap-4 border-yellow-300/50 p-4 hover:bg-white/[0.12]">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 to-orange-600 text-2xl shadow-lg shadow-orange-500/30" aria-hidden="true">
        {icono}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex flex-wrap items-center justify-between gap-x-2">
          <b className="text-lg text-white">{titulo}</b>
          {n !== undefined && (
            <span className="text-lg" role="img" aria-label={`${n} de 3 estrellas`}>
              <span className="text-amber-300">{'★'.repeat(n)}</span>
              <span className="text-white/20">{'★'.repeat(3 - n)}</span>
            </span>
          )}
        </span>
        <span className="text-sm text-indigo-200">{resumen}</span>
      </span>
    </motion.a>
  )
}

function Mapa({ progreso }: { progreso: Progreso }) {
  const mejor = progreso.pruebas[clave('global')]
  return (
    <>
      <h1 className="text-3xl font-bold text-white">Global de la 1.ª evaluación · Tecnología</h1>
      <p className="mt-1 text-indigo-200">
        Solo entra Electricidad (el diseño 3D se evalúa con las prácticas). El examen viene en inglés y en castellano: el vocabulario se contesta en inglés y el resto, como quieras. Es el lunes 30 de noviembre, de 12:50 a 14:30.
      </p>
      <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-bold text-amber-200">{avanceTecno2(progreso)}</p>
      <h2 className="mt-8 mb-3 text-sm font-bold tracking-widest text-indigo-300 uppercase">Para el global</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {PARADAS.map((p, i) => (
          <Tarjeta key={p.id} href={`${RUTA_TECNO2}/${p.id}/descubre`} icono={p.icono} titulo={`${i + 1}. ${p.titulo}`} resumen={p.resumen} n={estrellas(progreso.pruebas[clave(p.id)], PREGUNTAS_PROBA)} />
        ))}
      </div>
      <h2 className="mt-8 mb-3 text-sm font-bold tracking-widest text-indigo-300 uppercase">Más práctica del tema 1</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {PARADAS1.filter((p) => DEL_TEMA.includes(p.id)).map((p) => (
          <Tarjeta key={p.id} href={`${RUTA_ELECTRICIDAD}/${p.id}/descubre`} icono={p.icono} titulo={p.titulo} resumen={p.resumen} n={estrellas(progreso.pruebas[`electricidad/${p.id}`], PREGUNTAS_PROBA)} />
        ))}
      </div>
      <h2 className="mt-8 mb-3 text-sm font-bold tracking-widest text-indigo-300 uppercase">Misión final</h2>
      <motion.a href={`${RUTA_TECNO2}/global`} whileHover={{ y: -4 }} className="cristal flex items-center gap-4 border-amber-300/70 p-4 hover:bg-white/[0.12]">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-600 text-2xl shadow-lg shadow-orange-500/30" aria-hidden="true">
          🏆
        </span>
        <span className="flex flex-col">
          <b className="text-lg text-white">Simulacro del global</b>
          <span className="text-sm text-indigo-200">{PREGUNTAS_GLOBAL} preguntas: primero vocabulario en inglés y luego problemas y teoría, con nota sobre 10.</span>
          {mejor !== undefined && <span className="mt-1 text-sm font-semibold text-amber-200">Tu mejor nota: {String(notaSobre10(mejor, PREGUNTAS_GLOBAL)).replace('.', ',')}</span>}
        </span>
      </motion.a>
    </>
  )
}

export default function Tecno2({ parada, modo, progreso }: { parada?: string; modo?: string; progreso: Progreso }) {
  const P = PARADAS.find((p) => p.id === parada)?.Compoñente
  return (
    <IdiomaUnidade idioma="es" falar="en-GB" guia="cohete">
      {parada === 'global' ? (
        <div className="tablero">
          <a href={RUTA_TECNO2} className="text-lg font-semibold text-violet-700">
            ← Mapa de la unidad
          </a>
          <h1 className="mt-2 mb-5 text-3xl font-black text-slate-800 sm:text-4xl">Simulacro del global</h1>
          <Proba id={clave('global')} xerar={xerarGlobal} />
        </div>
      ) : P ? (
        <div className="tablero">
          <P key={parada} ruta={`${RUTA_TECNO2}/${parada}`} modo={modo} />
        </div>
      ) : (
        <Mapa progreso={progreso} />
      )}
    </IdiomaUnidade>
  )
}
