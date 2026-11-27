import { Link } from "react-router";
import { useSesion } from "../context/useSesion";
import { obtenerPedidosUsuario } from "../carrito.service";
import { formatearFecha, formatearPrecio } from "../carrito.utils";
import "./carritoPages.css";

export default function MisPedidosPage() {
  const { usuario } = useSesion();

  if (!usuario) {
    return (
      <div className="carrito-pagina">
        <section className="carrito-vacio">
          <h1>Necesitás iniciar sesión</h1>
          <p>Ingresá a tu cuenta para ver el historial de pedidos.</p>
          <Link className="btn btn-primary" to="/login">
            Iniciar sesión
          </Link>
        </section>
      </div>
    );
  }

  const pedidos = obtenerPedidosUsuario(usuario.id);

  return (
    <div className="carrito-pagina">
      <header className="carrito-pagina__cabecera">
        <div>
          <p className="carrito-pagina__migas">
            <Link to="/juegos">Catálogo</Link> / Mis pedidos
          </p>
          <h1>Mis pedidos</h1>
          <p className="carrito-pagina__subtitulo">
            Historial de compras guardadas en este navegador.
          </p>
        </div>
      </header>

      {pedidos.length === 0 ? (
        <section className="carrito-vacio">
          <h2>Todavía no tenés pedidos</h2>
          <p>Cuando confirmes una compra va a aparecer acá.</p>
          <Link className="btn btn-primary" to="/juegos">
            Ver catálogo
          </Link>
        </section>
      ) : (
        <ul className="pedidos-lista">
          {pedidos.map((pedido) => {
            const unidades = pedido.items.reduce(
              (total, item) => total + item.cantidad,
              0,
            );
            return (
              <li className="pedido-resumen-card" key={pedido.id}>
                <div className="pedido-resumen-card__datos">
                  <p className="pedido-resumen-card__numero">
                    Pedido {pedido.id}
                  </p>
                  <p className="pedido-resumen-card__meta">
                    {formatearFecha(pedido.fecha)} ·{" "}
                    {unidades === 1 ? "1 artículo" : `${unidades} artículos`}
                  </p>
                </div>

                <div className="pedido-resumen-card__acciones">
                  <span className="carrito-etiqueta-estado">
                    {pedido.estado === "confirmado"
                      ? "Confirmado"
                      : pedido.estado}
                  </span>
                  <span className="pedido-resumen-card__total">
                    {formatearPrecio(pedido.total)}
                  </span>
                  <Link
                    className="btn btn-outline-light btn-sm"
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
