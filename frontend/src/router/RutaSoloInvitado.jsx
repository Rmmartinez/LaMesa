import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../features/auth/context/useAuth";

// Solo usuarios SIN sesión (login y registro).
// Si ya está logueado, lo manda a la página que quería visitar
// antes del login (state.desde) o, si no había ninguna, al inicio.
function RutaSoloInvitado() {
  const { estaLogueado } = useAuth();
  const location = useLocation();

  if (estaLogueado) {
    const destino = location.state?.desde?.pathname ?? "/";
    return <Navigate to={destino} replace />;
  }

  return <Outlet />;
}

export default RutaSoloInvitado;
