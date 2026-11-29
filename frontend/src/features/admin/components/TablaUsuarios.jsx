import { useNavigate } from "react-router";

function TablaUsuarios({ usuarios }) {
  const navigate = useNavigate();

  return (
    <div className="table-responsive">
      <table className="table align-middle table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th className="d-none d-md-table-cell">Email</th>
            <th>Rol</th>
            <th colSpan={2}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td>{usuario.id}</td>
              <td>{usuario.nombre}</td>
              <td className="d-none d-md-table-cell">{usuario.email}</td>
              <td>{usuario.rol}</td>
              <td>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    navigate(`${usuario.id}/editar`);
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

export default TablaUsuarios;
