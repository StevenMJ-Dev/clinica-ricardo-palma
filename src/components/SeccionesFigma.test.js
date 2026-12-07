
import {
  render,
  screen,
  fireEvent,
  within
} from "@testing-library/react";

import SeccionesFigma from "./SeccionesFigma";

// DATOS DE PRUEBA

const articulosPrueba = [
  {
    id: 1,
    img: "/img/blog1.jpeg",
    categoria: "Prevención",
    fecha: "06/12/2026",
    titulo: "Consejos para cuidar tu corazón",
    resumen: "Recomendaciones para mantener una vida saludable.",
    url: "https://example.com/articulo-corazon"
  },
  {
    id: 2,
    img: "/img/blog2.jpeg",
    categoria: "Otros Salud",
    fecha: "05/12/2026",
    titulo: "Importancia de una buena alimentación",
    resumen: "Conoce los beneficios de una alimentación equilibrada.",
    url: "https://example.com/articulo-alimentacion"
  },
  {
    id: 3,
    img: "/img/blog3.jpeg",
    categoria: "Bienestar",
    fecha: "04/12/2026",
    titulo: "Hábitos para mejorar tu bienestar",
    resumen: "Pequeños cambios para mejorar tu calidad de vida."
  }
];

// CONFIGURACIÓN DE LAS PRUEBAS

function renderInicio(props = {}) {
  const propiedades = {
    articulos: articulosPrueba,
    onIrEspecialidades: jest.fn(),
    ...props
  };

  render(<SeccionesFigma {...propiedades} />);

  return propiedades;
}

// PRUEBAS DE LA PÁGINA PRINCIPAL

describe("Página principal de la clínica", () => {

  test("Muestra el contenido principal de la página", () => {
    renderInicio();

    expect(
      screen.getByRole("main")
    ).toBeInTheDocument();
  });

  test("Muestra el título principal", () => {
    renderInicio();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Evolucionamos.*para cuidarte mejor/
      })
    ).toBeInTheDocument();
  });

  test("Muestra el mensaje de bienvenida", () => {
    renderInicio();

    expect(
      screen.getByText(
        "Cuidamos de ti y de tu familia."
      )
    ).toBeInTheDocument();
  });

  test("La imagen principal tiene texto alternativo", () => {
    renderInicio();

    expect(
      screen.getByAltText(
        "Madre e hija compartiendo un momento en familia"
      )
    ).toBeInTheDocument();
  });

});

// PRUEBAS DE ACCESOS RÁPIDOS

describe("Accesos rápidos a servicios", () => {

  test("Muestra la sección de servicios", () => {
    renderInicio();

    expect(
      screen.getByRole("region", {
        name: "¿Qué necesitas hoy?"
      })
    ).toBeInTheDocument();
  });

  test("Muestra las tres tarjetas de servicios", () => {
    renderInicio();

    const seccion = screen.getByRole("region", {
      name: "¿Qué necesitas hoy?"
    });

    expect(
      within(seccion).getAllByRole("article")
    ).toHaveLength(3);
  });

  test("Muestra el acceso a especialidades médicas", () => {
    renderInicio();

    expect(
      screen.getByRole("heading", {
        name: "Especialidades médicas"
      })
    ).toBeInTheDocument();
  });

  test("Permite navegar hacia especialidades", () => {
    const props = renderInicio();

    fireEvent.click(
      screen.getByRole("button", {
        name: /Ver especialidades/
      })
    );

    expect(
      props.onIrEspecialidades
    ).toHaveBeenCalledTimes(1);
  });

  test("El enlace de maternidad tiene la dirección configurada", () => {
    renderInicio();

    expect(
      screen.getByRole("link", {
        name: /Ver paquetes/
      })
    ).toHaveAttribute(
      "href",
      "https://www.crp.com.pe/productos/maternidad/"
    );
  });

  test("El enlace de atención al paciente tiene la dirección configurada", () => {
    renderInicio();

    expect(
      screen.getByRole("link", {
        name: /Obtener ayuda/
      })
    ).toHaveAttribute(
      "href",
      "https://www.crp.com.pe/atencion-al-usuario/"
    );
  });

});

// PRUEBAS DE ARTÍCULOS DE SALUD

