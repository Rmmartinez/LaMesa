import { useEffect, useState } from "react";
import { Link } from "react-router";
import TablaProductos from "../components/TablaProductos";
import { getProductos } from "../../../shared/api/getJsonData";

// Responsable: Maxi (admin)
function ProductosAdminPage() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProductos();
        setProductos(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
  }, []);

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="mb-0">Productos</h1>
        <Link to="/admin/productos/nuevo" className="btn btn-primary">
          + Nuevo producto
        </Link>
      </div>
      <TablaProductos productos={productos} />
    </div>
  );
}
export default ProductosAdminPage;
