import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import FormularioGestionPedido from "../components/FormularioGestionPedido";
import {
  getCheckouts,
  getPedidoProductos,
  getPedidos,
  getProductos,
} from "../../../shared/api/getJsonData";
import { etiquetaEstado } from "../pedido.constants";

// Ruta: /admin/pedidos/:id/detalle
// Responsable: Maxi (admin)
function PedidoFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pedido, setPedido] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [pedidos, checkouts, pedidoProductos, productos] =
          await Promise.all([
            getPedidos(),
            getCheckouts(),
            getPedidoProductos(),
            getProductos(),
          ]);
        const encontrado = pedidos.find((p) => p.id === Number(id));
        if (!encontrado) {
          setError("Pedido no encontrado.");
        } else {
          // "JOIN" pedido.checkout_id = checkout.id
          const checkout = checkouts.find(
            (c) => c.id === encontrado.checkout_id,
          );
          // "JOIN" pedido_producto.pedido_id = pedido.id, con el nombre del producto
          const items = pedidoProductos
            .filter((item) => item.pedido_id === encontrado.id)
            .map((item) => ({
              ...item,
              nombre:
                productos.find((p) => p.id === item.producto_id)?.nombre ??
                `Producto #${item.producto_id}`,
            }));
          setPedido({ ...encontrado, checkout: checkout ?? null, items });
        }
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los datos del pedido.");
      } finally {
        setCargando(false);
      }
    }
    fetchData();
  }, [id]);

  function handleGuardar(pedidoFinal) {
    console.log("Pedido a guardar:", pedidoFinal); //CAMBIAR
    alert(
      `Pedido #${pedidoFinal.id} actualizado a "${etiquetaEstado(pedidoFinal.estado)}".`,
    );
    navigate("/admin/pedidos");
  }

  function handleCancelar() {
    navigate("/admin/pedidos");
  }

  return (
    <div>
      <h1 className="mb-4">Detalle del pedido</h1>

      {cargando && <p>Cargando...</p>}

      {!cargando && error && (
        <div className="alert alert-danger">
          {error}{" "}
          <button className="btn btn-link p-0" onClick={handleCancelar}>
            Volver al listado
          </button>
        </div>
      )}

      {!cargando && !error && pedido && (
        <FormularioGestionPedido
          key={pedido.id}
          pedidoInicial={pedido}
          onGuardar={handleGuardar}
          onCancelar={handleCancelar}
        />
      )}
    </div>
  );
}

export default PedidoFormPage;
