import "./BuscadorDoctores.css";

function BuscadorDoctores({
  especialidades,
  sedes,
  espElegida,
  setEspElegida,
  sedeElegida,
  setSedeElegida,
  textoBuscar,
  setTextoBuscar
}) {
  return (
    <div className="caja-filtros">
      <div className="fila-busqueda">
        <input
          type="text"
          className="input-buscar"
          placeholder="Buscar médico o especialidad..."
          value={textoBuscar}
          onChange={(e) => setTextoBuscar(e.target.value)}
        />

        <select
          className="select-sede"
          value={sedeElegida}
          onChange={(e) => setSedeElegida(e.target.value)}
        >
          {sedes.map((s) => (
            <option key={s} value={s}>
              {s === "Todas" ? "Todas las sedes" : s}
            </option>
          ))}
        </select>
      </div>

      <div className="lista-chips">
        {especialidades.map((esp) => (
          <button
            key={esp}
            type="button"
            className={espElegida === esp ? "chip-esp activo" : "chip-esp"}
            onClick={() => setEspElegida(esp)}
          >
            {esp}
          </button>
        ))}
      </div>
    </div>
  );
}

export default BuscadorDoctores;