import { useState } from "react";
import {
  esEstadoFinal,
  estadosDisponibles,
  etiquetaEstado,
} from "../pedido.constants";
import {
  formatearFechaHora,
  formatearPrecio,
} from "../../../shared/utils/formato";

// Fila etiqueta / valor de solo lectura dentro de una tarjeta
function Dato({ etiqueta, valor }) {
  return (
    <div className="mb-2">
      <dt className="fw-normal text-secondary small">{etiqueta}</dt>
      <dd className="mb-0">{valor || "—"}</dd>
    </div>
  );
}

// pedidoInicial: pedido de pedidos.json con su checkout unido en "checkout"
// y sus líneas de pedido_producto (con el nombre del producto) en "items"
function FormularioGestionPedido({ pedidoInicial, onGuardar, onCancelar }) {
  const [estado, setEstado] = useState(pedidoInicial.estado);
  const { checkout, items = [] } = pedidoInicial;

  const opciones = estadosDisponibles(pedidoInicial.estado);
  const bloqueado = esEstadoFinal(pedidoInicial.estado);
  const sinCambios = estado === pedidoInicial.estado;
  const totalUnidades = items.reduce((total, item) => total + item.cantidad, 0);

  function handleSubmit(e) {
    e.preventDefault();
    if (sinCambios) return;

    if (
      estado === "cancelado" &&
      !confirm("¿Seguro que querés cancelar el pedido? No se puede deshacer.")
    ) {
      return;
    }

    // Se separan los datos unidos para devolver las mismas claves que pedidos.json
    const { checkout: _checkout, items: _items, ...pedido } = pedidoInicial;
    onGuardar({ ...pedido, estado });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Encabezado del pedido */}
      <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
        <span className="fw-bold fs-5">Pedido #{pedidoInicial.id}</span>
        <span className="badge rounded-pill text-bg-light border">
          {etiquetaEstado(pedidoInicial.estado)}
        </span>
        <span className="text-secondary ms-sm-auto">
          {formatearFechaHora(pedidoInicial.fecha)}
        </span>
      </div>

      {!checkout && (
        <div className="alert alert-warning">
          No se encontraron los datos de checkout de este pedido.
        </div>
      )}

      <div className="row g-3 mb-4">
        {/* Datos de envío */}
        <section className="col-md-6">
          <div className="card h-100">
            <div className="card-body">
              <h2 className="h6 mb-3">Datos de envío</h2>
              <dl className="mb-0">
                <Dato etiqueta="Dirección" valor={checkout?.direccion} />
                <Dato etiqueta="Ciudad" valor={checkout?.ciudad} />
                <Dato etiqueta="Provincia" valor={checkout?.provincia} />
                <Dato etiqueta="Código postal" valor={checkout?.codigo_postal} />
                <Dato etiqueta="Nota" valor={checkout?.nota} />
              </dl>
            </div>
          </div>
        </section>

        {/* Datos del comprador */}
        <section className="col-md-6">
          <div className="card h-100">
            <div className="card-body">
              <h2 className="h6 mb-3">Datos del comprador</h2>
              <dl className="mb-0">
                <Dato etiqueta="Nombre" valor={checkout?.nombre} />
                <Dato etiqueta="Email" valor={checkout?.email} />
                <Dato etiqueta="Teléfono" valor={checkout?.telefono} />
                <Dato etiqueta="ID usuario" valor={pedidoInicial.usuario_id} />
              </dl>
            </div>
          </div>
        </section>
      </div>

      {/* Estado del pedido */}
      <section className="card mb-4 bg-primary-subtle border-primary-subtle">
        <div className="card-body">
          <h2 className="h6 mb-3">Estado del pedido</h2>
          <label htmlFor="estado" className="form-label">
            Nuevo estado
          </label>
          <select
            id="estado"
            name="estado"
            className="form-select"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            disabled={bloqueado}
            aria-describedby="estado-ayuda"
          >
            {opciones.map(({ valor, etiqueta }) => (
              <option key={valor} value={valor}>
                {etiqueta}
              </option>
            ))}
          </select>
          <div id="estado-ayuda" className="form-text">
            {bloqueado
              ? "El pedido está en un estado final y ya no puede cambiar."
              : "Flujo: En espera > Confirmado > Enviado > Recibido. Se puede cancelar en cualquier momento."}
          </div>
        </div>
      </section>

      {/* Detalle del pedido */}
      <section className="card mb-4" aria-label="Detalle del pedido">
        <div className="card-body">
          <h2 className="h6 mb-3">Detalle del pedido ({totalUnidades} unidades)</h2>

          <div className="table-responsive">
            <table className="table align-middle mb-3">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th className="text-end">Cantidad</th>
                  <th className="text-end">Precio unitario</th>
                  <th className="text-end">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-secondary">
                      El pedido no tiene productos cargados.
                    </td>
                  </tr>
                )}
                {items.map((item) => (
                  <tr key={item.producto_id}>
                    <td>{item.nombre}</td>
                    <td className="text-end">{item.cantidad}</td>
                    <td className="text-end text-nowrap">
                      {formatearPrecio(item.precio_unitario)}
                    </td>
                    <td className="text-end text-nowrap">
                      {formatearPrecio(item.precio_unitario * item.cantidad)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <dl className="mb-0 ms-auto" style={{ maxWidth: "320px" }}>
            <div className="d-flex justify-content-between gap-3 mb-2">
              <dt className="fw-normal text-secondary">Subtotal</dt>
              <dd className="mb-0">{formatearPrecio(pedidoInicial.subtotal)}</dd>
            </div>
            <div className="d-flex justify-content-between gap-3 mb-2">
              <dt className="fw-normal text-secondary">Envío</dt>
              <dd className="mb-0">
                {pedidoInicial.envio > 0
                  ? formatearPrecio(pedidoInicial.envio)
                  : "Gratis"}
              </dd>
            </div>
            <div className="d-flex justify-content-between gap-3 border-top pt-2 mt-2 fw-bold">
              <dt className="mb-0">Total</dt>
              <dd className="mb-0">{formatearPrecio(pedidoInicial.total)}</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="d-flex gap-2">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={bloqueado || sinCambios}
        >
          Guardar cambios
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={onCancelar}
        >
          Volver
        </button>
      </div>
    </form>
  );
}

export default FormularioGestionPedido;
