
import { render, screen, fireEvent } from "@testing-library/react";
import HeaderClinica from "./HeaderClinica";

// CONFIGURACIÓN DE LAS PRUEBAS

function renderHeader(props = {}) {
  const propiedades = {
    altoContraste: false,
    setAltoContraste: jest.fn(),
    textoBuscar: "",
    setTextoBuscar: jest.fn(),
    onIrAgendar: jest.fn(),
    onIrBuscar: jest.fn(),
    onIrEspecialidades: jest.fn(),
    onIrInicio: jest.fn(),
    pagina: "inicio",
    ...props
  };

  render(<HeaderClinica {...propiedades} />);

  return propiedades;
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
  jest.restoreAllMocks();
});

// PRUEBAS DE NAVEGACIÓN

describe("Navegación principal", () => {

  test("Muestra el logo de la clínica", () => {
    renderHeader();

    expect(
      screen.getByAltText("Clínica Ricardo Palma")
    ).toBeInTheDocument();
  });

  test("Permite regresar al inicio desde el logo", () => {
    const props = renderHeader();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Volver a la página principal"
      })
    );

    expect(props.onIrInicio).toHaveBeenCalledTimes(1);
  });

  test("Permite ingresar a la reserva de citas", () => {
    const props = renderHeader({
      textoBuscar: "Cardiología"
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Agendar cita",
        exact: true
      })
    );

    expect(props.onIrAgendar).toHaveBeenCalledTimes(1);
    expect(props.setTextoBuscar).toHaveBeenCalledWith("");
  });

  test("Permite ingresar a especialidades", () => {
    const props = renderHeader();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Especialidades"
      })
    );

    expect(
      props.onIrEspecialidades
    ).toHaveBeenCalledTimes(1);
  });

  test("Identifica la página de especialidades activa", () => {
    renderHeader({
      pagina: "especialidades"
    });

    expect(
      screen.getByRole("button", {
        name: "Especialidades"
      })
    ).toHaveAttribute("aria-current", "page");
  });

  test("El enlace del blog tiene la dirección configurada", () => {
    renderHeader();

    expect(
      screen.getByRole("link", {
        name: "Blog, sitio externo"
      })
    ).toHaveAttribute(
      "href",
      "https://www.crp.com.pe/blog/"
    );
  });

  test("El teléfono permite iniciar una llamada", () => {
    renderHeader();

    expect(
      screen.getByRole("link", {
        name: /224-2224/
      })
    ).toHaveAttribute(
      "href",
      "tel:+5112242224"
    );
  });

});

// PRUEBAS DE MENÚS DESPLEGABLES

describe("Menús desplegables", () => {

  test.each([
    ["PlanSalud", "Beneficios de PlanSalud, sitio externo"],
    ["Servicios", "Cirugía Robótica, sitio externo"],
    ["Productos", "Maternidad, sitio externo"],
    ["Para empresas", "Contactarme, sitio externo"]
  ])(
    "Permite abrir el menú %s",
    (menu, enlace) => {

      renderHeader();

      const boton = screen.getByRole("button", {
        name: menu,
        exact: true
      });

      fireEvent.click(boton);

      expect(boton).toHaveAttribute(
        "aria-expanded",
        "true"
      );

      expect(
        screen.getByRole("link", {
          name: enlace
        })
      ).toBeVisible();

    }
  );

  test("Permite cerrar un menú al presionarlo nuevamente", () => {
    renderHeader();

    const boton = screen.getByRole("button", {
      name: "Servicios"
    });

    fireEvent.click(boton);
    fireEvent.click(boton);

    expect(boton).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });

  test("Solo mantiene un menú desplegable abierto", () => {
    renderHeader();

    const servicios = screen.getByRole("button", {
      name: "Servicios"
    });

    const productos = screen.getByRole("button", {
      name: "Productos"
    });

    fireEvent.click(servicios);
    fireEvent.click(productos);

    expect(servicios).toHaveAttribute(
      "aria-expanded",
      "false"
    );

    expect(productos).toHaveAttribute(
      "aria-expanded",
      "true"
    );
  });

  test("Cierra el menú al presionar fuera de la cabecera", () => {
    renderHeader();

    const boton = screen.getByRole("button", {
      name: "Servicios"
    });

    fireEvent.click(boton);

    fireEvent.pointerDown(document.body);

    expect(boton).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });

  test("Cierra el menú con Escape y devuelve el enfoque", () => {
    renderHeader();

    const boton = screen.getByRole("button", {
      name: "Servicios"
    });

    fireEvent.click(boton);

    fireEvent.keyDown(document, {
      key: "Escape"
    });

    expect(boton).toHaveAttribute(
      "aria-expanded",
      "false"
    );

    expect(boton).toHaveFocus();
  });

  test("Citas Médicas dirige a la reserva interna", () => {
    const props = renderHeader();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Servicios"
      })
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Citas Médicas"
      })
    );

    expect(
      props.onIrAgendar
    ).toHaveBeenCalledTimes(1);
  });

});

