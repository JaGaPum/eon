// Ortografía de 3.º de Primaria (castellano): el sonido G suave (g, gu, gü) y el sonido K (c, qu). Las respuestas de
// los ejercicios salen de la palabra bien escrita, con las reglas del libro (Lengua 3.º, unidad 2, página 30).

const E_I = /[eéií]/

export type GrafiaG = 'g' | 'gu' | 'gü'
export type GrupoG = 'ga-go-gu' | 'gue-gui' | 'güe-güi'

/** Dónde está el sonido G suave en la palabra: lo de antes, cómo se escribe y lo de después. */
export interface HuecoG {
  antes: string
  grafia: GrafiaG
  despues: string
}

/**
 * Todos los sonidos G suave de la palabra. Una g delante de e, i suena como la j (gemas, genio) y no cuenta.
 * La u de «gu» delante de e, i no suena: va con la g. La de «gü» sí suena, pero también se escribe con la g.
 */
export function huecosG(palabra: string): HuecoG[] {
  const w = palabra.toLowerCase()
  const r: HuecoG[] = []
  for (let i = 0; i < w.length; i++) {
    if (w[i] !== 'g') continue
    const sig = w[i + 1] ?? ''
    let grafia: GrafiaG | null = null
    if (sig === 'ü') grafia = 'gü'
    else if (sig === 'u' && E_I.test(w[i + 2] ?? '')) grafia = 'gu'
    else if (!E_I.test(sig)) grafia = 'g'
    if (grafia) r.push({ antes: palabra.slice(0, i), grafia, despues: palabra.slice(i + grafia.length) })
  }
  return r
}

/** El primer sonido G suave de la palabra (la que se usa en los ejercicios de completar). */
export function huecoG(palabra: string): HuecoG {
  const h = huecosG(palabra)[0]
  if (!h) throw new Error(`«${palabra}» no tiene sonido G suave`)
  return h
}

export const tieneGSuave = (palabra: string) => huecosG(palabra).length > 0
/** La g delante de e, i suena fuerte, como la j: gemas, genio. */
export const tieneGFuerte = (palabra: string) => /g[eéií]/.test(palabra.toLowerCase())

/** El grupo de la página 30: con ga, go, gu; con gue, gui; o con güe, güi. */
export function grupoG(palabra: string): GrupoG {
  const g = huecoG(palabra).grafia
  return g === 'g' ? 'ga-go-gu' : g === 'gu' ? 'gue-gui' : 'güe-güi'
}

/** La regla del libro que explica cómo se escribe ese sonido. */
export function reglaG(grafia: GrafiaG): string {
  if (grafia === 'g') return 'Delante de a, o, u se escribe g.'
  if (grafia === 'gu') return 'Delante de e, i, cuando la u no suena, se escribe gu.'
  return 'Delante de e, i, cuando la u suena, se escribe gü.'
}

/**
 * Las faltas de G suave que se cometen con esa palabra: poner gu en vez de gü o al revés, quitar la u o ponerle
 * diéresis a una u que va delante de a, o (como «paragüas»).
 */
export function faltasG(palabra: string): string[] {
  const { antes, grafia, despues } = huecoG(palabra)
  const r =
    grafia === 'gu'
      ? [antes + 'g' + despues, antes + 'gü' + despues]
      : grafia === 'gü'
        ? [antes + 'gu' + despues, antes + 'g' + despues]
        : despues.startsWith('u')
          ? [antes + 'gü' + despues.slice(1)]
          : [antes + 'gu' + despues]
  return r.filter((x) => x !== palabra)
}

/** La palabra con el hueco: ci_eña. */
export const conHuecoG = (palabra: string) => {
  const h = huecoG(palabra)
  return `${h.antes}_${h.despues}`
}

// ——— El sonido K: c delante de a, o, u; qu delante de e, i ———

export type GrafiaK = 'c' | 'qu' | 'k'
export interface HuecoK {
  antes: string
  grafia: GrafiaK
  despues: string
}

/**
 * Todos los sonidos K de la palabra: c delante de a, o, u o de consonante, qu (delante de e, i) y k. La c delante
 * de e, i no suena K (cervo, fociño) y la ch es otro sonido.
 */
