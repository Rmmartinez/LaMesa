import { Link } from "react-router";
import { useCarrito } from "../context/useCarrito";
import ItemCarrito from "../components/ItemCarrito";
import ResumenCarrito from "../components/ResumenCarrito";
import "./carritoPages.css";

export default function CarritoPage() {
  const { items, envio, actualizarCantidad, eliminar, vaciar } = useCarrito();

  function alVaciar() {
    if (window.confirm("¿Querés vaciar el carrito?")) vaciar();
  }

  return (
    <div className="carrito-pagina">
      <header className="carrito-pagina__cabecera">
        <div>
          <p className="carrito-pagina__migas">
            <Link to="/juegos">Catálogo</Link> / Carrito
          </p>
          <h1>Tu carrito</h1>
          <p className="carrito-pagina__subtitulo">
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
        <section className="carrito-vacio">
          <h2>Tu carrito está vacío</h2>
          <p>Todavía no agregaste ningún juego. ¡Mirá el catálogo!</p>
          <Link className="btn btn-primary" to="/juegos">
            Ver catálogo
          </Link>
        </section>
      ) : (
        <div className="carrito-layout">
          <section className="carrito-lista" aria-label="Productos en el carrito">
            {items.map((item) => (
              <ItemCarrito
                key={item.productoId}
                item={item}
                onCambiarCantidad={actualizarCantidad}
                onEliminar={eliminar}
              />
            ))}
          </section>

          <div className="carrito-layout__resumen">
            <ResumenCarrito
              items={items}
              envio={envio}
              nota="Envío sin cargo por tiempo limitado (valor provisional)."
            >
              <Link className="btn btn-primary" to="/checkout">
                Ir al checkout
              </Link>
              <Link className="btn btn-outline-light" to="/juegos">
                Seguir comprando
              </Link>
            </ResumenCarrito>
          </div>
        </div>
      )}
    </div>
  );
}
