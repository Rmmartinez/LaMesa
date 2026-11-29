import { CARRITO_STORAGE_KEY } from "../carrito.constants";
import {
  aEnteroPositivo,
  leerCantidad,
  leerPrecioNoNegativo,
  leerStock,
} from "../carrito.utils";

function crearSnapshot(producto) {
  return {
    productoId: aEnteroPositivo(producto?.id, 0),
    nombre: String(producto?.nombre ?? "Producto"),
    precio: leerPrecioNoNegativo(producto?.precio) ?? 0,
    imagen_url: producto?.imagenes?.[0] ?? "",
    stock: leerStock(producto?.stock) ?? 0,
  };
}

function normalizarItem(item) {
  if (!item || typeof item !== "object") return null;

  const productoId = aEnteroPositivo(item.productoId ?? item.id, 0);
  if (!productoId) return null;

  const stock = leerStock(item.stock) ?? 0;
  const cantidadBruta = leerCantidad(item.cantidad) ?? 1;
  const cantidad = stock > 0 ? Math.min(cantidadBruta, stock) : cantidadBruta;

  return {
    productoId,
    nombre: String(item.nombre ?? "Producto"),
    precio: leerPrecioNoNegativo(item.precio) ?? 0,
    imagen_url: typeof item.imagen_url === "string" ? item.imagen_url : "",
    stock,
    cantidad,
  };
}

function normalizarItems(items) {
  if (!Array.isArray(items)) return [];

  const porProducto = new Map();

  for (const itemCrudo of items) {
    const item = normalizarItem(itemCrudo);
    if (!item) continue;

    const existente = porProducto.get(item.productoId);
    if (!existente) {
      porProducto.set(item.productoId, item);
      continue;
    }

    const stock = item.stock > 0 ? item.stock : existente.stock;
    const cantidad = existente.cantidad + item.cantidad;

    porProducto.set(item.productoId, {
      ...existente,
      ...item,
      stock,
      cantidad: stock > 0 ? Math.min(cantidad, stock) : cantidad,
    });
  }

  return [...porProducto.values()];
}

export function leerCarritoInicial() {
  if (typeof window === "undefined") return [];

  try {
    const guardado = window.localStorage.getItem(CARRITO_STORAGE_KEY);
    if (!guardado) return [];
    return normalizarItems(JSON.parse(guardado));
  } catch {
    return [];
  }
}

export function carritoReducer(state, action) {
  switch (action.type) {
    case "AGREGAR": {
      const producto = action.producto;
      const productoId = aEnteroPositivo(producto?.id, 0);
      const stock = leerStock(producto?.stock) ?? 0;
      const cantidad = leerCantidad(action.cantidad) ?? 1;

      if (
        !productoId ||
        stock <= 0 ||
        leerPrecioNoNegativo(producto?.precio) === null
      ) {
        return state;
      }

      const snapshot = crearSnapshot(producto);
      const existente = state.find((item) => item.productoId === productoId);

      if (!existente) {
        return [...state, { ...snapshot, cantidad: Math.min(cantidad, stock) }];
      }

      return state.map((item) =>
        item.productoId === productoId
          ? {
              ...snapshot,
              cantidad: Math.min(item.cantidad + cantidad, stock),
            }
          : item,
      );
    }

    case "ACTUALIZAR_CANTIDAD": {
      const productoId = aEnteroPositivo(action.productoId, 0);
      const cantidad = Math.floor(Number(action.cantidad));

      if (!productoId || !Number.isFinite(cantidad)) return state;

      return state.flatMap((item) => {
        if (item.productoId !== productoId) return [item];
        if (cantidad <= 0) return [];
        const maximo = item.stock > 0 ? item.stock : item.cantidad;
        return [{ ...item, cantidad: Math.min(cantidad, maximo) }];
      });
    }

    case "ELIMINAR": {
      const productoId = aEnteroPositivo(action.productoId, 0);
      return state.filter((item) => item.productoId !== productoId);
    }

    case "VACIAR":
      return [];

    case "REEMPLAZAR":
      return normalizarItems(action.items);

    default:
      return state;
  }
}
