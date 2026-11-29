import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import FormularioProducto from "../components/FormularioProducto";
import { getProductos } from "../../../shared/api/getJsonData";

// Ruta: /admin/productos/nuevo y /admin/productos/:id/editar
// Responsable: Maxi (admin)
function ProductoFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const esEdicion = id !== undefined;

  const [producto, setProducto] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const productos = await getProductos();

        // Las categorías disponibles se derivan de los productos existentes
        const todas = new Set(productos.flatMap((p) => p.categoria));
        setCategorias([...todas].sort());

        if (esEdicion) {
          const encontrado = productos.find((p) => p.id === Number(id));
          if (!encontrado) {
            setError("Producto no encontrado.");
          } else {
            setProducto(encontrado);
          }
        } else {
          // Alta: id provisorio hasta que lo asigne la base de datos
          const siguienteId = Math.max(0, ...productos.map((p) => p.id)) + 1;
          setProducto({ id: siguienteId });
        }
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los datos del producto.");
      } finally {
        setCargando(false);
      }
    }
    fetchData();
  }, [id, esEdicion]);

  function handleGuardar(datosFormulario) {
    // En el alta el formulario no maneja el id: se usa el provisorio
    const productoFinal = { ...datosFormulario, id: producto.id };
    console.log("Producto a guardar:", productoFinal); //CAMBIAR
    alert(
      esEdicion
        ? `Producto "${productoFinal.nombre}" modificado.`
        : `Producto "${productoFinal.nombre}" creado.`,
    );
    navigate("/admin/productos");
  }

  function handleCancelar() {
    navigate("/admin/productos");
  }

  return (
    <div>
      <h1 className="mb-4">
        {esEdicion ? "Modificar producto" : "Nuevo producto"}
      </h1>

      {cargando && <p>Cargando...</p>}

      {!cargando && error && (
        <div className="alert alert-danger">
          {error}{" "}
          <button className="btn btn-link p-0" onClick={handleCancelar}>
            Volver al listado
          </button>
        </div>
      )}

      {!cargando && !error && producto && (
        <FormularioProducto
          key={producto.id}
          esEdicion={esEdicion}
          productoInicial={producto}
          categoriasDisponibles={categorias}
          onGuardar={handleGuardar}
          onCancelar={handleCancelar}
        />
      )}
    </div>
  );
}

export default ProductoFormPage;
