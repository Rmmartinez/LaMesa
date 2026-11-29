export default function Paginado({ paginaActual, totalPaginas, onCambiar }) {
  if (totalPaginas <= 1) return null;

  const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1);

  return (
    <nav aria-label="Paginado del catálogo" className="mt-5">
      <ul className="pagination justify-content-center">
        <li className={`page-item ${paginaActual === 1 ? "disabled" : ""}`}>
          <button
            type="button"
            className="page-link"
            onClick={() => onCambiar(paginaActual - 1)}
            disabled={paginaActual === 1}
          >
            « Anterior
          </button>
        </li>

        {paginas.map((n) => (
          <li
            key={n}
            className={`page-item ${n === paginaActual ? "active" : ""}`}
          >
            <button
              type="button"
              className="page-link"
              onClick={() => onCambiar(n)}
              aria-current={n === paginaActual ? "page" : undefined}
            >
              {n}
            </button>
          </li>
        ))}

        <li
          className={`page-item ${paginaActual === totalPaginas ? "disabled" : ""}`}
        >
          <button
            type="button"
            className="page-link"
            onClick={() => onCambiar(paginaActual + 1)}
            disabled={paginaActual === totalPaginas}
          >
            Siguiente »
          </button>
        </li>
      </ul>
    </nav>
  );
}
