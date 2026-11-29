import { useState } from "react";
import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CarritoPanel from "../../features/carrito/components/CarritoPanel";

function Layout() {
  const [panelAbierto, setPanelAbierto] = useState(false);

  return (
    <>
      <Navbar onAbrirCarrito={() => setPanelAbierto(true)} />

      <main>
        <Outlet />
      </main>

      <Footer />

      <CarritoPanel
        abierto={panelAbierto}
        onCerrar={() => setPanelAbierto(false)}
      />
    </>
  );
}

export default Layout;
