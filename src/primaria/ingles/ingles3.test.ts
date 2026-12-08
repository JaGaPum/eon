import { describe, expect, it } from 'vitest'
import { PREGUNTAS_PROBA } from '../pezas'
import { CUENTO, LIBRETA, VOCABULARIO, faltas } from './paradas'
import { articulo, preguntaIsThere, respuestaIsThere } from '../../lib/inglesBasico'
import { CON_DIBUJO, PREPOSICIONES } from './debuxos'
import { BANCOS, PARADAS, PREGUNTAS_EXAME, xerarExame } from './Unidade'

describe('inglés de Olivia', () => {
  it('faltas de ortografía creíbles y distintas de la buena', () => {
    expect(faltas('frog')).toContain('frogg')
    expect(faltas('frog')).toContain('forg')
    for (const ps of Object.values(VOCABULARIO))
      for (const p of ps) {
        const f = faltas(p.en)
        expect(f.length, p.en).toBeGreaterThanOrEqual(3)
        expect(f, p.en).not.toContain(p.en)
      }
  })
  it('cada animal y cada cosa de la habitación tiene su dibujo', () => {
    for (const p of [...VOCABULARIO.ANIMALES, ...VOCABULARIO.DORMITORIO, ...VOCABULARIO.MAS_COSAS]) expect(CON_DIBUJO, p.en).toContain(p.en)
  })
  it('la libreta no repite palabras', () => {
    expect(new Set(LIBRETA.map((p) => p.en)).size).toBe(LIBRETA.length)
  })
  it('bancos completos y una sola respuesta buena', () => {
    expect(Object.keys(BANCOS).sort()).toEqual(PARADAS.map((p) => p.id).sort())
    for (const [id, banco] of Object.entries(BANCOS)) {
      expect(banco.length, id).toBeGreaterThanOrEqual(PREGUNTAS_PROBA + 4)
      for (const p of banco) {
        if (p.tipo === 'elixe') {
          expect(p.outras.length, `${id} ${p.correcta}`).toBeGreaterThan(0)
          expect(p.outras, `${id} ${p.correcta}`).not.toContain(p.correcta)
          expect(new Set(p.outras).size, `${id} ${p.correcta}`).toBe(p.outras.length)
        }
        if (p.tipo === 'toca') expect(Object.keys(p.nomes)).toContain(p.correcta)
      }
    }
    expect(PREGUNTAS_EXAME).toBe(30)
    expect(xerarExame()).toHaveLength(30)
  })
  it('a o an, como el cuadro «Look!» del libro', () => {
    expect(articulo('alarm clock')).toBe('an')
    expect(articulo('alien')).toBe('an')
    expect(articulo('chair')).toBe('a')
    expect(articulo('rug')).toBe('a')
    expect(preguntaIsThere('alarm clock')).toBe('Is there an alarm clock in your bedroom?')
    expect(preguntaIsThere('chair')).toBe('Is there a chair in your bedroom?')
    expect(respuestaIsThere(true)).toBe('Yes, there is.')
    expect(respuestaIsThere(false)).toBe("No, there isn't.")
  })
  it('cada posición y cada cosa del cuento tiene dibujo', () => {
    for (const p of VOCABULARIO.DONDE) expect(Object.keys(PREPOSICIONES), p.en).toContain(p.en)
    for (const [, cosa] of CUENTO.CUENTO_DONDE) expect(CON_DIBUJO, cosa).toContain(cosa)
    for (const h of CUENTO.HABITACIONES) for (const c of h) expect(CON_DIBUJO, c).toContain(c)
    for (const [, prep] of CUENTO.HUECOS_CUENTO) expect(VOCABULARIO.DONDE.map((d) => d.en)).toContain(prep)
  })
})
