import { NavLink } from "react-router";

// "end" evita que Dashboard quede activo en todas las rutas que empiezan con /admin
const SECCIONES = [
  { ruta: "/admin", nombre: "Dashboard", end: true },
  { ruta: "/admin/productos", nombre: "Productos" },
  { ruta: "/admin/usuarios", nombre: "Usuarios" },
  { ruta: "/admin/pedidos", nombre: "Pedidos" },
];

function BarraLateralAdmin() {
  return (
    <aside className="border rounded-3 p-3">
      <h2 className="fs-6 fw-bold mb-3" id="titulo-barra-admin">
        Administración
      </h2>
      <nav
        className="nav nav-pills flex-column gap-1"
        aria-labelledby="titulo-barra-admin"
      >
        {SECCIONES.map(({ ruta, nombre, end }) => (
          <NavLink key={ruta} to={ruta} end={end} className="nav-link">
            {nombre}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default BarraLateralAdmin;
