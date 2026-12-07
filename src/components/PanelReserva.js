import { useState, useEffect, useRef, useCallback } from "react";
import "./PanelReserva.css";

function PanelReserva({
  cita,
  lista,
  pacienteInfo,
  onConfirmar,
  onReset
}) {

  const [dni, setDni] = useState("");
  const [nombrePaciente, setNombrePaciente] = useState("");
  const [cobertura, setCobertura] = useState("Particular");
  const [errorForm, setErrorForm] = useState("");

  const modalRef = useRef(null);

  // LIMPIAR RESERVA

  const limpiarTodo = useCallback(() => {

    setDni("");
    setNombrePaciente("");
    setCobertura("Particular");
    setErrorForm("");

    onReset();

  }, [onReset]);

  // CONTROL Y ACCESIBILIDAD DEL MODAL

  useEffect(() => {

    if (!cita) return;

    const modal = modalRef.current;

    if (!modal) return;

    const elementoAnterior = document.activeElement;
    const overflowAnterior = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    modal.focus();

    function controlarTeclado(e) {

      // CERRAR Y LIMPIAR CON ESCAPE

      if (e.key === "Escape") {

        e.preventDefault();

        limpiarTodo();

        return;
      }

      // MANTENER EL FOCO DENTRO DEL MODAL

      if (e.key === "Tab") {

        const elementos = modal.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]'
        );

        if (elementos.length === 0) return;

        const primero = elementos[0];
        const ultimo = elementos[elementos.length - 1];

        if (
          e.shiftKey &&
          (
            document.activeElement === primero ||
            document.activeElement === modal ||
            !modal.contains(document.activeElement)
          )
        ) {

          e.preventDefault();
          ultimo.focus();

        } else if (
          !e.shiftKey &&
          (
            document.activeElement === ultimo ||
            document.activeElement === modal ||
            !modal.contains(document.activeElement)
          )
        ) {

          e.preventDefault();
          primero.focus();

        }
      }
    }

    document.addEventListener(
      "keydown",
      controlarTeclado
    );

    return () => {

      document.body.style.overflow = overflowAnterior;

      document.removeEventListener(
        "keydown",
        controlarTeclado
      );

      if (elementoAnterior?.isConnected) {
        elementoAnterior.focus();
      }

    };

  }, [cita, limpiarTodo]);

  // ENFOQUE AL CONFIRMAR LA RESERVA

  useEffect(() => {

    if (cita && lista) {
      modalRef.current?.focus();
    }

  }, [cita, lista]);

  // VALIDACIÓN DEL FORMULARIO

  function enviarReserva(e) {
// evita que se recargue la pagina
    e.preventDefault(); 
//comprueba que el DNI tenga exactamente ocho números.
    if (
      !/^\d{8}$/.test(dni.trim()) ||
//comprueba que el nombre no esté vacío.
      nombrePaciente.trim() === ""
    ) {
//muestra un mensaje de error
      setErrorForm(
        "Completa un DNI de 8 dígitos y tu nombre."
      );

      return;
    }

    setErrorForm("");
//Envía los datos válidos al componente principal
    onConfirmar({
      dni: dni.trim(),
      paciente: nombrePaciente.trim(),
      cobertura
    });

  }

  // ESTADO SIN CITA SELECCIONADA

  if (!cita) {

    return (

      <div className="panel-reserva">

        <h3>Tu cita</h3>

        <p className="info-doc">
          Selecciona un médico y un horario para llenar tus datos.
        </p>

      </div>

    );
  }

  return (

    <div className="modal-reserva-overlay">

      <div
        className="modal-reserva"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-reserva"
        ref={modalRef}
        tabIndex={-1}
      >

        {/* CABECERA DEL MODAL */}

        <div className="modal-reserva-header">

          <div>

            <h2 id="titulo-modal-reserva">
              {lista
                ? "Confirmación de reserva"
                : "Reserva tu cita médica"}
            </h2>

            <p>
              Clínica Ricardo Palma
            </p>

          </div>

          <button
            type="button"
            className="btn-cerrar-reserva"
            aria-label="Cerrar ventana de reserva"
            onClick={limpiarTodo}
          >
            ×
          </button>

        </div>

        {/* CONTENIDO DEL MODAL */}

        <div className="modal-reserva-contenido">

          {/* INDICADOR DE PROGRESO */}

          <div
            className="pasos-reserva"
            aria-label="Progreso de la reserva"
          >

            <div className="paso-reserva completado">

              <span>✓</span>

              <p>Horario</p>

            </div>

            <div
              className="linea-paso"
              aria-hidden="true"
            ></div>

            <div
              className={
                lista
                  ? "paso-reserva completado"
                  : "paso-reserva activo"
              }
              aria-current={!lista ? "step" : undefined}
            >

              <span>{lista ? "✓" : "2"}</span>

              <p>Tus datos</p>

            </div>

            <div
              className="linea-paso"
              aria-hidden="true"
            ></div>

            <div
              className={
                lista
                  ? "paso-reserva completado"
                  : "paso-reserva"
              }
              aria-current={lista ? "step" : undefined}
            >

              <span>{lista ? "✓" : "3"}</span>

              <p>Confirmación</p>

            </div>

          </div>

          {/* RESUMEN DE LA CITA */}

          <h3 className="titulo-resumen-reserva">
            Resumen de cita
          </h3>

          <div className="resumen-caja">

            <p>
              <strong>Médico:</strong> {cita.doctor}
            </p>

            <p>
              <strong>Especialidad:</strong> {cita.especialidad}
            </p>

            <p>
              <strong>Sede:</strong> {cita.sede}
            </p>

            <p>
              <strong>Hora:</strong> {cita.hora}
            </p>

          </div>

          {/* AVISO DE VALIDACIÓN DEL SEGURO */}

          {!cita.validacionWeb &&
            cobertura !== "Particular" && (

              <div
                className="aviso-admision"
                role="status"
              >

                <strong>Importante:</strong>

                <p>
                  Para este médico debes validar tu seguro
                  en admisión antes de la hora.
                </p>

              </div>

          )}

          {/* CONFIRMACIÓN DE LA RESERVA */}

          {lista ? (

            <div
              className="cita-lista-box"
              role="status"
            >

              <div
                className="icono-reserva-exitosa"
                aria-hidden="true"
              >
                ✓
              </div>

              <strong>Cita registrada</strong>

              <p>
                Tu reserva de demostración se ha registrado
                correctamente.
              </p>

              <div className="datos-reserva-confirmada">

                <p>
                  <strong>Paciente:</strong>{" "}
                  {pacienteInfo?.paciente ?? nombrePaciente}
                </p>

                <p>
                  <strong>DNI:</strong>{" "}
                  {pacienteInfo?.dni ?? dni}
                </p>

                <p>
                  <strong>Cobertura:</strong>{" "}
                  {pacienteInfo?.cobertura ?? cobertura}
                </p>

              </div>

              <button
                type="button"
                className="btn-otra"
                onClick={limpiarTodo}
              >
                Nueva reserva
              </button>

            </div>

          ) : (

            <>

              <h3 className="titulo-resumen-reserva">
                Datos del paciente
              </h3>

              <p className="descripcion-form-reserva">
                Completa los siguientes datos para confirmar
                tu cita médica.
              </p>

              {/* FORMULARIO */}

              <form
                className="form-cita"
                onSubmit={enviarReserva}
              >

                <div className="campo-reserva">

                  <label htmlFor="dni-reserva">
                    Número de DNI
                  </label>

                  <input
                    id="dni-reserva"
                    type="text"
                    inputMode="numeric"
                    maxLength={8}
                    placeholder="DNI (8 números)"
                    value={dni}
                    onChange={(e) =>
                      setDni(
                        e.target.value.replace(/\D/g, "")
                      )
                    }
                  />

                </div>

                <div className="campo-reserva">

                  <label htmlFor="nombre-reserva">
                    Nombre completo
                  </label>

                  <input
                    id="nombre-reserva"
                    type="text"
                    placeholder="Nombre completo del paciente"
                    value={nombrePaciente}
                    onChange={(e) =>
                      setNombrePaciente(e.target.value)
                    }
                  />

                </div>

                <div className="campo-reserva">

                  <label htmlFor="cobertura-reserva">
                    Tipo de cobertura
                  </label>

                  <select
                    id="cobertura-reserva"
                    value={cobertura}
                    onChange={(e) =>
                      setCobertura(e.target.value)
                    }
                  >

                    <option value="Particular">
                      Particular
                    </option>

                    <option value="Seguro / EPS">
                      Seguro / EPS
                    </option>

                    <option value="PlanSalud">
                      PlanSalud CRP
                    </option>

                  </select>

                </div>

                {/* MENSAJE DE ERROR */}

                {errorForm && (

                  <span
                    className="error-msg"
                    role="alert"
                  >
                    {errorForm}
                  </span>

                )}

                {/* BOTONES DEL FORMULARIO */}

                <div className="fila-botones">

                  <button
                    type="button"
                    className="btn-cancelar"
                    onClick={limpiarTodo}
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    className="btn-confirmar"
                  >
                    Reservar
                  </button>

                </div>

              </form>

            </>

          )}

          <p className="aviso-reserva-demo">
            Prototipo académico. Utiliza datos ficticios.
            Esta reserva no genera una cita médica real.
          </p>

        </div>

      </div>

    </div>

  );
}

export default PanelReserva;