import { useAuth } from "../../auth/context/useAuth";

// Adaptador: las páginas del carrito piden el usuario con useSesion().
// Antes leía una clave provisoria de localStorage; ahora toma la sesión
// real del AuthContext (ver NOTAS.txt, punto 5).
export function useSesion() {
  const { usuario } = useAuth();
  return { usuario };
}