// PRUEBAS DEL BUSCADOR

describe("Buscador de médicos y especialidades", () => {

  test("Permite escribir una especialidad", () => {
    const props = renderHeader();

    fireEvent.change(
      screen.getByRole("searchbox"),
      {
        target: {
          value: "Pediatría"
        }
      }
    );

    expect(
      props.setTextoBuscar
    ).toHaveBeenCalledWith("Pediatría");
  });

  test("Ejecuta la búsqueda y elimina espacios innecesarios", () => {
    const props = renderHeader({
      textoBuscar: "  Cardiología  "
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Buscar",
        exact: true
      })
    );

    expect(
      props.setTextoBuscar
    ).toHaveBeenCalledWith("Cardiología");

    expect(
      props.onIrBuscar
    ).toHaveBeenCalledTimes(1);
  });

  test("Utiliza la navegación de reserva si no existe onIrBuscar", () => {
    const props = renderHeader({
      onIrBuscar: undefined
    });

    fireEvent.submit(
      screen.getByRole("search")
    );

    expect(
      props.onIrAgendar
    ).toHaveBeenCalledTimes(1);
  });

});

// PRUEBAS DE ACCESIBILIDAD

describe("Accesibilidad y alto contraste", () => {

  test("Permite activar el alto contraste", () => {
    const props = renderHeader();

    const boton = screen.getByRole("button", {
      name: "Alto contraste"
    });

    expect(boton).toHaveAttribute(
      "aria-pressed",
      "false"
    );

    fireEvent.click(boton);

    expect(
      props.setAltoContraste
    ).toHaveBeenCalledWith(true);
  });

  test("Permite desactivar el alto contraste", () => {
    const props = renderHeader({
      altoContraste: true
    });

    const boton = screen.getByRole("button", {
      name: "Alto contraste"
    });

    expect(boton).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    fireEvent.click(boton);

    expect(
      props.setAltoContraste
    ).toHaveBeenCalledWith(false);
  });

  test("Recupera la preferencia de alto contraste guardada", () => {
    localStorage.setItem(
      "crp-alto-contraste",
      "true"
    );

    const props = renderHeader();

    expect(
      props.setAltoContraste
    ).toHaveBeenCalledWith(true);
  });

  test("Continúa funcionando si localStorage no está disponible", () => {
    jest.spyOn(
      Storage.prototype,
      "getItem"
    ).mockImplementation(() => {
      throw new Error("Almacenamiento no disponible");
    });

    renderHeader();

    expect(
      screen.getByRole("button", {
        name: "Alto contraste"
      })
    ).toBeInTheDocument();
  });

});

// PRUEBAS DEL MENÚ MÓVIL

describe("Menú responsive", () => {

  test("Permite abrir y cerrar el menú móvil", () => {
    renderHeader();

    const boton = screen.getByRole("button", {
      name: "Menú",
      exact: true
    });

    fireEvent.click(boton);

    expect(boton).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    expect(
      screen.getByRole("navigation")
    ).toHaveClass("menu-movil-abierto");

    fireEvent.click(boton);

    expect(boton).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });

  test("Permite cerrar el menú móvil con Escape", () => {
    renderHeader();

    const boton = screen.getByRole("button", {
      name: "Menú",
      exact: true
    });

    fireEvent.click(boton);

    fireEvent.keyDown(document, {
      key: "Escape"
    });

    expect(boton).toHaveAttribute(
      "aria-expanded",
      "false"
    );

    expect(boton).toHaveFocus();
  });

  test("Cierra el menú al cambiar a una pantalla de escritorio", () => {
    renderHeader();

    const boton = screen.getByRole("button", {
      name: "Menú",
      exact: true
    });

    fireEvent.click(boton);

    const anchoAnterior = window.innerWidth;

    try {
      window.innerWidth = 1200;

      fireEvent(window, new Event("resize"));

      expect(boton).toHaveAttribute(
        "aria-expanded",
        "false"
      );
    } finally {
      window.innerWidth = anchoAnterior;
    }
  });

});
