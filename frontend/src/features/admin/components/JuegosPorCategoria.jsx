// Devuelve [{ categoria, cantidad }] de mayor a menor (a igual cantidad, alfabético)
function contarPorCategoria(productos) {
  const conteo = new Map();
  productos.forEach((producto) => {
    (producto.categoria ?? []).forEach((categoria) => {
      conteo.set(categoria, (conteo.get(categoria) ?? 0) + 1);
    });
  });

  return [...conteo]
    .map(([categoria, cantidad]) => ({ categoria, cantidad }))
    .sort(
      (a, b) =>
        b.cantidad - a.cantidad || a.categoria.localeCompare(b.categoria, "es"),
    );
}

function JuegosPorCategoria({ productos }) {
  const datos = contarPorCategoria(productos);
  // Están ordenados: el primero es el máximo y ocupa todo el ancho disponible
  const maximo = datos[0]?.cantidad;

  return (
    <section className="border rounded-3 p-3">
      <h2 className="fs-5 mb-1" id="titulo-categorias">
        Juegos por categoría
      </h2>
      <p className="text-body-secondary small">
        Un juego puede pertenecer a más de una categoría.
      </p>

      {datos.length === 0 ? (
        <p className="mb-0">No hay categorías para mostrar.</p>
      ) : (
        <table
          className="table table-borderless table-hover align-middle mb-0"
          aria-labelledby="titulo-categorias"
        >
          <thead className="visually-hidden">
            <tr>
              <th scope="col">Categoría</th>
              <th scope="col">Cantidad de juegos</th>
            </tr>
          </thead>
          <tbody>
            {datos.map(({ categoria, cantidad }) => (
              <tr key={categoria}>
                <th scope="row" className="fw-normal text-nowrap">
                  {categoria}
                </th>
                <td className="w-100">
                  <div className="d-flex align-items-center gap-2">
                    {/* Se reservan 3rem para que el número entre al lado de la barra */}
                    <div
                      className="bg-secondary flex-shrink-0"
                      style={{
                        width: `calc((100% - 3rem) * ${cantidad / maximo})`,
                        height: 16,
                        borderRadius: "0 4px 4px 0",
                      }}
                      aria-hidden="true"
                    />
                    <span>{cantidad}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default JuegosPorCategoria;
