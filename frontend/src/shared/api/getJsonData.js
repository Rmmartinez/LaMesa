// Las rutas son absolutas: el middleware "servir-database" de vite.config.js
// sirve la carpeta /database de la raíz del repo en la URL /database
//
// TODO(shared): agregar { cache: "no-store" } a los fetch para no servir
// catálogos o usuarios cacheados.
// TODO(shared): aceptar un AbortSignal opcional ({ signal }) para cancelar
// la request cuando se desmonta el componente.
// TODO(shared): validar que la respuesta sea un array (Array.isArray) y
// lanzar un error con el recurso y el status.
// TODO(shared): getUsuarios devuelve password en texto plano; no usar para login.
export async function getProductos() {
  const respuesta = await fetch("/database/productos.json");
  if (!respuesta.ok) {
    throw new Error(`Error al cargar productos: ${respuesta.status}`);
  }
  return respuesta.json();
}

export async function getUsuarios() {
  const respuesta = await fetch("/database/usuarios.json");
  if (!respuesta.ok) {
    throw new Error(`Error al cargar usuarios: ${respuesta.status}`);
  }
  return respuesta.json();
}
