// Lo que se ve en los menús: cursos, materias y lecciones. Para añadir una materia o una lección se edita aquí.

export interface Leccion {
  id: string
  titulo: string
  resumen: string
  /** Apuntes en PDF para imprimir o leer, dentro de public/apuntes/. */
  apuntes?: string
  /** Nome do PDF en «Apuntes para imprimir» (por defecto, o título ata « · »). */
  apuntesNombre?: string
}

export interface Materia {
  id: string
  nombre: string
  icono: string
  lecciones: Leccion[]
}

export interface Curso {
  id: string
  /** Quién lo cursa: cada alumno ve solo sus cursos. */
  alumno: string
  nombre: string
  /** Época del viaje en el tiempo que da ambiente a cada curso. */
  era: string
  icono: string
  materias: Materia[]
}

export interface Alumno {
  id: string
  nombre: string
  /** Imagen en public/alumnos/. Para poner una foto, se sustituye el archivo y se cambia aquí la extensión. */
  imagen: string
  /** Cómo se presenta su lista de cursos. */
  etapa: string
  /** Si estudia lo mismo que otro alumno, el id de ese alumno: ve sus cursos. */
  cursosDe?: string
  /** Dónde guarda su progreso en el navegador; sin esto, en la clave de partida (la que usaban Mateo y Olivia). */
  progreso?: string
}

/** De quién son los cursos que ve un alumno. */
export const cursosDe = (a: Alumno) => a.cursosDe ?? a.id

export const ALUMNOS: Alumno[] = [
  // En la pantalla de inicio salen por etapas y en este orden: primero Primaria, luego Secundaria.
  { id: 'olivia', nombre: 'Olivia', imagen: '/alumnos/olivia.svg', etapa: 'Educación Primaria' },
  // Estudian lo mismo que Olivia, cada uno con su progreso aparte.
  { id: 'mateog', nombre: 'Mateo González', imagen: '/alumnos/mateog.svg', etapa: 'Educación Primaria', cursosDe: 'olivia', progreso: 'eon.progreso.mateog' },
  { id: 'irene', nombre: 'Irene', imagen: '/alumnos/irene.svg', etapa: 'Educación Primaria', cursosDe: 'olivia', progreso: 'eon.progreso.irene' },
  { id: 'mateo', nombre: 'Mateo García', imagen: '/alumnos/mateo.svg', etapa: 'Educación Secundaria' },
  // El primo de Mateo: mismo curso, mismas lecciones, pero sus estrellas y notas van aparte.
  { id: 'pablo', nombre: 'Pablo', imagen: '/alumnos/pablo.svg', etapa: 'Educación Secundaria', cursosDe: 'mateo', progreso: 'eon.progreso.pablo' },
]

const sinLecciones = (id: string, nombre: string, icono: string): Materia => ({ id, nombre, icono, lecciones: [] })

