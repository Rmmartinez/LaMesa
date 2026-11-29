import { useEffect, useState } from "react";
import JuegosPorCategoria from "../components/JuegosPorCategoria";
import TarjetaMetrica from "../components/TarjetaMetrica";
import { getProductos, getUsuarios } from "../../../shared/api/getJsonData";

// Ruta: /admin (contenido inicial del panel)
// Responsable: Maxi (admin)
function AnaliticasPage() {
  const [productos, setProductos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [dataProductos, dataUsuarios] = await Promise.all([
          getProductos(),
          getUsuarios(),
        ]);
        setProductos(dataProductos);
        setUsuarios(dataUsuarios);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar las analíticas.");
      } finally {
        setCargando(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="mb-4">Dashboard</h1>

      {cargando && <p>Cargando...</p>}

      {!cargando && error && <div className="alert alert-danger">{error}</div>}

      {!cargando && !error && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-sm-6">
              <TarjetaMetrica
                titulo="Total de productos"
                valor={productos.length}
              />
            </div>
            <div className="col-sm-6">
              <TarjetaMetrica
                titulo="Total de usuarios"
                valor={usuarios.length}
              />
            </div>
          </div>

          <JuegosPorCategoria productos={productos} />
        </>
      )}
    </div>
  );
}

export default AnaliticasPage;
