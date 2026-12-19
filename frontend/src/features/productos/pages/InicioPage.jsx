// Ruta: /
// Responsable: Magui (productos)
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import TarjetaProducto from "../components/TarjetaProducto";
import {getCategorias, getDestacados, OPCIONES_JUGADORES} from "../productos.service";
import "./InicioPage.css";

const OPCIONES_DURACION = [
  { valor: "20", texto: "Hasta 20 minutos" },
  { valor: "45", texto: "Hasta 45 minutos" },
  { valor: "90", texto: "Hasta 1 hora y media" },
  { valor: "", texto: "Sin apuro" },
];

const ICONOS_CATEGORIA = {
  Estrategia: "♟️",
  Party: "🎉",
  Familiar: "👨‍👩‍👧",
  Dados: "🎲",
  Deducción: "🔍",
  Cooperativo: "🤝",
  Cartas: "🃏",
  Palabras: "🗣️",
};

function InicioPage() {
  const navigate = useNavigate();
  const [destacados, setDestacados] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [jugadores, setJugadores] = useState("");
  const [duracion, setDuracion] = useState("");
  const carruselRef = useRef(null);

  const moverCarrusel = (direccion) => {
    const carrusel = carruselRef.current;
    if (!carrusel) return;
    carrusel.scrollBy({
      left: direccion * carrusel.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    Promise.all([getDestacados(), getCategorias()])
      .then(([prods, cats]) => {
        setDestacados(prods);
        setCategorias(cats);
      })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  const buscar = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (jugadores) params.set("jugadores", jugadores);
    if (duracion) params.set("duracion", duracion);
    const query = params.toString();
    navigate(query ? `/juegos?${query}` : "/juegos");
  };

  return (
    <>
      <section className="inicio-hero">
        <div className="container">
          <h1 className="inicio-hero__titulo">Encontrá el juego para tu mesa</h1>
          <p className="inicio-hero__bajada">
            Decinos cuántos son y cuánto tiempo tienen, y te mostramos qué
            jugar.
          </p>

          <form className="inicio-buscador" onSubmit={buscar}>
            <div className="inicio-buscador__campo">
              <label htmlFor="buscador-jugadores">¿Cuántos son?</label>
              <select
                id="buscador-jugadores"
                className="form-select"
                value={jugadores}
                onChange={(e) => setJugadores(e.target.value)}
              >
                <option value="">Cualquier cantidad</option>
                {OPCIONES_JUGADORES.map((o) => (
                  <option key={o.valor} value={o.valor}>
                    {o.texto}
                  </option>
                ))}
              </select>
            </div>

            <div className="inicio-buscador__campo">
              <label htmlFor="buscador-duracion">¿Cuánto tiempo tienen?</label>
              <select
                id="buscador-duracion"
                className="form-select"
                value={duracion}
                onChange={(e) => setDuracion(e.target.value)}
              >
                {OPCIONES_DURACION.map((o) => (
                  <option key={o.texto} value={o.valor}>
                    {o.texto}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-warning inicio-buscador__boton"
            >
              Buscar juegos
            </button>
          </form>
        </div>
      </section>

      <div className="container py-5">
        {cargando && <p className="text-secondary">Cargando juegos...</p>}
        {error && (
          <div className="alert alert-danger">
            No pudimos cargar los juegos. {error}
          </div>
        )}

        {categorias.length > 0 && (
          <section className="inicio-seccion--separada">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="inicio-seccion__titulo mb-0">Explorá por categoría</h2>
              <div className="inicio-carrusel__controles">
                <button
                  type="button"
                  className="inicio-carrusel__boton"
                  onClick={() => moverCarrusel(-1)}
                  aria-label="Ver categorías anteriores"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="inicio-carrusel__boton"
                  onClick={() => moverCarrusel(1)}
                  aria-label="Ver más categorías"
                >
                  ›
                </button>
              </div>
            </div>
            <div className="inicio-categorias" ref={carruselRef}>
              {categorias.map((c) => (
                <Link
                  key={c.nombre}
                  to={`/juegos?categoria=${encodeURIComponent(c.nombre)}`}
                  className="inicio-categoria"
                >
                  <span className="inicio-categoria__icono" aria-hidden="true">
                    {ICONOS_CATEGORIA[c.nombre] ?? "🎲"}
                  </span>
                  <span className="inicio-categoria__nombre">{c.nombre}</span>
                  <span className="inicio-categoria__cantidad">
                    {c.cantidad} {c.cantidad === 1 ? "juego" : "juegos"}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {destacados.length > 0 && (
          <section>
            <div className="d-flex justify-content-between align-items-baseline mb-3">
              <h2 className="inicio-seccion__titulo mb-0">Juegos destacados</h2>
              <Link to="/juegos" className="inicio-ver-todos">
                Ver todo el catálogo →
              </Link>
            </div>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
              {destacados.map((p) => (
                <div className="col" key={p.id}>
                  <TarjetaProducto producto={p} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

export default InicioPage;
