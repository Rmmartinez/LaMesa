import { useState } from "react";
import { formatearPrecio, iniciales } from "../carrito.utils";
import "./ItemCarrito.css";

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
    <article
      className={`item-carrito${compacto ? " item-carrito--compacto" : ""}`}
    >
      <div className="item-carrito__media">
        {sinImagen ? (
          <span className="item-carrito__placeholder" aria-hidden="true">
            {iniciales(item.nombre)}
          </span>
        ) : (
          <img
            className="item-carrito__imagen"
            src={item.imagen_url}
            alt={`Portada de ${item.nombre}`}
            loading="lazy"
            onError={() => setImagenRota(true)}
          />
        )}
      </div>

      <div className="item-carrito__contenido">
        <div className="item-carrito__cabecera">
          <h3 className="item-carrito__nombre">{item.nombre}</h3>
          {!soloLectura && (
            <button
              type="button"
              className="item-carrito__eliminar"
              onClick={eliminar}
              aria-label={`Quitar ${item.nombre} del carrito`}
            >
              Quitar
            </button>
          )}
        </div>

        <p className="item-carrito__precio">
          {formatearPrecio(item.precio)} c/u
        </p>

        <div className="item-carrito__pie">
          {soloLectura ? (
            <p className="item-carrito__cantidad-texto">
              Cantidad: {item.cantidad}
            </p>
          ) : (
            <div
              className="item-carrito__cantidad"
              role="group"
              aria-label={`Cantidad de ${item.nombre}`}
            >
              <button
                type="button"
                onClick={restar}
                disabled={item.cantidad <= 1}
                aria-label={`Restar una unidad de ${item.nombre}`}
              >
                −
              </button>
              <span aria-live="polite">{item.cantidad}</span>
              <button
                type="button"
                onClick={sumar}
                disabled={sinStock || enTope}
                aria-label={`Sumar una unidad de ${item.nombre}`}
              >
                +
              </button>
            </div>
          )}

          <p className="item-carrito__subtotal">{formatearPrecio(subtotal)}</p>
        </div>

        {sinStock && (
          <p className="item-carrito__aviso">Sin stock disponible.</p>
        )}

        {enTope && (
          <p className="item-carrito__aviso">
            Alcanzaste el stock disponible ({item.stock}).
          </p>
        )}
      </div>
    </article>
  );
}
