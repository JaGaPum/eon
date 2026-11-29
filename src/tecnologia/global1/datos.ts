// Tecnología 2.º ESO, global de la 1.ª evaluación (solo el tema de Electricidad). Lo usan la web y el cuadernillo
// (apuntes-fuente/tecnologia-global1.gen.mjs). El examen viene en inglés y en castellano: el ejercicio de vocabulario
// se contesta en inglés y el resto, en cualquiera de los dos. Las soluciones las calcula src/lib/electricidad.ts.
import { elementos, repartir, req, type Circuito, type Elemento, type Pide, type ProbExamen } from '../../lib/electricidad'

const R = (nombre: string, r: number): Elemento => ({ nombre, r })
const serie = (...c: Circuito[]): Circuito => ({ serie: c })
const par = (...c: Circuito[]): Circuito => ({ paralelo: c })

// ——— Problemas como los del parcial ———

export interface ProbGlobal extends ProbExamen {
  n: string
  puntos?: number
  /** El receptor es un motor o una bombilla (ejercicio 1): solo se dibuja su símbolo. */
  receptor?: 'motor' | 'lampara'
}

/** Los cuatro ejercicios del parcial (Technology mid-term exam), con la solución de la profesora. */
export const PARCIAL: ProbGlobal[] = [
  { n: 'Exercise 1', puntos: 1, c: { nombre: 'M', r: 25, tipo: 'motor' }, receptor: 'motor', V: 15, I: 0.6, pide: ['R'] },
  { n: 'Exercise 2', puntos: 2, c: serie(R('R1', 5), R('R2', 15)), V: 10, pide: ['R', 'Itot', { V: ['R1'] }] },
  { n: 'Exercise 3', puntos: 3, c: serie(par(R('R1', 3), R('R2', 6), R('R3', 3)), R('R4', 3)), I: 10, pide: ['R', 'Vtot', { I: 'R2' }] },
  { n: 'Exercise 4', puntos: 4, c: serie(par(R('R1', 15), R('R2', 10)), R('R3', 10)), V: 20, pide: ['R', 'Itot', { V: ['R1', 'R2', 'R3'] }, { I: 'R1' }] },
]

/** Lo que pone la solución de la profesora, para comprobar que el código da lo mismo. */
export const SOLUCION_PROFESORA: number[][] = [[25], [20, 0.5, 2.5], [4.2, 42, 2], [16, 1.25, 7.5, 7.5, 12.5, 0.5]]

/** Ejercicios parecidos, con otros números. */
export const PARECIDOS: ProbGlobal[] = [
  { n: 'Like exercise 1', c: { nombre: 'M', r: 24, tipo: 'motor' }, receptor: 'motor', V: 12, I: 0.5, pide: ['R'] },
  { n: 'Like exercise 1', c: { nombre: 'L', r: 30, tipo: 'lampara' }, receptor: 'lampara', V: 9, I: 0.3, pide: ['R'] },
  { n: 'Like exercise 2', c: serie(R('R1', 4), R('R2', 8)), V: 12, pide: ['R', 'Itot', { V: ['R2'] }] },
  { n: 'Like exercise 2', c: serie(R('R1', 3), R('R2', 5), R('R3', 4)), V: 24, pide: ['R', 'Itot', { V: ['R2'] }] },
  { n: 'Like exercise 2', c: serie(R('R1', 2), R('R2', 8)), I: 1.5, pide: ['R', 'Vtot', { V: ['R2'] }] },
  { n: 'Like exercise 3', c: serie(par(R('R1', 6), R('R2', 3), R('R3', 6)), R('R4', 2)), I: 4, pide: ['R', 'Vtot', { I: 'R2' }] },
  { n: 'Like exercise 3', c: serie(par(R('R1', 10), R('R2', 5), R('R3', 10)), R('R4', 3)), I: 6, pide: ['R', 'Vtot', { I: 'R1' }] },
  { n: 'Like exercise 4', c: serie(par(R('R1', 12), R('R2', 6)), R('R3', 6)), V: 30, pide: ['R', 'Itot', { V: ['R1', 'R2', 'R3'] }, { I: 'R1' }] },
  { n: 'Like exercise 4', c: serie(par(R('R1', 20), R('R2', 30)), R('R3', 8)), V: 40, pide: ['R', 'Itot', { V: ['R1', 'R2', 'R3'] }, { I: 'R1' }] },
  { n: 'Like exercise 4', c: serie(par(R('R1', 10), R('R2', 10)), R('R3', 5)), V: 20, pide: ['R', 'Itot', { V: ['R1', 'R2', 'R3'] }, { I: 'R2' }] },
  { n: 'Like exercise 4', c: serie(R('R1', 4), par(R('R2', 6), R('R3', 3))), V: 18, pide: ['R', 'Itot', { V: ['R1', 'R2', 'R3'] }, { I: 'R3' }] },
  { n: 'Parallel', c: par(R('R1', 6), R('R2', 3)), V: 12, pide: ['R', 'Itot', { I: 'R2' }] },
]

