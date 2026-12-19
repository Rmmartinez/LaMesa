import { getProductos as getProductosJson } from "../../shared/api/getJsonData";

export async function getProductos() {
  return getProductosJson();
}

export async function getProductoById(id) {
  const productos = await getProductos();
  return productos.find((p) => p.id === Number(id)) ?? null;
}

export async function getDestacados() {
  const productos = await getProductos();
  return productos.filter((p) => p.destacado);
}

export const OPCIONES_JUGADORES = [
  { valor: "1", texto: "1 jugador", min: 1, max: 1 },
  { valor: "2", texto: "2 jugadores", min: 2, max: 2 },
  { valor: "3", texto: "3 a 4 jugadores", min: 3, max: 4 },
  { valor: "5", texto: "5 o más", min: 5, max: Infinity },
];

export function normalizarTexto(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function coincideBusqueda(producto, termino) {
  const buscado = normalizarTexto(termino);
  if (!buscado) return true;

  const campos = [producto?.nombre, ...(producto?.categoria ?? [])];
  return campos.some((campo) => normalizarTexto(campo).includes(buscado));
}

export function buscarProductos(productos, termino, limite = Infinity) {
  if (!normalizarTexto(termino)) return [];
  const encontrados = (Array.isArray(productos) ? productos : []).filter(
    (producto) => coincideBusqueda(producto, termino),
  );
  return limite === Infinity ? encontrados : encontrados.slice(0, limite);
}

// filtros = { categorias: [], jugadores: [], edad: number|null, duracion: number|null, busqueda: string }
export function filtrarProductos(productos, filtros) {
  const {
    categorias = [],
    jugadores = [],
    edad,
    duracion,
    busqueda = "",
  } = filtros;

  return productos.filter((p) => {
    if (!coincideBusqueda(p, busqueda)) return false;

    if (categorias.length && !categorias.some((c) => p.categoria.includes(c))) {
      return false;
    }

    if (jugadores.length) {
      const rangos = OPCIONES_JUGADORES.filter((o) =>
        jugadores.includes(o.valor),
      );
      const sirve = rangos.some(
        (r) => p.jugadores_min <= r.max && p.jugadores_max >= r.min,
      );
      if (!sirve) return false;
    }

    if (edad && p.edad_minima > edad) return false;

    if (duracion && p.duracion_minima > duracion) return false;

    return true;
  });
}

export async function getCategorias() {
  const productos = await getProductos();
  const conteo = {};
  productos.forEach((p) =>
    p.categoria.forEach((c) => (conteo[c] = (conteo[c] ?? 0) + 1)),
  );
  return Object.entries(conteo)
    .map(([nombre, cantidad]) => ({ nombre, cantidad }))
    .sort((a, b) => b.cantidad - a.cantidad);
}
