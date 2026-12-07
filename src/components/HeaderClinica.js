
import { useState, useEffect, useRef } from "react";
import "./HeaderClinica.css";

// ENLACES DE NAVEGACIÓN

const menus = {
  plansalud: [
    {
      nombre: "Beneficios de PlanSalud",
      url: "https://www.crp.com.pe/plansalud#beneficios_plan_salud"
    },
    {
      nombre: "Cotizar un plan",
      url: "https://www.crp.com.pe/plansalud#cotizador_formulario"
    },
    {
      nombre: "Consultar anexos",
      url: "https://www.crp.com.pe/plansalud#anexos_plan_salud"
    }
  ],

  servicios: [
    {
      nombre: "Cirugía Robótica",
      url: "https://www.crp.com.pe/servicios/cirugia-robotica/"
    },
    {
      nombre: "Citas Médicas",
      accion: "reservas"
    },
    {
      nombre: "Departamento Internacional",
      url: "https://www.crp.com.pe/servicios/departamento-internacional/"
    },
    {
      nombre: "Emergencias 24/7",
      url: "https://www.crp.com.pe/servicios/emergencias-24-7/"
    },
    {
      nombre: "Hospitalización",
      url: "https://www.crp.com.pe/servicios/hospitalizacion/"
    },
    {
      nombre: "Medicina Estética",
      url: "https://medicinaestetica.crp.com.pe/"
    }
  ],

  productos: [
    {
      nombre: "Maternidad",
      url: "https://www.crp.com.pe/productos/maternidad/"
    },
    {
      nombre: "Chequeo Deportivo",
      url: "https://www.crp.com.pe/productos/chequeo-deportivo/"
    },
    {
      nombre: "Cirugía Bariátrica",
      url: "https://www.crp.com.pe/productos/cirugia-bariatrica/"
    },
    {
      nombre: "Cirugía de Varices",
      url: "https://www.crp.com.pe/productos/cirugia-vascular/"
    },
    {
      nombre: "Programa de Nutrición",
      url: "https://www.crp.com.pe/productos/programa-de-nutricion-integral/"
    },
    {
      nombre: "Chequeo Ginecológico",
      url: "https://www.crp.com.pe/productos/chequeo-ginecologico-integral/"
    },
    {
      nombre: "Vasectomía",
      url: "https://www.crp.com.pe/productos/vasectomia/"
    }
  ],

  empresas: [
    {
      nombre: "Contactarme",
      url: "https://www.crp.com.pe/para-empresas#contactarme-empresas"
    },
    {
      nombre: "Planes Corporativos",
      url: "https://www.crp.com.pe/para-empresas#planes-para-empresas"
    }
  ]
};

// ICONO REUTILIZABLE DE BÚSQUEDA

function IconoBuscar() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M16 16L21 21" />
    </svg>
  );
}

// ICONO DE ENLACE EXTERNO

function IconoExterno() {
  return (
    <span
      className="icono-externo-crp"
      aria-hidden="true"
    >
      ↗
    </span>
  );
}

// COMPONENTE REUTILIZABLE DE MENÚ

function MenuDesplegable({
  id,
  titulo,
  opciones,
  menuAbierto,
  setMenuAbierto,
  onIrAgendar,
  cerrarMenus
}) {
  const abierto = menuAbierto === id;

  return (
    <div className="menu-desplegable-crp">

      <button
        type="button"
        id={`boton-${id}`}
        className={
          abierto
            ? "opcion-menu-crp menu-abierto-crp"
            : "opcion-menu-crp"
        }
        aria-expanded={abierto}
        aria-controls={`submenu-${id}`}
        onClick={() =>
          setMenuAbierto(abierto ? null : id)
        }
      >
        {titulo}

        <span
          className={
            abierto
              ? "flecha-menu-crp flecha-abierta-crp"
              : "flecha-menu-crp"
          }
          aria-hidden="true"
        >
          ⌄
        </span>
      </button>

      <ul
        id={`submenu-${id}`}
        className="submenu-crp"
        aria-labelledby={`boton-${id}`}
        hidden={!abierto}
      >
        {opciones.map((opcion) => (
          <li key={opcion.nombre}>

            {opcion.accion === "reservas" ? (

              <button
                type="button"
                className="enlace-submenu-crp"
                onClick={onIrAgendar}
              >
                {opcion.nombre}
              </button>

            ) : (

              <a
                className="enlace-submenu-crp"
                href={opcion.url}
                aria-label={`${opcion.nombre}, sitio externo`}
                onClick={cerrarMenus}
              >
                <span>{opcion.nombre}</span>
                <IconoExterno />
              </a>

            )}

          </li>
        ))}
      </ul>

    </div>
  );
}

