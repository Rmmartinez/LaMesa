export const formatearPrecio = (valor) =>
  valor.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

export const formatearJugadores = ({ jugadores_min, jugadores_max }) =>
  jugadores_min === jugadores_max
    ? `${jugadores_min}`
    : `${jugadores_min}-${jugadores_max}`;

export const formatearDuracion = ({ duracion_minima, duracion_maxima }) =>
  duracion_minima === duracion_maxima
    ? `${duracion_minima} min`
    : `${duracion_minima}-${duracion_maxima} min`;
