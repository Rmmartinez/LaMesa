import { startTransition, useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useAuth } from "../features/auth/context/useAuth";
import { useCarrito } from "../features/carrito";
import Logo from "./Logo";

function Navbar({ onAbrirCarrito }) {
  const { usuario, estaLogueado, esAdmin, logout } = useAuth();
  const { totalItems } = useCarrito();
  const navigate = useNavigate();

  const [cuentaAbierta, setCuentaAbierta] = useState(false);
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const cuentaRef = useRef(null);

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
              className="flex-grow-1"
              role="search"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="search"
                className="form-control lm-buscador"
                placeholder="Buscar juegos, edades o duración"
                aria-label="Buscar juegos"
              />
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
                  aria-hidden="true"
                >
                  <path d="M6 7h12l-1 13H7L6 7Z" />
                  <path d="M9 7a3 3 0 0 1 6 0" />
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
