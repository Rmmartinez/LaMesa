import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { useCarrito } from "../context/useCarrito";
import ItemCarrito from "./ItemCarrito";
import ResumenCarrito from "./ResumenCarrito";
import "./CarritoPanel.css";

export default function CarritoPanel({ abierto = false, onCerrar }) {
  const { items, envio, totalItems, actualizarCantidad, eliminar } =
    useCarrito();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!abierto) return undefined;

    const focoPrevio = document.activeElement;
    const botonCerrar = panelRef.current?.querySelector(
      ".carrito-panel__cerrar",
    );
    if (botonCerrar instanceof HTMLElement) botonCerrar.focus();

    return () => {
      if (focoPrevio instanceof HTMLElement && document.contains(focoPrevio)) {
        focoPrevio.focus();
      }
    };
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return undefined;

    function alPresionarTecla(event) {
      if (event.key === "Escape") onCerrar?.();
    }

    window.addEventListener("keydown", alPresionarTecla);
    return () => window.removeEventListener("keydown", alPresionarTecla);
  }, [abierto, onCerrar]);

  function cerrar() {
    onCerrar?.();
  }

  return (
    <aside
      ref={panelRef}
      className="carrito-panel"
      data-abierto={abierto ? "true" : "false"}
      aria-label="Carrito de compras"
      aria-hidden={!abierto}
      inert={!abierto}
    >
      <header className="carrito-panel__cabecera">
        <h2 className="carrito-panel__titulo">
          Tu carrito
          {totalItems > 0 && (
            <span className="carrito-panel__contador">{totalItems}</span>
          )}
        </h2>
        <button
          type="button"
          className="carrito-panel__cerrar"
          onClick={cerrar}
          aria-label="Cerrar carrito"
        >
          ×
        </button>
      </header>

      <div className="carrito-panel__cuerpo">
        {items.length === 0 ? (
          <div className="carrito-panel__vacio">
            <h2>Tu carrito está vacío</h2>
            <p>Agregá juegos desde el catálogo para verlos acá.</p>
            <Link className="btn btn-primary" to="/juegos" onClick={cerrar}>
              Ver catálogo
            </Link>
          </div>
        ) : (
          items.map((item) => (
            <ItemCarrito
              key={item.productoId}
              item={item}
              compacto
              onCambiarCantidad={actualizarCantidad}
              onEliminar={eliminar}
            />
          ))
        )}
      </div>

      {items.length > 0 && (
        <footer className="carrito-panel__pie">
          <ResumenCarrito items={items} envio={envio} compacto />

          <div className="carrito-panel__acciones">
            <Link
              className="btn btn-outline-light"
              to="/carrito"
              onClick={cerrar}
            >
              Ir al carrito
            </Link>
            <Link
              className="btn btn-primary"
              to="/checkout"
              onClick={cerrar}
            >
              Finalizar compra
            </Link>
          </div>
        </footer>
      )}
    </aside>
  );
}
