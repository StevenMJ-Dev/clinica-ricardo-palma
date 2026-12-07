
import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useState
} from "react";

import "./App.css";

import {
  articulosSalud,
  doctoresBackup,
  especialidadesList,
  sedesClinica,
  turnosDisponibles
} from "./data/datosClinica";

import HeaderClinica from "./components/HeaderClinica";
import SeccionesFigma from "./components/SeccionesFigma";
import BuscadorDoctores from "./components/BuscadorDoctores";
import CardDoctor from "./components/CardDoctor";
import PanelReserva from "./components/PanelReserva";
import Especialidades from "./components/Especialidades";
import FooterClinica from "./components/FooterClinica";

// ESTADO INICIAL DE LA RESERVA

const initReserva = {
  seleccion: null,
  registrada: false,
  pacienteInfo: null
};

// REDUCER DE RESERVAS

function reducerReserva(state, action) {
  switch (action.type) {
    case "ELEGIR_HORA":
      return {
        seleccion: action.payload,
        registrada: false,
        pacienteInfo: null
      };

    case "GUARDAR_CITA":
      return {
        ...state,
        registrada: true,
        pacienteInfo: action.payload
      };

    case "RESET":
      return initReserva;

    default:
      return state;
  }
}

function App() {

  // CONTROL DE PANTALLAS

  const [pagina, setPagina] = useState("inicio");

  // ESTADOS DE LA APLICACIÓN

  const [doctores, setDoctores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [espElegida, setEspElegida] = useState("Todas");
  const [sedeElegida, setSedeElegida] = useState("Todas");
  const [textoBuscar, setTextoBuscar] = useState("");
  const [idioma, setIdioma] = useState("es");
  const [altoContraste, setAltoContraste] = useState(false);

  // CONTROL DE LA VENTANA MODAL

  const [modalReservaAbierto, setModalReservaAbierto] =
    useState(false);

  const [reserva, dispatch] = useReducer(
    reducerReserva,
    initReserva
  );

  // ACCESIBILIDAD

  useEffect(() => {
    document.body.className = altoContraste
      ? "modo-alto-contraste"
      : "";
  }, [altoContraste]);

  // DESPLAZAMIENTO AL CAMBIAR DE PANTALLA

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pagina]);

  // CARGA DE DOCTORES

  useEffect(() => {
    let activo = true;

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => {
        if (!r.ok) {
          throw new Error("Error al cargar doctores");
        }

        return r.json();
      })
      .then((data) => {
        if (!activo) return;

        const esps = especialidadesList.filter(
          (x) => x !== "Todas"
        );

        const sedes = sedesClinica.filter(
          (x) => x !== "Todas"
        );

        const armados = data.slice(0, 8).map((u, i) => ({
          id: u.id,
          nombre: (i % 2 === 0 ? "Dr. " : "Dra. ") + u.name,
          especialidad: esps[i % esps.length],
          sede: sedes[i % sedes.length],
          cmp: "0" + (45000 + u.id * 317),
          validacionWeb: i % 3 !== 0,
          horas: turnosDisponibles[
            i % turnosDisponibles.length
          ]
        }));

        setDoctores(armados);
        setCargando(false);
      })
      .catch(() => {
        if (!activo) return;

        setDoctores(doctoresBackup);
        setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  // FILTROS DE DOCTORES

  const doctoresFiltrados = useMemo(() => {
    const q = textoBuscar.trim().toLowerCase();

    return doctores.filter((d) => {
      const pasaEsp =
        espElegida === "Todas" ||
        d.especialidad === espElegida;

      const pasaSede =
        sedeElegida === "Todas" ||
        d.sede === sedeElegida;

      const pasaTexto =
        !q ||
        d.nombre.toLowerCase().includes(q) ||
        d.especialidad.toLowerCase().includes(q);

      return pasaEsp && pasaSede && pasaTexto;
    });
  }, [
    doctores,
    espElegida,
    sedeElegida,
    textoBuscar
  ]);

  // SELECCIONAR HORARIO Y ABRIR MODAL

  const alElegirHora = useCallback((datosCita) => {
    dispatch({
      type: "ELEGIR_HORA",
      payload: datosCita
    });

    setModalReservaAbierto(true);
  }, []);

  // CONFIRMAR RESERVA

  const alConfirmarCita = useCallback((infoPaciente) => {
    dispatch({
      type: "GUARDAR_CITA",
      payload: infoPaciente
    });
  }, []);

  // CERRAR MODAL Y REINICIAR RESERVA

  const alResetear = useCallback(() => {
    setModalReservaAbierto(false);

    dispatch({
      type: "RESET"
    });
  }, []);

  // NAVEGACIÓN ENTRE PANTALLAS

  function bajarAReserva() {
    setPagina("reservas");
    window.scrollTo(0, 0);
  }

  function volverAlInicio() {
    alResetear();
    setPagina("inicio");
    setEspElegida("Todas");
    setSedeElegida("Todas");
    setTextoBuscar("");
    window.scrollTo(0, 0);
  }

  // ABRIR PANTALLA DE ESPECIALIDADES

  function irAEspecialidades() {
    alResetear();
    setPagina("especialidades");
    window.scrollTo(0, 0);
  }

  // SELECCIONAR UNA ESPECIALIDAD

  function seleccionarEspecialidad(especialidad) {
    alResetear();
    setEspElegida(especialidad);
    setSedeElegida("Todas");
    setTextoBuscar("");
    setPagina("reservas");
    window.scrollTo(0, 0);
  }

  // ACCESO A MATERNIDAD

  function irAMaternidad() {
    seleccionarEspecialidad("Maternidad");
  }

  return (
    <div className="pagina-crp">

      {/* CABECERA PRINCIPAL */}

      <HeaderClinica
        idioma={idioma}
        setIdioma={setIdioma}
        altoContraste={altoContraste}
        setAltoContraste={setAltoContraste}
        textoBuscar={textoBuscar}
        setTextoBuscar={setTextoBuscar}
        onIrAgendar={bajarAReserva}
        onIrEspecialidades={irAEspecialidades}
        onIrInicio={volverAlInicio}
        pagina={pagina}
      />

      {/* PÁGINA PRINCIPAL */}

      {pagina === "inicio" && (
        <SeccionesFigma
          articulos={articulosSalud}
          onIrMaternidad={irAMaternidad}
          onIrAgendar={bajarAReserva}
          onIrEspecialidades={irAEspecialidades}
        />
      )}

      {/* PÁGINA DE ESPECIALIDADES */}

      {pagina === "especialidades" && (
        <Especialidades
          especialidades={especialidadesList}
          onSeleccionarEspecialidad={seleccionarEspecialidad}
          onVolver={volverAlInicio}
        />
      )}

      {/* PÁGINA DE RESERVAS */}

      {pagina === "reservas" && (
        <section
          id="apartado-reserva-cita"
          className="apartado-reserva-figma"
        >

          <button
            type="button"
            className="btn-volver-inicio"
            onClick={volverAlInicio}
          >
            ← Volver al inicio
          </button>

          <div className="cabecera-reserva-azul">

            <div>
              <h2>Reserva tu cita médica</h2>

              <p>
                Busca tu especialidad, elige una sede
                y separa tu turno disponible.
              </p>
            </div>

            <span className="badge-clinica-azul">
              + CLÍNICA RICARDO PALMA
            </span>

          </div>

          {/* CONTENIDO DE RESERVAS */}

          <div className="cuerpo-reserva-caja">

            <BuscadorDoctores
              especialidades={especialidadesList}
              sedes={sedesClinica}
              espElegida={espElegida}
              setEspElegida={setEspElegida}
              sedeElegida={sedeElegida}
              setSedeElegida={setSedeElegida}
              textoBuscar={textoBuscar}
              setTextoBuscar={setTextoBuscar}
            />

            <div className="layout-reserva-lado">

              {/* LISTADO DE DOCTORES */}

              <div className="lista-doctores-col">

                {cargando ? (
                  <div className="card-doc">
                    Cargando doctores...
                  </div>
                ) : doctoresFiltrados.length === 0 ? (
                  <div className="card-doc">
                    No hay doctores con esos filtros.
                  </div>
                ) : (
                  doctoresFiltrados.map((doc) => (
                    <CardDoctor
                      key={doc.id}
                      doc={doc}
                      citaActual={reserva.seleccion}
                      alElegirHora={alElegirHora}
                    />
                  ))
                )}

              </div>

            </div>

          </div>

        </section>
      )}

      {/* PIE DE PÁGINA GENERAL */}

      <FooterClinica
        onIrInicio={volverAlInicio}
        onIrEspecialidades={irAEspecialidades}
        onIrAgendar={bajarAReserva}
      />

      {/* VENTANA MODAL DE RESERVA */}

      {pagina === "reservas" &&
        modalReservaAbierto &&
        reserva.seleccion && (

          <PanelReserva
            cita={reserva.seleccion}
            lista={reserva.registrada}
            pacienteInfo={reserva.pacienteInfo}
            onConfirmar={alConfirmarCita}
            onReset={alResetear}
          />

      )}

    </div>
  );
}

export default App;
