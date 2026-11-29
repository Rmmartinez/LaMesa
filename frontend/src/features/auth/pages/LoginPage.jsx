import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/useAuth";
import { validarLogin } from "../validaciones";
import CampoFormulario from "../components/CampoFormulario";

function LoginPage() {
  const { login } = useAuth();
  const [datos, setDatos] = useState({ email: "", password: "" });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  function actualizarCampo(e) {
    const { name, value } = e.target;
    setDatos({ ...datos, [name]: value });
    // Al corregir un campo, se borra su error
    setErrores({ ...errores, [name]: undefined });
  }

  async function enviar(e) {
    e.preventDefault();
    setErrorGeneral("");

    const nuevosErrores = validarLogin(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setEnviando(true);
    try {
      // Si sale bien, RutaSoloInvitado redirige sola
      // (a la página que quería visitar, o al inicio)
      await login(datos.email, datos.password);
    } catch (error) {
      setErrorGeneral(error.message);
      setEnviando(false);
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-sm-10 col-md-7 col-lg-5">
          <h1 className="h3 mb-4">Iniciar sesión</h1>

          {errorGeneral && (
            <div className="alert alert-warning" role="alert">
              {errorGeneral}
            </div>
          )}

          <form onSubmit={enviar} noValidate>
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
              label="Contraseña"
              type="password"
              autoComplete="current-password"
              value={datos.password}
              onChange={actualizarCampo}
              error={errores.password}
            />

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={enviando}
            >
              {enviando ? "Ingresando..." : "Ingresar"}
            </button>
          </form>

          <p className="mt-4 mb-0 text-center">
            ¿No tenés cuenta? <Link to="/registro">Registrate</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
