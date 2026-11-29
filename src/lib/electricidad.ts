// Electricidad de Tecnología de 2.º de ESO: carga e intensidad (I = Q / t), ley de Ohm (V = I · R), resistencia de
// un hilo (R = ρ · L / s) y asociaciones de resistencias en serie, en paralelo y mixtas. Todo lo que sale en los
// problemas se calcula aquí, también los pasos que se enseñan al resolverlos.

export const ELECTRONES_POR_CULOMBIO = 6.24e18
/** Resistividad del cobre en Ω·m (ejercicio 4). */
export const RHO_COBRE = 1.68e-8

/** Quita el ruido de coma flotante. */
export const limpia = (n: number) => (n === 0 ? 0 : Number(n.toPrecision(12)))

/**
 * Un número para leerlo: con coma, hasta dos decimales y, si es muy pequeño, con tres cifras significativas
 * (0,0107). Los números enormes o diminutos, en potencias de 10 (6,24 · 10¹⁸).
 */
export function num(n: number): string {
  const a = Math.abs(n)
  if (a !== 0 && (a >= 1e7 || a < 1e-4)) {
    const e = Math.floor(Math.log10(a))
    const m = limpia(n / 10 ** e)
    return `${num(Math.round(m * 1000) / 1000)} · 10${superindice(e)}`
  }
  const r = a !== 0 && a < 0.1 ? Number(n.toPrecision(3)) : Math.round(n * 100) / 100
  return String(r).replace('.', ',')
}
const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
const superindice = (e: number) => [...String(e)].map((c) => SUP[c]).join('')

// ——— Carga e intensidad ———

export const intensidad = (Q: number, t: number) => limpia(Q / t)
export const carga = (I: number, t: number) => limpia(I * t)
export const cargaDeElectrones = (n: number) => limpia(n / ELECTRONES_POR_CULOMBIO)

// ——— Ley de Ohm ———

export type Magnitud = 'V' | 'I' | 'R'
export const UNIDAD: Record<Magnitud, string> = { V: 'V', I: 'A', R: 'Ω' }
export const NOMBRE: Record<Magnitud, string> = { V: 'tensión (voltaje)', I: 'intensidad', R: 'resistencia' }
export const FORMULA: Record<Magnitud, string> = { I: 'I = V / R', V: 'V = I · R', R: 'R = V / I' }

/** Lo que se busca con la ley de Ohm, a partir de las otras dos magnitudes. */
export function ohm(busca: Magnitud, d: Partial<Record<Magnitud, number>>): number {
  const { V, I, R } = d
  if (busca === 'I') return limpia(V! / R!)
  if (busca === 'V') return limpia(I! * R!)
  return limpia(V! / I!)
}

/** La sustitución escrita: «I = 30 V / 10 Ω = 3 A». */
export function sustitucionOhm(busca: Magnitud, d: Partial<Record<Magnitud, number>>): string {
  const v = (m: Magnitud) => `${num(d[m]!)} ${UNIDAD[m]}`
  const r = `${num(ohm(busca, d))} ${UNIDAD[busca]}`
  if (busca === 'I') return `I = ${v('V')} / ${v('R')} = ${r}`
  if (busca === 'V') return `V = ${v('I')} · ${v('R')} = ${r}`
  return `R = ${v('V')} / ${v('I')} = ${r}`
}

// ——— Resistencia de un hilo ———

/** Sección de un hilo redondo, en m², a partir del diámetro en mm. */
export const seccion = (diametroMm: number) => limpia(Math.PI * (diametroMm / 1000 / 2) ** 2)
/** R = ρ · L / s, con ρ en Ω·m, L en m y el diámetro en mm. */
export const resistenciaHilo = (rho: number, L: number, diametroMm: number) => limpia((rho * L) / seccion(diametroMm))

// ——— Asociación de resistencias ———

