import { useMemo } from "react";
import { Link, useParams } from "react-router";
import { useSesion } from "../context/useSesion";
import { obtenerPedido } from "../carrito.service";
import {
  aEnteroPositivo,
  formatearFecha,
  formatearPrecio,
} from "../carrito.utils";

export default function CompraConfirmadaPage() {
  const { id } = useParams();
  const { usuario } = useSesion();

  const pedido = useMemo(() => {
    if (!usuario) return null;

    const usuarioId = aEnteroPositivo(usuario.id, 0);
    if (!usuarioId) return null;

    const encontrado = obtenerPedido(id);
    if (!encontrado) return null;

    return aEnteroPositivo(encontrado.usuarioId, 0) === usuarioId
      ? encontrado
      : null;
  }, [id, usuario]);

  if (!usuario) {
    return (
      <div className="container py-4">
        <section className="border rounded-3 bg-light text-center p-5">
          <h1 className="h4">Necesitás iniciar sesión</h1>
          <p className="text-secondary">
            Ingresá a tu cuenta para ver el detalle del pedido.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link className="btn btn-primary" to="/login">
              Iniciar sesión
            </Link>
            <Link className="btn btn-outline-secondary" to="/juegos">
              Volver al catálogo
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (!pedido) {
    return (
      <div className="container py-4">
        <section className="border rounded-3 bg-light text-center p-5">
          <h1 className="h4">No encontramos ese pedido</h1>
          <p className="text-secondary">
            Puede que el número sea incorrecto o que el pedido no esté guardado
            en este navegador.
          </p>
          <Link className="btn btn-primary" to="/juegos">
            Volver al catálogo
          </Link>
        </section>
      </div>
    );
  }

  const totalUnidades = pedido.items.reduce(
    (total, item) => total + item.cantidad,
    0,
  );

  return (
    <div className="container py-4">
      <div className="mx-auto" style={{ maxWidth: "760px" }}>
        <header className="text-center mb-4">
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-circle bg-light border fs-1 mb-2"
            style={{ width: 64, height: 64 }}
            aria-hidden="true"
          >
            ✓
          </span>
          <h1 className="fw-bold text-primary">¡Gracias por tu compra!</h1>
          <p className="text-secondary">
            Tu pedido quedó registrado. Te vamos a contactar para coordinar el
            pago y la entrega.
          </p>
          <p className="fw-bold mb-2">Pedido {pedido.id}</p>
          <p className="mb-0">
            <span className="badge rounded-pill text-bg-light border">
              {pedido.estado === "confirmado" ? "Confirmado" : pedido.estado}
            </span>
          </p>
        </header>

        <div className="row g-3 mb-4">
          <section className="col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h2 className="h6">Fecha</h2>
                <p className="mb-0 text-secondary">
                  {formatearFecha(pedido.fecha)}
                </p>
              </div>
            </div>
          </section>

          <section className="col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h2 className="h6">Contacto</h2>
                <p className="mb-0 text-secondary">
                  {pedido.datosEnvio?.nombre}
                </p>
                <p className="mb-0 text-secondary">
                  {pedido.datosEnvio?.email}
                </p>
                <p className="mb-0 text-secondary">
                  {pedido.datosEnvio?.telefono}
                </p>
              </div>
            </div>
          </section>

          <section className="col-12">
            <div className="card">
              <div className="card-body">
                <h2 className="h6">Envío</h2>
                <p className="mb-0 text-secondary">
                  {pedido.datosEnvio?.direccion}
                </p>
                <p className="mb-0 text-secondary">
                  {pedido.datosEnvio?.ciudad}, {pedido.datosEnvio?.provincia} (
                  {pedido.datosEnvio?.codigoPostal})
                </p>
                {pedido.datosEnvio?.notas && (
                  <p className="mb-0 text-secondary fst-italic">
                    Notas: {pedido.datosEnvio.notas}
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>

        <section className="card mb-4" aria-label="Detalle del pedido">
          <div className="card-body">
            <h2 className="h6 mb-3">Productos ({totalUnidades})</h2>

            <ul className="list-group list-group-flush mb-3">
              {pedido.items.map((item) => (
                <li
                  className="list-group-item d-flex justify-content-between gap-3 px-0"
                  key={item.productoId}
                >
                  <span>
                    {item.cantidad} × {item.nombre}
                  </span>
                  <span className="fw-semibold text-nowrap">
                    {formatearPrecio(item.subtotal)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mb-0">
              <div className="d-flex justify-content-between gap-3 mb-2">
                <dt className="fw-normal text-secondary">Subtotal</dt>
                <dd className="mb-0">{formatearPrecio(pedido.subtotal)}</dd>
              </div>
              <div className="d-flex justify-content-between gap-3 mb-2">
                <dt className="fw-normal text-secondary">Envío</dt>
                <dd className="mb-0">
                  {pedido.envio > 0 ? formatearPrecio(pedido.envio) : "Gratis"}
                </dd>
              </div>
              <div className="d-flex justify-content-between gap-3 border-top pt-2 mt-2 fw-bold">
                <dt className="mb-0">Total</dt>
                <dd className="mb-0">{formatearPrecio(pedido.total)}</dd>
              </div>
            </dl>
          </div>
        </section>

        <div className="d-grid d-sm-flex justify-content-sm-center">
          <Link className="btn btn-primary" to="/juegos">
            Seguir comprando
          </Link>
        </div>
      </div>
    </div>
  );
}
