
import { memo, useState, useRef } from "react";
import "./CardDoctor.css";

// INFORMACIÓN REFERENCIAL POR ESPECIALIDAD

const perfilesMedicos = {
  "Cardiología": {
    descripcion:
      "Especialista en la prevención, diagnóstico y tratamiento de enfermedades cardiovasculares.",
    areas: [
      "Evaluación cardiovascular",
      "Hipertensión arterial",
      "Prevención de enfermedades cardíacas"
    ]
  },

  "Pediatría": {
    descripcion:
      "Especialista en el cuidado integral de la salud de bebés, niños y adolescentes.",
    areas: [
      "Control de crecimiento y desarrollo",
      "Evaluación pediátrica",
      "Prevención de enfermedades infantiles"
    ]
  },

  "Maternidad": {
    descripcion:
      "Profesional especializado en el cuidado de la madre durante el embarazo, parto y posparto.",
    areas: [
      "Control prenatal",
      "Seguimiento del embarazo",
      "Orientación y cuidado materno"
    ]
  },

  "Dermatología": {
    descripcion:
      "Especialista en el diagnóstico, prevención y tratamiento de enfermedades de la piel, cabello y uñas.",
    areas: [
      "Evaluación dermatológica",
      "Tratamiento del acné",
      "Cuidado de la piel"
    ]
  },

  "Traumatología": {
    descripcion:
      "Especialista en el diagnóstico y tratamiento de lesiones del sistema musculoesquelético.",
    areas: [
      "Lesiones deportivas",
      "Evaluación de articulaciones",
      "Lesiones óseas y musculares"
    ]
  }
};

