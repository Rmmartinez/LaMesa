// Ruta: * (404)
// Responsable: Diego (shared)
import { Link } from "react-router";
import "./NoEncontradaPage.css";

function NoEncontradaPage() {
  return (
    <section className="no-encontrada">
      <div className="no-encontrada__codigo" aria-label="Error 404">
        <span>4</span>
        <span className="no-encontrada__dado" aria-hidden="true">
          <i /><i /><i /><i />
        </span>
        <span>4</span>
      </div>

      <h1 className="no-encontrada__titulo">¡Esta casilla no está en el tablero!</h1>
      <p className="no-encontrada__texto">
        La página que buscás no existe o se movió de lugar.
        Volvé a tirar los dados desde el inicio.
      </p>

      <div className="no-encontrada__acciones">
        <Link to="/" className="btn btn-primary">
          Volver al inicio
        </Link>
        <Link to="/juegos" className="btn btn-outline-secondary">
          Ver catálogo
        </Link>
      </div>
    </section>
  );
}

export default NoEncontradaPage;