/** Un circuito: una resistencia (o lámpara) suelta, o un grupo en serie o en paralelo. */
export type Circuito = Elemento | { serie: Circuito[] } | { paralelo: Circuito[] }
export interface Elemento {
  nombre: string
  r: number
  /** Cómo se dibuja; por defecto, una resistencia. */
  tipo?: 'resistencia' | 'lampara' | 'motor'
  /** Es la equivalente de un grupo ya simplificado. */
  equivalente?: boolean
}

export const esElemento = (c: Circuito): c is Elemento => 'r' in c
export const hijos = (c: Circuito): Circuito[] => (esElemento(c) ? [] : 'serie' in c ? c.serie : c.paralelo)

/** Resistencia equivalente: en serie se suman; en paralelo se suman los inversos. */
export function req(c: Circuito): number {
  if (esElemento(c)) return c.r
  if ('serie' in c) return limpia(c.serie.reduce((s, x) => s + req(x), 0))
  return limpia(1 / c.paralelo.reduce((s, x) => s + 1 / req(x), 0))
}

export interface Paso {
  /** El circuito antes de este paso; `grupo` es la parte que se simplifica. */
  antes: Circuito
  grupo: Circuito
  tipo: 'serie' | 'paralelo'
  /** La cuenta escrita: «R₂ y R₃ en paralelo: 1/Rₐ = 1/4 + 1/12 → Rₐ = 3 Ω». */
  cuenta: string
  nueva: Elemento
  despues: Circuito
}

const LETRAS = ['a', 'b', 'c', 'd', 'e', 'f', 'g']

/** El primer grupo (de dentro afuera) que solo tiene elementos sueltos: es el que se simplifica antes. */
function grupoSimple(c: Circuito): Circuito | null {
  if (esElemento(c)) return null
  for (const h of hijos(c)) {
    const g = grupoSimple(h)
    if (g) return g
  }
  return c
}

const sustituye = (c: Circuito, viejo: Circuito, nuevo: Circuito): Circuito =>
  c === viejo ? nuevo : esElemento(c) ? c : 'serie' in c ? { serie: c.serie.map((x) => sustituye(x, viejo, nuevo)) } : { paralelo: c.paralelo.map((x) => sustituye(x, viejo, nuevo)) }

/** La cuenta de un grupo, con los valores de sus resistencias. */
export function cuentaGrupo(g: Circuito, nombre: string): string {
  const hs = hijos(g) as Elemento[]
  const nombres = hs.map((h) => h.nombre)
  const lista = nombres.length === 2 ? `${nombres[0]} y ${nombres[1]}` : `${nombres.slice(0, -1).join(', ')} y ${nombres[nombres.length - 1]}`
  const valor = `${num(req(g))} Ω`
  if ('serie' in g) return `${lista} en serie: ${nombre} = ${hs.map((h) => num(h.r)).join(' + ')} = ${valor}`
  return `${lista} en paralelo: 1/${nombre} = ${hs.map((h) => `1/${num(h.r)}`).join(' + ')} → ${nombre} = ${valor}`
}

/** Simplifica el circuito paso a paso hasta que queda una sola resistencia, la equivalente. */
export function simplificar(c: Circuito): Paso[] {
  const pasos: Paso[] = []
  let actual = c
  for (let i = 0; !esElemento(actual); i++) {
    const grupo = grupoSimple(actual)!
    const ultimo = grupo === actual
    const nombre = ultimo ? 'Req' : `R${LETRAS[i]}`
    const nueva: Elemento = { nombre, r: req(grupo), equivalente: true }
    const despues = sustituye(actual, grupo, nueva)
    pasos.push({ antes: actual, grupo, tipo: 'serie' in grupo ? 'serie' : 'paralelo', cuenta: cuentaGrupo(grupo, nombre), nueva, despues })
    actual = despues
  }
  return pasos
}

export interface Reparto {
  nombre: string
  r: number
  I: number
  V: number
}

