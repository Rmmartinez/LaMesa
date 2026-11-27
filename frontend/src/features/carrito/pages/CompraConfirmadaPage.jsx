import { useMemo } from "react";
import { Link, useParams } from "react-router";
import { useSesion } from "../context/useSesion";
import { obtenerPedido } from "../carrito.service";
import {
  aEnteroPositivo,
  formatearFecha,
  formatearPrecio,
} from "../carrito.utils";
import "./carritoPages.css";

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
      <div className="carrito-pagina">
        <section className="carrito-vacio">
          <h1>Necesitás iniciar sesión</h1>
          <p>Ingresá a tu cuenta para ver el detalle del pedido.</p>
          <Link className="btn btn-primary" to="/login">
            Iniciar sesión
          </Link>
          <Link className="btn btn-outline-light" to="/juegos">
            Volver al catálogo
          </Link>
        </section>
      </div>
    );
  }

  if (!pedido) {
    return (
      <div className="carrito-pagina">
        <section className="carrito-vacio">
          <h1>No encontramos ese pedido</h1>
          <p>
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
    <div className="carrito-pagina">
      <div className="pedido-confirmado">
        <header className="pedido-confirmado__hero">
          <span className="pedido-confirmado__check" aria-hidden="true">
            ✓
          </span>
          <h1>¡Gracias por tu compra!</h1>
          <p className="carrito-pagina__subtitulo">
            Tu pedido quedó registrado. Te vamos a contactar para coordinar el
            pago y la entrega.
          </p>
          <p className="pedido-confirmado__numero">Pedido {pedido.id}</p>
          <p>
            <span className="carrito-etiqueta-estado">
              {pedido.estado === "confirmado" ? "Confirmado" : pedido.estado}
            </span>
          </p>
        </header>

        <div className="pedido-confirmado__bloques">
          <section className="pedido-confirmado__bloque">
            <h2>Fecha</h2>
            <p>{formatearFecha(pedido.fecha)}</p>
          </section>
          <section className="pedido-confirmado__bloque">
            <h2>Contacto</h2>
            <p>{pedido.datosEnvio?.nombre}</p>
            <p>{pedido.datosEnvio?.email}</p>
            <p>{pedido.datosEnvio?.telefono}</p>
          </section>
          <section className="pedido-confirmado__bloque pedido-confirmado__bloque--ancho">
            <h2>Envío</h2>
            <p>{pedido.datosEnvio?.direccion}</p>
            <p>
              {pedido.datosEnvio?.ciudad}, {pedido.datosEnvio?.provincia} (
              {pedido.datosEnvio?.codigoPostal})
            </p>
            {pedido.datosEnvio?.notas && (
              <p className="pedido-confirmado__notas">
                Notas: {pedido.datosEnvio.notas}
              </p>
            )}
          </section>
        </div>

        <section
          className="pedido-confirmado__detalle"
          aria-label="Detalle del pedido"
        >
          <h2>Productos ({totalUnidades})</h2>
          <ul className="pedido-confirmado__items">
            {pedido.items.map((item) => (
              <li className="pedido-confirmado__item" key={item.productoId}>
                <span>
                  {item.cantidad} × {item.nombre}
                </span>
                <span>{formatearPrecio(item.subtotal)}</span>
              </li>
            ))}
          </ul>

          <dl className="pedido-confirmado__totales">
            <div>
              <dt>Subtotal</dt>
              <dd>{formatearPrecio(pedido.subtotal)}</dd>
            </div>
            <div>
              <dt>Envío</dt>
              <dd>
                {pedido.envio > 0 ? formatearPrecio(pedido.envio) : "Gratis"}
              </dd>
            </div>
            <div className="pedido-confirmado__total">
              <dt>Total</dt>
              <dd>{formatearPrecio(pedido.total)}</dd>
            </div>
          </dl>
        </section>

        <div className="carrito-pagina__acciones">
          <Link className="btn btn-primary" to="/juegos">
            Seguir comprando
          </Link>
        </div>
      </div>
    </div>
  );
}
