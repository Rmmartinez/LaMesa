function TarjetaMetrica({ titulo, valor }) {
  return (
    <div className="border rounded-3 p-3 h-100">
      <p className="text-body-secondary mb-1">{titulo}</p>
      <p className="fs-2 fw-semibold mb-0">{valor.toLocaleString("es-AR")}</p>
    </div>
  );
}

export default TarjetaMetrica;
