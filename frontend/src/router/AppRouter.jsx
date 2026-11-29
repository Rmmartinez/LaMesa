import { Routes, Route } from "react-router";
import Layout from "../shared/components/Layout";
import RutaPrivada from "./RutaPrivada";
import RutaAdmin from "./RutaAdmin";
import RutaSoloInvitado from "./RutaSoloInvitado";

// Productos
import InicioPage from "../features/productos/pages/InicioPage";
import CatalogoPage from "../features/productos/pages/CatalogoPage";
import DetalleProductoPage from "../features/productos/pages/DetalleProductoPage";

// Auth
import LoginPage from "../features/auth/pages/LoginPage";
import RegistroPage from "../features/auth/pages/RegistroPage";

// Carrito
import CarritoPage from "../features/carrito/pages/CarritoPage";
import CheckoutPage from "../features/carrito/pages/CheckoutPage";
import CompraConfirmadaPage from "../features/carrito/pages/CompraConfirmadaPage";
import MisPedidosPage from "../features/carrito/pages/MisPedidosPage";

// Admin
import DashboardPage from "../features/admin/pages/DashboardPage";
import AnaliticasPage from "../features/admin/pages/AnaliticasPage";
import ProductosAdminPage from "../features/admin/pages/ProductosAdminPage";
import ProductoFormPage from "../features/admin/pages/ProductoFormPage";

// Shared
import NoEncontradaPage from "../shared/pages/NoEncontradaPage";
import UserAdminPage from "../features/admin/pages/UserAdminPage";
import UserFormPage from "../features/admin/pages/UserFormPage";

function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Inicio */}
        <Route index element={<InicioPage />} />

        {/* Juegos */}
        <Route path="juegos" element={<CatalogoPage />} />
        <Route path="juegos/:id" element={<DetalleProductoPage />} />

        {/* Usuarios: solo sin sesión */}
        <Route element={<RutaSoloInvitado />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="registro" element={<RegistroPage />} />
        </Route>

        {/* Compras */}
        <Route path="carrito" element={<CarritoPage />} />

        {/* Compras: solo con sesión */}
        <Route element={<RutaPrivada />}>
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="pedido/:id" element={<CompraConfirmadaPage />} />
          <Route path="mis-pedidos" element={<MisPedidosPage />} />
        </Route>

        {/* Administración */}
        <Route element={<RutaAdmin />}>
          <Route path="admin" element={<DashboardPage />}>
            <Route index element={<AnaliticasPage />} />
            <Route path="productos" element={<ProductosAdminPage />} />
            <Route path="productos/nuevo" element={<ProductoFormPage />} />
            <Route path="productos/:id/editar" element={<ProductoFormPage />} />
            <Route path="usuarios" element={<UserAdminPage />} />
            <Route path="usuarios/:id/editar" element={<UserFormPage />} />
          </Route>
        </Route>

        {/* Página no encontrada */}
        <Route path="*" element={<NoEncontradaPage />} />
      </Route>
    </Routes>
  );
}

export default AppRouter;
