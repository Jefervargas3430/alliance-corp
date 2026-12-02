/**
 * Eventos y actividades.
 *
 * Un evento con `archivado: true` aparece bajo "Archivo"; el resto, en la
 * agenda de próximas actividades.
 */

export type Evento = {
  slug: string;
  titulo: string;
  bajada: string;
  /** Mismo subtítulo partido en las líneas con que se muestra en la portada del evento. */
  subtituloHero: string[];
  /**
   * Texto grande de la tarjeta: el rango de días ("03—04") si se conoce,
   * o la abreviatura del mes ("NOV") si solo se sabe el mes.
   */
  dias: string;
  /** Línea pequeña bajo `dias`, p. ej. "SEPTIEMBRE 2026" o "2025". */
  mesAnio: string;
  /** Año del evento; agrupa el archivo ("Archivo 2026", "Archivo 2025"). */
  anio: number;
  /** Opcional: si no se conoce, no se muestra. */
  horario?: string;
  /** Opcional: si no se conoce, no se muestra. */
  modalidad?: string;
  /** Tipo de actividad, en mayúsculas, para la portada del evento. */
  tipo: string;
  etiqueta: string;
  archivado: boolean;
  /** Slugs de las áreas en cuya página se muestra como "conversación relacionada". */
  areasRelacionadas: string[];
  imagen: string;
  imagenAlt: string;
  /** Encabezado de la sección "acerca de". */
  encabezado: string;
  /** Párrafos de la sección "acerca de". */
  descripcion: string[];
  temas: string[];
  /** Nota al cierre del cuerpo del artículo. */
  notaArchivo: string;
  /** Filas de la ficha lateral. */
  ficha: { termino: string; definicion: string[] }[];
  notaFicha: string;
};

const notaFichaGeneral =
  "La información sobre certificación y acceso a recursos debe consultarse con la organización.";

