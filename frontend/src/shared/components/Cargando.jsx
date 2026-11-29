// Indicador de carga (spinner de Bootstrap).
//
// Uso:
//   <Cargando />                          → muestra "Cargando..."
//   <Cargando texto="Buscando juegos" />  → texto personalizado
function Cargando({ texto = "Cargando..." }) {
  return (
    <div
      className="d-flex flex-column align-items-center gap-2 py-5"
      role="status"
    >
      <div className="spinner-border text-primary" aria-hidden="true" />
      <span className="text-secondary">{texto}</span>
    </div>
  );
}

export default Cargando;