/**
 * Intensidad y tensión en cada resistencia con un generador de tensión V. En serie, la intensidad es la misma y la
 * tensión se reparte; en paralelo, la tensión es la misma y la intensidad se reparte.
 */
export function repartir(c: Circuito, V: number): Reparto[] {
  const I = limpia(V / req(c))
  if (esElemento(c)) return [{ nombre: c.nombre, r: c.r, I, V: limpia(V) }]
  if ('serie' in c) return c.serie.flatMap((x) => repartir(x, I * req(x)))
  return c.paralelo.flatMap((x) => repartir(x, V))
}

/** Todos los elementos del circuito, en orden. */
export const elementos = (c: Circuito): Elemento[] => (esElemento(c) ? [c] : hijos(c).flatMap(elementos))

// ——— Generadores ———

/** Pilas iguales: en serie se suman sus tensiones; en paralelo, la tensión es la de una sola. */
export const pilas = (n: number, V: number, como: 'serie' | 'paralelo') => limpia(como === 'serie' ? n * V : V)

// ——— Problemas de examen, resueltos como en la solución del parcial ———
// Circuitos en serie (con resistencias sueltas o grupos en paralelo) o en paralelo. Cada renglón se escribe como lo
// escribe la profesora: 1/R1,2 con fracciones de común denominador, RTOT, ITOT = VTOT / RTOT, «I1,2 = I3 = ITOT» en
// serie, V = R · I, «V1 = V2 = V1,2» en paralelo e I = V / R.

/** Lo que pide cada apartado: la resistencia total, la intensidad total, el voltaje total, voltajes o una intensidad. */
export type Pide = 'R' | 'Itot' | 'Vtot' | { V: string[] } | { I: string }

export interface ProbExamen {
  c: Circuito
  /** Voltaje del generador, si se da. */
  V?: number
  /** Intensidad total, si se da. */
  I?: number
  pide: Pide[]
}

export interface Renglon {
  /** Apartado (desde 0) en el que se escribe por primera vez. */
  apartado: number
  titulo: string
  /** El renglón tal y como se escribe en el examen. */
  linea: string
  /** Para preguntarlo: lo que se pregunta y su valor, o la opción buena y las malas. */
  pregunta: string
  valor?: number
  unidad?: string
  correcta?: string
  otras?: string[]
  /** Es la respuesta de un apartado (en la solución va recuadrada). */
  resultado?: boolean
}

const indice = (nombre: string) => nombre.replace(/^R/, '')
const nombreGrupo = (g: Circuito) => `R${elementos(g)
  .map((e) => indice(e.nombre))
  .join(',')}`
const conU = (x: number, u: string) => `${num(x)} ${u}`
const mcd = (a: number, b: number): number => (b === 0 ? a : mcd(b, a % b))
const mcm = (a: number, b: number) => (a * b) / mcd(a, b)

/** «1/R1,2 = 1/R1 + 1/R2 = 1/15 + 1/10 = 2/30 + 3/30 = 5/30 → R1,2 = 30/5 = 6 Ω». */
export function lineaParalelo(g: Circuito, nombre = nombreGrupo(g)): string {
  const hs = hijos(g) as Elemento[]
  const inicio = `1/${nombre} = ${hs.map((h) => `1/${h.nombre}`).join(' + ')} = ${hs.map((h) => `1/${num(h.r)}`).join(' + ')}`
  if (!hs.every((h) => Number.isInteger(h.r))) return `${inicio} → ${nombre} = ${conU(req(g), 'Ω')}`
  const d = hs.reduce((m, h) => mcm(m, h.r), 1)
  const ns = hs.map((h) => d / h.r)
  const s = ns.reduce((a, b) => a + b, 0)
  const comun = hs.every((h) => h.r === d) ? '' : ` = ${ns.map((x) => `${x}/${d}`).join(' + ')}`
  return `${inicio}${comun} = ${s}/${d} → ${nombre} = ${d}/${s} = ${conU(req(g), 'Ω')}`
}