/** Ordenados del más reciente al más antiguo. */
export const eventos: Evento[] = [
  {
    slug: "nuevas-perspectivas-mercado-de-capitales-2026",
    titulo: "Nuevas Perspectivas del Mercado de Capitales",
    bajada: "Derecho financiero en la Semana Mundial del Inversionista 2026",
    subtituloHero: ["Derecho financiero en la", "Semana Mundial del Inversionista 2026"],
    dias: "OCT",
    mesAnio: "OCTUBRE 2026",
    anio: 2026,
    modalidad: "Dos jornadas",
    tipo: "CONFERENCIA ACADÉMICA",
    etiqueta: "CONFERENCIA ACADÉMICA · ARCHIVO",
    archivado: true,
    areasRelacionadas: ["financiamiento"],
    imagen: "/images/financiamiento.jpg",
    imagenAlt: "Collage editorial de financiamiento y mercados de capitales",
    encabezado: "El inversionista en el centro del mercado.",
    descripcion: [
      "Conferencia académica de dos jornadas desarrollada en el marco de la Semana Mundial del Inversionista 2026.",
      "Se profundizó en el estudio del derecho financiero desde las tendencias regulatorias, las estructuras del financiamiento y la protección del inversionista.",
    ],
    temas: [
      "Derecho financiero",
      "Tendencias regulatorias",
      "Estructuras de financiamiento",
      "Protección del inversionista",
    ],
    notaArchivo:
      "Esta ficha recoge la conferencia realizada en octubre de 2026. Para consultar sobre certificación, grabaciones o materiales académicos, contacta al equipo organizador.",
    ficha: [
      { termino: "Organiza", definicion: ["Alliance Corp UPC"] },
      { termino: "Fecha", definicion: ["Octubre de 2026"] },
      { termino: "Duración", definicion: ["Dos jornadas"] },
      { termino: "Marco", definicion: ["Semana Mundial del Inversionista 2026"] },
    ],
    notaFicha: notaFichaGeneral,
  },
  {
    slug: "perspectivas-legales-2026",
    titulo: "Perspectivas Legales",
    bajada: "La práctica jurídica en estudios de abogados y empresas",
    subtituloHero: ["La práctica jurídica en", "estudios de abogados y empresas"],
    dias: "OCT",
    mesAnio: "OCTUBRE 2026",
    anio: 2026,
    tipo: "ENCUENTRO ACADÉMICO",
    etiqueta: "ENCUENTRO ACADÉMICO · ARCHIVO",
    archivado: true,
    areasRelacionadas: ["sociedades", "tecnologia", "compliance"],
    imagen: "/images/sociedades.jpg",
    imagenAlt: "Collage editorial de sociedades y gobierno corporativo",
    encabezado: "Del aula a las distintas formas de ejercer.",
    descripcion: [
      "Encuentro académico que acercó a los estudiantes a las distintas áreas del ejercicio profesional, contrastando la práctica jurídica en estudios de abogados y empresas.",
      "Abordó especialidades como M&A, propiedad intelectual, banca, fintech, compliance y seguros, mediante experiencias de profesionales del sector.",
    ],
    temas: ["M&A", "Propiedad intelectual", "Banca", "Fintech", "Compliance", "Seguros"],
    notaArchivo:
      "Esta ficha recoge el encuentro realizado en octubre de 2026. Para consultar sobre certificación, grabaciones o materiales académicos, contacta al equipo organizador.",
    ficha: [
      { termino: "Organiza", definicion: ["Alliance Corp UPC"] },
      { termino: "Fecha", definicion: ["Octubre de 2026"] },
      { termino: "Formato", definicion: ["Experiencias de profesionales", "de estudios y empresas"] },
    ],
    notaFicha: notaFichaGeneral,
  },
  {
    slug: "legal-trends-2026",
    titulo: "Legal Trends 2026",
    bajada: "Mercado de Capitales, Compliance e Inteligencia Artificial",
    subtituloHero: ["Mercado de Capitales,", "Compliance e Inteligencia Artificial"],
    dias: "03—04",
    mesAnio: "SEPTIEMBRE 2026",
    anio: 2026,
    horario: "4:00 p. m. — 7:00 p. m.",
    modalidad: "Modalidad virtual",
    tipo: "SEMINARIO ACADÉMICO",
    etiqueta: "SEMINARIO ACADÉMICO · ARCHIVO",
    archivado: true,
    areasRelacionadas: ["financiamiento", "tecnologia", "compliance"],
    imagen: "/images/ciudad.jpg",
    imagenAlt: "Collage de la ciudad en coral y amarillo",
    encabezado: "Las tendencias que conectan al derecho y la empresa.",
    descripcion: [
      "Seminario de actualización jurídica dedicado a las nuevas tendencias regulatorias del mercado de capitales y al compliance en inteligencia artificial.",
      "Se analizaron las modificaciones normativas de la SMV, las ofertas públicas de adquisición y los desafíos legales de la IA, con especialistas invitados en mercado de capitales, finanzas corporativas, compliance, inteligencia artificial y protección de datos.",
    ],
    temas: [
      "Mercado de capitales",
      "Modificaciones normativas de la SMV",
      "Ofertas públicas de adquisición",
      "Compliance",
      "Inteligencia artificial",
      "Protección de datos",
    ],
    notaArchivo:
      "Esta ficha recoge el seminario realizado el jueves 3 y viernes 4 de septiembre de 2026. Para consultar sobre certificación, grabaciones o materiales académicos, contacta al equipo organizador.",
    ficha: [
      { termino: "Organiza", definicion: ["Alliance Corp UPC"] },
      { termino: "Fechas", definicion: ["3 y 4 de septiembre de 2026"] },
      { termino: "Horario", definicion: ["4:00 p. m. — 7:00 p. m.", "Hora de Perú"] },
      { termino: "Modalidad", definicion: ["Virtual"] },
    ],
    notaFicha: notaFichaGeneral,
  },
  {
    slug: "taller-estructuras-societarias-2026",
    titulo: "Taller Intensivo de Estructuras Societarias",
    bajada: "La constitución de sociedades anónimas y el uso estratégico de las estructuras societarias en el Perú",
    subtituloHero: ["Sociedades anónimas y", "estructuras societarias en el Perú"],
    dias: "ABR",
    mesAnio: "ABRIL 2026",
    anio: 2026,
    tipo: "TALLER INTENSIVO",
    etiqueta: "TALLER INTENSIVO · ARCHIVO",
    archivado: true,
    areasRelacionadas: ["sociedades"],
    imagen: "/images/sociedades.jpg",
    imagenAlt: "Collage editorial de sociedades y gobierno corporativo",
    encabezado: "Organizar la empresa con las herramientas del derecho.",
    descripcion: [
      "Programa de formación práctica enfocado en la constitución de sociedades anónimas y el uso estratégico de las distintas estructuras societarias en el Perú.",
      "Contó con especialistas en derecho corporativo y buscó fortalecer las competencias jurídicas aplicadas a la organización empresarial.",
    ],
    temas: [
      "Sociedades anónimas",
      "Constitución de sociedades",
      "Estructuras societarias",
      "Organización empresarial",
    ],
    notaArchivo:
      "Esta ficha recoge el taller realizado en abril de 2026. Para consultar sobre certificación o materiales académicos, contacta al equipo organizador.",
    ficha: [
      { termino: "Organiza", definicion: ["Alliance Corp UPC"] },
      { termino: "Fecha", definicion: ["Abril de 2026"] },
      { termino: "Formato", definicion: ["Formación práctica", "con especialistas en derecho corporativo"] },
    ],
    notaFicha: notaFichaGeneral,
  },
  {
    slug: "corporate-master-classes-2026-i",
    titulo: "Corporate Master Classes 2026-I",
    bajada: "Inside Corporate Law: De la Teoría al Mundo Real",
    subtituloHero: ["Inside Corporate Law:", "De la Teoría al Mundo Real"],
    dias: "MAR",
    mesAnio: "MARZO 2026",
    anio: 2026,
    modalidad: "Cuatro sesiones",
    tipo: "CICLO DE CLASES MAESTRAS",
    etiqueta: "CICLO DE CLASES MAESTRAS · ARCHIVO",
    archivado: true,
    areasRelacionadas: ["sociedades", "financiamiento"],
    imagen: "/images/competencia.jpg",
    imagenAlt: "Collage editorial de competencia y consumidores",
    encabezado: "El derecho corporativo, contado desde la práctica.",
    descripcion: [
      "Ciclo de cuatro sesiones académicas bajo el lema Inside Corporate Law: De la Teoría al Mundo Real, con la participación de especialistas del sector jurídico y de la SMV.",
      "Se abordaron cuestiones prácticas del derecho corporativo, incluyendo conflictos societarios y mecanismos de solución de controversias.",
    ],
    temas: [
      "Derecho corporativo",
      "Conflictos societarios",
      "Solución de controversias",
      "SMV",
    ],
    notaArchivo:
      "Esta ficha recoge el ciclo realizado en marzo de 2026. Para consultar sobre certificación, grabaciones o materiales académicos, contacta al equipo organizador.",
    ficha: [
      { termino: "Organiza", definicion: ["Alliance Corp UPC"] },
      { termino: "Fecha", definicion: ["Marzo de 2026"] },
      { termino: "Formato", definicion: ["Cuatro sesiones académicas"] },
      { termino: "Participan", definicion: ["Especialistas del sector jurídico", "y de la SMV"] },
    ],
    notaFicha: notaFichaGeneral,
  },
  {
    slug: "simaci-2025",
    titulo: "SIMACI",
    bajada: "Simulación de audiencia en derecho societario. Alliance Corp ganó como parte demandante.",
    subtituloHero: ["Simulación de audiencia", "en derecho societario"],
    dias: "NOV",
    mesAnio: "NOVIEMBRE 2025",
    anio: 2025,
    tipo: "SIMULACIÓN DE AUDIENCIA · PARTICIPACIÓN",
    etiqueta: "SIMULACIÓN DE AUDIENCIA · GANADORES",
    archivado: true,
    areasRelacionadas: ["sociedades"],
    imagen: "/images/ciudad.jpg",
    imagenAlt: "Collage de la ciudad en coral y amarillo",
    encabezado: "Del derecho societario a la sala de audiencia.",
    descripcion: [
      "Actividad de litigación simulada organizada por Corpus Iuris, en la que Alliance Corp participó y ganó como parte demandante.",
      "Permitió trasladar los conocimientos del derecho societario a un escenario práctico, fortaleciendo las habilidades de argumentación jurídica y litigación oral en el campo de la defensa societaria.",
    ],
    temas: [
      "Derecho societario",
      "Litigación oral",
      "Argumentación jurídica",
      "Defensa societaria",
    ],
    notaArchivo:
      "Alliance Corp participó en esta actividad como equipo invitado; la organización estuvo a cargo de Corpus Iuris.",
    ficha: [
      { termino: "Organiza", definicion: ["Corpus Iuris"] },
      { termino: "Fecha", definicion: ["Noviembre de 2025"] },
      { termino: "Participación", definicion: ["Alliance Corp, como parte demandante"] },
      { termino: "Resultado", definicion: ["Ganadores"] },
    ],
    notaFicha: "Para consultas sobre la actividad, contacta a la organización.",
  },
  {
    slug: "seminario-derecho-corporativo-smv-2025",
    titulo: "I Seminario de Derecho Corporativo y Estudio del Rol de la SMV",
    bajada: "Regulación, supervisión y transparencia del mercado de valores peruano",
    subtituloHero: ["Regulación, supervisión y transparencia", "del mercado de valores peruano"],
    dias: "NOV",
    mesAnio: "NOVIEMBRE 2025",
    anio: 2025,
    tipo: "SEMINARIO ACADÉMICO",
    etiqueta: "SEMINARIO ACADÉMICO · ARCHIVO",
    archivado: true,
    areasRelacionadas: ["sociedades", "financiamiento"],
    imagen: "/images/financiamiento.jpg",
    imagenAlt: "Collage editorial de financiamiento y mercados de capitales",
    encabezado: "El primer seminario de Alliance Corp.",
    descripcion: [
      "Encuentro académico orientado al estudio del derecho corporativo y al análisis de las funciones de la Superintendencia del Mercado de Valores (SMV), con especial atención a la regulación, supervisión y transparencia del mercado de valores peruano.",
      "También se estudiaron cuestiones vinculadas al buen gobierno corporativo.",
    ],
    temas: [
      "Derecho corporativo",
      "Superintendencia del Mercado de Valores",
      "Mercado de valores",
      "Buen gobierno corporativo",
    ],
    notaArchivo:
      "Esta ficha recoge el seminario realizado en noviembre de 2025. Para consultar sobre certificación o materiales académicos, contacta al equipo organizador.",
    ficha: [
      { termino: "Organiza", definicion: ["Alliance Corp UPC"] },
      { termino: "Fecha", definicion: ["Noviembre de 2025"] },
      { termino: "Edición", definicion: ["Primera"] },
    ],
    notaFicha: notaFichaGeneral,
  },
];

export function buscarEvento(slug: string): Evento | undefined {
  return eventos.find((evento) => evento.slug === slug);
}

export const eventosArchivados = eventos.filter((evento) => evento.archivado);

/** Eventos que deben aparecer en la página de un área. */
export function eventosDelArea(areaSlug: string): Evento[] {
  return eventos.filter((evento) => evento.areasRelacionadas.includes(areaSlug));
}
export const eventosProximos = eventos.filter((evento) => !evento.archivado);

/** Años con eventos archivados, del más reciente al más antiguo. */
export const aniosArchivo = [...new Set(eventosArchivados.map((e) => e.anio))].sort((a, b) => b - a);
