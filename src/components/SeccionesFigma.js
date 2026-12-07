import { useState } from "react";
import "./SeccionesFigma.css";

// COMPONENTE REUTILIZABLE DE ARTÍCULOS

function TarjetaArticulo({ articulo }) {

  const [errorImagen, setErrorImagen] = useState(false);

  return (
    <article className="card-articulo">

      <div className="articulo-imagen">

        {errorImagen ? (

          <div
            className="articulo-imagen-alternativa"
            aria-hidden="true"
          >
            <span>✚</span>
            <span>Consejos de salud</span>
          </div>

        ) : (

          <img
            src={articulo.img}
            alt=""
            loading="lazy"
            onError={() => setErrorImagen(true)}
          />

        )}

      </div>

      <div className="articulo-cuerpo">

        <div className="articulo-meta">

          <span
            className={
              articulo.categoria === "Otros Salud"
                ? "pill-cat azul"
                : "pill-cat"
            }
          >
            {articulo.categoria === "Otros Salud"
              ? "Salud"
              : articulo.categoria}
          </span>

          <span>{articulo.fecha}</span>

        </div>

        <h3>{articulo.titulo}</h3>

        <p>{articulo.resumen}</p>

        {articulo.url && (
          <a
            href={articulo.url}
            className="btn-leer-articulo"
            aria-label={`Leer artículo: ${articulo.titulo}`}
          >
            Leer artículo →
          </a>
        )}

      </div>

    </article>
  );
}

// COMPONENTE PRINCIPAL DE INICIO

function SeccionesFigma({
  articulos = [],
  onIrEspecialidades
}) {

  return (
    <main className="contenedor-figma">

      {/* BANNER PRINCIPAL */}

      <section
        className="hero-principal-crp"
        aria-labelledby="titulo-inicio-crp"
      >

        <div className="hero-texto-crp">

          <h1 id="titulo-inicio-crp">
            Evolucionamos
            <span>para cuidarte mejor.</span>
          </h1>

          <p>
            Cuidamos de ti y de tu familia.
          </p>

        </div>

        <div className="hero-imagen-crp">

          <img
            src={`${process.env.PUBLIC_URL}/img/hero-familia.jpeg`}
            alt="Madre e hija compartiendo un momento en familia"
            fetchPriority="high"
          />

        </div>

      </section>

      {/* ACCESOS RÁPIDOS A SERVICIOS */}

      <section
        className="servicios-crp"
        aria-labelledby="titulo-servicios"
      >

        <h2
          id="titulo-servicios"
          className="titulo-servicios-crp"
        >
          ¿Qué necesitas hoy?
        </h2>

        <p className="subtitulo-servicios-crp">
          Encuentra rápidamente la atención
          y los servicios que necesitas.
        </p>

        <div className="grid-servicios-crp">

          {/* ESPECIALIDADES MÉDICAS */}

          <article className="tarjeta-servicio-crp">

            <span
              className="icono-servicio-crp"
              aria-hidden="true"
            >
              ✚
            </span>

            <h3>Especialidades médicas</h3>

            <p>
              Explora nuestras especialidades,
              conoce a los médicos y consulta
              sus horarios disponibles.
            </p>

            <button
              type="button"
              className="btn-servicio-crp"
              onClick={onIrEspecialidades}
            >
              Ver especialidades →
            </button>

          </article>

          {/* PAQUETES DE MATERNIDAD */}

          <article className="tarjeta-servicio-crp">

            <span
              className="icono-servicio-crp"
              aria-hidden="true"
            >
              ♡
            </span>

            <h3>Paquetes de maternidad</h3>

            <p>
              Conoce los paquetes de atención
              y cuidado disponibles durante
              el embarazo y el parto.
            </p>

            <a
              href="https://www.crp.com.pe/productos/maternidad/"
              className="btn-servicio-crp"
            >
              Ver paquetes →
            </a>

          </article>

          {/* ATENCIÓN AL PACIENTE */}

          <article className="tarjeta-servicio-crp">

            <span
              className="icono-servicio-crp"
              aria-hidden="true"
            >
              ☎
            </span>

            <h3>Atención al paciente</h3>

            <p>
              Resuelve tus dudas y recibe
              orientación sobre los servicios
              y trámites de la clínica.
            </p>

            <a
              href="https://www.crp.com.pe/atencion-al-usuario/"
              className="btn-servicio-crp"
            >
              Obtener ayuda →
            </a>

          </article>

        </div>

      </section>

      {/* ARTÍCULOS DE SALUD */}

      <section
        className="seccion-articulos-salud"
        aria-labelledby="titulo-articulos-salud"
      >

        <div className="cabecera-articulos-salud">

          <h2 id="titulo-articulos-salud">
            Consejos para cuidar tu salud
          </h2>

          <p>
            Descubre información sobre prevención,
            bienestar y cuidado de tu familia.
          </p>

        </div>

        <div className="grid-articulos-salud">

          {articulos.map((articulo) => (

            <TarjetaArticulo
              key={articulo.id}
              articulo={articulo}
            />

          ))}

        </div>

        <div className="acciones-articulos-salud">

          <a
            href="https://www.crp.com.pe/blog/"
            className="btn-todos-articulos"
          >
            Ver todos los artículos →
          </a>

        </div>

      </section>

    </main>
  );
}

export default SeccionesFigma;