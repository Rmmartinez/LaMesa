import { useNavigate } from "react-router";

function TablaProductos({ productos }) {
  const navigate = useNavigate();

  return (
    <div className="table-responsive">
      <table className="table align-middle table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th className="d-none d-md-table-cell">Descripcion</th>
            <th>Precio</th>
            <th>Stock</th>
            <th colSpan={2}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.id}</td>
              <td>{producto.nombre}</td>
              <td className="d-none d-md-table-cell">{producto.descripcion}</td>
              <td className="text-nowrap">{producto.precio}</td>
              <td>{producto.stock}</td>
              <td>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    navigate(`${producto.id}/editar`);
                  }}
                >
                  Editar
                </button>
              </td>
              <td>
                <button className="btn btn-danger btn-sm">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaProductos;
