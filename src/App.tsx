import { useEffect, useState, type ComponentType } from 'react'
import { ContextoAvance, useProgreso, type Progreso } from './lib/progreso'
import type { PropsParada } from './componentes/Parada'
import { Musica } from './componentes/Musica'
import { Examen } from './componentes/Prueba'
import { ContextoTema, type Tema } from './componentes/tema'
import { TEMA1, TEMA2, TEMA3 } from './contenido/temas'
import Signo from './paradas/tema3/Signo'
import Propiedades from './paradas/tema3/Propiedades'
import Negativos from './paradas/tema3/Negativos'
import Cientifica from './paradas/tema3/Cientifica'
import Raices from './paradas/tema3/Raices'
import Combinadas3 from './paradas/tema3/Combinadas'
import Global1, { avanceGlobal1 } from './repaso/Global'
import Fracciones from './paradas/tema2/Fracciones'
import Comparar from './paradas/tema2/Comparar'
import Operaciones from './paradas/tema2/Operaciones'
import Combinadas2 from './paradas/tema2/Combinadas'
import Decimales from './paradas/tema2/Decimales'
import Aproximar from './paradas/tema2/Aproximar'
import { ALUMNOS, CURSOS, cursosDe } from './contenido/catalogo'
import { Cursos, Inicio, Lecciones, Logo, Materias } from './Menus'
import Mapa, { avanceTema } from './Mapa'
import Reglas from './paradas/Reglas'
import Descomposicion from './paradas/descomposicion/Descomposicion'
import { Mcd, Mcm } from './paradas/McdMcm'
import Enteros from './paradas/Enteros'
import Sumas from './paradas/Sumas'
import Productos from './paradas/Productos'
import Combinadas from './paradas/Combinadas'
import Paisaxes, { avancePaisaxes } from './primaria/paisaxes/Unidade'
import Unite1, { avanceUnite1 } from './idiomas/frances/Unite'
import Galego1, { avanceGalego1 } from './idiomas/galego/Unidade'
import Galego2, { avanceGalego2 } from './idiomas/galego/global1/Global'
import Lengua2, { avanceLengua2 } from './lengua/global1/Global'
import Module1, { avanceModule1 } from './idiomas/ingles/Module1'
import Module2, { avanceModule2 } from './idiomas/ingles/module2/Module2'
import Historia1, { avanceHistoria1 } from './historia/parcial1/Unidade'
import Historia2, { avanceHistoria2 } from './historia/tema2/Unidade'
import Lengua1, { avanceLengua1 } from './lengua/examen1/Unidade'
import FQ1, { avanceFQ1 } from './ciencias/fq1/Unidade'
import FQ2, { avanceFQ2 } from './ciencias/fq2/Global'
import Ingles3, { avanceIngles3 } from './primaria/ingles/Unidade'
import Musica1, { avanceMusica1 } from './musica/parcial1/Unidade'
import Planeta, { avancePlaneta } from './primaria/natureza/Unidade'
import Iguales, { avanceIguales } from './primaria/lengua/Unidade'
import Mano, { avanceMano } from './primaria/lengua/mano/Unidade'
import Restas, { avanceRestas } from './primaria/matematicas/restas/Unidade'
import Electricidad, { avanceElectricidad } from './tecnologia/electricidad/Unidade'
import Tecno2, { avanceTecno2 } from './tecnologia/global1/Global'
import Comemos, { avanceComemos } from './primaria/lingua/Unidade'
import Unite2, { avanceUnite2 } from './idiomas/frances/unite2/Unite2'

// Paradas del Tema 1 de Matemáticas de 2º.
const PARADAS: Record<string, ComponentType<PropsParada>> = {
  reglas: Reglas,
  descomposicion: Descomposicion,
  mcd: Mcd,
  mcm: Mcm,
  enteros: Enteros,
  sumas: Sumas,
  productos: Productos,
  combinadas: Combinadas,
}

// Temas de Matemáticas con paradas (Entender, Probar, Desmenuzar, Practicar y Prueba), por id de lección.
const TEMAS: Record<string, { tema: Tema; paradas: Record<string, ComponentType<PropsParada>> }> = {
  tema1: { tema: TEMA1, paradas: PARADAS },
  tema2: {
    tema: TEMA2,
    paradas: { fracciones: Fracciones, comparar: Comparar, operaciones: Operaciones, combinadas: Combinadas2, decimales: Decimales, aproximar: Aproximar },
  },
  tema3: {
    tema: TEMA3,
    paradas: { signo: Signo, propiedades: Propiedades, negativos: Negativos, cientifica: Cientifica, raices: Raices, combinadas: Combinadas3 },
  },
}

const UNIDADES: Record<string, { Compoñente: ComponentType<{ parada?: string; modo?: string; progreso: Progreso }>; avance: (p: Progreso) => string }> = {
  paisaxes: { Compoñente: Paisaxes, avance: avancePaisaxes },
  unite1: { Compoñente: Unite1, avance: avanceUnite1 },
  proba1: { Compoñente: Galego1, avance: avanceGalego1 },
  galego2: { Compoñente: Galego2, avance: avanceGalego2 },
  module1: { Compoñente: Module1, avance: avanceModule1 },
  module2: { Compoñente: Module2, avance: avanceModule2 },
  parcial1: { Compoñente: Historia1, avance: avanceHistoria1 },
  historia2: { Compoñente: Historia2, avance: avanceHistoria2 },
  lengua1: { Compoñente: Lengua1, avance: avanceLengua1 },
  lengua2: { Compoñente: Lengua2, avance: avanceLengua2 },
  fq1: { Compoñente: FQ1, avance: avanceFQ1 },
  fq2: { Compoñente: FQ2, avance: avanceFQ2 },
  ingles3: { Compoñente: Ingles3, avance: avanceIngles3 },
  musica1: { Compoñente: Musica1, avance: avanceMusica1 },
  planeta: { Compoñente: Planeta, avance: avancePlaneta },
  iguales: { Compoñente: Iguales, avance: avanceIguales },
  mano: { Compoñente: Mano, avance: avanceMano },
  restas: { Compoñente: Restas, avance: avanceRestas },
  electricidad: { Compoñente: Electricidad, avance: avanceElectricidad },
  tecno2: { Compoñente: Tecno2, avance: avanceTecno2 },
  comemos: { Compoñente: Comemos, avance: avanceComemos },
  unite2: { Compoñente: Unite2, avance: avanceUnite2 },
  global1: { Compoñente: Global1, avance: avanceGlobal1 },
}

