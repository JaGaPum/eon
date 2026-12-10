// Lengua Castellana de 3.º (Olivia), temas 3 «¿Me echas una mano?» y 4 «¿El tiempo está loco?»: las palabras de
// la libreta y de las fichas del libro. Qué letra lleva cada palabra, su sonido y sus sílabas los calcula el código.

// ——— Tema 3 · Palabras polisémicas (página 45) ———

/** Palabras con varios significados. Las tres primeras son las de la libreta; las demás, ejemplos para practicar. */
export const POLISEMICAS: { palabra: string; significados: { sentido: string; frase: string }[] }[] = [
  {
    palabra: 'planta',
    significados: [
      { sentido: 'Piso de un edificio', frase: 'Mi amigo vive en la quinta planta.' },
      { sentido: 'Ser vivo', frase: 'La planta necesita agua.' },
    ],
  },
  {
    palabra: 'carta',
    significados: [
      { sentido: 'Naipe para jugar', frase: 'Estoy jugando a las cartas.' },
      { sentido: 'Mensaje escrito que se envía', frase: 'Estoy haciendo una carta para mis primos.' },
    ],
  },
  {
    palabra: 'hoja',
    significados: [
      { sentido: 'Parte de una planta', frase: 'En otoño caen las hojas.' },
      { sentido: 'Trozo de papel', frase: 'Estoy escribiendo en la hoja de mi libreta.' },
    ],
  },
  {
    palabra: 'sierra',
    significados: [
      { sentido: 'Herramienta para cortar madera', frase: 'El carpintero corta la tabla con la sierra.' },
      { sentido: 'Grupo de montañas', frase: 'Fuimos de excursión a la sierra.' },
    ],
  },
  {
    palabra: 'ratón',
    significados: [
      { sentido: 'Animal pequeño', frase: 'El gato persigue al ratón.' },
      { sentido: 'Aparato del ordenador', frase: 'Mueve el ratón para jugar en el ordenador.' },
    ],
  },
  {
    palabra: 'banco',
    significados: [
      { sentido: 'Asiento para varias personas', frase: 'Nos sentamos en el banco del parque.' },
      { sentido: 'Lugar donde se guarda el dinero', frase: 'Mamá fue al banco a sacar dinero.' },
      { sentido: 'Grupo de peces', frase: 'Vimos un banco de peces en el mar.' },
    ],
  },
  {
    palabra: 'cola',
    significados: [
      { sentido: 'Rabo de un animal', frase: 'El perro mueve la cola.' },
      { sentido: 'Fila de personas que esperan', frase: 'Hicimos cola para entrar en el cine.' },
    ],
  },
  {
    palabra: 'pico',
    significados: [
      { sentido: 'Boca de las aves', frase: 'El pájaro lleva una ramita en el pico.' },
      { sentido: 'Punta de una montaña', frase: 'Subimos hasta el pico más alto.' },
    ],
  },
  {
    palabra: 'copa',
    significados: [
      { sentido: 'Vaso con pie', frase: 'Brindaron con una copa de zumo.' },
      { sentido: 'Parte de arriba de un árbol', frase: 'Un pájaro hizo su nido en la copa del árbol.' },
    ],
  },
]

// ——— Tema 3 · El sonido J (libreta y ficha «El sonido J») ———

/** Los ejemplos de la regla de la libreta. */
export const EJEMPLOS_J = { aou: ['jardín', 'trabajo', 'justo'], ei: ['lenguaje', 'mejilla', 'recogedor', 'página'] }

/** «Copia una palabra del texto para cada caso»: je, ji, ge, gi, ja, jo, ju. */
export const CADA_CASO = ['mujeres', 'rojiza', 'genio', 'magia', 'baraja', 'bajo', 'junto']

/** Palabras con j de la libreta y de las fichas. */
export const CON_J = [
  'jardín', 'trabajo', 'justo', 'lenguaje', 'mejilla', 'mujeres', 'rojiza', 'baraja', 'bajo', 'junto', 'jirafa', 'mensaje',
  'montaje', 'jersey', 'traje', 'tijeras', 'brebaje', 'cojín', 'tejido', 'jefa', 'jinete', 'lejía', 'jefe', 'oleaje', 'rejilla',
  'jilguero', 'arrojar', 'juntos', 'equipaje', 'lejano',
]

