import {
  ENVIO_PROVISIONAL,
  ESTADO_PEDIDO,
  PEDIDOS_STORAGE_KEY,
} from "./carrito.constants";
import {
  aEnteroPositivo,
  leerCantidad,
  leerPrecioNoNegativo,
  leerStock,
} from "./carrito.utils";
import {
  CAMPOS_DATOS_ENVIO,
  normalizarDatosCheckout,
  tieneErrores,
  validarDatosCheckout,
} from "./carrito.validaciones";

const URL_PRODUCTOS = "/database/productos.json";

async function obtenerProductos() {
  const respuesta = await fetch(URL_PRODUCTOS, { cache: "no-store" });

  if (!respuesta.ok) {
    throw new Error(
      `No pudimos cargar el catálogo de productos (${respuesta.status}).`,
    );
  }

  const datos = await respuesta.json();

  if (!Array.isArray(datos)) {
    throw new Error("El catálogo de productos llegó en un formato inesperado.");
  }

  return datos;
}

function costoDelProducto(producto, precio) {
  const costo = Number(producto?.precio_compra);
  return Number.isFinite(costo) && costo >= 0 ? costo : precio;
}

export async function revalidarCarrito(items) {
  const productos = await obtenerProductos();
  const indice = new Map(
    productos.map((producto) => [aEnteroPositivo(producto?.id, 0), producto]),
  );

  const validados = [];
  const avisos = [];

  for (const item of Array.isArray(items) ? items : []) {
    const productoId = aEnteroPositivo(item?.productoId, 0);

    if (!productoId) {
      avisos.push({
        tipo: "eliminado",
        productoId: 0,
        nombre: String(item?.nombre ?? "Producto"),
      });
      continue;
    }

    const producto = indice.get(productoId);
    const nombre = String(producto?.nombre ?? item?.nombre ?? "Producto");

    if (!producto) {
      avisos.push({ tipo: "eliminado", productoId, nombre });
      continue;
    }

    const stock = leerStock(producto.stock) ?? 0;

    if (stock <= 0) {
      avisos.push({ tipo: "sin-stock", productoId, nombre });
      continue;
    }

    const precio = leerPrecioNoNegativo(producto.precio);

    if (precio === null) {
      avisos.push({ tipo: "precio-invalido", productoId, nombre });
      continue;
    }

    const cantidadValida = leerCantidad(item?.cantidad);
    let cantidad = cantidadValida ?? 1;

    if (cantidadValida === null) {
      avisos.push({
        tipo: "cantidad-invalida",
        productoId,
        nombre,
        cantidadAnterior: item?.cantidad,
        cantidadNueva: 1,
      });
    }

    if (cantidad > stock) {
      avisos.push({
        tipo: "cantidad-ajustada",
        productoId,
        nombre,
        cantidadAnterior: cantidad,
        cantidadNueva: stock,
      });
      cantidad = stock;
    }

    const precioAnterior = leerPrecioNoNegativo(item?.precio) ?? 0;

    if (precio !== precioAnterior) {
      avisos.push({
        tipo: "precio-actualizado",
        productoId,
        nombre,
        precioAnterior,
        precioNuevo: precio,
      });
    }

    validados.push({
      productoId,
      nombre,
      precio,
      costoUnitario: costoDelProducto(producto, precio),
      imagen_url: producto?.imagenes?.[0] ?? "",
      stock,
      cantidad,
    });
  }

  const subtotal = validados.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0,
  );

  return {
    items: validados,
    avisos,
    hayCambios: avisos.length > 0,
    subtotal,
    envio: ENVIO_PROVISIONAL,
    total: subtotal + ENVIO_PROVISIONAL,
  };
}

