export { formatearPrecio } from "../../shared/utils/formato";

const formatoFecha = new Intl.DateTimeFormat("es-AR", {
  dateStyle: "long",
  timeStyle: "short",
});

export function formatearFecha(iso) {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return "Fecha no disponible";
  return formatoFecha.format(fecha);
}

export function iniciales(nombre) {
  const partes = String(nombre ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (partes.length === 0) return "?";
  return partes
    .slice(0, 2)
    .map((parte) => parte.charAt(0))
    .join("")
    .toUpperCase();
}

export function aEnteroPositivo(valor, defecto = 0) {
  const numero = Math.floor(Number(valor));
  return Number.isFinite(numero) && numero > 0 ? numero : defecto;
}

function numeroValido(valor) {
  if (typeof valor === "number") {
    return Number.isFinite(valor) ? valor : null;
  }

  if (typeof valor === "string" && valor.trim() !== "") {
    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : null;
  }

  return null;
}

export function leerPrecioNoNegativo(valor) {
  const numero = numeroValido(valor);
  return numero !== null && numero >= 0 ? numero : null;
}

export function leerStock(valor) {
  const numero = leerPrecioNoNegativo(valor);
  return numero === null ? null : Math.floor(numero);
}

export function leerCantidad(valor) {
  const numero = numeroValido(valor);
  return numero !== null && Number.isInteger(numero) && numero >= 1
    ? numero
    : null;
}