export function huecosK(palabra: string): HuecoK[] {
  const w = palabra.toLowerCase()
  const r: HuecoK[] = []
  for (let i = 0; i < w.length; i++) {
    if (w[i] === 'q' && w[i + 1] === 'u') {
      r.push({ antes: palabra.slice(0, i), grafia: 'qu', despues: palabra.slice(i + 2) })
      i++
    } else if (w[i] === 'k') r.push({ antes: palabra.slice(0, i), grafia: 'k', despues: palabra.slice(i + 1) })
    else if (w[i] === 'c' && !E_I.test(w[i + 1] ?? '') && w[i + 1] !== 'h') r.push({ antes: palabra.slice(0, i), grafia: 'c', despues: palabra.slice(i + 1) })
  }
  return r
}

/** El primer sonido K de la palabra. */
export function huecoK(palabra: string): HuecoK {
  const h = huecosK(palabra)[0]
  if (!h) throw new Error(`«${palabra}» no tiene sonido K`)
  return h
}

export const tieneSonK = (palabra: string) => huecosK(palabra).length > 0

export const reglaK = (g: GrafiaK) => (g === 'c' ? 'Delante de a, o, u se escribe c.' : g === 'qu' ? 'Delante de e, i se escribe qu.' : 'La k solo va en palabras de otras lenguas.')

// ——— Galego: palabras derivadas co son K e dígrafos ———

/** Diminutivo en -iña/-iño: cunca → cunquiña, barco → barquiño. O son K pasa de c a qu porque vén un i. */
export function diminutivoK(palabra: string): string {
  const m = /^(.*)c([ao])$/.exec(palabra)
  if (!m) throw new Error(`«${palabra}» non remata en -ca ou -co`)
  return `${m[1]}qui${m[2] === 'a' ? 'ña' : 'ño'}`
}

/** Derivado en -eiro: banco → banqueiro, vaca → vaqueiro. Diante de e, o son K escríbese qu. */
export function derivadoEiro(palabra: string): string {
  const m = /^(.*)c[ao]$/.exec(palabra)
  if (!m) throw new Error(`«${palabra}» non remata en -ca ou -co`)
  return `${m[1]}queiro`
}

/** Os dígrafos do galego que hai na palabra: dúas letras que soan coma un só son (ch, ll, nh, rr, qu, gu). */
export function digrafos(palabra: string): string[] {
  const w = palabra.toLowerCase()
  const r: string[] = []
  for (let i = 0; i + 1 < w.length; i++) {
    const d = w.slice(i, i + 2)
    if (['ch', 'll', 'nh', 'rr'].includes(d) || ((d === 'qu' || d === 'gu') && E_I.test(w[i + 2] ?? ''))) {
      r.push(d)
      i++
    }
  }
  return r
}

// ——— Castellano, temas 3 y 4 de 3.º: el sonido J, el sonido R fuerte, la letra c y el abecedario ———

const SIN_TILDE: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' }
const sinTilde = (s: string) => s.replace(/[áéíóú]/g, (c) => SIN_TILDE[c])

export type GrafiaJ = 'j' | 'g'
export interface HuecoJ {
  antes: string
  grafia: GrafiaJ
  despues: string
  /** La sílaba del sonido J sin tilde: ja, jo, ju, je, ji, ge o gi. */
  silaba: string
}

/** Todos los sonidos J de la palabra: la j, y la g delante de e, i (genio, página). */
export function huecosJ(palabra: string): HuecoJ[] {
  const w = palabra.toLowerCase()
  const r: HuecoJ[] = []
  for (let i = 0; i < w.length; i++) {
    const sig = w[i + 1] ?? ''
    if (w[i] === 'j' || (w[i] === 'g' && E_I.test(sig))) r.push({ antes: palabra.slice(0, i), grafia: w[i] as GrafiaJ, despues: palabra.slice(i + 1), silaba: w[i] + sinTilde(sig) })
  }
  return r
}

export function huecoJ(palabra: string, n = 0): HuecoJ {
  const h = huecosJ(palabra)[n]
  if (!h) throw new Error(`«${palabra}» no tiene sonido J`)
  return h
}

export const tieneSonJ = (palabra: string) => huecosJ(palabra).length > 0
export const conHuecoJ = (palabra: string, n = 0) => {
  const h = huecoJ(palabra, n)
  return `${h.antes}_${h.despues}`
}
/** La regla de la libreta: delante de a, o, u siempre j; delante de e, i, unas veces j y otras g. */
export const reglaJ = (h: HuecoJ) =>
  /[eéií]/.test(h.silaba[1] ?? '') ? 'Delante de e, i, el sonido J unas veces se escribe con j y otras con g: hay que aprenderse la palabra.' : 'Delante de a, o, u, el sonido J siempre se escribe con j.'
