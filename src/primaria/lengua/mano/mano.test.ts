import { describe, expect, it } from 'vitest'
import { PREGUNTAS_PROBA } from '../../pezas'
import { cambiaJ, conHuecoJ, conHuecoR, empiezaPorVocal, huecoJ, huecoR, huecosJ, letrasDeMas, ordenAlfabetico, sonidoC, tieneRFuerte, tieneSonJ, ABECEDARIO } from '../../../lib/ortografia'
import { fonemas, porSilabas, separar } from '../../../lib/silabas'
import { CADA_CASO, CAMBIA_R, CLASIFICA_R, COLECTIVAS, COMPLETA_R, CON_G, CON_J, FORMA_R, FRASES_G, ISRAEL, PALABRAS_C, PALABRAS_SILABAS, POLISEMICAS } from './datos'
import { BANCOS, PARADAS, PREGUNTAS_EXAME, xerarExame } from './Unidade'

describe('el sonido J', () => {
  it('la regla y «copia una palabra para cada caso»', () => {
    expect(CADA_CASO.map((w) => huecoJ(w).silaba)).toEqual(['je', 'ji', 'ge', 'gi', 'ja', 'jo', 'ju'])
    expect(conHuecoJ('tijeras')).toBe('ti_eras')
    expect(conHuecoJ('jengibre', 1)).toBe('jen_ibre')
    expect(huecoJ('jengibre', 1).grafia).toBe('g')
    expect(cambiaJ('Gema')).toBe('Jema')
    expect(cambiaJ('jirafa')).toBe('girafa')
    expect(huecoJ('lejía').silaba).toBe('ji')
  })
  it('las palabras de las fichas', () => {
    for (const w of CON_J) expect(huecoJ(w).grafia, w).toBe('j')
    for (const w of CON_G) expect(huecoJ(w).grafia, w).toBe('g')
    for (const { frase, palabras } of FRASES_G) for (const [w, n] of palabras) {
      expect(frase.includes(w), w).toBe(true)
      expect(huecoJ(w, n).grafia, w).toBe('g')
    }
    // El aviso: arrojar y juntos con j; protegido y coger con g.
    expect(['arrojar', 'juntos', 'protegido', 'coger'].map((w) => huecoJ(w).grafia)).toEqual(['j', 'j', 'g', 'g'])
    for (const w of ['gato', 'guitarra', 'naturaleza', 'flores']) expect(tieneSonJ(w), w).toBe(false)
    expect(huecosJ('jengibre')).toHaveLength(2)
  })
})

describe('el sonido R fuerte', () => {
  it('el ejercicio 1 de la ficha: dónde está', () => {
    const r = Object.fromEntries(CLASIFICA_R.map((w) => [w, huecoR(w).lugar]))
    expect(r).toEqual({
      roca: 'principio', reina: 'principio', remo: 'principio', riachuelo: 'principio',
      sonrisa: 'consonante', honrado: 'consonante', enroscar: 'consonante',
      cachorro: 'vocales', tierra: 'vocales', carruaje: 'vocales',
    })
  })
  it('«completa con r o rr»', () => {
    const rr = ['hierro', 'herrero', 'sierra', 'carretilla', 'puerro', 'correr', 'cerrojo']
    for (const w of COMPLETA_R) expect(huecoR(w).grafia, w).toBe(rr.includes(w) ? 'rr' : 'r')
    expect(conHuecoR('alrededor')).toBe('al_ededor')
    expect(conHuecoR('Enrique')).toBe('En_ique')
    expect(conHuecoR('romero')).toBe('_omero')
  })
  it('las demás fichas', () => {
    for (const [de, a] of CAMBIA_R) {
      expect(tieneRFuerte(a), a).toBe(true)
      expect(tieneRFuerte(de), de).toBe(false)
    }
    for (const { correcta, otras } of ISRAEL) {
      expect(tieneRFuerte(correcta), correcta).toBe(true)
      for (const o of otras) expect(tieneRFuerte(o), o).toBe(false)
    }
    for (const [a, b] of FORMA_R) expect(tieneRFuerte(a + b), a + b).toBe(true)
    for (const w of ['pero', 'caro', 'tren', 'gris', 'flores']) expect(tieneRFuerte(w), w).toBe(false)
    expect(huecoR('Israel').lugar).toBe('consonante')
  })
})

