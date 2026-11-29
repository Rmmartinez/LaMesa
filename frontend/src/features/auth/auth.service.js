import { getUsuarios } from "../../shared/api/getJsonData.js";

// Constante para la clave de localStorage
const CLAVE_USUARIOS = "usuariosRegistrados";

// Eliminar password de un usuario
function quitarPassword(usuario) {
  const copia = { ...usuario };
  delete copia.password;
  return copia;
}

// Obtener usuarios registrados localmente
// (si el dato guardado está roto, se toma como lista vacía)
function obtenerUsuariosLocales() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_USUARIOS)) ?? [];
  } catch {
    return [];
  }
}

// Obtener todos los usuarios
async function obtenerTodosUsuarios() {
  const usuariosJSON = await getUsuarios();
  const usuariosLocales = obtenerUsuariosLocales();

  return [...usuariosJSON, ...usuariosLocales];
}

// Crear sesión
function crearSesion(usuario) {
  return {
    token: crypto.randomUUID(),
    usuario: quitarPassword(usuario),
  };
}

// LOGIN
export async function login(email, password) {
  const usuarios = await obtenerTodosUsuarios();

  const usuarioEncontrado = usuarios.find(
    (usuario) =>
      usuario.email.toLowerCase() === email.trim().toLowerCase() &&
      usuario.password === password,
  );

  if (!usuarioEncontrado) {
    throw new Error("Email o contraseña incorrectos");
  }

  return crearSesion(usuarioEncontrado);
}

// REGISTRO
export async function registro(datos) {
  const usuarios = await obtenerTodosUsuarios();

  const emailNormalizado = datos.email.trim().toLowerCase();

  const usuarioExistente = usuarios.find(
    (usuario) => usuario.email.toLowerCase() === emailNormalizado,
  );

  if (usuarioExistente) {
    throw new Error("El email ya está registrado");
  }

  const nuevoUsuario = {
    id: Date.now(),
    nombre: datos.nombre.trim(),
    email: emailNormalizado,
    password: datos.password,
    rol: "user",
  };

  const usuariosLocales = obtenerUsuariosLocales();

  usuariosLocales.push(nuevoUsuario);

  localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuariosLocales));

  return crearSesion(nuevoUsuario);
}
