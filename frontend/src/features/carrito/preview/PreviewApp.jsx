import { useState } from "react";
import {
  Link,
  MemoryRouter,
  Route,
  Routes,
  useNavigate,
} from "react-router";
import { CarritoProvider } from "../context/CarritoContext";
import { useCarrito } from "../context/useCarrito";
import { useSesion } from "../context/useSesion";
import { SESION_STORAGE_KEY } from "../carrito.constants";
import { formatearPrecio, iniciales } from "../carrito.utils";
import CarritoPanel from "../components/CarritoPanel";
import CarritoPage from "../pages/CarritoPage";
import CheckoutPage from "../pages/CheckoutPage";
import CompraConfirmadaPage from "../pages/CompraConfirmadaPage";
import MisPedidosPage from "../pages/MisPedidosPage";
import { productosDemo } from "./mockProductos";

const USUARIO_DEMO = {
  id: 2,
  nombre: "Nahuel Gómez",
  email: "cliente@tiendajuegos.com",
  rol: "user",
};

function fijarSesion(usuario) {
  if (usuario) {
    const serializado = JSON.stringify(usuario);
    window.localStorage.setItem(SESION_STORAGE_KEY, serializado);
    window.dispatchEvent(
      new StorageEvent("storage", {
        key: SESION_STORAGE_KEY,
        newValue: serializado,
      }),
    );
    return;
  }

  window.localStorage.removeItem(SESION_STORAGE_KEY);
  window.dispatchEvent(
    new StorageEvent("storage", { key: SESION_STORAGE_KEY, newValue: null }),
  );
}

function Layout({ children }) {
  const [panelAbierto, setPanelAbierto] = useState(false);
  const { totalItems } = useCarrito();
  const { usuario } = useSesion();
  const navigate = useNavigate();

  function alternarSesion() {
    if (usuario) {
      fijarSesion(null);
      navigate("/");
      return;
    }

    fijarSesion(USUARIO_DEMO);
    navigate("/checkout");
  }

  return (
    <div className="preview-app">
      <header className="preview-navbar">
        <Link className="preview-navbar__marca" to="/">
          La Mesa · preview
        </Link>

        <nav className="preview-navbar__acciones">
          <Link className="preview-navbar__enlace" to="/mis-pedidos">
            Mis pedidos
          </Link>

          <button
            type="button"
            className="btn btn-outline-light btn-sm"
            onClick={alternarSesion}
          >
            {usuario ? "Cerrar sesión demo" : "Entrar como demo"}
          </button>

          <button
            type="button"
            className="preview-navbar__carrito"
            onClick={() => setPanelAbierto((valor) => !valor)}
            aria-expanded={panelAbierto}
          >
            Carrito
            <span className="preview-navbar__contador">{totalItems}</span>
          </button>
        </nav>
      </header>

      {children}

      <CarritoPanel
        abierto={panelAbierto}
        onCerrar={() => setPanelAbierto(false)}
      />
    </div>
  );
}

function Inicio() {
  const { agregar } = useCarrito();
  const [mensaje, setMensaje] = useState("");

  function sumar(producto) {
    const resultado = agregar(producto, 1);

    if (resultado.ok) {
      setMensaje(`Agregaste ${producto.nombre} al carrito.`);
      return;
    }

    setMensaje(
      resultado.motivo === "sin-stock"
        ? `No hay stock disponible de ${producto.nombre}.`
        : resultado.motivo === "precio-invalido"
          ? `${producto.nombre} no tiene un precio válido y no se puede agregar.`
          : `No pudimos agregar ${producto.nombre} al carrito.`,
    );
  }

  return (
    <main className="carrito-pagina">
      <header className="carrito-pagina__cabecera">
        <div>
          <h1>Catálogo demo</h1>
          <p className="carrito-pagina__subtitulo">
            Agregá productos, abrí el panel lateral y probá el flujo completo
            hasta confirmar un pedido.
          </p>
        </div>
      </header>

      {mensaje && (
        <p className="preview-mensaje" role="status">
          {mensaje}
        </p>
      )}

      <div className="preview-productos">
        {productosDemo.map((producto) => (
          <article className="preview-producto" key={producto.id}>
            <div className="preview-producto__media" aria-hidden="true">
              {iniciales(producto.nombre)}
            </div>
            <h2 className="preview-producto__nombre">{producto.nombre}</h2>
            <p className="preview-producto__precio">
              {formatearPrecio(producto.precio)}
            </p>
            <p className="preview-producto__stock">Stock: {producto.stock}</p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => sumar(producto)}
              disabled={producto.stock <= 0}
            >
              Agregar al carrito
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}

export default function PreviewApp() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CarritoProvider>
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <Inicio />
              </Layout>
            }
          />
          <Route
            path="/juegos"
            element={
              <Layout>
                <Inicio />
              </Layout>
            }
          />
          <Route
            path="/carrito"
            element={
              <Layout>
                <CarritoPage />
              </Layout>
            }
          />
          <Route
            path="/checkout"
            element={
              <Layout>
                <CheckoutPage />
              </Layout>
            }
          />
          <Route
            path="/pedido/:id"
            element={
              <Layout>
                <CompraConfirmadaPage />
              </Layout>
            }
          />
          <Route
            path="/mis-pedidos"
            element={
              <Layout>
                <MisPedidosPage />
              </Layout>
            }
          />
          <Route
            path="*"
            element={
              <Layout>
                <main className="carrito-pagina">
                  <section className="carrito-vacio">
                    <h1>Ruta no encontrada</h1>
                    <Link className="btn btn-primary" to="/">
                      Volver al inicio
                    </Link>
                  </section>
                </main>
              </Layout>
            }
          />
        </Routes>
      </CarritoProvider>
    </MemoryRouter>
  );
}
