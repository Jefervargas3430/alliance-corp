/**
 * Alianzas institucionales de Alliance Corp.
 *
 * Para añadir una alianza nueva, agrega una entrada a esta lista: aparece
 * sola en la página Nosotros.
 */

export type Alianza = {
  nombre: string;
  /** Frase corta que describe qué es la institución. */
  tipo: string;
  descripcion: string;
};

export const alianzas: Alianza[] = [
  {
    nombre: "Editorial de Economía y Finanzas",
    tipo: "Editorial técnico-legal · Más de 55 años",
    descripcion:
      "Empresa editora peruana con más de 55 años de trayectoria, especializada en la preparación, edición y comercialización de manuales técnico-legales con actualización permanente en materias como tributación, derecho laboral, societario, aduanas, protección del mercado y propiedad intelectual.",
  },
  {
    nombre: "Juztina",
    tipo: "Tecnología legal · Inteligencia artificial",
    descripcion:
      "Plataforma peruana de tecnología legal que utiliza inteligencia artificial para asistir a abogados y estudiantes en la investigación de expedientes, normas y jurisprudencia.",
  },
];