/** Palabras con g que suena J. */
export const CON_G = ['recogedor', 'página', 'genio', 'magia', 'rugido', 'general', 'gimnasio', 'gelatina', 'corrigió', 'alergia', 'protegido', 'coger']

/** «Completa y copia con g»: la palabra, qué sonido J se tapa (el 2.º en «jengibre») y la frase. */
export const FRASES_G: { frase: string; palabras: [string, number][] }[] = [
  { frase: 'A Gema le gusta la gelatina de fresa.', palabras: [['Gema', 0], ['gelatina', 0]] },
  { frase: 'La profesora corrigió los ejercicios en la pizarra.', palabras: [['corrigió', 0]] },
  { frase: 'Germán tiene alergia al jengibre.', palabras: [['Germán', 0], ['alergia', 0], ['jengibre', 1]] },
]

/** El aviso de la ficha: «Copia las palabras del aviso que contengan el sonido J». */
export const AVISO = ['Este lugar es un espacio natural protegido.', 'Prohibido arrojar desperdicios.', 'Prohibido coger flores.', '¡Juntos cuidamos la naturaleza!']

// ——— Tema 3 · Sonidos y letras ———

/** «Sustituye los símbolos por vocales» y el texto «En buena compañía». */
export const EN_BUENA_COMPANIA: { palabra: string; frase: string }[] = [
  { palabra: 'burro', frase: 'El ___ y la hormiga han ido al mirador.' },
  { palabra: 'hormiga', frase: 'El burro y la ___ han ido al mirador.' },
  { palabra: 'mirador', frase: 'El burro y la hormiga han ido al ___.' },
  { palabra: 'vistas', frase: 'Ella lleva unos prismáticos para disfrutar de las ___.' },
  { palabra: 'amigo', frase: 'Subida en el lomo de su ___, le va contando cada detalle que ve.' },
  { palabra: 'detalle', frase: 'Le va contando cada ___ que ve.' },
]

/** «Lee en voz alta y clasifica según el sonido que representa la letra c». */
export const PALABRAS_C = ['cielo', 'cansado', 'agridulce', 'cumbre', 'camino', 'cereza', 'saco', 'ciruela']

/** Palabras para contar letras y sonidos y ver por dónde empiezan y terminan. */
export const LETRAS_SONIDOS = ['guitarra', 'guepardo', 'hormiga', 'burro', 'detalle', 'queso', 'hielo', 'chocolate', 'calle', 'hoja', 'mirador', 'vistas', 'amigo', 'mapa', 'luna', 'pato', 'coro', 'cielo', 'saco', 'sol', 'árbol', 'flor', 'uva', 'oso', 'isla', 'España']

// ——— Tema 4 · Palabras colectivas ———

/** Las palabras colectivas de la libreta: en singular nombran un grupo. */
export const COLECTIVAS: { colectivo: string; grupo: string; uno: string; dibujo?: string }[] = [
  { colectivo: 'jauría', grupo: 'perros', uno: 'perro', dibujo: '🐕' },
  { colectivo: 'enjambre', grupo: 'abejas', uno: 'abeja', dibujo: '🐝' },
  { colectivo: 'banco', grupo: 'peces', uno: 'pez', dibujo: '🐟' },
  { colectivo: 'manada', grupo: 'elefantes', uno: 'elefante', dibujo: '🐘' },
  { colectivo: 'rebaño', grupo: 'ovejas', uno: 'oveja', dibujo: '🐑' },
  { colectivo: 'bandada', grupo: 'pájaros', uno: 'pájaro', dibujo: '🐦' },
  { colectivo: 'piara', grupo: 'cerdos', uno: 'cerdo', dibujo: '🐖' },
  { colectivo: 'dentadura', grupo: 'dientes', uno: 'diente' },
  { colectivo: 'banda', grupo: 'cantantes', uno: 'cantante' },
  { colectivo: 'gente', grupo: 'personas', uno: 'persona' },
  { colectivo: 'pandilla', grupo: 'niños y niñas', uno: 'niño' },
  { colectivo: 'orquesta', grupo: 'músicos', uno: 'músico', dibujo: '🎻' },
  { colectivo: 'archipiélago', grupo: 'islas', uno: 'isla', dibujo: '🏝️' },
  { colectivo: 'ramo', grupo: 'flores', uno: 'flor', dibujo: '💐' },
  { colectivo: 'sierra', grupo: 'montañas', uno: 'montaña', dibujo: '⛰️' },
]
/** Parejas que se parecen demasiado para ponerlas juntas como opciones. */
export const PARECIDAS = [
  ['banda', 'orquesta'],
  ['gente', 'pandilla'],
]