/** El último alumno elegido en la pantalla de inicio, recordado en este dispositivo. */
function useAlumnoElixido(idCurso: string): string | null {
  const [elixido, setElixido] = useState<string | null>(() => {
    try {
      return localStorage.getItem('eon.alumno')
    } catch {
      return null
    }
  })
  if (ALUMNOS.some((a) => a.id === idCurso) && idCurso !== elixido) {
    setElixido(idCurso)
    try {
      localStorage.setItem('eon.alumno', idCurso)
    } catch {
      // Sin almacenamiento: vale para esta visita.
    }
  }
  return ALUMNOS.some((a) => a.id === idCurso) ? idCurso : elixido
}

// Navegación por la parte de la dirección tras «#»: #/2eso/matematicas/tema1/mcd/probar
function useRuta(): string[] {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const alCambiar = () => {
      setHash(location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])
  return hash.replace(/^#\/?/, '').split('/')
}

export default function App() {
  const [idCurso, idMateria, idLeccion, idParada, modo] = useRuta()
  const elixido = useAlumnoElixido(idCurso)

  // La dirección empieza por el curso (#/2eso/...) o, en la lista de cursos, por el alumno (#/olivia).
  const curso = CURSOS.find((c) => c.id === idCurso && c.materias.length)
  // Dentro de un curso compartido (Mateo y Pablo), el alumno es el último que se eligió en la pantalla de inicio.
  const alumno =
    ALUMNOS.find((a) => a.id === idCurso) ??
    (curso && (ALUMNOS.find((a) => a.id === elixido && cursosDe(a) === curso.alumno) ?? ALUMNOS.find((a) => a.id === curso.alumno)))
  const avanceTotal = useProgreso(alumno?.progreso)
  const { progreso, apuntar } = avanceTotal
  const materia = curso?.materias.find((m) => m.id === idMateria && m.lecciones.length)
  const leccion = materia?.lecciones.find((l) => l.id === idLeccion)
  // Las unidades con juegos (las de Olivia y la de Francés) llevan su propio mapa y sus paradas; el Tema 1 de
  // Matemáticas usa las de abajo.
  const Unidade = leccion ? UNIDADES[leccion.id] : undefined
  const tema = leccion ? TEMAS[leccion.id] : undefined
  const Parada = tema?.paradas[idParada]

  const migas = [
    alumno && { texto: alumno.nombre, href: `#/${alumno.id}` },
    curso && { texto: curso.nombre, href: `#/${curso.id}` },
    curso && materia && { texto: materia.nombre, href: `#/${curso.id}/${materia.id}` },
    curso && materia && leccion && { texto: leccion.titulo.split(' · ')[0], href: `#/${curso.id}/${materia.id}/${leccion.id}` },
  ].filter((m) => !!m)

  function avance(idLeccion: string): string {
    if (UNIDADES[idLeccion]) return UNIDADES[idLeccion].avance(progreso)
    if (TEMAS[idLeccion]) return avanceTema(TEMAS[idLeccion].tema, progreso)
    return ''
  }

  return (
    <ContextoAvance.Provider value={avanceTotal}>
    <div className="mx-auto max-w-4xl px-4 pb-10">
      {alumno && (
        <header className="flex flex-wrap items-center gap-x-3 gap-y-1 py-4">
          <a href="#/" className="flex items-center gap-2 text-2xl font-black text-white">
            <Logo />
            Eón
          </a>
          <nav className="flex flex-wrap items-center gap-1 text-sm font-semibold text-indigo-200" aria-label="Dónde estás">
            {migas.map((m) => (
              <span key={m.href} className="flex items-center gap-1">
                <span className="text-indigo-400">›</span>
                <a href={m.href} className="rounded-lg px-2 py-1 hover:bg-white/10 hover:text-white">
                  {m.texto}
                </a>
              </span>
            ))}
          </nav>
          <Musica alumno={alumno.id} />
        </header>
      )}

      <main>
        {Unidade ? (
          <Unidade.Compoñente parada={idParada} modo={modo} progreso={progreso} />
        ) : tema ? (
          <ContextoTema.Provider value={tema.tema}>
            {Parada ? (
              <div className="tablero">
                <Parada key={idParada} modo={modo} progreso={progreso} apuntar={apuntar} />
              </div>
            ) : idParada === 'examen' ? (
              <div className="tablero">
                <Examen />
              </div>
            ) : (
              <Mapa progreso={progreso} />
            )}
          </ContextoTema.Provider>
        ) : materia && curso ? (
          <Lecciones curso={curso} materia={materia} avance={avance} />
        ) : curso ? (
          <Materias curso={curso} alumno={alumno} />
        ) : alumno ? (
          <Cursos alumno={alumno} />
        ) : (
          <Inicio />
        )}
      </main>
    </div>
    </ContextoAvance.Provider>
  )
}
