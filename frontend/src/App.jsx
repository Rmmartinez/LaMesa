import AppRouter from "./router/AppRouter";
import { AuthProvider } from "./features/auth/context/AuthProvider";
import { CarritoProvider } from "./features/carrito/context/CarritoContext";

// AuthProvider va afuera: el Navbar y el carrito necesitan saber quién está logueado
function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <AppRouter />
      </CarritoProvider>
    </AuthProvider>
  );
}

export default App;
