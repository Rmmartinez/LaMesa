import { useEffect, useState } from "react";
import { SESION_STORAGE_KEY } from "../carrito.constants";

function leerSesion() {
  if (typeof window === "undefined") return null;

  try {
    const guardado = window.localStorage.getItem(SESION_STORAGE_KEY);
    if (!guardado) return null;

    const usuario = JSON.parse(guardado);
    if (!usuario || typeof usuario !== "object" || usuario.id == null) {
      return null;
    }
    return usuario;
  } catch {
    return null;
  }
}

export function useSesion() {
  const [usuario, setUsuario] = useState(leerSesion);

  useEffect(() => {
    function alCambiarStorage(event) {
      if (event.key !== SESION_STORAGE_KEY && event.key !== null) return;
      setUsuario(leerSesion());
    }

    window.addEventListener("storage", alCambiarStorage);
    return () => window.removeEventListener("storage", alCambiarStorage);
  }, []);

  return { usuario };
}
