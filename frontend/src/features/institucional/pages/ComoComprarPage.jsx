import { useEffect } from "react";
import { useLocation } from "react-router";

function ComoComprarPage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const id = decodeURIComponent(location.hash.slice(1));
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [location.hash]);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-9">
          <h1 className="fw-bold mb-3">Cómo comprar</h1>

          <p className="lead text-secondary mb-5">
            Encontrá tu próximo juego y preparate para compartir una nueva
            experiencia.
          </p>

          <section
            id="pasos"
            className="mb-5"
            style={{ scrollMarginTop: "30px" }}
          >
            <h2 className="h4 fw-bold mb-3">Pasos para comprar</h2>
            <ol className="d-flex flex-column gap-3">
              <li>
                <strong>Elegí tu juego:</strong> explorá el catálogo y encontrá
                el que más te guste.
              </li>
              <li>
                <strong>Agregalo al carrito:</strong> seleccioná los productos
                que quieras comprar.
              </li>
              <li>
                <strong>Completá tus datos:</strong> avanzá al checkout para
                revisar tu pedido.
              </li>
              <li>
                <strong>Confirmá tu compra:</strong> verificá la información y
                finalizá el pedido.
              </li>
            </ol>
          </section>

          <section
            id="pagos"
            className="mb-5"
            style={{ scrollMarginTop: "30px" }}
          >
            <h2 className="h4 fw-bold mb-3">Medios de pago</h2>
            <p>
              Los medios de pago disponibles se informarán durante el proceso de
              compra, antes de confirmar el pedido.
            </p>
          </section>

          <section
            id="envios"
            className="mb-5"
            style={{ scrollMarginTop: "30px" }}
          >
            <h2 className="h4 fw-bold mb-3">Envíos y retiros</h2>
            <p>
              La información sobre las opciones de entrega y retiro se
              comunicará durante el proceso de compra.
            </p>
          </section>

          <section
            id="cambios"
            className="mb-5"
            style={{ scrollMarginTop: "30px" }}
          >
            <h2 className="h4 fw-bold mb-3">Cambios y devoluciones</h2>
            <p>
              Las condiciones y procedimientos para realizar cambios o
              devoluciones deberán consultarse antes de concretar la compra.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default ComoComprarPage;