// COMPONENTE PRINCIPAL

function HeaderClinica({
  altoContraste,
  setAltoContraste,
  textoBuscar,
  setTextoBuscar,
  onIrAgendar,
  onIrBuscar,
  onIrEspecialidades,
  onIrInicio,
  pagina
}) {

  // ESTADOS DE INTERACCIÓN

  const [menuAbierto, setMenuAbierto] = useState(null);

  const [menuMovil, setMenuMovil] = useState(false);

  const headerRef = useRef(null);
  const botonMenuRef = useRef(null);
  const preferenciaCargada = useRef(false);

  // RECUPERAR PREFERENCIA DE ACCESIBILIDAD

  useEffect(() => {
    try {
      const preferencia = localStorage.getItem(
        "crp-alto-contraste"
      );

      if (preferencia !== null) {
        setAltoContraste(preferencia === "true");
      }
    } catch {
      // El sistema funciona aunque el almacenamiento
      // local no esté disponible.
    }
  }, [setAltoContraste]);

  // GUARDAR PREFERENCIA DE ACCESIBILIDAD

  useEffect(() => {
    if (!preferenciaCargada.current) {
      preferenciaCargada.current = true;
      return;
    }

    try {
      localStorage.setItem(
        "crp-alto-contraste",
        String(altoContraste)
      );
    } catch {
      // Evita interrumpir la navegación.
    }
  }, [altoContraste]);

  // CERRAR MENÚS AL PRESIONAR FUERA

  useEffect(() => {

    function cerrarFuera(evento) {
      if (
        headerRef.current &&
        !headerRef.current.contains(evento.target)
      ) {
        setMenuAbierto(null);
        setMenuMovil(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      cerrarFuera
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        cerrarFuera
      );
    };

  }, []);

  // CONTROL MEDIANTE TECLADO

  useEffect(() => {

    function cerrarConEscape(evento) {

      if (evento.key !== "Escape") return;

      if (menuAbierto) {

        const boton = document.getElementById(
          `boton-${menuAbierto}`
        );

        setMenuAbierto(null);
        boton?.focus();

      } else if (menuMovil) {

        setMenuMovil(false);
        botonMenuRef.current?.focus();

      }
    }

    document.addEventListener(
      "keydown",
      cerrarConEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        cerrarConEscape
      );
    };

  }, [menuAbierto, menuMovil]);

  // ADAPTACIÓN AL CAMBIAR EL TAMAÑO DE PANTALLA

  useEffect(() => {

    function ajustarMenu() {
      if (window.innerWidth > 900) {
        setMenuMovil(false);
        setMenuAbierto(null);
      }
    }

    window.addEventListener("resize", ajustarMenu);

    return () => {
      window.removeEventListener("resize", ajustarMenu);
    };

  }, []);

  // FUNCIONES DE NAVEGACIÓN

  function cerrarMenus() {
    setMenuAbierto(null);
    setMenuMovil(false);
  }

  function irInicio() {
    cerrarMenus();
    onIrInicio();
  }

  function irEspecialidades() {
    cerrarMenus();
    onIrEspecialidades();
  }

  function irReservas() {
    cerrarMenus();
    setTextoBuscar("");
    onIrAgendar();
  }

  // BÚSQUEDA DE MÉDICOS Y ESPECIALIDADES

  function realizarBusqueda(evento) {
    evento.preventDefault();

    cerrarMenus();

    setTextoBuscar(textoBuscar.trim());

    if (onIrBuscar) {
      onIrBuscar();
    } else {
      onIrAgendar();
    }
  }

  return (
    <div
      className="contenedor-header-crp"
      ref={headerRef}
    >

      {/* BARRA SUPERIOR */}

      <div className="barra-arriba">

        <div className="barra-contenido">

          <a
            href="https://www.crp.com.pe/servicios/emergencias-24-7/"
            className="enlace-emergencias-crp"
            aria-label="Emergencias 24/7, sitio externo"
          >
            <span aria-hidden="true">✚</span>
            Emergencias 24/7
            <IconoExterno />
          </a>

          <button
            type="button"
            className="btn-accesibilidad"
            aria-pressed={altoContraste}
            onClick={() =>
              setAltoContraste(!altoContraste)
            }
          >
            <span aria-hidden="true">◐</span>
            Alto contraste

            <span
              className={
                altoContraste
                  ? "indicador-contraste activo"
                  : "indicador-contraste"
              }
              aria-hidden="true"
            >
              {altoContraste ? "Sí" : "No"}
            </span>
          </button>

        </div>

      </div>

      {/* CABECERA PRINCIPAL */}

      <header className="header-crp">

        <div className="header-contenido">

          {/* LOGO */}

          <button
            type="button"
            className="marca-crp"
            onClick={irInicio}
            aria-label="Volver a la página principal"
          >
            <img
              src={`${process.env.PUBLIC_URL}/img/logo_crp.jpg`}
              alt="Clínica Ricardo Palma"
              className="logo-crp"
            />
          </button>

          {/* BUSCADOR FUNCIONAL */}

          <form
            className="buscador-header"
            role="search"
            onSubmit={realizarBusqueda}
          >
            <input
              type="search"
              placeholder="Buscar médico o especialidad"
              aria-label="Buscar médico o especialidad"
              value={textoBuscar}
              onChange={(e) =>
                setTextoBuscar(e.target.value)
              }
            />

            <button
              type="submit"
              className="btn-buscar-header"
              aria-label="Buscar"
              title="Buscar médico o especialidad"
            >
              <IconoBuscar />
            </button>

          </form>

          {/* ACCIONES PRINCIPALES */}

          <div className="acciones-header">

            <a
              href="tel:+5112242224"
              className="btn-telefono"
            >
              <span aria-hidden="true">☎</span>
              (511) 224-2224
            </a>

            <button
              type="button"
              className="btn-agendar"
              onClick={irReservas}
            >
              Agendar cita
            </button>

          </div>

          {/* BOTÓN DE MENÚ MÓVIL */}

          <button
            ref={botonMenuRef}
            type="button"
            className="btn-menu-movil"
            aria-expanded={menuMovil}
            aria-controls="navegacion-crp"
            onClick={() => {
              setMenuMovil(!menuMovil);
              setMenuAbierto(null);
            }}
          >
            <span aria-hidden="true">
              {menuMovil ? "×" : "☰"}
            </span>

            {menuMovil ? "Cerrar menú" : "Menú"}
          </button>

        </div>

        {/* MENÚ DE NAVEGACIÓN */}

        <nav
          id="navegacion-crp"
          className={
            menuMovil
              ? "menu-crp menu-movil-abierto"
              : "menu-crp"
          }
          aria-label="Navegación principal"
          onBlur={(evento) => {
            if (
              !evento.currentTarget.contains(
                evento.relatedTarget
              )
            ) {
              setMenuAbierto(null);
            }
          }}
        >

          <MenuDesplegable
            id="plansalud"
            titulo="PlanSalud"
            opciones={menus.plansalud}
            menuAbierto={menuAbierto}
            setMenuAbierto={setMenuAbierto}
            onIrAgendar={irReservas}
            cerrarMenus={cerrarMenus}
          />

          <MenuDesplegable
            id="servicios"
            titulo="Servicios"
            opciones={menus.servicios}
            menuAbierto={menuAbierto}
            setMenuAbierto={setMenuAbierto}
            onIrAgendar={irReservas}
            cerrarMenus={cerrarMenus}
          />

          <button
            type="button"
            className={
              pagina === "especialidades"
                ? "opcion-menu-crp menu-activo-crp"
                : "opcion-menu-crp"
            }
            onClick={irEspecialidades}
            aria-current={
              pagina === "especialidades"
                ? "page"
                : undefined
            }
          >
            Especialidades
          </button>

          <MenuDesplegable
            id="productos"
            titulo="Productos"
            opciones={menus.productos}
            menuAbierto={menuAbierto}
            setMenuAbierto={setMenuAbierto}
            onIrAgendar={irReservas}
            cerrarMenus={cerrarMenus}
          />

          <MenuDesplegable
            id="empresas"
            titulo="Para empresas"
            opciones={menus.empresas}
            menuAbierto={menuAbierto}
            setMenuAbierto={setMenuAbierto}
            onIrAgendar={irReservas}
            cerrarMenus={cerrarMenus}
          />

          <a
            href="https://www.crp.com.pe/blog/"
            className="opcion-menu-crp enlace-blog-crp"
            aria-label="Blog, sitio externo"
            onClick={cerrarMenus}
          >
            Blog
            <IconoExterno />
          </a>

        </nav>

      </header>

    </div>
  );
}

export default HeaderClinica;
