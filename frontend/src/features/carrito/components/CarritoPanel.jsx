import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { Offcanvas } from "bootstrap";
import { useCarrito } from "../context/useCarrito";
import ItemCarrito from "./ItemCarrito";
import ResumenCarrito from "./ResumenCarrito";
import "./CarritoPanel.css";

export default function CarritoPanel({ abierto = false, onCerrar }) {
  const { items, envio, totalItems, actualizarCantidad, eliminar } =
    useCarrito();
  const panelRef = useRef(null);
  const instanciaRef = useRef(null);
  const onCerrarRef = useRef(onCerrar);

  useEffect(() => {
    onCerrarRef.current = onCerrar;
  }, [onCerrar]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;

    const instancia = Offcanvas.getOrCreateInstance(panel, {
      backdrop: false,
      scroll: true,
    });
    instanciaRef.current = instancia;

    function alOcultar() {
      onCerrarRef.current?.();
    }

    panel.addEventListener("hidden.bs.offcanvas", alOcultar);

    return () => {
      panel.removeEventListener("hidden.bs.offcanvas", alOcultar);
      instancia.dispose();
      instanciaRef.current = null;
    };
  }, []);

  useEffect(() => {
    const instancia = instanciaRef.current;
    if (!instancia) return;

    if (abierto) instancia.show();
    else instancia.hide();
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return undefined;

    function alPresionarTecla(e) {
      if (e.key === "Escape") onCerrarRef.current?.();
    }

    document.addEventListener("keydown", alPresionarTecla);
    return () => document.removeEventListener("keydown", alPresionarTecla);
  }, [abierto]);

  function cerrar() {
    onCerrar?.();
  }

  return (
    <aside
      ref={panelRef}
      className="offcanvas offcanvas-end carrito-panel"
      tabIndex={-1}
      aria-labelledby="carrito-panel-titulo"
    >
      <div className="offcanvas-header border-bottom">
        <h2 className="offcanvas-title h5 mb-0" id="carrito-panel-titulo">
          Tu carrito
          {totalItems > 0 && (
            <span className="badge rounded-pill text-bg-warning ms-2">
              {totalItems}
            </span>
          )}
        </h2>
        <button
          type="button"
          className="btn-close btn-close-white"
          onClick={cerrar}
          aria-label="Cerrar carrito"
        />
      </div>

      <div className="offcanvas-body d-flex flex-column gap-3">
        {items.length === 0 ? (
          <div className="my-auto text-center">
            <h3 className="h5">Tu carrito está vacío</h3>
            <p className="text-secondary">
              Agregá juegos desde el catálogo para verlos acá.
            </p>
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
        <footer className="carrito-panel__pie border-top p-3">
          <ResumenCarrito items={items} envio={envio} compacto />

          <div className="d-grid gap-2 mt-3">
            <Link
              className="btn btn-outline-secondary"
              to="/carrito"
              onClick={cerrar}
            >
              Ir al carrito
            </Link>
            <Link className="btn btn-primary" to="/checkout" onClick={cerrar}>
              Finalizar compra
            </Link>
          </div>
        </footer>
      )}
    </aside>
  );
}