// ——— Tema 4 · El sonido R fuerte ———

/** «Clasifica las palabras que contengan el sonido R fuerte». */
export const CLASIFICA_R = ['roca', 'tierra', 'sonrisa', 'riachuelo', 'honrado', 'cachorro', 'reina', 'carruaje', 'remo', 'enroscar']

/** «Completa con rr o con r»: las palabras de las dos fichas. */
export const COMPLETA_R = [
  'hierro', 'sonrisa', 'risueño', 'alrededor', 'rosaleda', 'enrollada', 'herrero', 'romero', 'sierra', 'rosquilla', 'Enrique',
  'rodilla', 'roca', 'carretilla', 'puerro', 'ruleta', 'correr', 'remolacha', 'robot', 'cerrojo',
]

/** «Forma palabras»: re + mar, ta + rro, ra + dio… */
export const FORMA_R: [string, string][] = [
  ['re', 'mar'], ['re', 'loj'], ['re', 'no'], ['ta', 'rro'], ['ba', 'rro'], ['ca', 'rro'], ['ra', 'dio'], ['ra', 'tón'], ['ra', 'mo'],
]

/** «Cambia la letra destacada y forma palabras con el sonido R fuerte». */
export const CAMBIA_R: [string, string][] = [
  ['bollo', 'rollo'],
  ['bala', 'barra'],
  ['hielo', 'hierro'],
  ['gato', 'rato'],
  ['pelo', 'perro'],
  ['cama', 'rama'],
]

/** «¿Qué lleva puesto Israel?»: el texto y las palabras con R fuerte que faltan. */
export const ISRAEL: { frase: string; correcta: string; otras: string[] }[] = [
  { frase: 'Con este frío, ___ se ha puesto un abrigo.', correcta: 'Israel', otras: ['Pedro', 'Pablo'] },
  { frase: 'Se ha puesto un abrigo ___ de lana.', correcta: 'marrón', otras: ['gris', 'negro'] },
  { frase: 'Lleva un ___ de rayas azules.', correcta: 'gorro', otras: ['abrigo', 'jersey'] },
  { frase: 'Lleva un gorro de ___ azules.', correcta: 'rayas', otras: ['flores', 'estrellas'] },
  { frase: 'Lleva unas botas de color ___ muy llamativas.', correcta: 'rojo', otras: ['verde', 'amarillo'] },
]

// ——— Tema 4 · Monosílabas, bisílabas, trisílabas y polisílabas ———

export const PALABRAS_SILABAS = [
  'sol', 'mar', 'pan', 'flor', 'luz', 'pez', 'tren', 'sal', 'mes', 'rey',
  'roca', 'remo', 'reno', 'perro', 'rosa', 'jarra', 'torre', 'carro', 'ramo', 'hoja', 'carta', 'tierra', 'reloj', 'traje',
  'ratón', 'cachorro', 'sonrisa', 'herrero', 'mirador', 'hormiga', 'jirafa', 'camino', 'cereza', 'riachuelo', 'orquesta', 'enjambre', 'manada',
  'alrededor', 'carretilla', 'remolacha', 'dentadura', 'archipiélago', 'bicicleta', 'mariposa', 'rosaleda', 'gelatina', 'gimnasio', 'equipaje',
]
