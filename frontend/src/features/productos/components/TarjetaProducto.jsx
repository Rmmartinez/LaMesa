import { Link } from "react-router";
import { formatearPrecio } from "../formato";
import "./TarjetaProducto.css";

export default function TarjetaProducto({ producto }) {
  const { id, nombre, precio, imagenes } = producto;

  return (
    <article className="tarjeta-producto">
      <Link to={`/juegos/${id}`} className="tarjeta-producto__imagen">
        <img src={imagenes?.[0]} alt={nombre} loading="lazy" />
      </Link>

      <Link to={`/juegos/${id}`} className="tarjeta-producto__info">
        <h3 className="tarjeta-producto__nombre">{nombre}</h3>
        <p className="tarjeta-producto__precio">{formatearPrecio(precio)}</p>
      </Link>
    </article>
  );
}
