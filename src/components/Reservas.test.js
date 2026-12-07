import {
  render,
  screen,
  fireEvent,
  within
} from "@testing-library/react";

import CardDoctor from "./CardDoctor";
import PanelReserva from "./PanelReserva";

// COMPATIBILIDAD DE DIALOG CON JEST

beforeAll(() => {
  if (!HTMLDialogElement.prototype.showModal) {
    Object.defineProperty(
      HTMLDialogElement.prototype,
      "showModal",
      {
        configurable: true,
        writable: true,
        value: function () {
          this.setAttribute("open", "");
        }
      }
    );
  }

  if (!HTMLDialogElement.prototype.close) {
    Object.defineProperty(
      HTMLDialogElement.prototype,
      "close",
      {
        configurable: true,
        writable: true,
        value: function () {
          this.removeAttribute("open");
          this.dispatchEvent(new Event("close"));
        }
      }
    );
  }
});

// DATOS SIMULADOS PARA LAS PRUEBAS

const doctor = {
  id: 1,
  nombre: "Dr. Carlos Paredes",
  especialidad: "Cardiología",
  sede: "Sede San Isidro",
  cmp: "051934",
  validacionWeb: true,
  horas: ["09:00 AM", "11:30 AM", "04:00 PM"]
};

const cita = {
  docId: doctor.id,
  doctor: doctor.nombre,
  especialidad: doctor.especialidad,
  sede: doctor.sede,
  validacionWeb: doctor.validacionWeb,
  hora: "09:00 AM"
};

// PRUEBAS DE LAS TARJETAS DE MÉDICOS

describe("Pruebas de tarjetas de médicos", () => {

  test("Muestra la información del médico", () => {

    const { container } = render(
      <CardDoctor
        doc={doctor}
        citaActual={null}
        alElegirHora={jest.fn()}
      />
    );

    const datosDoctor = within(
      container.querySelector(".datos-doctor")
    );

    expect(
      datosDoctor.getByText("Dr. Carlos Paredes")
    ).toBeInTheDocument();

    expect(
      datosDoctor.getByText("Cardiología")
    ).toBeInTheDocument();

    expect(
      datosDoctor.getByText("Sede San Isidro")
    ).toBeInTheDocument();

  });

  test("Muestra los horarios al presionar Agendar cita", () => {

    const { container } = render(
      <CardDoctor
        doc={doctor}
        citaActual={null}
        alElegirHora={jest.fn()}
      />
    );

    const acciones = within(
      container.querySelector(".acciones-doctor")
    );

    fireEvent.click(
      acciones.getByRole("button", {
        name: "Agendar cita"
      })
    );

    doctor.horas.forEach((hora) => {
      expect(
        screen.getByRole("button", {
          name: hora
        })
      ).toBeInTheDocument();
    });

  });

  test("Permite seleccionar un horario", () => {

    const alElegirHora = jest.fn();

    const { container } = render(
      <CardDoctor
        doc={doctor}
        citaActual={null}
        alElegirHora={alElegirHora}
      />
    );

    const acciones = within(
      container.querySelector(".acciones-doctor")
    );

    fireEvent.click(
      acciones.getByRole("button", {
        name: "Agendar cita"
      })
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "09:00 AM"
      })
    );

    expect(alElegirHora).toHaveBeenCalledWith(cita);

  });

  test("Resalta el horario seleccionado", () => {

    const alElegirHora = jest.fn();

    const { rerender, container } = render(
      <CardDoctor
        doc={doctor}
        citaActual={null}
        alElegirHora={alElegirHora}
      />
    );

    const acciones = within(
      container.querySelector(".acciones-doctor")
    );

    fireEvent.click(
      acciones.getByRole("button", {
        name: "Agendar cita"
      })
    );

    rerender(
      <CardDoctor
        doc={doctor}
        citaActual={cita}
        alElegirHora={alElegirHora}
      />
    );

    const horario = screen.getByRole("button", {
      name: "09:00 AM"
    });

    expect(horario).toHaveClass("elegida");

    expect(horario).toHaveAttribute(
      "aria-pressed",
      "true"
    );

  });

  test("Muestra el perfil del especialista", () => {

    const { container } = render(
      <CardDoctor
        doc={doctor}
        citaActual={null}
        alElegirHora={jest.fn()}
      />
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Ver perfil"
      })
    );

    const modal = container.querySelector(
      ".modal-perfil-doctor"
    );

    expect(modal).toHaveAttribute("open");

    expect(
      within(modal).getByText("Sobre el especialista")
    ).toBeInTheDocument();

    expect(
      within(modal).getByText("Áreas de atención")
    ).toBeInTheDocument();

    expect(
      within(modal).getByText("Información del seguro")
    ).toBeInTheDocument();

  });

  test("Permite cerrar el perfil del especialista", () => {

    const { container } = render(
      <CardDoctor
        doc={doctor}
        citaActual={null}
        alElegirHora={jest.fn()}
      />
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Ver perfil"
      })
    );

    const modal = container.querySelector(
      ".modal-perfil-doctor"
    );

    expect(modal).toHaveAttribute("open");

    fireEvent.click(
      within(modal).getByRole("button", {
        name: "Cerrar",
        exact: true
      })
    );

    expect(modal).not.toHaveAttribute("open");

    expect(
      screen.getByRole("button", {
        name: "Ver perfil"
      })
    ).toHaveAttribute("aria-expanded", "false");

  });

});

