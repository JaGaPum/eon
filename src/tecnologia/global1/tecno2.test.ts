import { describe, expect, test } from 'vitest'
import { lineaParalelo, resolverExamen } from '../../lib/electricidad'
import { PARCIAL, PARECIDOS, SOLUCION_PROFESORA, VOCABULARIO, respuestas, respuestasEn } from './datos'
import { PREGUNTAS_TECNO2 } from './paradas'
import { PREGUNTAS_GLOBAL } from './Global'
import { corrixir } from '../../primaria/pezas'

describe('El parcial', () => {
  test('el código da lo mismo que la solución de la profesora', () => {
    PARCIAL.forEach((p, i) => expect(respuestas(p).map(([, v]) => Math.round(v * 1000) / 1000)).toEqual(SOLUCION_PROFESORA[i]))
  })

  test('los renglones son los de la profesora', () => {
    const l3 = resolverExamen(PARCIAL[2]).map((r) => r.linea)
    expect(l3).toEqual([
      '1/R1,2,3 = 1/R1 + 1/R2 + 1/R3 = 1/3 + 1/6 + 1/3 = 2/6 + 1/6 + 2/6 = 5/6 → R1,2,3 = 6/5 = 1,2 Ω',
      'RTOT = R1,2,3 + R4 = 1,2 + 3 = 4,2 Ω',
      'VTOT = ITOT · RTOT = 10 · 4,2 = 42 V',
      'I1,2,3 = I4 = ITOT = 10 A',
      'V1,2,3 = R1,2,3 · I1,2,3 = 1,2 · 10 = 12 V',
      'V1 = V2 = V3 = V1,2,3 = 12 V',
      'I2 = V2 / R2 = 12 / 6 = 2 A',
    ])
    const l4 = resolverExamen(PARCIAL[3])
    expect(l4[0].linea).toBe('1/R1,2 = 1/R1 + 1/R2 = 1/15 + 1/10 = 2/30 + 3/30 = 5/30 → R1,2 = 30/5 = 6 Ω')
    expect(l4.filter((r) => r.resultado).map((r) => r.linea)).toEqual(['RTOT = R1,2 + R3 = 6 + 10 = 16 Ω', 'ITOT = VTOT / RTOT = 20 / 16 = 1,25 A', 'V1 = V2 = V1,2 = 7,5 V', 'V3 = R3 · I3 = 10 · 1,25 = 12,5 V', 'I1 = V1 / R1 = 7,5 / 15 = 0,5 A'])
    expect(resolverExamen(PARCIAL[1]).map((r) => r.linea)).toEqual(['RTOT = R1 + R2 = 5 + 15 = 20 Ω', 'ITOT = VTOT / RTOT = 10 / 20 = 0,5 A', 'I1 = I2 = ITOT = 0,5 A', 'V1 = R1 · I1 = 5 · 0,5 = 2,5 V'])
    expect(resolverExamen(PARCIAL[0])[0].linea).toBe('I = V / R → R = V / I = 15 / 0,6 = 25 Ω')
  })

  test('dos iguales en paralelo', () => {
    expect(lineaParalelo({ paralelo: [{ nombre: 'R1', r: 10 }, { nombre: 'R2', r: 10 }] })).toBe('1/R1,2 = 1/R1 + 1/R2 = 1/10 + 1/10 = 2/10 → R1,2 = 10/2 = 5 Ω')
  })

  test('los parecidos dan números redondos y cada apartado tiene su respuesta recuadrada', () => {
    for (const p of [...PARCIAL, ...PARECIDOS]) {
      for (const [, v] of respuestas(p)) expect(Math.round(v * 100) / 100).toBeCloseTo(v, 9)
      const rs = resolverExamen(p)
      p.pide.forEach((_, i) => expect(rs.some((r) => r.apartado === i && r.resultado)).toBe(true))
      for (const r of rs) if (r.correcta) expect(new Set([r.correcta, ...r.otras!]).size).toBe(r.otras!.length + 1)
    }
  })
})

describe('Vocabulario', () => {
  test('se acepta cada forma en inglés, con artículo y sin mayúsculas', () => {
    const w = (es: string) => VOCABULARIO.find((x) => x.es === es)!
    expect(corrixir('electrical insulator', respuestasEn(w('Aislante eléctrico')))).toBe('ben')
    expect(corrixir('a battery', respuestasEn(w('Pila / Batería')))).toBe('ben')
    expect(corrixir("ohm's law", respuestasEn(w('Ley de Ohm')))).toBe('ben')
    expect(corrixir('cross section', respuestasEn(w('Sección')))).toBe('ben')
    expect(corrixir('resistance', respuestasEn(w('Resistencia (componente)')))).toBe('mal')
    expect(new Set(VOCABULARIO.map((x) => x.es)).size).toBe(VOCABULARIO.length)
  })
})

test('bancos de preguntas', () => {
  for (const [id, banco] of Object.entries(PREGUNTAS_TECNO2)) {
    expect(banco.length, id).toBeGreaterThanOrEqual(8)
    for (const q of banco) if (q.tipo === 'elixe') expect(new Set([q.correcta, ...q.outras]).size, `${id}: ${q.correcta}`).toBe(q.outras.length + 1)
  }
  expect(PREGUNTAS_GLOBAL).toBe(28)
})
