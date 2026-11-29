import { useState } from "react";

// Roles válidos según usuarios.json
const ROLES = [
  { valor: "user", etiqueta: "Usuario" },
  { valor: "admin", etiqueta: "Administrador" },
];

function usuarioAForm(usuario) {
  return {
    id: usuario.id,
    nombre: usuario.nombre ?? "",
    email: usuario.email ?? "",
    rol: usuario.rol ?? "",
    // La contraseña actual no se muestra: solo se completa para cambiarla
    password: "",
  };
}

function validar(form) {
  const errores = {};

  if (!form.nombre.trim()) errores.nombre = "El nombre es obligatorio.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errores.email = "Ingresá un email válido.";
  if (!ROLES.some((rol) => rol.valor === form.rol))
    errores.rol = "Seleccioná un rol.";
  if (form.password && !form.password.trim())
    errores.password = "La contraseña no puede contener solo espacios.";

  return errores;
}

function FormularioUsuario({ usuarioInicial, onGuardar, onCancelar }) {
  const [form, setForm] = useState(() => usuarioAForm(usuarioInicial));
  const [errores, setErrores] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nuevosErrores = validar(form);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    // Mismas claves que los objetos de usuarios.json
    onGuardar({
      ...usuarioInicial,
      nombre: form.nombre.trim(),
      email: form.email.trim(),
      rol: form.rol,
      // Si quedó vacía, se conserva la contraseña actual
      password: form.password || usuarioInicial.password,
    });
  }

  // Helpers de presentación para no repetir markup
  const claseInput = (campo, base = "form-control") =>
    `${base}${errores[campo] ? " is-invalid" : ""}`;
  const feedback = (campo) =>
    errores[campo] && <div className="invalid-feedback">{errores[campo]}</div>;

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Datos generales */}
      <fieldset className="mb-4">
        <legend className="fs-5">Datos generales</legend>
        <div className="row g-3">
          <div className="col-sm-3 col-lg-2">
            <label htmlFor="id" className="form-label">
              ID
            </label>
            <input
              id="id"
              className="form-control"
              value={form.id}
              readOnly
              disabled
            />
          </div>
          <div className="col-sm-9 col-lg-10">
            <label htmlFor="nombre" className="form-label">
              Nombre
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              className={claseInput("nombre")}
              value={form.nombre}
              onChange={handleChange}
            />
            {feedback("nombre")}
          </div>
          <div className="col-md-8">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={claseInput("email")}
              value={form.email}
              onChange={handleChange}
            />
            {feedback("email")}
          </div>
          <div className="col-md-4">
            <label htmlFor="rol" className="form-label">
              Rol
            </label>
            <select
              id="rol"
              name="rol"
              className={claseInput("rol", "form-select")}
              value={form.rol}
              onChange={handleChange}
            >
              <option value="" disabled>
                Seleccioná un rol
              </option>
              {ROLES.map(({ valor, etiqueta }) => (
                <option key={valor} value={valor}>
                  {etiqueta}
                </option>
              ))}
            </select>
            {feedback("rol")}
          </div>
        </div>
      </fieldset>

      {/* Contraseña */}
      <fieldset className="mb-4">
        <legend className="fs-5">Cambiar contraseña</legend>
        <label htmlFor="password" className="form-label">
          Nueva contraseña
        </label>
        <input
          type="password"
          id="password"
          name="password"
          autoComplete="new-password"
          className={claseInput("password")}
          value={form.password}
          onChange={handleChange}
          aria-describedby="password-ayuda"
        />
        {feedback("password")}
        <div id="password-ayuda" className="form-text">
          Dejala vacía para conservar la contraseña actual.
        </div>
      </fieldset>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          Guardar cambios
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={onCancelar}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default FormularioUsuario;
