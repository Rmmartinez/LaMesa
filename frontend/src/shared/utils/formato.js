const formatoMoneda = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatearPrecio(valor) {
  const numero = Number(valor);
  return formatoMoneda.format(Number.isFinite(numero) ? numero : 0);
}
