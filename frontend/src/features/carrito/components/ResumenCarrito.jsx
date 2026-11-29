import { useMemo } from "react";
import { formatearPrecio } from "../carrito.utils";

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
      className={compacto ? "" : "card"}
      aria-label="Resumen de compra"
    >
      <div className={compacto ? "" : "card-body"}>
        <h2 className="h6 fw-semibold mb-3">Resumen de compra</h2>

        <dl className="mb-0">
          <div className="d-flex justify-content-between gap-3 mb-2">
            <dt className="fw-normal text-secondary">
              {totalItems === 1 ? "1 artículo" : `${totalItems} artículos`}
            </dt>
            <dd className="mb-0">{formatearPrecio(subtotal)}</dd>
          </div>

          <div className="d-flex justify-content-between gap-3 mb-2">
            <dt className="fw-normal text-secondary">Envío</dt>
            <dd className="mb-0">
              {Number(envio) > 0 ? formatearPrecio(envio) : "Gratis"}
            </dd>
          </div>

          <div className="d-flex justify-content-between gap-3 border-top pt-2 mt-2 fw-bold">
            <dt className="mb-0">Total</dt>
            <dd className="mb-0">{formatearPrecio(total)}</dd>
          </div>
        </dl>

        {nota && <p className="small text-secondary mt-3 mb-0">{nota}</p>}

        {children && <div className="d-grid gap-2 mt-3">{children}</div>}
      </div>
    </section>
  );
}