/** La misma palabra con la otra letra (jirafa → girafa). Solo tiene sentido delante de e, i. */
export function cambiaJ(palabra: string, n = 0): string {
  const h = huecoJ(palabra, n)
  const otra = h.grafia === 'j' ? 'g' : 'j'
  const letra = /^[A-ZÁÉÍÓÚ]/.test(palabra[h.antes.length]) ? otra.toUpperCase() : otra
  return h.antes + letra + h.despues
}

export type LugarR = 'principio' | 'consonante' | 'vocales'
export interface HuecoR {
  antes: string
  grafia: 'r' | 'rr'
  despues: string
  lugar: LugarR
}

/**
 * Los sonidos R fuerte de la palabra: la r al principio (roca), la r después de n, l o s (sonrisa, alrededor,
 * Israel) y la rr entre vocales (tierra). La r entre vocales o detrás de otras consonantes es suave (pera, tren).
 */
export function huecosR(palabra: string): HuecoR[] {
  const w = palabra.toLowerCase()
  const r: HuecoR[] = []
  for (let i = 0; i < w.length; i++) {
    if (w[i] !== 'r') continue
    if (w[i + 1] === 'r') {
      r.push({ antes: palabra.slice(0, i), grafia: 'rr', despues: palabra.slice(i + 2), lugar: 'vocales' })
      i++
    } else if (i === 0) r.push({ antes: '', grafia: 'r', despues: palabra.slice(1), lugar: 'principio' })
    else if ('nls'.includes(w[i - 1])) r.push({ antes: palabra.slice(0, i), grafia: 'r', despues: palabra.slice(i + 1), lugar: 'consonante' })
  }
  return r
}

export function huecoR(palabra: string): HuecoR {
  const h = huecosR(palabra)[0]
  if (!h) throw new Error(`«${palabra}» no tiene sonido R fuerte`)
  return h
}
export const tieneRFuerte = (palabra: string) => huecosR(palabra).length > 0
export const conHuecoR = (palabra: string) => {
  const h = huecoR(palabra)
  return `${h.antes}_${h.despues}`
}
export const reglaR = (l: LugarR) =>
  l === 'principio' ? 'Al principio de palabra, el sonido R fuerte se escribe con una r.' : l === 'consonante' ? 'Después de consonante (n, l, s), el sonido R fuerte se escribe con una r.' : 'Entre vocales, el sonido R fuerte se escribe con rr.'

/** Qué sonido tiene la c de la palabra: Z delante de e, i (cielo); K delante de a, o, u o de consonante (cumbre). */
export function sonidoC(palabra: string): 'K' | 'Z' {
  const w = palabra.toLowerCase()
  for (let i = 0; i < w.length; i++) if (w[i] === 'c' && w[i + 1] !== 'h') return E_I.test(w[i + 1] ?? '') ? 'Z' : 'K'
  throw new Error(`«${palabra}» no tiene c`)
}

/** Las 27 letras del abecedario. */
export const ABECEDARIO = 'abcdefghijklmnñopqrstuvwxyz'.split('')
/** Palabras en orden alfabético (como en el diccionario: la ñ va después de la n). */
export const ordenAlfabetico = (ws: readonly string[]) => [...ws].sort((a, b) => a.localeCompare(b, 'es'))

export const VOCALES = 'aeiouáéíóú'
export const empiezaPorVocal = (w: string) => VOCALES.includes(w[0].toLowerCase())
export const terminaEnVocal = (w: string) => VOCALES.includes(w[w.length - 1].toLowerCase())

/** Por qué una palabra tiene más letras que sonidos: la h no suena; qu, gu (ante e, i), rr, ll y ch son un sonido. */
export function letrasDeMas(palabra: string): string[] {
  const w = palabra.toLowerCase()
  const r: string[] = []
  if (/h/.test(w.replace(/ch/g, ''))) r.push('la h no suena')
  if (/qu[eéií]/.test(w)) r.push('qu suena como una sola letra')
  if (/gu[eéií]/.test(w)) r.push('gu suena como una sola letra')
  for (const d of ['rr', 'll', 'ch']) if (w.includes(d)) r.push(`${d} son dos letras y un solo sonido`)
  return r
}
