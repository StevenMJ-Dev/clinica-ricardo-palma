
import { render, screen, fireEvent } from "@testing-library/react";
import Especialidades from "./Especialidades";
import { especialidadesList } from "../data/datosClinica";

describe("Pruebas de especialidades médicas", () => {

  let onSeleccionarEspecialidad;
  let onVolver;

  beforeEach(() => {
    onSeleccionarEspecialidad = jest.fn();
    onVolver = jest.fn();

    render(
      <Especialidades
        especialidades={especialidadesList}
        onSeleccionarEspecialidad={onSeleccionarEspecialidad}
        onVolver={onVolver}
      />
    );
  });

  test("Muestra las cinco especialidades médicas", () => {
    expect(
      screen.getAllByRole("article")
    ).toHaveLength(5);

    expect(
      screen.getByText("5 especialidades encontradas")
    ).toBeInTheDocument();
  });

  test("Permite buscar especialidades sin tildes", () => {
    fireEvent.change(
      screen.getByRole("searchbox"),
      { target: { value: "cardiologia" } }
    );

    expect(
      screen.getByRole("heading", {
        name: "Cardiología"
      })
    ).toBeInTheDocument();

    expect(
      screen.getAllByRole("article")
    ).toHaveLength(1);
  });

  test("Muestra un mensaje cuando no hay resultados", () => {
    fireEvent.change(
      screen.getByRole("searchbox"),
      { target: { value: "xyz" } }
    );

    expect(
      screen.getByText("No encontramos especialidades")
    ).toBeInTheDocument();

    expect(
      screen.queryAllByRole("article")
    ).toHaveLength(0);
  });

  test("Permite limpiar la búsqueda", () => {
    const buscador = screen.getByRole("searchbox");

    fireEvent.change(buscador, {
      target: { value: "Pediatría" }
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Limpiar"
      })
    );

    expect(buscador).toHaveValue("");

    expect(
      screen.getAllByRole("article")
    ).toHaveLength(5);
  });

  test("Permite recuperar todas las especialidades", () => {
    fireEvent.change(
      screen.getByRole("searchbox"),
      { target: { value: "xyz" } }
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Ver todas las especialidades"
      })
    );

    expect(
      screen.getAllByRole("article")
    ).toHaveLength(5);
  });

  test("Permite seleccionar una especialidad médica", () => {
    fireEvent.click(
      screen.getByRole("button", {
        name: "Ver médicos de Cardiología"
      })
    );

    expect(
      onSeleccionarEspecialidad
    ).toHaveBeenCalledWith("Cardiología");
  });

  test("El botón volver ejecuta la navegación", () => {
    fireEvent.click(
      screen.getByRole("button", {
        name: /volver al inicio/i
      })
    );

    expect(onVolver).toHaveBeenCalledTimes(1);
  });

});
