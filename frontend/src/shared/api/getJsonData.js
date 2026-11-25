// Las rutas son absolutas: el middleware "servir-database" de vite.config.js
// sirve la carpeta /database de la raíz del repo en la URL /database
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
