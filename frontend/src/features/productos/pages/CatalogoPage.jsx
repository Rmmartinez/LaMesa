// Ruta: /juegos
// Responsable: Magui (productos)
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import TarjetaProducto from "../components/TarjetaProducto";
import Paginado from "../components/Paginado";
import FiltroCategorias from "../components/FiltroCategorias";
import {filtrarProductos, getCategorias, getProductos} from "../productos.service";

const POR_PAGINA = 10;

const leerLista = (params, clave) =>
  params.get(clave)?.split(",").filter(Boolean) ?? [];

const leerNumero = (params, clave) => Number(params.get(clave)) || null;

function leerFiltros(params) {
  return {
    categorias: leerLista(params, "categoria"),
    jugadores: leerLista(params, "jugadores"),
    edad: leerNumero(params, "edad"),
    duracion: leerNumero(params, "duracion"),
    busqueda: (params.get("busqueda") ?? "").trim(),
  };
}

function filtrosAParams(filtros) {
  const params = new URLSearchParams();
  if (filtros.categorias.length)
    params.set("categoria", filtros.categorias.join(","));
  if (filtros.jugadores.length)
    params.set("jugadores", filtros.jugadores.join(","));
  if (filtros.edad) params.set("edad", filtros.edad);
  if (filtros.duracion) params.set("duracion", filtros.duracion);
  if (filtros.busqueda) params.set("busqueda", filtros.busqueda);
  return params;
}

function CatalogoPage() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    Promise.all([getProductos(), getCategorias()])
      .then(([prods, cats]) => {
        setProductos(prods);
        setCategorias(cats);
      })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  const filtros = leerFiltros(searchParams);
  const filtrados = filtrarProductos(productos, filtros);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const paginaPedida = Number(searchParams.get("pagina")) || 1;
  const paginaActual = Math.min(Math.max(paginaPedida, 1), totalPaginas);
  const desde = (paginaActual - 1) * POR_PAGINA;
  const productosPagina = filtrados.slice(desde, desde + POR_PAGINA);

  const cambiarFiltros = (nuevos) => setSearchParams(filtrosAParams(nuevos));
  const limpiarFiltros = () => setSearchParams({});

  const cambiarPagina = (n) => {
    const params = new URLSearchParams(searchParams);
    if (n === 1) params.delete("pagina");
    else params.set("pagina", n);
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none">
              Inicio
            </Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Juegos
          </li>
        </ol>
      </nav>

      <h1 className="fw-bold text-primary">Encontrá el juego para tu mesa</h1>
      <p className="text-secondary mb-4">
        Explorá por edad, duración y cantidad de jugadores.
      </p>

      {cargando && <p className="text-secondary">Cargando juegos...</p>}
      {error && (
        <div className="alert alert-danger">
          No pudimos cargar los juegos. {error}
        </div>
      )}

      {!cargando && !error && (
        <div className="row g-4">
          <div className="col-lg-3">
            <FiltroCategorias
              categorias={categorias}
              filtros={filtros}
              onCambiar={cambiarFiltros}
              onLimpiar={limpiarFiltros}
            />
          </div>

          <div className="col-lg-9">
            <p className="mb-3">
              <strong>{filtrados.length} juegos</strong>{" "}
              <span className="text-secondary">
                para descubrir
                {filtrados.length > 0 &&
                  ` · mostrando ${desde + 1}–${desde + productosPagina.length}`}
              </span>
            </p>

            {filtrados.length === 0 ? (
              <div className="text-center py-5">
                <p className="text-secondary">
                  {filtros.busqueda
                    ? `No hay juegos que coincidan con "${filtros.busqueda}" y los filtros seleccionados.`
                    : "No hay juegos que cumplan con esos filtros."}
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={limpiarFiltros}
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-4">
                {productosPagina.map((p) => (
                  <div className="col" key={p.id}>
                    <TarjetaProducto producto={p} />
                  </div>
                ))}
              </div>
            )}

            <Paginado
              paginaActual={paginaActual}
              totalPaginas={totalPaginas}
              onCambiar={cambiarPagina}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default CatalogoPage;