/** Resuelve un problema de examen renglón a renglón. */
export function resolverExamen(p: ProbExamen): Renglon[] {
  const { c } = p
  const partes: Circuito[] = !esElemento(c) && 'serie' in c ? c.serie : [c]
  for (const x of partes) if (!esElemento(x) && !hijos(x).every(esElemento)) throw new Error('Circuito demasiado complicado para resolverExamen')
  const total = req(c)
  const Vtot = p.V ?? limpia(p.I! * total)
  const Itot = p.I ?? limpia(p.V! / total)
  const reparto = repartir(c, Vtot)
  const nombreParte = (x: Circuito) => (esElemento(x) ? x.nombre : partes.length === 1 ? 'RTOT' : nombreGrupo(x))
  const iParte = (x: Circuito) => `I${indice(nombreParte(x))}`
  const vParte = (x: Circuito) => `V${indice(nombreParte(x))}`
  const out: Renglon[] = []
  const hechos = new Map<string, Renglon>()
  let ap = 0
  const pon = (clave: string, r: Omit<Renglon, 'apartado'>) => {
    if (!hechos.has(clave)) {
      const x = { apartado: ap, ...r }
      hechos.set(clave, x)
      out.push(x)
    }
  }
  const marca = (clave: string) => {
    const r = hechos.get(clave)
    if (r) r.resultado = true
  }

  const grupo = (x: Circuito) => {
    if (esElemento(x)) return
    const n = nombreParte(x)
    pon(`g:${n}`, { titulo: `Resistencia ${n} (en paralelo)`, linea: lineaParalelo(x, n), pregunta: `Suma los inversos. ¿Cuánto vale ${n}?`, valor: req(x), unidad: 'Ω' })
  }
  const R = () => {
    if (esElemento(c) && p.V !== undefined && p.I !== undefined) {
      pon('R', { titulo: 'Ley de Ohm', linea: `I = V / R → R = V / I = ${num(p.V)} / ${num(p.I)} = ${conU(total, 'Ω')}`, pregunta: `R = V / I = ${num(p.V)} / ${num(p.I)} = ?`, valor: total, unidad: 'Ω' })
      return
    }
    partes.forEach(grupo)
    if (partes.length > 1)
      pon('R', {
        titulo: 'Resistencia total (en serie, se suman)',
        linea: `RTOT = ${partes.map(nombreParte).join(' + ')} = ${partes.map((x) => num(req(x))).join(' + ')} = ${conU(total, 'Ω')}`,
        pregunta: `RTOT = ${partes.map((x) => num(req(x))).join(' + ')} = ?`,
        valor: total,
        unidad: 'Ω',
      })
    else hechos.set('R', hechos.get(`g:RTOT`)!)
  }
  const I = () => {
    if (p.I !== undefined) return
    R()
    pon('Itot', { titulo: 'Intensidad total (ley de Ohm)', linea: `ITOT = VTOT / RTOT = ${num(Vtot)} / ${num(total)} = ${conU(Itot, 'A')}`, pregunta: `ITOT = VTOT / RTOT = ${num(Vtot)} / ${num(total)} = ?`, valor: Itot, unidad: 'A' })
  }
  const V = () => {
    if (p.V !== undefined) return
    R()
    pon('Vtot', { titulo: 'Voltaje total (ley de Ohm)', linea: `VTOT = ITOT · RTOT = ${num(Itot)} · ${num(total)} = ${conU(Vtot, 'V')}`, pregunta: `VTOT = ITOT · RTOT = ${num(Itot)} · ${num(total)} = ?`, valor: Vtot, unidad: 'V' })
  }
  /** En serie, todas las partes llevan la intensidad total. */
  const Iserie = () => {
    I()
    if (partes.length === 1) return
    const nombres = partes.map(iParte)
    const buena = `${nombres.join(' = ')} = ITOT = ${conU(Itot, 'A')}`
    pon('Iserie', {
      titulo: 'En serie, la misma intensidad',
      linea: buena,
      pregunta: `${partes.map(nombreParte).join(' y ')} están en serie. ¿Qué intensidad pasa por cada una?`,
      correcta: buena,
      otras: [`Se reparte: ${conU(limpia(Itot / partes.length), 'A')} cada una`, `Cada una, VTOT / R: ${nombres[0]} = ${conU(limpia(Vtot / req(partes[0])), 'A')}`],
    })
  }
  const Vp = (x: Circuito) => {
    if (partes.length === 1) return V()
    Iserie()
    grupo(x)
    const n = nombreParte(x)
    const v = limpia(Itot * req(x))
    pon(`Vp:${n}`, { titulo: `Voltaje en ${n} (ley de Ohm)`, linea: `${vParte(x)} = ${n} · ${iParte(x)} = ${num(req(x))} · ${num(Itot)} = ${conU(v, 'V')}`, pregunta: `${vParte(x)} = ${n} · ${iParte(x)} = ${num(req(x))} · ${num(Itot)} = ?`, valor: v, unidad: 'V' })
  }
  const parteDe = (nombre: string) => {
    const x = partes.find((y) => elementos(y).some((e) => e.nombre === nombre))
    if (!x) throw new Error(`No hay ${nombre} en el circuito`)
    return x
  }
  /** Voltaje de una resistencia: si va suelta en serie, V = R · I; si está en un grupo en paralelo, el del grupo. */
  const Ve = (nombre: string) => {
    const x = parteDe(nombre)
    Vp(x)
    if (esElemento(x)) return `Vp:${nombre}`
    const v = partes.length === 1 ? Vtot : limpia(Itot * req(x))
    const nombres = elementos(x).map((e) => `V${indice(e.nombre)}`)
    const de = partes.length === 1 ? 'VTOT' : vParte(x)
    const buena = `${nombres.join(' = ')} = ${de} = ${conU(v, 'V')}`
    pon(`Vg:${nombreParte(x)}`, {
      titulo: 'En paralelo, el mismo voltaje',
      linea: buena,
      pregunta: `${elementos(x)
        .map((e) => e.nombre)
        .join(', ')} están en paralelo. ¿Qué voltaje tiene cada una?`,
      correcta: buena,
      otras: [...new Set([`Se reparte: ${conU(limpia(v / nombres.length), 'V')} cada una`, ...(partes.length > 1 ? [`${nombres.join(' = ')} = VTOT = ${conU(Vtot, 'V')}`] : [])])].filter((o) => o !== buena),
    })
    return `Vg:${nombreParte(x)}`
  }
  const Ie = (nombre: string) => {
    const x = parteDe(nombre)
    if (esElemento(x)) {
      Iserie()
      return partes.length === 1 ? 'Itot' : 'Iserie'
    }
    Ve(nombre)
    const e = reparto.find((y) => y.nombre === nombre)!
    pon(`Ie:${nombre}`, { titulo: `Intensidad por ${nombre} (ley de Ohm)`, linea: `I${indice(nombre)} = V${indice(nombre)} / ${nombre} = ${num(e.V)} / ${num(e.r)} = ${conU(e.I, 'A')}`, pregunta: `I${indice(nombre)} = V${indice(nombre)} / ${nombre} = ${num(e.V)} / ${num(e.r)} = ?`, valor: e.I, unidad: 'A' })
    return `Ie:${nombre}`
  }

  for (const [i, q] of p.pide.entries()) {
    ap = i
    if (q === 'R') (R(), marca('R'))
    else if (q === 'Itot') (I(), marca('Itot'))
    else if (q === 'Vtot') (V(), marca('Vtot'))
    else if ('V' in q) q.V.forEach((n) => marca(Ve(n)))
    else marca(Ie(q.I))
  }
  return out
}
