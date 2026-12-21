// Las rutas son absolutas: el middleware "servir-database" de vite.config.js
// sirve la carpeta /database de la raíz del repo en la URL /database
//
// TODO(shared): getUsuarios devuelve password en texto plano; no usar para login.
const BASE_DATABASE = "/database";

async function getJson(recurso, { signal } = {}) {
  const respuesta = await fetch(`${BASE_DATABASE}/${recurso}.json`, {
    cache: "no-store",
    signal,
  });

  if (!respuesta.ok) {
    throw new Error(`Error al cargar ${recurso}: ${respuesta.status}`);
  }

  const datos = await respuesta.json();

  if (!Array.isArray(datos)) {
    throw new Error(
      `El recurso ${recurso} no tiene el formato esperado (se esperaba un array).`,
    );
  }

  return datos;
}

export function getProductos(opciones) {
  return getJson("productos", opciones);
}

export function getUsuarios(opciones) {
  return getJson("usuarios", opciones);
}

export function getPedidos(opciones) {
  return getJson("pedidos", opciones);
}

export function getCheckouts(opciones) {
  return getJson("checkout", opciones);
}

export function getPedidoProductos(opciones) {
  return getJson("pedido_producto", opciones);
}
