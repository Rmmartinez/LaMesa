const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const REGEX_NOMBRE = /^[\p{L}\s'.-]{2,60}$/u;
const REGEX_TELEFONO_CARACTERES = /^\+?[\d\s().-]+$/;
const REGEX_CODIGO_POSTAL = /^[A-Za-z]?\d{4}([A-Za-z]{3})?$/;
const REGEX_DIRECCION = /^[\p{L}\d\s'.,°º#/-]{5,100}$/u;

function valorTexto(valor) {
  return typeof valor === "string" ? valor.trim() : String(valor ?? "");
}

function validarNombre(valor) {
  const texto = valorTexto(valor);
  if (!texto) return "Ingresá tu nombre y apellido.";
  if (!REGEX_NOMBRE.test(texto)) {
    return "El nombre solo puede tener letras, espacios, puntos y guiones (2 a 60 caracteres).";
  }
  return "";
}

function validarEmail(valor) {
  const texto = valorTexto(valor);
  if (!texto) return "Ingresá tu email.";
  if (texto.length > 254 || !REGEX_EMAIL.test(texto)) {
    return "El email no tiene un formato válido (ej.: nombre@dominio.com).";
  }
  return "";
}

function validarTelefono(valor) {
  const texto = valorTexto(valor);
  if (!texto) return "Ingresá un teléfono de contacto.";
  if (!REGEX_TELEFONO_CARACTERES.test(texto)) {
    return "El teléfono solo puede incluir números, espacios, paréntesis, puntos, guiones y un + inicial.";
  }
  const digitos = texto.replace(/\D/g, "");
  if (digitos.length < 8 || digitos.length > 15) {
    return "El teléfono debe tener entre 8 y 15 dígitos.";
  }
  return "";
}

function validarDireccion(valor) {
  const texto = valorTexto(valor);
  if (!texto) return "Ingresá la dirección de envío.";
  if (!REGEX_DIRECCION.test(texto)) {
    return "La dirección debe tener entre 5 y 100 caracteres válidos.";
  }
  return "";
}

function validarCiudad(valor) {
  const texto = valorTexto(valor);
  if (!texto) return "Ingresá la ciudad.";
  if (!REGEX_NOMBRE.test(texto)) {
    return "La ciudad no tiene un formato válido.";
  }
  return "";
}

function validarProvincia(valor) {
  const texto = valorTexto(valor);
  if (!texto) return "Ingresá la provincia.";
  if (!REGEX_NOMBRE.test(texto)) {
    return "La provincia no tiene un formato válido.";
  }
  return "";
}

function validarCodigoPostal(valor) {
  const texto = valorTexto(valor);
  if (!texto) return "Ingresá el código postal.";
  if (!REGEX_CODIGO_POSTAL.test(texto)) {
    return "El código postal no es válido (ej.: 1900 o B1900ABC).";
  }
  return "";
}

function validarNotas(valor) {
  const texto = valorTexto(valor);
  if (texto.length > 300) {
    return "Las notas no pueden superar los 300 caracteres.";
  }
  return "";
}

const VALIDADORES = {
  nombre: validarNombre,
  email: validarEmail,
  telefono: validarTelefono,
  direccion: validarDireccion,
  ciudad: validarCiudad,
  provincia: validarProvincia,
  codigoPostal: validarCodigoPostal,
  notas: validarNotas,
};

export const CAMPOS_DATOS_ENVIO = Object.keys(VALIDADORES);

export function validarCampo(campo, valor) {
  const validador = VALIDADORES[campo];
  return validador ? validador(valor) : "";
}

export function validarDatosCheckout(datos) {
  const errores = {};

  for (const campo of CAMPOS_DATOS_ENVIO) {
    const mensaje = validarCampo(campo, datos?.[campo]);
    if (mensaje) errores[campo] = mensaje;
  }

  return errores;
}

export function tieneErrores(errores) {
  return Object.values(errores ?? {}).some(Boolean);
}

export function normalizarDatosCheckout(datos) {
  const normalizados = {};

  for (const [campo, valor] of Object.entries(datos ?? {})) {
    normalizados[campo] =
      typeof valor === "string" ? valor.trim() : valor;
  }

  return normalizados;
}
