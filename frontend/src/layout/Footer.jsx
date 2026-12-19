import { useState } from "react";
import { Link } from "react-router";
import Logo from "./Logo";
import ModalEnConstruccion from "../shared/components/ModalEnConstruccion";

const enlacesAyuda = [
  "Medios de pago",
  "Envíos y retiros",
  "Cambios y devoluciones",
];

const enlacesLegales = ["Términos y condiciones", "Privacidad"];

function Footer() {
  const [seccionEnConstruccion, setSeccionEnConstruccion] = useState(null);

  return (
    <footer className="lm-footer mt-5">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-3">
            <Logo />
            <p className="mt-3 mb-0">
              Juegos para compartir en familia, con amigos o en el aula.
            </p>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h3 className="h6 fw-bold">Navegación</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>
                <Link to="/">Inicio</Link>
              </li>
              <li>
                <Link to="/juegos">Juegos</Link>
              </li>
              <li>
                <Link to="/nosotros">Nosotros</Link>
              </li>
              <li>
                <Link to="/como-comprar">Cómo comprar</Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h3 className="h6 fw-bold">Ayuda</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {enlacesAyuda.map((seccion) => (
                <li key={seccion}>
                  <button
                    type="button"
                    className="lm-footer-enlace"
                    onClick={() => setSeccionEnConstruccion(seccion)}
                  >
                    {seccion}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-6 col-lg-2">
            <h3 className="h6 fw-bold">Contacto</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>Av. de los Juegos 1234, CABA</li>
              <li>(011) 4000-0000</li>
              <li>hola@lamesa.example</li>
            </ul>
          </div>

          <div className="col-md-6 col-lg-3">
            <h3 className="h6 fw-bold">Horarios de atención</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li className="d-flex justify-content-between">
                <span>Lunes a viernes</span>
                <strong>10 a 19 h</strong>
              </li>
              <li className="d-flex justify-content-between">
                <span>Sábados</span>
                <strong>10 a 14 h</strong>
              </li>
              <li className="d-flex justify-content-between">
                <span>Domingos y feriados</span>
                <strong>Cerrado</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="lm-footer-legal">
        <div className="container d-flex flex-wrap justify-content-between gap-2 py-3">
          <span>© 2026 La Mesa · Tienda ficticia del proyecto integrador.</span>
          <span className="d-flex flex-wrap gap-1">
            {enlacesLegales.map((seccion, indice) => (
              <span key={seccion}>
                {indice > 0 && " · "}
                <button
                  type="button"
                  className="lm-footer-enlace"
                  onClick={() => setSeccionEnConstruccion(seccion)}
                >
                  {seccion}
                </button>
              </span>
            ))}
          </span>
        </div>
      </div>

      <ModalEnConstruccion
        abierto={seccionEnConstruccion !== null}
        onCerrar={() => setSeccionEnConstruccion(null)}
        seccion={seccionEnConstruccion}
      />
    </footer>
  );
}

export default Footer;
