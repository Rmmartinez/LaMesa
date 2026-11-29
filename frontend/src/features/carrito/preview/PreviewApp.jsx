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
    <div className="d-flex flex-column min-vh-100">
      <header className="bg-white border-bottom sticky-top">
        <nav className="container d-flex flex-wrap align-items-center justify-content-between gap-2 py-2">
          <Link
            className="navbar-brand fw-bold text-primary text-decoration-none"
            to="/"
          >
            La Mesa · preview
          </Link>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <Link className="nav-link text-secondary px-0" to="/mis-pedidos">
              Mis pedidos
            </Link>

            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={alternarSesion}
            >
              {usuario ? "Cerrar sesión demo" : "Entrar como demo"}
            </button>

            <button
              type="button"
              className="btn btn-outline-primary btn-sm d-inline-flex align-items-center gap-2"
              onClick={() => setPanelAbierto((valor) => !valor)}
              aria-expanded={panelAbierto}
            >
              Carrito
              <span className="badge rounded-pill text-bg-warning">
                {totalItems}
              </span>
            </button>
          </div>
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
    <main className="container py-4">
      <header className="mb-4">
        <h1 className="fw-bold text-primary mb-2">Catálogo demo</h1>
        <p className="text-secondary mb-0">
          Agregá productos, abrí el panel lateral y probá el flujo completo
          hasta confirmar un pedido.
        </p>
      </header>

      {mensaje && (
        <div className="alert alert-success" role="status">
          {mensaje}
        </div>
      )}

      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
        {productosDemo.map((producto) => (
          <div className="col" key={producto.id}>
            <article className="card h-100">
              <div className="card-body d-flex flex-column gap-2">
                <div
                  className="d-flex align-items-center justify-content-center rounded bg-light fw-semibold text-secondary"
                  style={{ height: 96 }}
                  aria-hidden="true"
                >
                  {iniciales(producto.nombre)}
                </div>
                <h2 className="h6 mb-0">{producto.nombre}</h2>
                <p className="mb-0 fw-semibold">
                  {formatearPrecio(producto.precio)}
                </p>
                <p className="mb-2 small text-secondary">
                  Stock: {producto.stock}
                </p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm mt-auto"
                  onClick={() => sumar(producto)}
                  disabled={producto.stock <= 0}
                >
                  Agregar al carrito
                </button>
              </div>
            </article>
          </div>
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
                <main className="container py-4">
                  <section className="border rounded-3 bg-light text-center p-5">
                    <h1 className="h4">Ruta no encontrada</h1>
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
