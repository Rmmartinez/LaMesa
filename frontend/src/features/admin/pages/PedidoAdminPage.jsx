import { getPedidos } from "../../../shared/api/getJsonData";
import TablaPedidos from "../components/TablaPedidos";
import { useEffect, useState } from "react";

function PedidoAdminPage() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getPedidos();
        setPedidos(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
  }, []);
  return (
    <div className="container py-4">
      <TablaPedidos pedidos={pedidos}></TablaPedidos>
    </div>
  );
}

export default PedidoAdminPage;
