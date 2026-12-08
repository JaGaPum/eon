// Reglas de inglés de 3.º de Primaria (unidad 2 «Bedroom» de Olivia), tal como las da el libro:
// «Look! an + a e i o u» (an alarm clock, an alien) y las respuestas cortas de «Is there…?».

/** a / an según la primera letra, como el cuadro «Look!» del libro: an delante de a, e, i, o, u. */
export const articulo = (nombre: string): 'a' | 'an' => (/^[aeiou]/i.test(nombre.trim()) ? 'an' : 'a')

/** «a rug», «an alarm clock». */
export const conArticulo = (nombre: string) => `${articulo(nombre)} ${nombre}`

/** «Is there a rug in your bedroom?» */
export const preguntaIsThere = (nombre: string, lugar = 'in your bedroom') => `Is there ${conArticulo(nombre)} ${lugar}?`

/** Respuesta corta: «Yes, there is.» o «No, there isn't.» */
export const respuestaIsThere = (hay: boolean) => (hay ? 'Yes, there is.' : "No, there isn't.")

/** This is (una cosa) o These are (varias). */
export const thisThese = (plural: boolean) => (plural ? 'These are' : 'This is')
