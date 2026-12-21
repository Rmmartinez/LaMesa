import { Routes, Route } from "react-router";
import Layout from "../layout/Layout";
import RutaPrivada from "./RutaPrivada";
import RutaAdmin from "./RutaAdmin";
import RutaSoloInvitado from "./RutaSoloInvitado";
import ScrollToTop from "../shared/components/ScrollToTop";
// Institucional
import NosotrosPage from "../features/institucional/pages/NosotrosPage";
import ComoComprarPage from "../features/institucional/pages/ComoComprarPage";

// Productos
import {
  InicioPage,
  CatalogoPage,
  DetalleProductoPage,
} from "../features/productos";

// Auth
import LoginPage from "../features/auth/pages/LoginPage";
import RegistroPage from "../features/auth/pages/RegistroPage";

// Carrito
import {
  CarritoPage,
  CheckoutPage,
  CompraConfirmadaPage,
  MisPedidosPage,
} from "../features/carrito";

// Admin
import DashboardPage from "../features/admin/pages/DashboardPage";
import AnaliticasPage from "../features/admin/pages/AnaliticasPage";
import ProductosAdminPage from "../features/admin/pages/ProductosAdminPage";
import ProductoFormPage from "../features/admin/pages/ProductoFormPage";
import PedidoAdminPage from "../features/admin/pages/PedidoAdminPage";
import PedidoFormPage from "../features/admin/pages/PedidoFormPage";

// Shared
import NoEncontradaPage from "../shared/pages/NoEncontradaPage";
import UserAdminPage from "../features/admin/pages/UserAdminPage";
import UserFormPage from "../features/admin/pages/UserFormPage";

function AppRouter() {
  return (
    <>
      <ScrollToTop />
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
              <Route
                path="productos/:id/editar"
                element={<ProductoFormPage />}
              />
              <Route path="usuarios" element={<UserAdminPage />} />
              <Route path="usuarios/:id/editar" element={<UserFormPage />} />
              <Route path="pedidos/" element={<PedidoAdminPage />} />
              <Route path="pedidos/:id/detalle" element={<PedidoFormPage />} />
            </Route>
          </Route>

          <Route path="nosotros" element={<NosotrosPage />} />
          <Route path="como-comprar" element={<ComoComprarPage />} />

          {/* Página no encontrada */}
          <Route path="*" element={<NoEncontradaPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default AppRouter;
