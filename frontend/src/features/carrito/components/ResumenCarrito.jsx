import { useMemo } from "react";
import { formatearPrecio } from "../carrito.utils";
import "./ResumenCarrito.css";

export default function ResumenCarrito({
  items = [],
  envio = 0,
  nota,
  compacto = false,
  children,
}) {
  const { totalItems, subtotal, total } = useMemo(() => {
    const unidades = items.reduce((suma, item) => suma + item.cantidad, 0);
    const base = items.reduce(
      (suma, item) => suma + item.precio * item.cantidad,
      0,
    );
    return {
      totalItems: unidades,
      subtotal: base,
      total: base + (Number(envio) || 0),
    };
  }, [items, envio]);

  return (
    <section
      className={`resumen-carrito${compacto ? " resumen-carrito--compacto" : ""}`}
      aria-label="Resumen de compra"
    >
      <h2 className="resumen-carrito__titulo">Resumen de compra</h2>

      <dl className="resumen-carrito__filas">
        <div>
          <dt>
            {totalItems === 1 ? "1 artículo" : `${totalItems} artículos`}
          </dt>
          <dd>{formatearPrecio(subtotal)}</dd>
        </div>
        <div>
          <dt>Envío</dt>
          <dd>{Number(envio) > 0 ? formatearPrecio(envio) : "Gratis"}</dd>
        </div>
        <div className="resumen-carrito__total">
          <dt>Total</dt>
          <dd>{formatearPrecio(total)}</dd>
        </div>
      </dl>

      {nota && <p className="resumen-carrito__nota">{nota}</p>}

      {children && <div className="resumen-carrito__acciones">{children}</div>}
    </section>
  );
}