const sub = (n: string) => n.replace(/^R/, '')

/** El enunciado de un apartado, en inglés y en castellano, como en el examen. */
export function textoPide(q: Pide, p: ProbGlobal): { en: string; es: string } {
  if (q === 'R')
    return p.receptor
      ? { en: `Calculate the resistance of the ${p.receptor === 'motor' ? 'motor' : 'light bulb'} in the circuit.`, es: `Calcula la resistencia ${p.receptor === 'motor' ? 'del motor' : 'de la bombilla'} del circuito.` }
      : { en: 'Calculate the equivalent resistance.', es: 'Calcula la resistencia equivalente.' }
  if (q === 'Itot') return { en: 'Calculate the total current I.', es: 'Calcula la intensidad I total.' }
  if (q === 'Vtot') return { en: 'Calculate the total voltage.', es: 'Calcula el voltaje total.' }
  if ('V' in q) {
    if (q.V.length === 1) return { en: `Calculate the voltage across resistor ${sub(q.V[0])} (V${sub(q.V[0])}).`, es: `Calcula el voltaje en la resistencia ${sub(q.V[0])} (V${sub(q.V[0])}).` }
    const l = q.V.map((n) => `V${sub(n)}`).join(', ')
    return { en: `Calculate the voltage across each of the resistors (${l}).`, es: `Calcula el voltaje en cada una de las resistencias (${l}).` }
  }
  return { en: `Calculate the value of the current I${sub(q.I)}.`, es: `Calcula el valor de la intensidad I${sub(q.I)}.` }
}

export const INTRO = { en: 'Consider the circuit shown in the following figure:', es: 'Sea el circuito de la siguiente figura:' }
export const LETRAS = 'abcdefg'

/** Las respuestas de cada apartado, calculadas: [qué es, valor, unidad]. */
export function respuestas(p: ProbGlobal): [string, number, string][] {
  const Vtot = p.V ?? p.I! * req(p.c)
  const rep = repartir(p.c, Vtot)
  const de = (n: string) => rep.find((x) => x.nombre === n)!
  return p.pide.flatMap((q): [string, number, string][] => {
    if (q === 'R') return [[p.receptor ? 'R' : 'RTOT', req(p.c), 'Ω']]
    if (q === 'Itot') return [['ITOT', Vtot / req(p.c), 'A']]
    if (q === 'Vtot') return [['VTOT', Vtot, 'V']]
    if ('V' in q) return q.V.map((n): [string, number, string] => [`V${sub(n)}`, de(n).V, 'V'])
    return [[`I${sub(q.I)}`, de(q.I).I, 'A']]
  })
}

/** Los datos que se ven en el dibujo, para escribirlos en el enunciado. */
export const datosDibujo = (p: ProbGlobal) =>
  [...(p.receptor ? [] : elementos(p.c).map((e) => `${e.nombre} = ${String(e.r).replace('.', ',')} Ω`)), ...(p.V !== undefined ? [`V = ${String(p.V).replace('.', ',')} V`] : []), ...(p.I !== undefined ? [`${p.receptor ? 'I' : 'ITOTAL'} = ${String(p.I).replace('.', ',')} A`] : [])].join(', ')

/** Cómo se resuelve, en el orden de la profesora. */
export const METODO: string[] = [
  'Primero, la resistencia de cada grupo en paralelo: 1/R1,2 = 1/R1 + 1/R2, con las fracciones a común denominador; al final se da la vuelta a la fracción.',
  'Después, la resistencia total: RTOT = suma de lo que queda en serie.',
  'Con la ley de Ohm, lo total: ITOT = VTOT / RTOT (o VTOT = ITOT · RTOT si te dan la intensidad).',
  'En serie, la intensidad es la misma: I1,2 = I3 = ITOT.',
  'Voltaje en cada parte: V = R · I (V3 = R3 · I3; V1,2 = R1,2 · I1,2).',
  'En paralelo, el voltaje es el mismo: V1 = V2 = V1,2.',
  'Intensidad por una resistencia del grupo: I1 = V1 / R1.',
  'Cada resultado con su unidad (Ω, A, V) y recuadrado.',
]

