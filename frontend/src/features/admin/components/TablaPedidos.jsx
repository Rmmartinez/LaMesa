import { useNavigate } from "react-router";
import { etiquetaEstado } from "../pedido.constants";
import { formatearFechaCorta } from "../../../shared/utils/formato";

function TablaPedidos({ pedidos }) {
  const navigate = useNavigate();

  return (
    <div className="table-responsive">
      <table className="table align-middle table-hover">
        <thead>
          <tr>
            <th>ID pedido</th>
            <th>Estado</th>
            <th>Usuario</th>
            <th>Fecha pedido</th>
            <th>Total</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id}>
              <td>{pedido.id}</td>
              <td>{etiquetaEstado(pedido.estado)}</td>
              <td>{pedido.usuario_id}</td>
              <td>{formatearFechaCorta(pedido.fecha)}</td>
              <td>${pedido.total}</td>
              <td>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    navigate(`${pedido.id}/detalle`);
                  }}
                >
                  Ver detalle
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaPedidos;
