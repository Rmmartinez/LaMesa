// Validaciones de los formularios de login y registro.
// Cada función devuelve un objeto { campo: "mensaje" } con los errores;
// si el objeto está vacío, el formulario es válido.

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const LARGO_MINIMO_PASSWORD = 6;

function validarEmail(email) {
  if (!email.trim()) return "Ingresá tu email";
  if (!FORMATO_EMAIL.test(email.trim())) return "El email no es válido";
  return null;
}

export function validarLogin({ email, password }) {
  const errores = {};

  const errorEmail = validarEmail(email);
  if (errorEmail) errores.email = errorEmail;

  if (!password) errores.password = "Ingresá tu contraseña";

  return errores;
}

export function validarRegistro({ nombre, email, password, confirmacion }) {
  const errores = {};

  if (nombre.trim().length < 2) {
    errores.nombre = "Ingresá tu nombre (al menos 2 letras)";
  }

  const errorEmail = validarEmail(email);
  if (errorEmail) errores.email = errorEmail;

  if (password.length < LARGO_MINIMO_PASSWORD) {
    errores.password = `La contraseña debe tener al menos ${LARGO_MINIMO_PASSWORD} caracteres`;
  }

  if (confirmacion !== password) {
    errores.confirmacion = "Las contraseñas no coinciden";
  }

  return errores;
}
