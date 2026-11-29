import { Link, NavLink } from "react-router";
import logo from "../../assets/img/logo.png";
import { useCarrito } from "../../features/carrito/context/useCarrito";

export function Logo() {
  return (
    <Link to="/" className="lm-logo d-inline-flex">
      <img src={logo} alt="La Mesa - Juegos de mesa" className="lm-logo-img" />
    </Link>
  );
}

function Navbar({ onAbrirCarrito }) {
  const { totalItems } = useCarrito();

  return (
    <header>
      <div className="lm-topbar text-center py-2 px-3">
        Elegí juegos según cuántos son, sus edades y el tiempo que tienen para
        jugar · Envíos a todo el país
      </div>

      <div className="lm-header">
        <nav className="container d-flex flex-wrap align-items-center gap-3 gap-lg-5 py-3">
          <Logo />

          <div className="d-flex gap-4">
            <NavLink to="/juegos" className="lm-nav-link">
              Juegos
            </NavLink>
          </div>

          <form
            className="flex-grow-1 order-last order-md-0"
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

          <button
            type="button"
            className="lm-carrito d-flex align-items-center gap-2 ms-auto ms-md-0"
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
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
