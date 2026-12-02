import type { Metadata } from "next";
import Link from "next/link";
import { recurso } from "@/lib/rutas";
import { IntroPagina, TituloSeccion } from "@/components/tarjetas";
import { areasOrganizacion, coordinadores, directorioGeneral, periodo } from "@/data/equipo";

export const metadata: Metadata = {
  title: "Equipo y autores",
  description:
    "Estudiantes de la UPC interesados en investigar, escribir y conversar sobre derecho, empresa y mercados.",
};

export default function Equipo() {
  return (
    <>
      <IntroPagina
        migas={[{ href: "/", texto: "Inicio" }, { texto: "Equipo y autores" }]}
        antetitulo="Equipo y autores"
        titulo="Una comunidad que se construye compartiendo."
        bajada="Estudiantes de la UPC interesados en investigar, escribir y conversar sobre derecho, empresa y mercados."
      />

      <section className="container section about-grid">
        <img
          className="team-image"
          src={recurso("/images/sociedades.jpg")}
          alt="Collage de personas conectadas con una organización"
        />
        <div className="prose">
          <span className="eyebrow">PARTICIPA EN EL PROYECTO</span>
          <h2>
            Distintas perspectivas.
            <br />
            Una pregunta común.
          </h2>
          <p>
            El proyecto conecta la investigación y la redacción con la discusión, la revisión y la
            difusión de ideas.
          </p>
          <p>
            Más abajo encontrarás al equipo del período {periodo}, organizado en un directorio
            general y cinco áreas de trabajo. Cada publicación identificará su autoría.
          </p>
          <h3>Colaboradores</h3>
          <p>
            Las propuestas de colaboración académica pueden incluir lecturas comentadas,
            entrevistas y sesiones de discusión sobre preguntas concretas.
          </p>
          <Link className="button" href="/colabora/">
            Cómo contribuir <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="container section" id="organizacion">
        <TituloSeccion antetitulo={`ORGANIZACIÓN · PERÍODO ${periodo}`} titulo="Quiénes hacen Alliance Corp" />

        <div className="org-board">
          <span className="eyebrow">DIRECTORIO GENERAL</span>
          <ul>
            {directorioGeneral.map((nombre) => (
              <li key={nombre}>{nombre}</li>
            ))}
          </ul>
        </div>

        <div className="org-grid">
          {areasOrganizacion.map((area, i) => (
            <article key={area.nombre}>
              <span className="eyebrow">{String(i + 1).padStart(2, "0")} · ÁREA</span>
              <h3>{area.nombre}</h3>
              <p className="org-director">
                <span>{area.director.cargo}</span>
                {area.director.nombre}
              </p>
              <span className="org-label">Comisionados</span>
              <ul>
                {area.comisionados.map((nombre) => (
                  <li key={nombre}>{nombre}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="org-board org-coordinators">
          <span className="eyebrow">EQUIPO DE COORDINADORES</span>
          <ul>
            {coordinadores.map((nombre) => (
              <li key={nombre}>{nombre}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
