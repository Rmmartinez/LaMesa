import { startTransition, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { useAuth } from "../features/auth/context/useAuth";
import { useCarrito } from "../features/carrito";
import {
  buscarProductos,
  getProductos,
} from "../features/productos/productos.service";
import { formatearPrecio } from "../shared/utils/formato";
import Logo from "./Logo";

const MAX_SUGERENCIAS = 5;

function Navbar({ onAbrirCarrito }) {
  const { usuario, estaLogueado, esAdmin, logout } = useAuth();
  const { totalItems } = useCarrito();
  const navigate = useNavigate();
  const location = useLocation();

  const [cuentaAbierta, setCuentaAbierta] = useState(false);
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const [termino, setTermino] = useState("");
  const [sugerenciasAbiertas, setSugerenciasAbiertas] = useState(false);
  const [productos, setProductos] = useState(null);
  const [indiceActivo, setIndiceActivo] = useState(-1);
  const cuentaRef = useRef(null);
  const buscadorRef = useRef(null);

  const encontrados = buscarProductos(productos ?? [], termino);
  const sugerencias = encontrados.slice(0, MAX_SUGERENCIAS);
  const mostrarPanel = sugerenciasAbiertas && termino.trim().length > 0;

  // Mantener el buscador sincronizado con la URL del catálogo.
  const [ubicacionAnterior, setUbicacionAnterior] = useState({
    pathname: location.pathname,
    search: location.search,
  });
  if (
    ubicacionAnterior.pathname !== location.pathname ||
    ubicacionAnterior.search !== location.search
  ) {
    setUbicacionAnterior({
      pathname: location.pathname,
      search: location.search,
    });
    setSugerenciasAbiertas(false);
    setIndiceActivo(-1);
    if (location.pathname === "/juegos") {
      const params = new URLSearchParams(location.search);
      setTermino(params.get("busqueda") ?? "");
    }
  }

  useEffect(() => {
    if (!sugerenciasAbiertas) return undefined;

    function manejarClickFuera(e) {
      if (buscadorRef.current && !buscadorRef.current.contains(e.target)) {
        setSugerenciasAbiertas(false);
        setIndiceActivo(-1);
      }
    }

    document.addEventListener("mousedown", manejarClickFuera);
    return () => document.removeEventListener("mousedown", manejarClickFuera);
  }, [sugerenciasAbiertas]);

  function cargarProductos() {
    if (productos !== null) return;
    getProductos()
      .then((lista) => setProductos(lista))
      .catch(() => setProductos([]));
  }

  function cambiarTermino(e) {
    const valor = e.target.value;
    setTermino(valor);
    setIndiceActivo(-1);

    if (valor.trim()) {
      cargarProductos();
      setSugerenciasAbiertas(true);
    } else {
      setSugerenciasAbiertas(false);
    }
  }

  function enfocarBuscador() {
    if (termino.trim()) {
      cargarProductos();
      setSugerenciasAbiertas(true);
    }
  }

  function elegirSugerencia(producto) {
    setSugerenciasAbiertas(false);
    setIndiceActivo(-1);
    navigate(`/juegos/${producto.id}`);
  }

  function alPresionarTeclaEnBuscador(e) {
    if (e.key === "Escape") {
      setSugerenciasAbiertas(false);
      setIndiceActivo(-1);
      return;
    }

    if (!mostrarPanel || sugerencias.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndiceActivo((i) => (i + 1) % sugerencias.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndiceActivo((i) => (i <= 0 ? sugerencias.length - 1 : i - 1));
    } else if (e.key === "Enter" && indiceActivo >= 0) {
      e.preventDefault();
      elegirSugerencia(sugerencias[indiceActivo]);
    }
  }

  function buscar(e) {
    e.preventDefault();
    const limpio = termino.trim();
    setSugerenciasAbiertas(false);
    setIndiceActivo(-1);
    navigate(
      limpio ? `/juegos?busqueda=${encodeURIComponent(limpio)}` : "/juegos",
    );
  }

  function cerrarSugerencias() {
    setSugerenciasAbiertas(false);
    setIndiceActivo(-1);
  }

  useEffect(() => {
    function manejarClickFuera(e) {
      if (cuentaRef.current && !cuentaRef.current.contains(e.target)) {
        setCuentaAbierta(false);
      }
    }

    function manejarTecla(e) {
      if (e.key === "Escape") {
        setCuentaAbierta(false);
      }
    }

    if (cuentaAbierta) {
      document.addEventListener("mousedown", manejarClickFuera);
      document.addEventListener("keydown", manejarTecla);
    }

    return () => {
      document.removeEventListener("mousedown", manejarClickFuera);
      document.removeEventListener("keydown", manejarTecla);
    };
  }, [cuentaAbierta]);

  function salir() {
    setCuentaAbierta(false);
    setMenuMovilAbierto(false);

    startTransition(() => {
      navigate("/");
      logout();
    });
  }

  function cerrarCuenta() {
    setCuentaAbierta(false);
  }

  return (
    <header>
      <div className="lm-topbar text-center py-2 px-3">
        Elegí juegos según cuántos son, sus edades y el tiempo que tienen para
        jugar · Envíos a todo el país
      </div>

      <div className="lm-header">
        {/* Primera fila: logo, buscador, cuenta y carrito */}
        <div className="container">
          <div className="lm-header-main d-flex align-items-center gap-4 py-3">
            <Logo />

            <form
              className="flex-grow-1 position-relative lm-buscador-form"
              role="search"
              onSubmit={buscar}
              ref={buscadorRef}
            >
              <div className="lm-buscador-campo">
                <input
                  type="search"
                  className="form-control lm-buscador"
                  placeholder="Buscar juegos o categorías"
                  aria-label="Buscar juegos o categorías"
                  value={termino}
                  onChange={cambiarTermino}
                  onFocus={enfocarBuscador}
                  onKeyDown={alPresionarTeclaEnBuscador}
                  autoComplete="off"
                  role="combobox"
                  aria-expanded={mostrarPanel}
                  aria-controls="buscador-sugerencias"
                  aria-autocomplete="list"
                  aria-activedescendant={
                    indiceActivo >= 0 && sugerencias[indiceActivo]
                      ? `buscador-sugerencia-${sugerencias[indiceActivo].id}`
                      : undefined
                  }
                />
                <button
                  type="submit"
                  className="lm-buscador-btn"
                  aria-label="Buscar"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                </button>
              </div>

              {mostrarPanel && (
                <div
                  id="buscador-sugerencias"
                  className="lm-buscador-panel"
                  role="listbox"
                  aria-label="Resultados de búsqueda"
                >
                  {productos === null ? (
                    <p className="lm-buscador-estado mb-0">Buscando...</p>
                  ) : sugerencias.length === 0 ? (
                    <p className="lm-buscador-estado mb-0">
                      No encontramos juegos para &quot;{termino.trim()}&quot;.
                    </p>
                  ) : (
                    <>
                      <ul className="list-unstyled mb-0" role="presentation">
                        {sugerencias.map((producto, indice) => (
                          <li key={producto.id} role="presentation">
                            <Link
                              id={`buscador-sugerencia-${producto.id}`}
                              role="option"
                              aria-selected={indice === indiceActivo}
                              className={`lm-buscador-item ${
                                indice === indiceActivo
                                  ? "lm-buscador-item-activo"
                                  : ""
                              }`}
                              to={`/juegos/${producto.id}`}
                              onClick={cerrarSugerencias}
                              onMouseEnter={() => setIndiceActivo(indice)}
                            >
                              <img
                                className="lm-buscador-item-img"
                                src={producto.imagenes?.[0]}
                                alt=""
                                loading="lazy"
                              />
                              <span className="lm-buscador-item-info">
                                <span className="lm-buscador-item-nombre">
                                  {producto.nombre}
                                </span>
                                <span className="lm-buscador-item-meta">
                                  {(producto.categoria ?? []).join(" · ")}
                                </span>
                              </span>
                              <span className="lm-buscador-item-precio">
                                {formatearPrecio(producto.precio)}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        className="lm-buscador-ver-todos"
                        to={`/juegos?busqueda=${encodeURIComponent(
                          termino.trim(),
                        )}`}
                        onClick={cerrarSugerencias}
                      >
                        Ver todos los resultados ({encontrados.length})
                      </Link>
                    </>
                  )}
                </div>
              )}
            </form>

            <div className="lm-cuenta-desktop">
              {estaLogueado ? (
                <div className="lm-cuenta" ref={cuentaRef}>
                  <button
                    type="button"
                    className="lm-cuenta-trigger"
                    onClick={() => setCuentaAbierta(!cuentaAbierta)}
                    aria-expanded={cuentaAbierta}
                  >
                    Hola, {usuario.nombre} <span>▾</span>
                  </button>

                  {cuentaAbierta && (
                    <div className="lm-cuenta-menu">
                      <Link to="/mis-pedidos" onClick={cerrarCuenta}>
                        Mis pedidos
                      </Link>

                      {esAdmin && (
                        <Link to="/admin" onClick={cerrarCuenta}>
                          Panel de admin
                        </Link>
                      )}

                      <button type="button" onClick={salir}>
                        Salir
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="btn btn-sm btn-primary">
                  Ingresar
                </Link>
              )}
            </div>

            <button
              type="button"
              className="lm-carrito d-flex align-items-center gap-2"
              onClick={onAbrirCarrito}
              aria-label="Abrir carrito"
              aria-haspopup="dialog"
            >
              <span className="lm-carrito-icono">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="20" r="1.5" />
                  <circle cx="18" cy="20" r="1.5" />
                  <path d="M2 3h2.2l2.5 11.2a1.5 1.5 0 0 0 1.46 1.18h8.94a1.5 1.5 0 0 0 1.46-1.18L20 7H5.4" />
                </svg>
                <span className="lm-carrito-badge">{totalItems}</span>
              </span>
              Carrito
            </button>
            <button
              type="button"
              className="lm-menu-toggle"
              onClick={() => setMenuMovilAbierto(!menuMovilAbierto)}
              aria-label={menuMovilAbierto ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuMovilAbierto}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        {/* Segunda fila: navegación */}
        <div
          className={`lm-nav-row ${menuMovilAbierto ? "lm-nav-row-open" : ""}`}
        >
          <nav className="container d-flex align-items-center gap-4 py-3">
            <NavLink
              to="/"
              end
              className="lm-nav-link"
              onClick={() => setMenuMovilAbierto(false)}
            >
              Inicio
            </NavLink>

            <NavLink
              to="/juegos"
              className="lm-nav-link"
              onClick={() => setMenuMovilAbierto(false)}
            >
              Juegos
            </NavLink>

            <NavLink
              to="/nosotros"
              className="lm-nav-link"
              onClick={() => setMenuMovilAbierto(false)}
            >
              Nosotros
            </NavLink>

            <NavLink
              to="/como-comprar"
              className="lm-nav-link"
              onClick={() => setMenuMovilAbierto(false)}
            >
              Cómo comprar
            </NavLink>
            <div className="lm-menu-cuenta">
              {estaLogueado ? (
                <>
                  <span className="lm-menu-saludo">Hola, {usuario.nombre}</span>

                  <Link
                    to="/mis-pedidos"
                    onClick={() => setMenuMovilAbierto(false)}
                  >
                    Mis pedidos
                  </Link>

                  {esAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMenuMovilAbierto(false)}
                    >
                      Panel de admin
                    </Link>
                  )}

                  <button type="button" onClick={salir}>
                    Salir
                  </button>
                </>
              ) : (
                <Link to="/login" onClick={() => setMenuMovilAbierto(false)}>
                  Ingresar
                </Link>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
