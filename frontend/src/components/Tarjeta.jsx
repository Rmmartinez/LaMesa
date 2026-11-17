
function Tarjeta({ titulo, children }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-header fw-bold">{titulo}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}
export default Tarjeta;
