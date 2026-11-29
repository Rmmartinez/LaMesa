import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { CARRITO_STORAGE_KEY, ENVIO_PROVISIONAL } from "../carrito.constants";
import {
  aEnteroPositivo,
  leerCantidad,
  leerPrecioNoNegativo,
  leerStock,
} from "../carrito.utils";
import { CarritoContext } from "./carritoContexto";
import { carritoReducer, leerCarritoInicial } from "./carritoReducer";

export function CarritoProvider({ children }) {
  const [items, dispatch] = useReducer(
    carritoReducer,
    undefined,
    leerCarritoInicial,
  );

  useEffect(() => {
    try {
      const serializado = JSON.stringify(items);
      if (window.localStorage.getItem(CARRITO_STORAGE_KEY) !== serializado) {
        window.localStorage.setItem(CARRITO_STORAGE_KEY, serializado);
      }
    } catch {
      // Si el almacenamiento no está disponible, el carrito sigue en memoria.
    }
  }, [items]);

  useEffect(() => {
    function alCambiarStorage(event) {
      if (event.storageArea && event.storageArea !== window.localStorage) return;
      if (event.key !== CARRITO_STORAGE_KEY && event.key !== null) return;

      if (event.newValue === null) {
        dispatch({ type: "REEMPLAZAR", items: [] });
        return;
      }

      try {
        const datos = JSON.parse(event.newValue);
        dispatch({
          type: "REEMPLAZAR",
          items: Array.isArray(datos) ? datos : [],
        });
      } catch {
        dispatch({ type: "REEMPLAZAR", items: [] });
      }
    }

    window.addEventListener("storage", alCambiarStorage);
    return () => window.removeEventListener("storage", alCambiarStorage);
  }, []);

  const agregar = useCallback((producto, cantidad = 1) => {
    const productoId = aEnteroPositivo(producto?.id, 0);
    const stock = leerStock(producto?.stock) ?? 0;
    const precio = leerPrecioNoNegativo(producto?.precio);
    const cantidadSolicitada = leerCantidad(cantidad) ?? 1;

    if (!productoId) {
      return { ok: false, motivo: "invalido" };
    }

    if (stock <= 0) {
      return { ok: false, motivo: "sin-stock" };
    }

    if (precio === null) {
      return { ok: false, motivo: "precio-invalido" };
    }

    const cantidadActual =
      items.find((item) => item.productoId === productoId)?.cantidad ?? 0;
    const disponible = Math.max(0, stock - cantidadActual);

    if (cantidadSolicitada > disponible) {
      return { ok: false, motivo: "limite-stock", disponible, stock };
    }

    dispatch({ type: "AGREGAR", producto, cantidad: cantidadSolicitada });
    return { ok: true, cantidadAgregada: cantidadSolicitada };
  }, [items]);

  const actualizarCantidad = useCallback((productoId, cantidad) => {
    dispatch({ type: "ACTUALIZAR_CANTIDAD", productoId, cantidad });
  }, []);

  const eliminar = useCallback((productoId) => {
    dispatch({ type: "ELIMINAR", productoId });
  }, []);

  const vaciar = useCallback(() => {
    dispatch({ type: "VACIAR" });
  }, []);

  const reemplazar = useCallback((nuevosItems) => {
    dispatch({ type: "REEMPLAZAR", items: nuevosItems });
  }, []);

  const totalItems = useMemo(
    () => items.reduce((total, item) => total + item.cantidad, 0),
    [items],
  );

  const subtotal = useMemo(
    () =>
      items.reduce((total, item) => total + item.precio * item.cantidad, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      envio: ENVIO_PROVISIONAL,
      total: subtotal + ENVIO_PROVISIONAL,
      agregar,
      actualizarCantidad,
      eliminar,
      vaciar,
      reemplazar,
    }),
    [
      items,
      totalItems,
      subtotal,
      agregar,
      actualizarCantidad,
      eliminar,
      vaciar,
      reemplazar,
    ],
  );

  return (
    <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>
  );
}
