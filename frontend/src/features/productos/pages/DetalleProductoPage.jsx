// Ruta: /juegos/:id
// Responsable: Magui (productos)
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import GaleriaProducto from "../components/GaleriaProducto";
import { getProductoById } from "../productos.service";
import {formatearDuracion, formatearJugadores, formatearPrecio} from "../formato";
import { useCarrito } from "../../carrito/context/useCarrito";
import "./DetalleProductoPage.css";

function DetalleProductoPage() {
  const { id } = useParams();
  const { agregar } = useCarrito();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [aviso, setAviso] = useState(null);

  useEffect(() => {
    getProductoById(id)
      .then(setProducto)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, [id]);

  if (cargando) {
    return <p className="container py-5 text-secondary">Cargando juego...</p>;
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          No pudimos cargar el juego. {error}
        </div>
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="container py-5 text-center">
        <h1 className="h3">No encontramos este juego</h1>
        <Link to="/juegos" className="btn btn-primary mt-3">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const hayStock = producto.stock > 0;

  function agregarAlCarrito() {
    const resultado = agregar(producto, 1);

    if (resultado.ok) {
      setAviso({
        tipo: "success",
        texto: `Agregaste ${producto.nombre} al carrito.`,
      });
      return;
    }

    const mensajes = {
      "sin-stock": "No hay stock disponible de este juego.",
      "precio-invalido": "El precio de este juego no es válido.",
      invalido: "No pudimos agregar este juego al carrito.",
    };

    setAviso({
      tipo: "warning",
      texto:
        mensajes[resultado.motivo] ?? "No pudimos agregar este juego al carrito.",
    });
  }

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb detalle__migas">
          <li className="breadcrumb-item">
            <Link to="/">Inicio</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/juegos">Juegos</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {producto.nombre}
          </li>
        </ol>
      </nav>

      <div className="row g-5">
        <div className="col-lg-7">
          <GaleriaProducto
            key={producto.id}
            imagenes={producto.imagenes}
            nombre={producto.nombre}
          />
        </div>

        <div className="col-lg-5 detalle__info">
          <div className="mb-2">
            {producto.categoria.map((c) => (
              <Link
                key={c}
                to={`/juegos?categoria=${encodeURIComponent(c)}`}
                className="detalle__categoria"
              >
                {c}
              </Link>
            ))}
          </div>

          <h1 className="detalle__nombre">{producto.nombre}</h1>

          <p className="detalle__precio">{formatearPrecio(producto.precio)}</p>

          <ul className="detalle__datos">
            <li>
              <span className="detalle__icono" aria-hidden="true">👥</span>
              <span>
                <strong>{formatearJugadores(producto)}</strong>
                <small>jugadores</small>
              </span>
            </li>
            <li>
              <span className="detalle__icono" aria-hidden="true">🎂</span>
              <span>
                <strong>+{producto.edad_minima}</strong>
                <small>años</small>
              </span>
            </li>
            <li>
              <span className="detalle__icono" aria-hidden="true">⏱</span>
              <span>
                <strong>{formatearDuracion(producto)}</strong>
                <small>duración</small>
              </span>
            </li>
          </ul>

          <p
            className={`detalle__stock ${hayStock ? "" : "detalle__stock--sin"}`}
          >
            {hayStock
              ? `En stock (${producto.stock} disponibles)`
              : "Sin stock por el momento"}
          </p>

          <button
            type="button"
            className="btn btn-primary btn-lg w-100"
            disabled={!hayStock}
            onClick={agregarAlCarrito}
          >
            Agregar al carrito
          </button>

          {aviso && (
            <div
              className={`alert alert-${aviso.tipo} mt-3 mb-0`}
              role="status"
            >
              {aviso.texto}
            </div>
          )}

          <section className="detalle__descripcion">
            <h2>Detalles</h2>
            <p>{producto.descripcion}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default DetalleProductoPage;
