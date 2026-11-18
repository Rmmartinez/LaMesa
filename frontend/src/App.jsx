import { useState } from "react";
import "./App.css";
import MyButton from "./components/MyButton";
import ShoppingList from "./components/ShoppingList";
import MyButtonSum from "./components/MyButtonSum";
import Tarjeta from "./components/Tarjeta";

function App() {
  const [count, setCount] = useState(0);
  const enlaces = [
    { id: 1, texto: "Inicio", destino: "#" },
    { id: 2, texto: "Catálogo", destino: "#" },
    { id: 3, texto: "Contacto", destino: "#" },
  ];

  //DEBUG
  getProductos().then((productos) => console.log(productos));
  getUsers().then((users) => console.log(users));

  return (
    <>
      <Navbar marca="La Mesa" enlaces={enlaces} />

      <h1>La Mesa</h1>
      <p>Juegos de Mesa</p>
      <h2>Encontrá el juego para tu mesa</h2>
      <div className="container mt-5">
        <MyButton />
      </div>
      <div className="container mt-5">
        <ShoppingList />
      </div>
      <div className="container mt-5">
        <MyButtonSum />
      </div>
      <div className="container mt-5">
        <MyButtonSum />
      </div>
      <CatalogoPage />
      <Tarjeta titulo="Últimos pedidos">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">#1042 — Enviado</li>
        </ul>
      </Tarjeta>
      <Tarjeta titulo="Buscar producto">
        <input className="form-control" placeholder="Código" />
      </Tarjeta>
    </>
  );
}

export default App;

function Navbar({ marca, enlaces }) {
  return (
    <nav className="navbar bg-dark">
      <a className="navbar-brand">{marca}</a>
      <ul className="navbar-nav">
        {enlaces.map((enlace) => (
          <li className="nav-item" key={enlace.id}>
            <a href={enlace.destino}>{enlace.texto}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function CatalogoPage() {
  function agregarAlCarrito(nombre) {
    alert(`Se agregó ${nombre}`);
  }
  return <TarjetaProducto nombre="TEG" onAgregar={agregarAlCarrito} />;
}

function TarjetaProducto({ nombre, onAgregar }) {
  return <button onClick={() => onAgregar(nombre)}>Agregar al carrito</button>;
}

//DEBUG

async function getProductos() {
  const respuesta = await fetch("/database/productos.json");
  if (!respuesta.ok) {
    throw new Error(`Error al cargar productos: ${respuesta.status}`);
  }
  return respuesta.json();
}

async function getUsers() {
  const respuesta = await fetch("/database/usuarios.json");
  if (!respuesta.ok) {
    throw new Error(`Error al cargar usuarios: ${respuesta.status}`);
  }
  return respuesta.json();
}