function leerPedidosCrudos() {
  if (typeof window === "undefined") return [];

  try {
    const guardado = window.localStorage.getItem(PEDIDOS_STORAGE_KEY);
    if (!guardado) return [];
    const datos = JSON.parse(guardado);
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

function guardarPedidos(pedidos) {
  try {
    window.localStorage.setItem(PEDIDOS_STORAGE_KEY, JSON.stringify(pedidos));
    return true;
  } catch {
    return false;
  }
}

function generarIdPedido() {
  const azar = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `LM-${Date.now().toString(36).toUpperCase()}-${azar}`;
}

function normalizarDatosEnvio(datosEnvio) {
  const normalizados = normalizarDatosCheckout(datosEnvio);

  return Object.fromEntries(
    CAMPOS_DATOS_ENVIO.map((campo) => {
      const valor = normalizados[campo];
      return [campo, typeof valor === "string" ? valor : ""];
    }),
  );
}

function revisarDatosEnvio(datosEnvio) {
  const datos = normalizarDatosEnvio(datosEnvio);
  return { datos, errores: validarDatosCheckout(datos) };
}

function errorDeDatos(errores) {
  const error = new Error("Los datos de envío no son válidos.");
  error.codigo = "datos";
  error.errores = errores;
  return error;
}

function normalizarItemsPedido(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("No hay productos para confirmar el pedido.");
  }

  const idsVistos = new Set();

  return items.map((item) => {
    const productoId = aEnteroPositivo(item?.productoId ?? item?.id, 0);
    const nombre = String(item?.nombre ?? "Producto").trim() || "Producto";

    if (!productoId) {
      throw new Error("El pedido contiene un producto inválido.");
    }

    if (idsVistos.has(productoId)) {
      throw new Error(`El pedido incluye "${nombre}" más de una vez.`);
    }
    idsVistos.add(productoId);

    const cantidad = leerCantidad(item?.cantidad);
    if (cantidad === null) {
      throw new Error(`La cantidad de "${nombre}" no es válida.`);
    }

    const precioUnitario = leerPrecioNoNegativo(item?.precio);
    if (precioUnitario === null) {
      throw new Error(`El precio de "${nombre}" no es válido.`);
    }

    const stock = leerStock(item?.stock);
    if (stock !== null && cantidad > stock) {
      throw new Error(`No hay stock suficiente de "${nombre}".`);
    }

    const costoUnitario = Number(item?.costoUnitario);

    return {
      productoId,
      nombre,
      imagen_url: typeof item?.imagen_url === "string" ? item.imagen_url : "",
      precioUnitario,
      costoUnitario:
        Number.isFinite(costoUnitario) && costoUnitario >= 0
          ? costoUnitario
          : precioUnitario,
      cantidad,
      subtotal: precioUnitario * cantidad,
    };
  });
}

function crearPedido({ usuario, items, datosEnvio }) {
  const usuarioId = aEnteroPositivo(usuario?.id, 0);

  if (!usuarioId) {
    throw new Error("Necesitás iniciar sesión para confirmar el pedido.");
  }

  const { datos, errores } = revisarDatosEnvio(datosEnvio);
  if (tieneErrores(errores)) {
    throw errorDeDatos(errores);
  }

  const itemsPedido = normalizarItemsPedido(items);
  const subtotal = itemsPedido.reduce(
    (total, item) => total + item.subtotal,
    0,
  );

  const pedidos = leerPedidosCrudos();
  const idsExistentes = new Set(pedidos.map((pedido) => pedido?.id));

  let id = generarIdPedido();
  while (idsExistentes.has(id)) id = generarIdPedido();

  const pedido = {
    id,
    usuarioId,
    items: itemsPedido,
    subtotal,
    envio: ENVIO_PROVISIONAL,
    total: subtotal + ENVIO_PROVISIONAL,
    fecha: new Date().toISOString(),
    estado: ESTADO_PEDIDO.CONFIRMADO,
    datosEnvio: datos,
  };

  const guardado = guardarPedidos([pedido, ...pedidos]);

  if (!guardado) {
    throw new Error(
      "No pudimos guardar el pedido. Revisá el almacenamiento del navegador.",
    );
  }

  return pedido;
}

export async function confirmarPedido({ usuario, items, datosEnvio } = {}) {
  const usuarioId = aEnteroPositivo(usuario?.id, 0);

  if (!usuarioId) {
    return { ok: false, motivo: "sin-sesion" };
  }

  const { datos, errores } = revisarDatosEnvio(datosEnvio);
  if (tieneErrores(errores)) {
    return { ok: false, motivo: "datos", errores };
  }

  if (!Array.isArray(items) || items.length === 0) {
    return { ok: false, motivo: "vacio" };
  }

  const resultado = await revalidarCarrito(items);

  if (resultado.avisos.length > 0) {
    return {
      ok: false,
      motivo: "cambios",
      items: resultado.items,
      avisos: resultado.avisos,
    };
  }

  if (resultado.items.length === 0) {
    return { ok: false, motivo: "vacio" };
  }

  const pedido = crearPedido({
    usuario: { ...usuario, id: usuarioId },
    items: resultado.items,
    datosEnvio: datos,
  });

  return { ok: true, pedido };
}

function ordenarPorFecha(pedidos) {
  return [...pedidos].sort((a, b) => {
    const fechaA = new Date(a?.fecha ?? 0).getTime();
    const fechaB = new Date(b?.fecha ?? 0).getTime();
    return fechaB - fechaA;
  });
}

export function listarPedidos() {
  return ordenarPorFecha(leerPedidosCrudos());
}

export function obtenerPedidosUsuario(usuarioId) {
  const id = aEnteroPositivo(usuarioId, 0);
  if (!id) return [];
  return ordenarPorFecha(
    leerPedidosCrudos().filter((pedido) => pedido?.usuarioId === id),
  );
}

export function obtenerPedido(idPedido) {
  if (idPedido == null || idPedido === "") return null;
  return (
    leerPedidosCrudos().find(
      (pedido) => String(pedido?.id) === String(idPedido),
    ) ?? null
  );
}
