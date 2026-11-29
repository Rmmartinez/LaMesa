import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../features/auth/context/useAuth";

// Solo usuarios logueados. Si no hay sesión, manda al login
// y recuerda a qué página quería ir (state.desde).
function RutaPrivada() {
  const { estaLogueado } = useAuth();
  const location = useLocation();

  if (!estaLogueado) {
    return <Navigate to="/login" replace state={{ desde: location }} />;
  }

  return <Outlet />;
}

export default RutaPrivada;
