import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/useAuth";
import { validarRegistro, LARGO_MINIMO_PASSWORD } from "../validaciones";
import CampoFormulario from "../components/CampoFormulario";

function RegistroPage() {
  const { registro } = useAuth();
  const [datos, setDatos] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmacion: "",
  });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  function actualizarCampo(e) {
    const { name, value } = e.target;
    setDatos({ ...datos, [name]: value });
    setErrores({ ...errores, [name]: undefined });
  }

  async function enviar(e) {
    e.preventDefault();
    setErrorGeneral("");

    const nuevosErrores = validarRegistro(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setEnviando(true);
    try {
      // Al registrarse queda logueado y RutaSoloInvitado lo redirige
      await registro({
        nombre: datos.nombre,
        email: datos.email,
        password: datos.password,
      });
    } catch (error) {
      setErrorGeneral(error.message);
      setEnviando(false);
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-sm-10 col-md-7 col-lg-5">
          <h1 className="h3 mb-4">Crear cuenta</h1>

          {errorGeneral && (
            <div className="alert alert-warning" role="alert">
              {errorGeneral}
            </div>
          )}

          <form onSubmit={enviar} noValidate>
            <CampoFormulario
              id="nombre"
              label="Nombre"
              autoComplete="name"
              value={datos.nombre}
              onChange={actualizarCampo}
              error={errores.nombre}
            />
            <CampoFormulario
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              value={datos.email}
              onChange={actualizarCampo}
              error={errores.email}
            />
            <CampoFormulario
              id="password"
              label={`Contraseña (mínimo ${LARGO_MINIMO_PASSWORD} caracteres)`}
              type="password"
              autoComplete="new-password"
              value={datos.password}
              onChange={actualizarCampo}
              error={errores.password}
            />
            <CampoFormulario
              id="confirmacion"
              label="Repetí la contraseña"
              type="password"
              autoComplete="new-password"
              value={datos.confirmacion}
              onChange={actualizarCampo}
              error={errores.confirmacion}
            />

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={enviando}
            >
              {enviando ? "Creando cuenta..." : "Crear cuenta"}
            </button>
          </form>

          <p className="mt-4 mb-0 text-center">
            ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegistroPage;