export const CURSOS: Curso[] = [
  { id: '1primaria', alumno: 'olivia', nombre: '1º Primaria', era: 'Era de los volcanes', icono: '🌋', materias: [] },
  { id: '2primaria', alumno: 'olivia', nombre: '2º Primaria', era: 'Era de los mamuts', icono: '🦣', materias: [] },
  {
    id: '3primaria',
    alumno: 'olivia',
    nombre: '3º Primaria',
    era: 'Era de las pirámides',
    icono: '🏺',
    // Áreas de 3º de Primaria en Galicia (Decreto 155/2022), con su nombre oficial.
    materias: [
      {
        id: 'matematicas',
        nombre: 'Matemáticas',
        icono: '🔢',
        lecciones: [{ id: 'restas', titulo: 'Las restas', resumen: 'Restas con llevadas, la prueba de la resta y problemas de dos pasos.' }],
      },
      {
        id: 'lingua-galega',
        nombre: 'Lingua Galega e Literatura',
        icono: '📜',
        lecciones: [{ id: 'comemos', titulo: 'Unidade 2 · Somos o que comemos', resumen: 'O conto e a noticia, o dicionario, o son K, as sílabas e as clases de palabras.' }],
      },
      {
        id: 'lengua-castellana',
        nombre: 'Lengua Castellana y Literatura',
        icono: '✒️',
        lecciones: [
          { id: 'mano', titulo: 'Temas 3 y 4 · ¿Me echas una mano? y ¿El tiempo está loco?', resumen: 'Palabras polisémicas y colectivas, el sonido J, el sonido R fuerte, el abecedario y las sílabas.', apuntes: 'apuntes/lengua-olivia-temas3-4.pdf' },
          { id: 'iguales', titulo: 'Unidad 2 · ¿Somos iguales?', resumen: 'El cuento y el texto informativo, los antónimos, el sonido G suave, la oración, el sujeto y el predicado.' },
        ],
      },
      // Coñecemento do Medio vai en dous libros: Ciencias Sociais e Ciencias da Natureza. Sociais conserva o id antigo.
      {
        id: 'ciencias-natureza',
        nombre: 'Ciencias da Natureza',
        icono: '🌿',
        lecciones: [{ id: 'planeta', titulo: 'Unidade 1 · O planeta da vida', resumen: 'Os seres vivos, os cinco reinos, os fungos, os protistas e as bacterias.' }],
      },
      {
        id: 'conecemento-medio',
        nombre: 'Ciencias Sociais',
        icono: '🗺️',
        lecciones: [{ id: 'paisaxes', titulo: 'Unidade 1 · Descubrimos as paisaxes', resumen: 'A Terra e as paisaxes de montaña, de chaira e de costa.' }],
      },
      {
        id: 'ingles',
        nombre: 'Inglés',
        icono: '🛰️',
        lecciones: [{ id: 'ingles3', titulo: 'Units 1 and 2 · Animals and Bedroom', resumen: 'Animales, describirlos, las cosas de la habitación, This is / These are, dónde están, Is there…?, el cuento del alien, feelings y la libreta.', apuntes: 'apuntes/ingles-olivia-units1-2.pdf' }],
      },
      sinLecciones('educacion-artistica', 'Educación Artística', '🎨'),
      sinLecciones('educacion-fisica', 'Educación Física', '☄️'),
    ],
  },
  { id: '4primaria', alumno: 'olivia', nombre: '4º Primaria', era: 'Era de los castillos', icono: '🏰', materias: [] },
  { id: '5primaria', alumno: 'olivia', nombre: '5º Primaria', era: 'Era de los descubridores', icono: '🧭', materias: [] },
  { id: '6primaria', alumno: 'olivia', nombre: '6º Primaria', era: 'Era de las máquinas', icono: '⚙️', materias: [] },
  { id: '1eso', alumno: 'mateo', nombre: '1º ESO', era: 'Era de los dinosaurios', icono: '🦖', materias: [] },
  {
    id: '2eso',
    alumno: 'mateo',
    nombre: '2º ESO',
    era: 'Era de los exploradores',
    icono: '🚀',
    // Materias de 2º de ESO en Galicia.
    materias: [
      {
        id: 'matematicas',
        nombre: 'Matemáticas',
        icono: '🪐',
        lecciones: [
          { id: 'tema1', titulo: 'Tema 1 · Números enteros y divisibilidad', resumen: 'Divisibilidad, m.c.d. y m.c.m., enteros y operaciones combinadas.' },
          { id: 'tema2', titulo: 'Tema 2 · Fracciones y decimales', resumen: 'Equivalentes, operaciones y combinadas, decimales periódicos y aproximaciones.' },
          { id: 'tema3', titulo: 'Tema 3 · Potencias y raíces', resumen: 'El signo, las propiedades, exponentes negativos, notación científica, raíces y combinadas.' },
          { id: 'global1', titulo: 'Repaso para el global · Temas 1, 2 y 3', resumen: 'Todo mezclado como en el examen, los fallos que vuelven y un simulacro con nota.', apuntes: 'apuntes/matematicas-global1.pdf' },
        ],
      },
      {
        id: 'fisica-quimica',
        nombre: 'Física e Química',
        icono: '⚛️',
        lecciones: [
          { id: 'fq1', titulo: 'Primer parcial · La materia, la medida y los estados', resumen: 'Factores de conversión, densidad, cambios de estado y sus gráficas, y ley de Boyle-Mariotte.', apuntes: 'apuntes/fisica-quimica-parcial1.pdf' },
          { id: 'fq2', titulo: 'Global 1.ª evaluación', resumen: 'Leyes de Gay-Lussac y Charles, fusión y ebullición, la materia, disoluciones, átomos, tabla periódica y el simulacro del global.', apuntes: 'apuntes/fisica-quimica-global1.pdf' },
        ],
      },
      {
        id: 'xeografia-historia',
        nombre: 'Xeografía e Historia',
        icono: '⏳',
        lecciones: [
          { id: 'parcial1', titulo: 'Parcial 1.ª avaliación · Roma e tema 1', resumen: 'Roma (etapas, goberno, cidade, romanización) e Bizancio, o Islam e o Imperio carolinxio.', apuntes: 'apuntes/historia-parcial1.pdf' },
          { id: 'historia2', titulo: 'Tema 2 · O feudalismo e o románico', resumen: 'No global entra o feudalismo (sistema feudal e sociedade estamental). Sistema feudal, sociedade estamental, románico e Camiño de Santiago.', apuntes: 'apuntes/historia-global1.pdf', apuntesNombre: 'Global 1.ª avaliación (Islam e feudalismo)' },
        ],
      },
      {
        id: 'lingua-galega',
        nombre: 'Lingua Galega e Literatura',
        icono: '📜',
        lecciones: [
          { id: 'proba1', titulo: 'Proba de aula 1 · Textos e acentuación', resumen: 'Descrición, tema e título, resumo, definir, regras de acentuación e diacríticos.' },
          { id: 'galego2', titulo: 'Global 1.ª avaliación · Unidades 1 e 2', resumen: 'Descrición e narración, variedades e bloques, o adxectivo, homónimas e falsos amigos, vocabulario e o simulacro do global.', apuntes: 'apuntes/galego-global1.pdf' },
        ],
      },
      {
        id: 'lengua-castellana',
        nombre: 'Lengua Castellana y Literatura',
        icono: '✒️',
        lecciones: [
          { id: 'lengua1', titulo: 'Parcial · Unidades 1 y 2', resumen: 'Funciones del lenguaje, sílabas, unidades de la lengua, acentuación y significado.' },
          { id: 'lengua2', titulo: 'Global 1.ª evaluación', resumen: 'Lenguas de España, el español en el mundo, niveles del lenguaje, relaciones semánticas, funciones, el resumen y el simulacro del global.', apuntes: 'apuntes/lengua-global1.pdf' },
        ],
      },
      {
        id: 'ingles',
        nombre: 'Inglés',
        icono: '🛰️',
        lecciones: [
          { id: 'module1', titulo: 'Module 1 · First exam', resumen: 'Subject/object questions, How much/many…, There is/are and quantifiers, Present Simple/Continuous.' },
          { id: 'module2', titulo: 'Module 2 · Global', resumen: 'Past Simple, Present and Past Simple Passive, used to, y el simulacro del global (Modules 1 y 2).', apuntes: 'apuntes/ingles-global1.pdf' },
        ],
      },
      {
        id: 'frances',
        nombre: 'Francés',
        icono: '🌍',
        lecciones: [
          { id: 'unite1', titulo: 'Unité 1 · La famille, le corps, les métiers', resumen: 'Verbos en -er, familia, cuerpo, profesiones y preguntas.' },
          { id: 'unite2', titulo: 'Unité 2 · La maison', resumen: 'Las piezas de la casa, los muebles, describir la habitación y los verbos pronominales.' },
        ],
      },
      {
        id: 'tecnoloxia',
        nombre: 'Tecnoloxía e Dixitalización',
        icono: '🤖',
        lecciones: [
          { id: 'electricidad', titulo: 'Tema 1 · Electricidad', resumen: 'Ejercicios y problemas: carga e intensidad, ley de Ohm, resistencia de un hilo, serie y paralelo, y esquemas.' },
          { id: 'tecno2', titulo: 'Global 1.ª evaluación', resumen: 'El parcial resuelto como la profesora, el vocabulario en inglés, la teoría y el simulacro del global.', apuntes: 'apuntes/tecnologia-global1.pdf' },
        ],
      },
      {
        id: 'musica',
        nombre: 'Música',
        icono: '🎵',
        lecciones: [{ id: 'musica1', titulo: 'Exame · 1.ª avaliación', resumen: 'O son e as cualidades do son: a altura, a duración e a intensidade.', apuntes: 'apuntes/musica-avaliacion1.pdf' }],
      },
      sinLecciones('educacion-fisica', 'Educación Física', '☄️'),
    ],
  },
  { id: '3eso', alumno: 'mateo', nombre: '3º ESO', era: 'Era de los inventores', icono: '⚡', materias: [] },
  { id: '4eso', alumno: 'mateo', nombre: '4º ESO', era: 'Era del futuro', icono: '🌌', materias: [] },
]

/** Dirección del Tema 1 de Matemáticas de 2º, de la que cuelgan sus ocho paradas. */
export const RUTA_TEMA1 = '#/2eso/matematicas/tema1'
export const RUTA_TEMA2 = '#/2eso/matematicas/tema2'
export const RUTA_TEMA3 = '#/2eso/matematicas/tema3'