describe('sonidos y letras', () => {
  it('la c del ejercicio 4', () => {
    expect(PALABRAS_C.filter((w) => sonidoC(w) === 'K')).toEqual(['cansado', 'cumbre', 'camino', 'saco'])
    expect(PALABRAS_C.filter((w) => sonidoC(w) === 'Z')).toEqual(['cielo', 'agridulce', 'cereza', 'ciruela'])
  })
  it('letras y sonidos', () => {
    expect([fonemas('guitarra'), fonemas('guepardo'), fonemas('hormiga'), fonemas('mapa')]).toEqual([6, 7, 6, 4])
    expect(letrasDeMas('guitarra')).toEqual(['gu suena como una sola letra', 'rr son dos letras y un solo sonido'])
    expect(letrasDeMas('chocolate')).toEqual(['ch son dos letras y un solo sonido'])
    expect(empiezaPorVocal('árbol')).toBe(true)
    expect(empiezaPorVocal('hormiga')).toBe(false)
  })
  it('el abecedario', () => {
    expect(ABECEDARIO).toHaveLength(27)
    expect(ABECEDARIO[ABECEDARIO.indexOf('n') + 1]).toBe('ñ')
    expect(ordenAlfabetico(['oso', 'ñu', 'nube'])).toEqual(['nube', 'ñu', 'oso'])
    expect(ordenAlfabetico(['pico', 'pato', 'perro'])).toEqual(['pato', 'perro', 'pico'])
  })
})

describe('sílabas', () => {
  it('monosílabas, bisílabas, trisílabas y polisílabas', () => {
    expect(['sol', 'rey', 'flor'].map(porSilabas)).toEqual(['monosílaba', 'monosílaba', 'monosílaba'])
    expect(['tierra', 'reloj', 'hoja'].map(porSilabas)).toEqual(['bisílaba', 'bisílaba', 'bisílaba'])
    expect(['riachuelo', 'gimnasio', 'cachorro'].map(porSilabas)).toEqual(['trisílaba', 'trisílaba', 'trisílaba'])
    expect(['alrededor', 'archipiélago', 'carretilla'].map(porSilabas)).toEqual(['polisílaba', 'polisílaba', 'polisílaba'])
    expect(separar('archipiélago')).toBe('ar-chi-pié-la-go')
    // Hay palabras de las cuatro clases.
    for (const c of ['monosílaba', 'bisílaba', 'trisílaba', 'polisílaba']) expect(PALABRAS_SILABAS.filter((w) => porSilabas(w) === c).length, c).toBeGreaterThanOrEqual(4)
  })
})

describe('las paradas', () => {
  it('datos sin repetir', () => {
    expect(new Set(COLECTIVAS.map((x) => x.colectivo)).size).toBe(COLECTIVAS.length)
    expect(new Set(POLISEMICAS.map((x) => x.palabra)).size).toBe(POLISEMICAS.length)
    for (const p of POLISEMICAS) for (const s of p.significados) expect(s.frase.toLowerCase(), p.palabra).toContain(p.palabra.slice(0, -1))
  })
  it('cada parada tiene preguntas de sobra y ninguna repite opciones', () => {
    for (const p of PARADAS) {
      const banco = BANCOS[p.id]
      expect(banco.length, p.id).toBeGreaterThanOrEqual(PREGUNTAS_PROBA * 2)
      for (const q of banco)
        if (q.tipo === 'elixe') {
          const ops = [q.correcta, ...q.outras]
          expect(new Set(ops).size, `${p.id}: ${ops.join(' / ')}`).toBe(ops.length)
          expect(ops.length, p.id).toBeGreaterThanOrEqual(2)
        }
    }
  })
  it('el examen de prueba', () => {
    for (let i = 0; i < 20; i++) expect(xerarExame()).toHaveLength(PREGUNTAS_EXAME)
    expect(PREGUNTAS_EXAME).toBe(24)
  })
})
