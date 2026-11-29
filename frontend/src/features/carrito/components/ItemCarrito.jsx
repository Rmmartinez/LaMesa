import { useState } from "react";
import { formatearPrecio, iniciales } from "../carrito.utils";

export default function ItemCarrito({
  item,
  onCambiarCantidad,
  onEliminar,
  compacto = false,
  soloLectura = false,
}) {
  const [imagenRota, setImagenRota] = useState(false);

  const sinImagen = !item.imagen_url || imagenRota;
  const sinStock = item.stock <= 0;
  const enTope = !sinStock && item.cantidad >= item.stock;
  const subtotal = item.precio * item.cantidad;
  const tamano = compacto ? 64 : 92;

  function restar() {
    onCambiarCantidad?.(item.productoId, item.cantidad - 1);
  }

  function sumar() {
    onCambiarCantidad?.(item.productoId, item.cantidad + 1);
  }

  function eliminar() {
    onEliminar?.(item.productoId);
  }

  return (
    <article className="card">
      <div className={`card-body d-flex gap-3 ${compacto ? "p-2" : "p-3"}`}>
        <div
          className="flex-shrink-0 d-flex align-items-center justify-content-center overflow-hidden rounded bg-light"
          style={{ width: tamano, height: tamano }}
        >
          {sinImagen ? (
            <span className="fw-semibold text-secondary" aria-hidden="true">
              {iniciales(item.nombre)}
            </span>
          ) : (
            <img
              className="w-100 h-100 object-fit-contain"
              src={item.imagen_url}
              alt={`Portada de ${item.nombre}`}
              loading="lazy"
              onError={() => setImagenRota(true)}
            />
          )}
        </div>

        <div
          className="d-flex flex-column flex-grow-1 gap-1"
          style={{ minWidth: 0 }}
        >
          <div className="d-flex align-items-start justify-content-between gap-2">
            <h3 className={`mb-0 fw-semibold ${compacto ? "fs-6" : ""}`}>
              {item.nombre}
            </h3>
            {!soloLectura && (
              <button
                type="button"
                className="btn btn-link btn-sm link-secondary p-0 text-decoration-none flex-shrink-0"
                onClick={eliminar}
                aria-label={`Quitar ${item.nombre} del carrito`}
              >
                Quitar
              </button>
            )}
          </div>

          <p className="mb-0 small text-secondary">
            {formatearPrecio(item.precio)} c/u
          </p>

          <div className="d-flex align-items-center justify-content-between gap-2 mt-auto">
            {soloLectura ? (
              <p className="mb-0 small text-secondary">
                Cantidad: {item.cantidad}
              </p>
            ) : (
              <div
                className="input-group input-group-sm flex-nowrap"
                style={{ maxWidth: "8rem" }}
                role="group"
                aria-label={`Cantidad de ${item.nombre}`}
              >
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={restar}
                  disabled={item.cantidad <= 1}
                  aria-label={`Restar una unidad de ${item.nombre}`}
                >
                  −
                </button>
                <span
                  className="input-group-text justify-content-center flex-grow-1"
                  aria-live="polite"
                >
                  {item.cantidad}
                </span>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={sumar}
                  disabled={sinStock || enTope}
                  aria-label={`Sumar una unidad de ${item.nombre}`}
                >
                  +
                </button>
              </div>
            )}

            <p className="mb-0 fw-semibold text-end">
              {formatearPrecio(subtotal)}
            </p>
          </div>

          {sinStock && (
            <p className="mb-0 small text-secondary">Sin stock disponible.</p>
          )}

          {enTope && (
            <p className="mb-0 small text-secondary">
              Alcanzaste el stock disponible ({item.stock}).
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
