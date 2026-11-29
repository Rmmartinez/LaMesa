import AppRouter from "./router/AppRouter";
import { CarritoProvider } from "./features/carrito/context/CarritoContext";

function App() {
  return (
    <CarritoProvider>
      <AppRouter />
    </CarritoProvider>
  );
}

export default App;