describe("Artículos de salud", () => {

  test("Muestra la sección de artículos", () => {
    renderInicio();

    expect(
      screen.getByRole("region", {
        name: "Consejos para cuidar tu salud"
      })
    ).toBeInTheDocument();
  });

  test("Muestra todos los artículos recibidos", () => {
    renderInicio();

    const seccion = screen.getByRole("region", {
      name: "Consejos para cuidar tu salud"
    });

    expect(
      within(seccion).getAllByRole("article")
    ).toHaveLength(3);
  });

  test("Muestra el título y resumen del artículo", () => {
    renderInicio();

    expect(
      screen.getByRole("heading", {
        name: articulosPrueba[0].titulo
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText(articulosPrueba[0].resumen)
    ).toBeInTheDocument();
  });

  test("Muestra la fecha de publicación", () => {
    renderInicio();

    expect(
      screen.getByText(articulosPrueba[0].fecha)
    ).toBeInTheDocument();
  });

  test("Muestra correctamente una categoría normal", () => {
    renderInicio();

    expect(
      screen.getByText("Prevención")
    ).toHaveClass("pill-cat");
  });

  test("Simplifica la categoría Otros Salud", () => {
    renderInicio();

    expect(
      screen.getByText("Salud", {
        exact: true
      })
    ).toHaveClass("pill-cat", "azul");

    expect(
      screen.queryByText("Otros Salud")
    ).not.toBeInTheDocument();
  });

  test("Muestra el enlace para leer un artículo", () => {
    renderInicio();

    expect(
      screen.getByRole("link", {
        name: `Leer artículo: ${articulosPrueba[0].titulo}`
      })
    ).toHaveAttribute(
      "href",
      articulosPrueba[0].url
    );
  });

  test("No muestra un enlace si el artículo no tiene URL", () => {
    renderInicio();

    expect(
      screen.queryByRole("link", {
        name: `Leer artículo: ${articulosPrueba[2].titulo}`
      })
    ).not.toBeInTheDocument();
  });

  test("El botón de todos los artículos dirige al blog", () => {
    renderInicio();

    expect(
      screen.getByRole("link", {
        name: /Ver todos los artículos/
      })
    ).toHaveAttribute(
      "href",
      "https://www.crp.com.pe/blog/"
    );
  });

  test("Funciona correctamente con una lista vacía", () => {
    renderInicio({
      articulos: []
    });

    const seccion = screen.getByRole("region", {
      name: "Consejos para cuidar tu salud"
    });

    expect(
      within(seccion).queryAllByRole("article")
    ).toHaveLength(0);

    expect(
      within(seccion).getByRole("link", {
        name: /Ver todos los artículos/
      })
    ).toBeInTheDocument();
  });

  test("Funciona sin recibir la propiedad articulos", () => {
    render(
      <SeccionesFigma
        onIrEspecialidades={jest.fn()}
      />
    );

    expect(
      screen.getByRole("main")
    ).toBeInTheDocument();

    const seccion = screen.getByRole("region", {
      name: "Consejos para cuidar tu salud"
    });

    expect(
      within(seccion).queryAllByRole("article")
    ).toHaveLength(0);
  });

});

// PRUEBAS DE CARGA DE IMÁGENES

describe("Imágenes de los artículos", () => {

  test("Las imágenes decorativas tienen alt vacío y carga diferida", () => {
    renderInicio();

    const seccion = screen.getByRole("region", {
      name: "Consejos para cuidar tu salud"
    });

    const tarjetas = within(seccion).getAllByRole("article");

    const imagen = tarjetas[0].querySelector("img");

    expect(imagen).toHaveAttribute("alt", "");

    expect(imagen).toHaveAttribute(
      "loading",
      "lazy"
    );

    expect(imagen).toHaveAttribute(
      "src",
      articulosPrueba[0].img
    );
  });

  test("Muestra una alternativa cuando falla una imagen", () => {
    renderInicio();

    const seccion = screen.getByRole("region", {
      name: "Consejos para cuidar tu salud"
    });

    const tarjetas = within(seccion).getAllByRole("article");

    const imagen = tarjetas[0].querySelector("img");

    fireEvent.error(imagen);

    expect(
      within(tarjetas[0]).getByText(
        "Consejos de salud"
      )
    ).toBeInTheDocument();

    expect(
      tarjetas[0].querySelector("img")
    ).not.toBeInTheDocument();
  });

  test("El error de una imagen no afecta a los demás artículos", () => {
    renderInicio();

    const seccion = screen.getByRole("region", {
      name: "Consejos para cuidar tu salud"
    });

    const tarjetas = within(seccion).getAllByRole("article");

    fireEvent.error(
      tarjetas[0].querySelector("img")
    );

    expect(
      tarjetas[1].querySelector("img")
    ).toBeInTheDocument();

    expect(
      tarjetas[2].querySelector("img")
    ).toBeInTheDocument();
  });

});
