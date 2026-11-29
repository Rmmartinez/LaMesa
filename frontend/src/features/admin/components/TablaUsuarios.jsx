import { useNavigate } from "react-router";

function TablaUsuarios({ usuarios }) {
  const navigate = useNavigate();

  return (
    <table className="table align-middle table-hover">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Email</th>
          <th>Rol</th>
        </tr>
      </thead>
      <tbody>
        {usuarios.map((usuario) => (
          <tr key={usuario.id}>
            <td>{usuario.id}</td>
            <td>{usuario.nombre}</td>
            <td>{usuario.email}</td>
            <td>{usuario.rol}</td>
            <td>
              <button
                className="btn btn-secondary"
                onClick={({}) => {
                  navigate(`${usuario.id}/editar`);
                }}
              >
                Editar
              </button>
            </td>
            <td>
              <button className="btn btn-danger">Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TablaUsuarios;
