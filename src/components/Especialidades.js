
import { useState } from "react";
import "./Especialidades.css";

// INFORMACIÓN DE LAS ESPECIALIDADES

const informacionEspecialidades = {
  cardiologia: {
    icono: "♥",
    descripcion:
      "Prevención, diagnóstico y tratamiento de enfermedades del corazón."
  },

  pediatria: {
    icono: "🧸",
    descripcion:
      "Atención médica integral para bebés, niños y adolescentes."
  },

  traumatologia: {
    icono: "🦴",
    descripcion:
      "Diagnóstico y tratamiento de lesiones en huesos, músculos y articulaciones."
  },

  dermatologia: {
    icono: "✋",
    descripcion:
      "Prevención y tratamiento de enfermedades de la piel, cabello y uñas."
  },

  maternidad: {
    icono: "🤰",
    descripcion:
      "Atención especializada durante el embarazo, parto y posparto."
  },

  neurologia: {
    icono: "🧠",
    descripcion:
      "Diagnóstico y tratamiento de enfermedades del sistema nervioso."
  },

  oftalmologia: {
    icono: "👁",
    descripcion:
      "Prevención y tratamiento de enfermedades relacionadas con la visión."
  },

  ginecologia: {
    icono: "♀",
    descripcion:
      "Atención integral de la salud ginecológica de la mujer."
  },

  "medicina interna": {
    icono: "✚",
    descripcion:
      "Prevención, diagnóstico y tratamiento de enfermedades en adultos."
  },

  "medicina general": {
    icono: "🩺",
    descripcion:
      "Evaluación médica general, prevención y orientación para el cuidado de la salud."
  },

  gastroenterologia: {
    icono: "✚",
    descripcion:
      "Diagnóstico y tratamiento de enfermedades del sistema digestivo."
  }
};

// NORMALIZAR TEXTO PARA BUSCAR SIN TILDES

function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function Especialidades({
  especialidades,
  onSeleccionarEspecialidad,
  onVolver
}) {

  const [busqueda, setBusqueda] = useState("");

  // FILTRAR ESPECIALIDADES

  const especialidadesFiltradas = especialidades.filter(
    (especialidad) =>
      especialidad !== "Todas" &&
      normalizar(especialidad).includes(
        normalizar(busqueda)
      )
  );

  const cantidad = especialidadesFiltradas.length;

  return (
    <main className="pagina-especialidades">

      {/* BOTÓN VOLVER */}

      <button
        type="button"
        className="btn-volver-inicio"
        onClick={onVolver}
      >
        ← Volver al inicio
      </button>

      {/* CABECERA */}

      <section className="cabecera-especialidades">

        <h1>Especialidades médicas</h1>

        <p>
          Encuentra la atención especializada
          que necesitas para cuidar de tu salud.
        </p>

      </section>

      {/* BUSCADOR */}

      <div className="buscador-especialidades">

        <label htmlFor="buscar-especialidad">
          ¿Qué especialidad estás buscando?
        </label>

        <div className="campo-busqueda-especialidad">

          <input
            id="buscar-especialidad"
            type="search"
            placeholder="Ejemplo: Cardiología"
            value={busqueda}
            onChange={(e) =>
              setBusqueda(e.target.value)
            }
          />

          {busqueda && (
            <button
              type="button"
              className="btn-limpiar-especialidad"
              onClick={() => setBusqueda("")}
            >
              Limpiar
            </button>
          )}

        </div>

      </div>

      {/* CANTIDAD DE RESULTADOS */}

      <p
        className="contador-especialidades"
        aria-live="polite"
      >
        {cantidad === 1
          ? "1 especialidad encontrada"
          : `${cantidad} especialidades encontradas`}
      </p>

      {/* LISTADO DE ESPECIALIDADES */}

      {cantidad > 0 ? (

        <section
          className="grid-especialidades"
          aria-label="Listado de especialidades médicas"
        >

          {especialidadesFiltradas.map(
            (especialidad) => {

              const informacion =
                informacionEspecialidades[
                  normalizar(especialidad)
                ] || {
                  icono: "✚",
                  descripcion:
                    "Consulta la atención médica especializada y los horarios disponibles."
                };

              return (

                <article
                  key={especialidad}
                  className="tarjeta-especialidad"
                >

                  <div
                    className="icono-especialidad"
                    aria-hidden="true"
                  >
                    {informacion.icono}
                  </div>

                  <h2>{especialidad}</h2>

                  <p>{informacion.descripcion}</p>

                  <button
                    type="button"
                    className="btn-ver-medicos"
                    aria-label={
                      `Ver médicos de ${especialidad}`
                    }
                    onClick={() =>
                      onSeleccionarEspecialidad(
                        especialidad
                      )
                    }
                  >
                    Ver médicos →
                  </button>

                </article>

              );
            }
          )}

        </section>

      ) : (

        <div
          className="sin-especialidades"
          role="status"
        >

          <div
            className="icono-sin-resultados"
            aria-hidden="true"
          >
            ⌕
          </div>

          <h3>No encontramos especialidades</h3>

          <p>
            No encontramos resultados para
            "{busqueda}".
          </p>

          <p>
            Intenta buscar con otro nombre
            o consulta todas nuestras especialidades.
          </p>

          <button
            type="button"
            className="btn-ver-medicos"
            onClick={() => setBusqueda("")}
          >
            Ver todas las especialidades
          </button>

        </div>

      )}

    </main>
  );
}

export default Especialidades;
