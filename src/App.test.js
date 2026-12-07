
import { render, screen, fireEvent } from "@testing-library/react";
import FooterClinica from "./components/FooterClinica";

describe("Pruebas del Footer de la Clínica Ricardo Palma", () => {

  let onIrInicio;
  let onIrEspecialidades;
  let onIrAgendar;

  beforeEach(() => {
    onIrInicio = jest.fn();
    onIrEspecialidades = jest.fn();
    onIrAgendar = jest.fn();

    render(
      <FooterClinica
        onIrInicio={onIrInicio}
        onIrEspecialidades={onIrEspecialidades}
        onIrAgendar={onIrAgendar}
      />
    );
  });

  test("Muestra la información de contacto", () => {
    expect(
      screen.getByText("contacto@crp.com.pe")
    ).toBeInTheDocument();
  });

  test("Muestra los horarios de emergencia", () => {
    expect(
      screen.getByText("Emergencias 24/7")
    ).toBeInTheDocument();
  });

  test("El botón Inicio ejecuta la navegación", () => {
    fireEvent.click(
      screen.getByRole("button", { name: "Inicio" })
    );

    expect(onIrInicio).toHaveBeenCalledTimes(1);
  });

  test("El botón Especialidades ejecuta la navegación", () => {
    fireEvent.click(
      screen.getByRole("button", {
        name: "Especialidades médicas"
      })
    );

    expect(onIrEspecialidades).toHaveBeenCalledTimes(1);
  });

  test("El botón Agendar cita ejecuta la navegación", () => {
    fireEvent.click(
      screen.getByRole("button", {
        name: /agendar cita/i
      })
    );

    expect(onIrAgendar).toHaveBeenCalledTimes(1);
  });

  test("El enlace del blog tiene la dirección correcta", () => {
    expect(
      screen.getByRole("link", {
        name: "Blog de salud"
      })
    ).toHaveAttribute(
      "href",
      "https://www.crp.com.pe/blog/"
    );
  });

});
