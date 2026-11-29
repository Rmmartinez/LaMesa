import { Routes, Route } from "react-router";
import Layout from "../shared/components/Layout";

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
import ProductosAdminPage from "../features/admin/pages/ProductosAdminPage";
import ProductoFormPage from "../features/admin/pages/ProductoFormPage";

// Shared
import NoEncontradaPage from "../shared/pages/NoEncontradaPage";

function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Inicio */}
        <Route index element={<InicioPage />} />

        {/* Juegos */}
        <Route path="juegos" element={<CatalogoPage />} />
        <Route path="juegos/:id" element={<DetalleProductoPage />} />

        {/* Usuarios */}
        <Route path="login" element={<LoginPage />} />
        <Route path="registro" element={<RegistroPage />} />

        {/* Compras */}
        <Route path="carrito" element={<CarritoPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="pedido/:id" element={<CompraConfirmadaPage />} />
        <Route path="mis-pedidos" element={<MisPedidosPage />} />

        {/* Administración */}
        <Route path="admin" element={<DashboardPage />} />
        <Route path="admin/productos" element={<ProductosAdminPage />} />
        <Route path="admin/productos/nuevo" element={<ProductoFormPage />} />
        <Route
          path="admin/productos/:id/editar"
          element={<ProductoFormPage />}
        />

        {/* Página no encontrada */}
        <Route path="*" element={<NoEncontradaPage />} />
      </Route>
    </Routes>
  );
}

export default AppRouter;
