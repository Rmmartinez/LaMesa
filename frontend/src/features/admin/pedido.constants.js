// Estados posibles de un pedido (valor guardado en pedidos.json → etiqueta visible)
export const ESTADOS_PEDIDO = [
  { valor: "en_espera", etiqueta: "En espera" },
  { valor: "confirmado", etiqueta: "Confirmado" },
  { valor: "enviado", etiqueta: "Enviado" },
  { valor: "recibido", etiqueta: "Recibido" },
  { valor: "cancelado", etiqueta: "Cancelado" },
];

// Flujo normal: En espera > Confirmado > Enviado > Recibido.
// "Cancelado" se puede elegir desde cualquier estado que no sea final.
const FLUJO_PEDIDO = ["en_espera", "confirmado", "enviado", "recibido"];
const ESTADO_CANCELADO = "cancelado";
const ESTADOS_FINALES = ["recibido", ESTADO_CANCELADO];

export function etiquetaEstado(valor) {
  return ESTADOS_PEDIDO.find((e) => e.valor === valor)?.etiqueta ?? valor;
}

export function esEstadoFinal(valor) {
  return ESTADOS_FINALES.includes(valor);
}

// Devuelve los estados a los que puede pasar un pedido desde su estado actual
// (incluye el actual para que el select lo muestre seleccionado)
export function estadosDisponibles(estadoActual) {
  if (esEstadoFinal(estadoActual)) {
    return ESTADOS_PEDIDO.filter((e) => e.valor === estadoActual);
  }

  const posicion = FLUJO_PEDIDO.indexOf(estadoActual);
  const siguiente = FLUJO_PEDIDO[posicion + 1];
  const permitidos = [estadoActual, siguiente, ESTADO_CANCELADO];

  return ESTADOS_PEDIDO.filter((e) => permitidos.includes(e.valor));
}
