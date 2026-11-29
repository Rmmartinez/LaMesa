// API pública del módulo carrito.
// Los consumidores externos (router, Layout, Navbar, admin) importan desde acá.
// Dentro de la feature, seguir usando imports directos a cada archivo para evitar ciclos.

export { CarritoProvider } from "./context/CarritoContext";
export { useCarrito } from "./context/useCarrito";

export { default as CarritoPanel } from "./components/CarritoPanel";

export { default as CarritoPage } from "./pages/CarritoPage";
export { default as CheckoutPage } from "./pages/CheckoutPage";
export { default as CompraConfirmadaPage } from "./pages/CompraConfirmadaPage";
export { default as MisPedidosPage } from "./pages/MisPedidosPage";

export {
  confirmarPedido,
  listarPedidos,
  obtenerPedido,
  obtenerPedidosUsuario,
} from "./carrito.service";
