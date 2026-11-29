import { useEffect } from "react";

// Modal genérico controlado desde React.
// Usa las clases de Bootstrap, pero no su JavaScript.
//
// Uso:
//   <Modal abierto={abierto} onCerrar={() => setAbierto(false)} titulo="Título">
//     ...contenido...
//   </Modal>
function Modal({ abierto, onCerrar, titulo, children }) {
  // Mientras está abierto: cerrar con Escape y bloquear el scroll de la página
  useEffect(() => {
    if (!abierto) return;

    function alPresionarTecla(e) {
      if (e.key === "Escape") onCerrar();
    }

    document.addEventListener("keydown", alPresionarTecla);
    document.body.classList.add("modal-open");

    // Limpieza: se ejecuta al cerrar el modal o al desmontarlo
    return () => {
      document.removeEventListener("keydown", alPresionarTecla);
      document.body.classList.remove("modal-open");
    };
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  // Cierra solo si el clic fue en el fondo, no dentro del contenido
  function alHacerClicAfuera(e) {
    if (e.target === e.currentTarget) onCerrar();
  }

  return (
    <>
      <div className="modal-backdrop fade show" />
      <div
        className="modal fade show d-block"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        onClick={alHacerClicAfuera}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title h5" id="modal-titulo">
                {titulo}
              </h2>
              <button
                type="button"
                className="btn-close"
                aria-label="Cerrar"
                onClick={onCerrar}
              />
            </div>
            <div className="modal-body">{children}</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Modal;
