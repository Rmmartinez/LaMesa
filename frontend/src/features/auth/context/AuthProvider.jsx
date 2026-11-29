import { useState } from "react";
import { AuthContext } from "./authContext";
import * as authService from "../auth.service";

const CLAVE_SESION = "sesion";

// Leer la sesión guardada en localStorage.
// Si no hay, o no tiene la forma esperada, se descarta.
function leerSesionGuardada() {
  try {
    const sesion = JSON.parse(localStorage.getItem(CLAVE_SESION));

    if (!sesion?.token || !sesion?.usuario) {
      return null;
    }

    return sesion;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(leerSesionGuardada);

  // Guarda la sesión en localStorage y en el estado
  function iniciarSesion(nuevaSesion) {
    localStorage.setItem(CLAVE_SESION, JSON.stringify(nuevaSesion));
    setSesion(nuevaSesion);
    return nuevaSesion;
  }

  // LOGIN
  async function login(email, password) {
    const nuevaSesion = await authService.login(email, password);
    return iniciarSesion(nuevaSesion);
  }

  // REGISTRO
  async function registro(datos) {
    const nuevaSesion = await authService.registro(datos);
    return iniciarSesion(nuevaSesion);
  }

  // LOGOUT
  function logout() {
    localStorage.removeItem(CLAVE_SESION);
    setSesion(null);
  }

  const valor = {
    usuario: sesion?.usuario ?? null,
    token: sesion?.token ?? null,
    estaLogueado: sesion !== null,
    esAdmin: sesion?.usuario?.rol === "admin",
    login,
    registro,
    logout,
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