/** Los fallos típicos de estos ejercicios. */
export const FALLOS: string[] = [
  'Sumar las resistencias en paralelo como si fueran en serie (en paralelo se suman los inversos).',
  'Olvidarse de dar la vuelta: si 1/R1,2 = 5/30, entonces R1,2 = 30/5 = 6 Ω, no 5/30.',
  'Usar el voltaje total para una sola resistencia de un circuito en serie: cada una tiene V = R · I.',
  'Repartir la intensidad entre resistencias en serie: en serie es la misma para todas.',
  'En el grupo en paralelo, usar ITOT para calcular I1: primero V1 = V1,2 y luego I1 = V1 / R1.',
  'Dejar el resultado sin unidad.',
]

// ——— Vocabulario del glosario (Español – English) ———

export interface Palabra {
  es: string
  /** Formas válidas en inglés; la primera es la que se enseña. */
  en: string[]
  significado: string
  /** Apartado del glosario (1, 2 o 3) o 0 para los ejemplos que salen dentro de las explicaciones. */
  seccion: 0 | 1 | 2 | 3
}

export const SECCIONES = ['Ejemplos del glosario', 'Estructura de la materia y materiales eléctricos', 'Componentes y simbología del circuito eléctrico', 'Magnitudes eléctricas, unidades y tipos de asociación']

const p = (seccion: 0 | 1 | 2 | 3, es: string, en: string[], significado: string): Palabra => ({ es, en, significado, seccion })

export const VOCABULARIO: Palabra[] = [
  p(1, 'Átomo', ['Atom'], 'Unidad básica de la materia.'),
  p(1, 'Núcleo', ['Nucleus'], 'Parte central del átomo formada por protones y neutrones.'),
  p(1, 'Protón', ['Proton'], 'Partícula del núcleo con carga positiva (+).'),
  p(1, 'Neutrón', ['Neutron'], 'Partícula del núcleo sin carga (0).'),
  p(1, 'Electrón', ['Electron'], 'Partícula con carga negativa (−) responsable de la corriente eléctrica.'),
  p(1, 'Carga eléctrica', ['Electric charge'], 'Propiedad de la materia que origina los fenómenos eléctricos (se mide en culombios, C).'),
  p(1, 'Corriente eléctrica', ['Electric current'], 'Movimiento ordenado de electrones a través de un conductor.'),
  p(1, 'Conductor eléctrico', ['Electrical conductor'], 'Material que permite el paso libre de electrones (ej. cobre).'),
  p(1, 'Aislante eléctrico', ['Electrical insulator'], 'Material que impide el movimiento de cargas (ej. plástico, madera).'),
  p(2, 'Circuito eléctrico', ['Electrical circuit'], 'Camino cerrado por el que circula la corriente eléctrica.'),
  p(2, 'Esquema eléctrico', ['Electrical diagram', 'Schematic'], 'Representación gráfica de un circuito mediante símbolos normalizados.'),
  p(2, 'Generador', ['Generator', 'Power supply'], 'Elemento que suministra energía eléctrica y mantiene la tensión.'),
  p(2, 'Pila / Batería', ['Cell', 'Battery'], 'Generador con polo positivo (+) y polo negativo (−).'),
  p(2, 'Cable / Hilo conductor', ['Wire', 'Cable'], 'Une los distintos componentes permitiendo el flujo de electrones.'),
  p(2, 'Receptor', ['Receptor', 'Load'], 'Transforma la energía eléctrica en luz, calor, movimiento o sonido.'),
  p(2, 'Bombilla / Lámpara', ['Light bulb', 'Lamp'], 'Receptor que produce energía lumínica.'),
  p(2, 'Motor', ['Motor'], 'Receptor que transforma la electricidad en movimiento (energía mecánica).'),
  p(2, 'Zumbador / Timbre', ['Buzzer', 'Bell'], 'Receptor que transforma la energía eléctrica en sonido.'),
  p(2, 'Resistencia (componente)', ['Resistor'], 'Componente diseñado para oponerse al paso de la corriente.'),
  p(2, 'Elementos de control', ['Control elements'], 'Permiten abrir, cerrar o dirigir el paso de la corriente.'),
  p(2, 'Interruptor', ['Switch'], 'Abre o cierra el circuito de forma permanente hasta que se vuelve a accionar.'),
  p(2, 'Pulsador', ['Push button'], 'Mantiene cerrado el circuito solo mientras se mantiene pulsado.'),
  p(2, 'Conmutador', ['Two-way switch', 'Changeover switch'], 'Dirige la corriente por un camino u otro (dos salidas).'),
  p(2, 'Elementos de protección', ['Protection elements'], 'Protegen el circuito frente a sobrecargas o fugas (ej. fusible).'),
  p(2, 'Conexión', ['Connection'], 'Unión eléctrica entre cables (con punto).'),
  p(2, 'Cruce', ['Crossing'], 'Cruce de cables sin contacto.'),
  p(3, 'Intensidad de corriente', ['Current intensity'], 'Símbolo I. Se mide en amperios (A).'),
  p(3, 'Voltaje / Tensión / Diferencia de potencial', ['Voltage', 'Potential difference'], 'Símbolo V. Se mide en voltios (V).'),
  p(3, 'Resistencia eléctrica', ['Electrical resistance'], 'Símbolo R. Se mide en ohmios (Ω).'),
  p(3, 'Longitud', ['Length'], 'Factor geométrico de un cable (L, en metros).'),
  p(3, 'Sección', ['Cross-section', 'Cross section'], 'Factor geométrico de un cable (S, en mm²).'),
  p(3, 'Resistividad', ['Resistivity'], 'Constante propia de cada material (ρ).'),
  p(3, 'Ley de Ohm', ["Ohm's Law"], 'Relaciona las tres magnitudes: I = V / R.'),
  p(3, 'Circuito en serie', ['Series circuit'], 'Componentes conectados uno a continuación de otro (misma I).'),
  p(3, 'Circuito en paralelo', ['Parallel circuit'], 'Componentes conectados entre puntos comunes (mismo V).'),
  p(3, 'Circuito mixto', ['Mixed circuit', 'Combination circuit'], 'Combina agrupaciones en serie y en paralelo.'),
  p(0, 'Amperio', ['Ampere'], 'Unidad de intensidad (A).'),
  p(0, 'Voltio', ['Volt'], 'Unidad de voltaje (V).'),
  p(0, 'Ohmio', ['Ohm'], 'Unidad de resistencia (Ω).'),
  p(0, 'Cobre', ['Copper'], 'Ejemplo de conductor.'),
  p(0, 'Plástico', ['Plastic'], 'Ejemplo de aislante.'),
  p(0, 'Madera', ['Wood'], 'Ejemplo de aislante.'),
  p(0, 'Fusible', ['Fuse'], 'Ejemplo de elemento de protección.'),
]

