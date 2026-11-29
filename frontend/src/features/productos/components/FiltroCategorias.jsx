import { OPCIONES_JUGADORES } from "../productos.service";
import "./FiltroCategorias.css";

const DURACION_MIN = 15;
const DURACION_MAX = 120;

const OPCIONES_EDAD = [6, 8, 10, 12, 14];

// Filtros: recibe los filtros actuales y avisa los cambios con onCambiar(nuevosFiltros).
export default function FiltroCategorias({
  categorias,
  filtros,
  onCambiar,
  onLimpiar,
}) {
  const alternar = (lista, valor) =>
    lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor];

  const duracion = filtros.duracion ?? DURACION_MAX;

  return (
    <aside className="filtros">
      <h2 className="filtros__titulo">Filtrar juegos</h2>

      <fieldset className="filtros__grupo">
        <legend>Categoría</legend>
        {categorias.map((c) => (
          <div className="form-check" key={c.nombre}>
            <input
              className="form-check-input"
              type="checkbox"
              id={`cat-${c.nombre}`}
              checked={filtros.categorias.includes(c.nombre)}
              onChange={() =>
                onCambiar({
                  ...filtros,
                  categorias: alternar(filtros.categorias, c.nombre),
                })
              }
            />
            <label className="form-check-label" htmlFor={`cat-${c.nombre}`}>
              {c.nombre} <span className="filtros__cantidad">({c.cantidad})</span>
            </label>
          </div>
        ))}
      </fieldset>

      <fieldset className="filtros__grupo">
        <legend>Cantidad de jugadores</legend>
        {OPCIONES_JUGADORES.map((o) => (
          <div className="form-check" key={o.valor}>
            <input
              className="form-check-input"
              type="checkbox"
              id={`jug-${o.valor}`}
              checked={filtros.jugadores.includes(o.valor)}
              onChange={() =>
                onCambiar({
                  ...filtros,
                  jugadores: alternar(filtros.jugadores, o.valor),
                })
              }
            />
            <label className="form-check-label" htmlFor={`jug-${o.valor}`}>
              {o.texto}
            </label>
          </div>
        ))}
      </fieldset>

      <div className="filtros__grupo">
        <label htmlFor="filtro-edad" className="filtros__legend">
          Edad mínima
        </label>
        <select
          id="filtro-edad"
          className="form-select"
          value={filtros.edad ?? ""}
          onChange={(e) =>
            onCambiar({
              ...filtros,
              edad: e.target.value ? Number(e.target.value) : null,
            })
          }
        >
          <option value="">Cualquier edad</option>
          {OPCIONES_EDAD.map((e) => (
            <option key={e} value={e}>
              Para {e} años
            </option>
          ))}
        </select>
      </div>

      <div className="filtros__grupo">
        <label htmlFor="filtro-duracion" className="filtros__legend">
          Duración
        </label>
        <div className="filtros__rango-extremos">
          <span>{DURACION_MIN} min</span>
          <span>{DURACION_MAX}+ min</span>
        </div>
        <input
          id="filtro-duracion"
          type="range"
          className="form-range"
          min={DURACION_MIN}
          max={DURACION_MAX}
          step={5}
          value={duracion}
          onChange={(e) => {
            const v = Number(e.target.value);
            onCambiar({ ...filtros, duracion: v >= DURACION_MAX ? null : v });
          }}
        />
        <p className="filtros__rango-valor">
          {filtros.duracion ? `Hasta ${filtros.duracion} minutos` : "Sin límite"}
        </p>
      </div>

      <button
        type="button"
        className="btn btn-outline-primary w-100"
        onClick={onLimpiar}
      >
        Limpiar filtros
      </button>
    </aside>
  );
}
