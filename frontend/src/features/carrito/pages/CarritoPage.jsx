import { Link } from "react-router";
import { useCarrito } from "../context/useCarrito";
import ItemCarrito from "../components/ItemCarrito";
import ResumenCarrito from "../components/ResumenCarrito";

export default function CarritoPage() {
  const { items, envio, actualizarCantidad, eliminar, vaciar } = useCarrito();

  function alVaciar() {
    if (window.confirm("¿Querés vaciar el carrito?")) vaciar();
  }

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item">
            <Link to="/juegos" className="text-decoration-none">
              Catálogo
            </Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Carrito
          </li>
        </ol>
      </nav>

      <header className="d-flex flex-wrap align-items-start justify-content-between gap-3 mb-4">
        <div>
          <h1 className="fw-bold text-primary mb-2">Tu carrito</h1>
          <p className="text-secondary mb-0">
            Revisá los juegos elegidos antes de finalizar la compra.
          </p>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={alVaciar}
          >
            Vaciar carrito
          </button>
        )}
      </header>

      {items.length === 0 ? (
        <section className="border rounded-3 bg-light text-center p-5">
          <h2 className="h4">Tu carrito está vacío</h2>
          <p className="text-secondary">
            Todavía no agregaste ningún juego. ¡Mirá el catálogo!
          </p>
          <Link className="btn btn-primary" to="/juegos">
            Ver catálogo
          </Link>
        </section>
      ) : (
        <div className="row g-4">
          <section className="col-lg-8" aria-label="Productos en el carrito">
            <div className="d-flex flex-column gap-3">
              {items.map((item) => (
                <ItemCarrito
                  key={item.productoId}
                  item={item}
                  onCambiarCantidad={actualizarCantidad}
                  onEliminar={eliminar}
                />
              ))}
            </div>
          </section>

          <div className="col-lg-4">
            <div className="sticky-lg-top">
              <ResumenCarrito
                items={items}
                envio={envio}
                nota="Envío sin cargo por tiempo limitado (valor provisional)."
              >
                <Link className="btn btn-primary" to="/checkout">
                  Finalizar compra
                </Link>
                <Link className="btn btn-outline-secondary" to="/juegos">
                  Seguir comprando
                </Link>
              </ResumenCarrito>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
