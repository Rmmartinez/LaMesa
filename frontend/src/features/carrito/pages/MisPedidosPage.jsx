import { Link } from "react-router";
import { useSesion } from "../context/useSesion";
import { obtenerPedidosUsuario } from "../carrito.service";
import { formatearFecha, formatearPrecio } from "../carrito.utils";

export default function MisPedidosPage() {
  const { usuario } = useSesion();

  if (!usuario) {
    return (
      <div className="container py-4">
        <section className="border rounded-3 bg-light text-center p-5">
          <h1 className="h4">Necesitás iniciar sesión</h1>
          <p className="text-secondary">
            Ingresá a tu cuenta para ver el historial de pedidos.
          </p>
          <Link className="btn btn-primary" to="/login">
            Iniciar sesión
          </Link>
        </section>
      </div>
    );
  }

  const pedidos = obtenerPedidosUsuario(usuario.id);

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item">
            <Link to="/juegos" className="text-decoration-none">
              Catálogo
            </Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Mis pedidos
          </li>
        </ol>
      </nav>

      <header className="mb-4">
        <h1 className="fw-bold text-primary mb-2">Mis pedidos</h1>
        <p className="text-secondary mb-0">
          Historial de compras guardadas en este navegador.
        </p>
      </header>

      {pedidos.length === 0 ? (
        <section className="border rounded-3 bg-light text-center p-5">
          <h2 className="h4">Todavía no tenés pedidos</h2>
          <p className="text-secondary">
            Cuando confirmes una compra va a aparecer acá.
          </p>
          <Link className="btn btn-primary" to="/juegos">
            Ver catálogo
          </Link>
        </section>
      ) : (
        <ul className="list-group">
          {pedidos.map((pedido) => {
            const unidades = pedido.items.reduce(
              (total, item) => total + item.cantidad,
              0,
            );
            return (
              <li
                className="list-group-item d-flex flex-wrap align-items-center justify-content-between gap-3"
                key={pedido.id}
              >
                <div style={{ minWidth: 0 }}>
                  <p className="mb-1 fw-semibold">Pedido {pedido.id}</p>
                  <p className="mb-0 small text-secondary">
                    {formatearFecha(pedido.fecha)} ·{" "}
                    {unidades === 1 ? "1 artículo" : `${unidades} artículos`}
                  </p>
                </div>

                <div className="d-flex flex-wrap align-items-center gap-3">
                  <span className="badge rounded-pill text-bg-light border">
                    {pedido.estado === "confirmado"
                      ? "Confirmado"
                      : pedido.estado}
                  </span>
                  <span className="fw-bold text-nowrap">
                    {formatearPrecio(pedido.total)}
                  </span>
                  <Link
                    className="btn btn-outline-secondary btn-sm"
                    to={`/pedido/${pedido.id}`}
                  >
                    Ver detalle
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
