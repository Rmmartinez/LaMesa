import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../features/auth/context/useAuth";

// Solo administradores.
// Sin sesión → al login. Con sesión pero sin rol admin → al inicio.
function RutaAdmin() {
  const { estaLogueado, esAdmin } = useAuth();
  const location = useLocation();

  if (!estaLogueado) {
    return <Navigate to="/login" replace state={{ desde: location }} />;
  }

  if (!esAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default RutaAdmin;
