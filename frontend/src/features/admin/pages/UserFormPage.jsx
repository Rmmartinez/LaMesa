import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import FormularioUsuario from "../components/FormularioUsuario";
import { getUsuarios } from "../../../shared/api/getJsonData";

// Ruta: /admin/usuarios/:id/editar
// Responsable: Maxi (admin)
function UserFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const usuarios = await getUsuarios();
        const encontrado = usuarios.find((u) => u.id === Number(id));
        if (!encontrado) {
          setError("Usuario no encontrado.");
        } else {
          setUsuario(encontrado);
        }
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los datos del usuario.");
      } finally {
        setCargando(false);
      }
    }
    fetchData();
  }, [id]);

  function handleGuardar(usuarioFinal) {
    // Se omite la contraseña para no exponerla en la consola
    const { id, nombre, email, rol } = usuarioFinal;
    console.log("Usuario a guardar:", { id, nombre, email, rol }); //CAMBIAR
    alert(`Usuario "${nombre}" modificado.`);
    navigate("/admin/usuarios");
  }

  function handleCancelar() {
    navigate("/admin/usuarios");
  }

  return (
    <div>
      <h1 className="mb-4">Modificar usuario</h1>

      {cargando && <p>Cargando...</p>}

      {!cargando && error && (
        <div className="alert alert-danger">
          {error}{" "}
          <button className="btn btn-link p-0" onClick={handleCancelar}>
            Volver al listado
          </button>
        </div>
      )}

      {!cargando && !error && usuario && (
        <FormularioUsuario
          key={usuario.id}
          usuarioInicial={usuario}
          onGuardar={handleGuardar}
          onCancelar={handleCancelar}
        />
      )}
    </div>
  );
}

export default UserFormPage;
