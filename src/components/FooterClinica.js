
import "./FooterClinica.css";

function FooterClinica({
  onIrInicio,
  onIrEspecialidades,
  onIrAgendar
}) {
  return (
    <footer className="footer-crp">

      <div className="footer-contenido-crp">

        <div className="footer-grid-crp">

          {/* IDENTIDAD DE LA CLÍNICA */}

          <div className="footer-columna-crp">

            <button
              type="button"
              className="footer-marca-crp"
              onClick={onIrInicio}
              aria-label="Volver al inicio"
            >
              <img
                src="/img/logo_crp.jpg"
                alt="Clínica Ricardo Palma"
                className="footer-logo-crp"
              />
            </button>

            <p className="footer-eslogan-crp">
              Toda una vida contigo.
            </p>

            <p>
              Comprometidos con tu salud y el bienestar
              de toda tu familia.
            </p>

          </div>

          {/* INFORMACIÓN DE CONTACTO */}

          <div className="footer-columna-crp">

            <h2>Contacto</h2>

            <a href="tel:+5112242224">
              ☎ (511) 224-2224
            </a>

            <a href="tel:+5112242226">
              ☎ (511) 224-2226
            </a>

            <a href="mailto:contacto@crp.com.pe">
              contacto@crp.com.pe
            </a>

            <p>
              Av. Javier Prado Este 1066,
              San Isidro, Lima.
            </p>

          </div>

          {/* HORARIOS DE ATENCIÓN */}

          <div className="footer-columna-crp">

            <h2>Horarios de atención</h2>

            <div className="footer-horario-crp">

              <strong>Emergencias 24/7</strong>

              <p>Todos los días</p>

            </div>

            <div className="footer-horario-crp">

              <strong>Consultas médicas</strong>

              <p>Lunes a sábado</p>

              <p>7:00 a.m. – 8:00 p.m.</p>

            </div>

          </div>

          {/* ACCESOS RÁPIDOS */}

          <nav
            className="footer-columna-crp"
            aria-label="Navegación del pie de página"
          >

            <h2>Accesos rápidos</h2>

            <button
              type="button"
              className="footer-enlace-crp"
              onClick={onIrInicio}
            >
              Inicio
            </button>

            <button
              type="button"
              className="footer-enlace-crp"
              onClick={onIrEspecialidades}
            >
              Especialidades médicas
            </button>

            <a href="https://www.crp.com.pe/blog/">
              Blog de salud
            </a>

            <a href="https://www.crp.com.pe/atencion-al-usuario/">
              Atención al paciente
            </a>

            <button
              type="button"
              className="footer-btn-agendar"
              onClick={onIrAgendar}
            >
              Agendar cita →
            </button>

          </nav>

        </div>

        {/* INFORMACIÓN LEGAL REFERENCIAL */}

        <div className="footer-legal-crp">

          <span>Términos y condiciones</span>

          <span>Política de cookies</span>

          <span>Política de privacidad</span>

        </div>

        {/* COPYRIGHT */}

        <div className="footer-inferior-crp">

          <p>
            © {new Date().getFullYear()} Clínica Ricardo Palma
            — Todos los derechos reservados.
          </p>

          <p className="footer-academico-crp">
            Prototipo académico de rediseño web.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default FooterClinica;
