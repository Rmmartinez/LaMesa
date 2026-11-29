import { Outlet } from "react-router";
import BarraLateralAdmin from "../components/BarraLateralAdmin";

// Ruta: /admin (marco común de todas las páginas de administración)
// Responsable: Maxi (admin)
function DashboardPage() {
  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-lg-3">
          <BarraLateralAdmin />
        </div>
        {/* Acá se muestra la página de la ruta hija activa */}
        <div className="col-lg-9">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
