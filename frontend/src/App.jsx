import AppRouter from "./router/AppRouter";
import { AuthProvider } from "./features/auth/context/AuthProvider";

function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}

export default App;