function CardDoctor({ doc, citaActual, alElegirHora }) {

  const [mostrarPerfil, setMostrarPerfil] = useState(false);
  const [mostrarHorarios, setMostrarHorarios] = useState(false);

  const modalRef = useRef(null);
  const botonPerfilRef = useRef(null);
  const botonAgendarRef = useRef(null);

  // FOTOGRAFÍAS REFERENCIALES

  const esDoctora = doc.nombre.startsWith("Dra.");

  const numeroFoto =
    Math.floor((doc.id - 1) / 2) % 2 + 1;

  // RUTAS COMPATIBLES CON GITHUB PAGES

  const foto = esDoctora
    ? `${process.env.PUBLIC_URL}/img/doctora${numeroFoto}.png`
    : `${process.env.PUBLIC_URL}/img/doctor${numeroFoto}.png`;

  // INFORMACIÓN PROFESIONAL REFERENCIAL

  const experiencia =
    doc.experiencia ?? (8 + doc.id % 10);

  const perfil = perfilesMedicos[doc.especialidad] || {
    descripcion:
      "Profesional dedicado a brindar atención médica especializada y personalizada.",
    areas: [
      "Evaluación médica",
      "Prevención de enfermedades",
      "Seguimiento del paciente"
    ]
  };

  // ABRIR PERFIL

  function abrirPerfil() {
    modalRef.current.showModal();
    setMostrarPerfil(true);
  }

  // CERRAR PERFIL

  function cerrarPerfil() {
    modalRef.current.close();
    setMostrarPerfil(false);
    botonPerfilRef.current?.focus();
  }

  // AGENDAR DESDE EL PERFIL

  function agendarDesdePerfil() {
    cerrarPerfil();
    setMostrarHorarios(true);
    botonAgendarRef.current?.focus();
  }

  return (
    <article className="card-doc">

      {/* INFORMACIÓN PRINCIPAL */}

      <div className="card-doc-top">

        <div className="foto-doctor">
          <img
            src={foto}
            alt="Fotografía referencial del médico"
            loading="lazy"
          />
        </div>

        <div className="datos-doctor">

          <h3 className="nombre-doc">
            {doc.nombre}
          </h3>

          <span className="tag-esp">
            {doc.especialidad}
          </span>

          <p className="info-doc">
            CMP: {doc.cmp}
          </p>

          <p className="info-doc">
            {doc.sede}
          </p>

          <p className="experiencia-doctor">
            {experiencia} años de experiencia
          </p>

          <span
            className={
              doc.validacionWeb
                ? "estado-seguro ok"
                : "estado-seguro presencial"
            }
          >
            {doc.validacionWeb
              ? "Seguro online"
              : "Admisión"}
          </span>

        </div>

      </div>

      {/* BOTONES PRINCIPALES */}

      <div className="acciones-doctor">

        <button
          ref={botonPerfilRef}
          type="button"
          className="btn-perfil-doctor"
          aria-haspopup="dialog"
          aria-expanded={mostrarPerfil}
          onClick={abrirPerfil}
        >
          Ver perfil
        </button>

        <button
          ref={botonAgendarRef}
          type="button"
          className="btn-agendar-doctor"
          aria-expanded={mostrarHorarios}
          onClick={() =>
            setMostrarHorarios(!mostrarHorarios)
          }
        >
          {mostrarHorarios
            ? "Ocultar horarios"
            : "Agendar cita"}
        </button>

      </div>

      {/* VENTANA MODAL DEL MÉDICO */}

      <dialog
        ref={modalRef}
        className="modal-perfil-doctor"
        aria-labelledby={`titulo-perfil-${doc.id}`}
        onCancel={(e) => {
          e.preventDefault();
          cerrarPerfil();
        }}
        onClose={() => setMostrarPerfil(false)}
      >

        {/* CABECERA DEL MODAL */}

        <div className="modal-cabecera-doctor">

          <h2 id={`titulo-perfil-${doc.id}`}>
            Perfil del especialista
          </h2>

          <button
            type="button"
            className="btn-cerrar-modal"
            aria-label="Cerrar perfil"
            onClick={cerrarPerfil}
          >
            ×
          </button>

        </div>

        {/* CONTENIDO DEL PERFIL */}

        <div className="modal-cuerpo-doctor">

          <div className="modal-identidad-doctor">

            <img
              src={foto}
              alt="Fotografía referencial del especialista"
              className="modal-foto-doctor"
              loading="lazy"
            />

            <div className="modal-datos-doctor">

              <h3>{doc.nombre}</h3>

              <span className="tag-esp">
                {doc.especialidad}
              </span>

              <p>CMP: {doc.cmp}</p>

              <p>{experiencia} años de experiencia</p>

              <p>{doc.sede}</p>

              <p>Idioma: Español</p>

            </div>

          </div>

          {/* DESCRIPCIÓN PROFESIONAL */}

          <section className="modal-seccion-doctor">

            <h4>Sobre el especialista</h4>

            <p>{perfil.descripcion}</p>

          </section>

          {/* ÁREAS DE ATENCIÓN */}

          <section className="modal-seccion-doctor">

            <h4>Áreas de atención</h4>

            <ul className="areas-atencion-doctor">

              {perfil.areas.map((area) => (
                <li key={area}>{area}</li>
              ))}

            </ul>

          </section>

          {/* INFORMACIÓN DEL SEGURO */}

          <section className="modal-seccion-doctor">

            <h4>Información del seguro</h4>

            <span
              className={
                doc.validacionWeb
                  ? "estado-seguro ok"
                  : "estado-seguro presencial"
              }
            >
              {doc.validacionWeb
                ? "Seguro online"
                : "Validación en admisión"}
            </span>

            <p>
              {doc.validacionWeb
                ? "Permite realizar la validación del seguro de manera online."
                : "Requiere validar el seguro presencialmente en admisión."}
            </p>

          </section>

        </div>

        {/* BOTONES DEL MODAL */}

        <div className="modal-acciones-doctor">

          <button
            type="button"
            className="btn-perfil-doctor"
            onClick={cerrarPerfil}
          >
            Cerrar
          </button>

          <button
            type="button"
            className="btn-agendar-doctor"
            onClick={agendarDesdePerfil}
          >
            Agendar cita
          </button>

        </div>

      </dialog>

      {/* HORARIOS DISPONIBLES */}

      {mostrarHorarios && (
        <div className="horarios-doctor">

          <span className="label-horas">
            Horarios disponibles:
          </span>

          <div className="botones-horas">

            {doc.horas.map((h) => {

              const marcada = Boolean(
                citaActual &&
                citaActual.docId === doc.id &&
                citaActual.hora === h
              );

              return (
                <button
                  key={h}
                  type="button"
                  aria-pressed={marcada}
                  className={
                    marcada
                      ? "btn-hora elegida"
                      : "btn-hora"
                  }
                  onClick={() =>
                    alElegirHora({
                      docId: doc.id,
                      doctor: doc.nombre,
                      especialidad: doc.especialidad,
                      sede: doc.sede,
                      validacionWeb: doc.validacionWeb,
                      hora: h
                    })
                  }
                >
                  {h}
                </button>
              );

            })}

          </div>

        </div>
      )}

    </article>
  );
}

export default memo(CardDoctor);