// PRUEBAS DEL PANEL DE RESERVAS MÉDICAS

describe("Pruebas del panel de reservas médicas", () => {

  test("Solicita seleccionar un médico y horario", () => {

    render(
      <PanelReserva
        cita={null}
        lista={false}
        onConfirmar={jest.fn()}
        onReset={jest.fn()}
      />
    );

    expect(
      screen.getByText(
        /Selecciona un médico y un horario/
      )
    ).toBeInTheDocument();

  });

  test("Abre la ventana emergente de reserva", () => {

    render(
      <PanelReserva
        cita={cita}
        lista={false}
        onConfirmar={jest.fn()}
        onReset={jest.fn()}
      />
    );

    expect(
      screen.getByRole("dialog")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Resumen de cita")
    ).toBeInTheDocument();

  });

  test("Valida los datos obligatorios del paciente", () => {

    const onConfirmar = jest.fn();

    render(
      <PanelReserva
        cita={cita}
        lista={false}
        onConfirmar={onConfirmar}
        onReset={jest.fn()}
      />
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Reservar"
      })
    );

    expect(
      screen.getByRole("alert")
    ).toBeInTheDocument();

    expect(onConfirmar).not.toHaveBeenCalled();

  });

  test("El DNI solamente acepta números", () => {

    render(
      <PanelReserva
        cita={cita}
        lista={false}
        onConfirmar={jest.fn()}
        onReset={jest.fn()}
      />
    );

    const campoDni = screen.getByLabelText(
      "Número de DNI"
    );

    fireEvent.change(campoDni, {
      target: {
        value: "12ab34"
      }
    });

    expect(campoDni).toHaveValue("1234");

  });

  test("Rechaza un DNI incompleto", () => {

    const onConfirmar = jest.fn();

    render(
      <PanelReserva
        cita={cita}
        lista={false}
        onConfirmar={onConfirmar}
        onReset={jest.fn()}
      />
    );

    fireEvent.change(
      screen.getByLabelText("Número de DNI"),
      {
        target: {
          value: "1234567"
        }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Nombre completo"),
      {
        target: {
          value: "Paciente de Prueba"
        }
      }
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Reservar"
      })
    );

    expect(
      screen.getByRole("alert")
    ).toBeInTheDocument();

    expect(onConfirmar).not.toHaveBeenCalled();

  });

  test("Permite confirmar una reserva con datos válidos", () => {

    const onConfirmar = jest.fn();

    render(
      <PanelReserva
        cita={cita}
        lista={false}
        onConfirmar={onConfirmar}
        onReset={jest.fn()}
      />
    );

    fireEvent.change(
      screen.getByLabelText("Número de DNI"),
      {
        target: {
          value: "12345678"
        }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Nombre completo"),
      {
        target: {
          value: "Paciente de Prueba"
        }
      }
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Reservar"
      })
    );

    expect(onConfirmar).toHaveBeenCalledWith({
      dni: "12345678",
      paciente: "Paciente de Prueba",
      cobertura: "Particular"
    });

  });

  test("Muestra el aviso de validación presencial del seguro", () => {

    render(
      <PanelReserva
        cita={{
          ...cita,
          validacionWeb: false
        }}
        lista={false}
        onConfirmar={jest.fn()}
        onReset={jest.fn()}
      />
    );

    fireEvent.change(
      screen.getByLabelText("Tipo de cobertura"),
      {
        target: {
          value: "Seguro / EPS"
        }
      }
    );

    expect(
      screen.getByText(
        /debes validar tu seguro en admisión/
      )
    ).toBeInTheDocument();

  });

  test("Permite cancelar una reserva", () => {

    const onReset = jest.fn();

    render(
      <PanelReserva
        cita={cita}
        lista={false}
        onConfirmar={jest.fn()}
        onReset={onReset}
      />
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Cancelar"
      })
    );

    expect(onReset).toHaveBeenCalledTimes(1);

  });

  test("Permite cerrar la reserva con la tecla Escape", () => {

    const onReset = jest.fn();

    render(
      <PanelReserva
        cita={cita}
        lista={false}
        onConfirmar={jest.fn()}
        onReset={onReset}
      />
    );

    fireEvent.keyDown(document, {
      key: "Escape"
    });

    expect(onReset).toHaveBeenCalledTimes(1);

  });

  test("Muestra la confirmación y permite iniciar otra reserva", () => {

    const onReset = jest.fn();

    render(
      <PanelReserva
        cita={cita}
        lista={true}
        pacienteInfo={{
          dni: "12345678",
          paciente: "Paciente de Prueba",
          cobertura: "Particular"
        }}
        onConfirmar={jest.fn()}
        onReset={onReset}
      />
    );

    expect(
      screen.getByText("Cita registrada")
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Paciente de Prueba/)
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Nueva reserva"
      })
    );

    expect(onReset).toHaveBeenCalledTimes(1);

  });

});