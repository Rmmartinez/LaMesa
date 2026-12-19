import Modal from "./Modal";

// Modal reutilizable para avisar que una sección está en construcción.
function ModalEnConstruccion({ abierto, onCerrar, seccion }) {
  return (
    <Modal abierto={abierto} onCerrar={onCerrar} titulo="En construcción">
      <p className="mb-3">
        {seccion
          ? `La sección "${seccion}" está en construcción.`
          : "Esta sección está en construcción."}{" "}
        Estamos trabajando para tenerla disponible pronto.
      </p>
      <div className="d-flex justify-content-end">
        <button type="button" className="btn btn-primary" onClick={onCerrar}>
          Entendido
        </button>
      </div>
    </Modal>
  );
}

export default ModalEnConstruccion;
