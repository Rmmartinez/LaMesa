import { Link } from "react-router";
import { Logo } from "./Navbar";

function Footer() {
  return (
    <footer className="lm-footer mt-5">
      <div className="container py-5">
        <div className="row g-3 align-items-center">
          <div className="col-md-6">
            <h2 className="h5 fw-bold mb-1">
              Recibí novedades y recomendaciones
            </h2>
            <p className="mb-0">
              Una vez al mes, juegos nuevos y sugerencias para cada tipo de
              grupo.
            </p>
          </div>
          <form
            className="col-md-6 d-flex gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              className="form-control"
              placeholder="Tu correo electrónico"
              aria-label="Tu correo electrónico"
            />
            <button type="submit" className="btn btn-warning fw-semibold">
              Suscribirme
            </button>
          </form>
        </div>

        <hr className="my-5" />

        <div className="row g-4">
          <div className="col-lg-3">
            <Logo />
            <p className="mt-3 mb-0">
              Juegos para compartir en familia, con amigos o en el aula.
            </p>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h3 className="h6 fw-bold">Tienda</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>
                <Link to="/juegos">Catálogo</Link>
              </li>
              <li>
                <Link to="/carrito">Carrito</Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h3 className="h6 fw-bold">Ayuda</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>Envíos y retiros</li>
              <li>Cambios y devoluciones</li>
              <li>Medios de pago</li>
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
          <span>
            © 2026 La Mesa · Tienda ficticia del proyecto integrador.
          </span>
          <span>Términos y condiciones · Privacidad</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