/** Respuestas válidas al escribir en inglés: cada forma, con o sin artículo y sin distinguir el plural de «elements». */
export const respuestasEn = (w: Palabra): string[] => w.en.flatMap((e) => [e, `a ${e}`, `an ${e}`, `the ${e}`, e.replace(/s$/, '')])

/** Las expresiones habituales de los enunciados (apartado 4 del glosario). */
export const EXPRESIONES: { en: string; es: string }[] = [
  { en: 'Draw the electrical diagram of the following circuit.', es: 'Dibuja el esquema eléctrico del siguiente circuito.' },
  { en: 'Place a switch that allows you to open or close the circuit.', es: 'Coloca un interruptor que permita abrir o cerrar el circuito.' },
  { en: 'Connected in series / Connected in parallel.', es: 'Conectados en serie / Conectados en paralelo.' },
  { en: 'In SI, electric current is measured in amperes (A).', es: 'En el Sistema Internacional, la corriente eléctrica se mide en amperios (A).' },
  { en: 'Higher intensity / Lower intensity.', es: 'Mayor intensidad / Menor intensidad.' },
  { en: 'Calculate the equivalent resistance.', es: 'Calcula la resistencia equivalente.' },
  { en: 'Calculate the total current I.', es: 'Calcula la intensidad I total.' },
  { en: 'Calculate the voltage across each of the resistors.', es: 'Calcula el voltaje en cada una de las resistencias.' },
]

/** Las tres magnitudes con su símbolo y su unidad. */
export const MAGNITUDES = [
  { es: 'Intensidad de corriente', en: 'Current intensity', simbolo: 'I', unidad: 'amperio (A)', unidadEn: 'ampere (A)' },
  { es: 'Voltaje (tensión)', en: 'Voltage', simbolo: 'V', unidad: 'voltio (V)', unidadEn: 'volt (V)' },
  { es: 'Resistencia', en: 'Resistance', simbolo: 'R', unidad: 'ohmio (Ω)', unidadEn: 'ohm (Ω)' },
]
