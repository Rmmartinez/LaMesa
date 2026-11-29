import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCarrito } from "../context/useCarrito";
import { useSesion } from "../context/useSesion";
import { confirmarPedido, revalidarCarrito } from "../carrito.service";
import {
  normalizarDatosCheckout,
  tieneErrores,
  validarCampo,
  validarDatosCheckout,
} from "../carrito.validaciones";
import { formatearPrecio } from "../carrito.utils";
import ItemCarrito from "../components/ItemCarrito";
import ResumenCarrito from "../components/ResumenCarrito";

function textoAviso(aviso) {
  switch (aviso.tipo) {
    case "eliminado":
      return `"${aviso.nombre}" ya no está disponible y no se incluirá en el pedido.`;
    case "sin-stock":
      return `"${aviso.nombre}" no tiene stock disponible en este momento.`;
    case "cantidad-ajustada":
      return `Ajustamos "${aviso.nombre}" a ${aviso.cantidadNueva} unidad(es) por stock disponible.`;
    case "precio-actualizado":
      return `"${aviso.nombre}" cambió de precio a ${formatearPrecio(aviso.precioNuevo)}.`;
    case "precio-invalido":
      return `"${aviso.nombre}" no tiene un precio válido y no se puede comprar.`;
    case "cantidad-invalida":
      return `La cantidad de "${aviso.nombre}" no era válida; la ajustamos a 1 unidad.`;
    default:
      return "";
  }
}

function ListaAvisos({ avisos }) {
  if (!avisos || avisos.length === 0) return null;

  return (
    <div className="alert alert-warning" role="status">
      <h2 className="h6">Revisá estos cambios</h2>
      <ul className="mb-0">
        {avisos.map((aviso, indice) => (
          <li key={`${aviso.tipo}-${aviso.productoId}-${indice}`}>
            {textoAviso(aviso)}
          </li>
        ))}
      </ul>
    </div>
  );
}

function enfocarPrimerError(formulario, errores) {
  const primerCampo = Object.keys(errores ?? {}).find(
    (campo) => errores[campo],
  );
  const control = formulario?.elements?.namedItem(primerCampo ?? "");
  if (control instanceof HTMLElement) control.focus();
}

export default function CheckoutPage() {
  const { items, envio, reemplazar, vaciar } = useCarrito();
  const { usuario } = useSesion();
  const navigate = useNavigate();

  const [itemsAValidar] = useState(() => items);
  const [validados, setValidados] = useState(null);
  const [avisos, setAvisos] = useState([]);
  const [cargando, setCargando] = useState(
    Boolean(usuario) && items.length > 0,
  );
  const [errorValidacion, setErrorValidacion] = useState("");
  const [errorPedido, setErrorPedido] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [datos, setDatos] = useState(() => ({
    nombre: usuario?.nombre ?? "",
    email: usuario?.email ?? "",
    telefono: "",
    direccion: "",
    ciudad: "",
    provincia: "",
    codigoPostal: "",
    notas: "",
  }));
  const [errores, setErrores] = useState({});
  const enviandoRef = useRef(false);

  useEffect(() => {
    if (!usuario || itemsAValidar.length === 0) return undefined;

    let activo = true;

    async function validar() {
      try {
        const resultado = await revalidarCarrito(itemsAValidar);
        if (!activo) return;

        setValidados(resultado.items);
        setAvisos(resultado.avisos);
        setErrorValidacion("");

        if (resultado.hayCambios) reemplazar(resultado.items);
      } catch (error) {
        if (!activo) return;
        setErrorValidacion(
          error?.message ?? "No pudimos validar el carrito. Intentá de nuevo.",
        );
      } finally {
        if (activo) setCargando(false);
      }
    }

    validar();

    return () => {
      activo = false;
    };
  }, [itemsAValidar, usuario, reemplazar]);

  async function alReintentar() {
    setErrorValidacion("");
    setCargando(true);

    try {
      const resultado = await revalidarCarrito(items);
      setValidados(resultado.items);
      setAvisos(resultado.avisos);
      if (resultado.hayCambios) reemplazar(resultado.items);
    } catch (error) {
      setErrorValidacion(
        error?.message ?? "No pudimos validar el carrito. Intentá de nuevo.",
      );
    } finally {
      setCargando(false);
    }
  }

  function alEscribir(event) {
    const { name, value } = event.target;
    setDatos((previos) => ({ ...previos, [name]: value }));
    setErrores((previos) => {
      if (!previos[name]) return previos;
      return { ...previos, [name]: validarCampo(name, value) };
    });
  }

  function alSalir(event) {
    const { name, value } = event.target;
    setErrores((previos) => ({
      ...previos,
      [name]: validarCampo(name, value),
    }));
  }

  async function alConfirmar(event) {
    event.preventDefault();
    if (!usuario || enviandoRef.current) return;

    const formulario = event.currentTarget;
    const datosLimpios = normalizarDatosCheckout(datos);
    const erroresValidacion = validarDatosCheckout(datosLimpios);

    setErrores(erroresValidacion);
    setErrorPedido("");

    if (tieneErrores(erroresValidacion)) {
      setErrorPedido("Revisá los campos marcados antes de confirmar el pedido.");
      enfocarPrimerError(formulario, erroresValidacion);
      return;
    }

    setDatos(datosLimpios);
    enviandoRef.current = true;
    setEnviando(true);

    try {
      const resultado = await confirmarPedido({
        usuario,
        items,
        datosEnvio: datosLimpios,
      });

      if (!resultado.ok) {
        switch (resultado.motivo) {
          case "cambios":
            setValidados(resultado.items);
            setAvisos(resultado.avisos);
            reemplazar(resultado.items);
            setErrorPedido(
              "Actualizamos el carrito por cambios de stock o precio. Revisá los avisos y volvé a confirmar.",
            );
            break;
          case "datos":
            setErrores(resultado.errores);
            setErrorPedido(
              "Revisá los campos marcados antes de confirmar el pedido.",
            );
            enfocarPrimerError(formulario, resultado.errores);
            break;
          case "sin-sesion":
            setErrorPedido(
              "Necesitás iniciar sesión para confirmar el pedido.",
            );
            break;
          case "vacio":
            setErrorPedido(
              "No hay productos disponibles para confirmar el pedido.",
            );
            break;
          default:
            setErrorPedido("No pudimos confirmar el pedido. Intentá de nuevo.");
        }
        return;
      }

      vaciar();
      navigate(`/pedido/${resultado.pedido.id}`, { replace: true });
    } catch (error) {
      setErrorPedido(error?.message ?? "No pudimos confirmar el pedido.");
    } finally {
      enviandoRef.current = false;
      setEnviando(false);
    }
  }

  if (!usuario) {
    return (
      <div className="container py-4">
        <section className="border rounded-3 bg-light text-center p-5">
          <h1 className="h4">Necesitás iniciar sesión</h1>
          <p className="text-secondary">
            Para finalizar la compra tenés que ingresar a tu cuenta.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link className="btn btn-primary" to="/login">
              Iniciar sesión
            </Link>
            <Link className="btn btn-outline-secondary" to="/carrito">
              Volver al carrito
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container py-4">
        <ListaAvisos avisos={avisos} />
        <section className="border rounded-3 bg-light text-center p-5">
          <h1 className="h4">Tu carrito está vacío</h1>
          <p className="text-secondary">
            {avisos.length > 0
              ? "Quitamos los productos que ya no están disponibles."
              : "Agregá juegos al carrito para poder finalizar la compra."}
          </p>
          <Link className="btn btn-primary" to="/juegos">
            Ver catálogo
          </Link>
        </section>
      </div>
    );
  }

  const itemsVisibles = validados ?? items;
  const puedeConfirmar =
    !cargando && !errorValidacion && itemsVisibles.length > 0;

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item">
            <Link to="/juegos" className="text-decoration-none">
              Catálogo
            </Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/carrito" className="text-decoration-none">
              Carrito
            </Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Checkout
          </li>
        </ol>
      </nav>

      <header className="mb-4">
        <h1 className="fw-bold text-primary mb-2">Finalizar compra</h1>
        <p className="text-secondary mb-0">
          Completá tus datos y confirmá el pedido. Revalidamos stock y precios
          al momento de comprar.
        </p>
      </header>

      {errorPedido && (
        <div className="alert alert-danger" role="alert">
          {errorPedido}
        </div>
      )}

      <ListaAvisos avisos={avisos} />

      <div className="row g-4">
        <form className="col-lg-7 vstack gap-4" onSubmit={alConfirmar} noValidate>
          <fieldset className="border rounded-3 p-3" disabled={enviando}>
            <legend className="float-none w-auto px-2 fs-6 fw-semibold">Datos de contacto</legend>
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label" htmlFor="checkout-nombre">Nombre y apellido</label>
                <input
                  id="checkout-nombre"
                  className={`form-control${errores.nombre ? " is-invalid" : ""}`}
                  name="nombre"
                  type="text"
                  value={datos.nombre}
                  onChange={alEscribir}
                  onBlur={alSalir}
                  autoComplete="name"
                  maxLength={60}
                  aria-invalid={Boolean(errores.nombre)}
                  aria-describedby={
                    errores.nombre ? "checkout-nombre-error" : undefined
                  }
                  required
                />
                {errores.nombre && (
                  <p
                    className="invalid-feedback d-block"
                    id="checkout-nombre-error"
                    role="alert"
                  >
                    {errores.nombre}
                  </p>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="checkout-email">Email</label>
                <input
                  id="checkout-email"
                  className={`form-control${errores.email ? " is-invalid" : ""}`}
                  name="email"
                  type="email"
                  value={datos.email}
                  onChange={alEscribir}
                  onBlur={alSalir}
                  autoComplete="email"
                  maxLength={254}
                  aria-invalid={Boolean(errores.email)}
                  aria-describedby={
                    errores.email ? "checkout-email-error" : undefined
                  }
                  required
                />
                {errores.email && (
                  <p
                    className="invalid-feedback d-block"
                    id="checkout-email-error"
                    role="alert"
                  >
                    {errores.email}
                  </p>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="checkout-telefono">Teléfono</label>
                <input
                  id="checkout-telefono"
                  className={`form-control${errores.telefono ? " is-invalid" : ""}`}
                  name="telefono"
                  type="tel"
                  value={datos.telefono}
                  onChange={alEscribir}
                  onBlur={alSalir}
                  autoComplete="tel"
                  maxLength={25}
                  aria-invalid={Boolean(errores.telefono)}
                  aria-describedby={
                    errores.telefono ? "checkout-telefono-error" : undefined
                  }
                  required
                />
                {errores.telefono && (
                  <p
                    className="invalid-feedback d-block"
                    id="checkout-telefono-error"
                    role="alert"
                  >
                    {errores.telefono}
                  </p>
                )}
              </div>
            </div>
          </fieldset>

          <fieldset className="border rounded-3 p-3" disabled={enviando}>
            <legend className="float-none w-auto px-2 fs-6 fw-semibold">Dirección de envío</legend>
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label" htmlFor="checkout-direccion">Dirección</label>
                <input
                  id="checkout-direccion"
                  className={`form-control${errores.direccion ? " is-invalid" : ""}`}
                  name="direccion"
                  type="text"
                  value={datos.direccion}
                  onChange={alEscribir}
                  onBlur={alSalir}
                  autoComplete="street-address"
                  maxLength={100}
                  aria-invalid={Boolean(errores.direccion)}
                  aria-describedby={
                    errores.direccion ? "checkout-direccion-error" : undefined
                  }
                  required
                />
                {errores.direccion && (
                  <p
                    className="invalid-feedback d-block"
                    id="checkout-direccion-error"
                    role="alert"
                  >
                    {errores.direccion}
                  </p>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="checkout-ciudad">Ciudad</label>
                <input
                  id="checkout-ciudad"
                  className={`form-control${errores.ciudad ? " is-invalid" : ""}`}
                  name="ciudad"
                  type="text"
                  value={datos.ciudad}
                  onChange={alEscribir}
                  onBlur={alSalir}
                  autoComplete="address-level2"
                  maxLength={60}
                  aria-invalid={Boolean(errores.ciudad)}
                  aria-describedby={
                    errores.ciudad ? "checkout-ciudad-error" : undefined
                  }
                  required
                />
                {errores.ciudad && (
                  <p
                    className="invalid-feedback d-block"
                    id="checkout-ciudad-error"
                    role="alert"
                  >
                    {errores.ciudad}
                  </p>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="checkout-provincia">Provincia</label>
                <input
                  id="checkout-provincia"
                  className={`form-control${errores.provincia ? " is-invalid" : ""}`}
                  name="provincia"
                  type="text"
                  value={datos.provincia}
                  onChange={alEscribir}
                  onBlur={alSalir}
                  autoComplete="address-level1"
                  maxLength={60}
                  aria-invalid={Boolean(errores.provincia)}
                  aria-describedby={
                    errores.provincia ? "checkout-provincia-error" : undefined
                  }
                  required
                />
                {errores.provincia && (
                  <p
                    className="invalid-feedback d-block"
                    id="checkout-provincia-error"
                    role="alert"
                  >
                    {errores.provincia}
                  </p>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="checkout-codigo-postal">Código postal</label>
                <input
                  id="checkout-codigo-postal"
                  className={`form-control${errores.codigoPostal ? " is-invalid" : ""}`}
                  name="codigoPostal"
                  type="text"
                  value={datos.codigoPostal}
                  onChange={alEscribir}
                  onBlur={alSalir}
                  autoComplete="postal-code"
                  maxLength={8}
                  aria-invalid={Boolean(errores.codigoPostal)}
                  aria-describedby={
                    errores.codigoPostal
                      ? "checkout-codigo-postal-error"
                      : undefined
                  }
                  required
                />
                {errores.codigoPostal && (
                  <p
                    className="invalid-feedback d-block"
                    id="checkout-codigo-postal-error"
                    role="alert"
                  >
                    {errores.codigoPostal}
                  </p>
                )}
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="checkout-notas">
                  Notas para la entrega (opcional)
                </label>
                <textarea
                  id="checkout-notas"
                  className={`form-control${errores.notas ? " is-invalid" : ""}`}
                  name="notas"
                  value={datos.notas}
                  onChange={alEscribir}
                  onBlur={alSalir}
                  maxLength={300}
                  rows={3}
                  aria-invalid={Boolean(errores.notas)}
                  aria-describedby={
                    errores.notas ? "checkout-notas-error" : undefined
                  }
                />
                {errores.notas && (
                  <p
                    className="invalid-feedback d-block"
                    id="checkout-notas-error"
                    role="alert"
                  >
                    {errores.notas}
                  </p>
                )}
              </div>
            </div>
          </fieldset>

          <div className="d-grid gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={enviando || !puedeConfirmar}
            >
              {enviando ? "Confirmando pedido…" : "Confirmar compra"}
            </button>
            {enviando ? (
              <button
                type="button"
                className="btn btn-outline-secondary"
                disabled
              >
                Volver al carrito
              </button>
            ) : (
              <Link className="btn btn-outline-secondary" to="/carrito">
                Volver al carrito
              </Link>
            )}
          </div>
        </form>

        <div className="col-lg-5">
          <div className="d-flex flex-column gap-3">
            <section
              className="d-flex flex-column gap-3"
              aria-label="Productos a comprar"
            >
              {cargando && (
                <p
                  className="text-secondary d-flex align-items-center gap-2"
                  role="status"
                >
                  <span
                    className="spinner-border spinner-border-sm"
                    aria-hidden="true"
                  />{" "}
                  Validando stock y precios…
                </p>
              )}

              {errorValidacion && (
                <div className="alert alert-danger" role="alert">
                  <p className="mb-2">{errorValidacion}</p>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={alReintentar}
                  >
                    Reintentar
                  </button>
                </div>
              )}

              {!cargando &&
                !errorValidacion &&
                itemsVisibles.length === 0 && (
                  <div className="alert alert-danger" role="alert">
                    Ninguno de los productos del carrito está disponible.{" "}
                    <Link className="alert-link" to="/carrito">
                      Revisar carrito
                    </Link>
                  </div>
                )}

              {itemsVisibles.map((item) => (
                <ItemCarrito
                  key={item.productoId}
                  item={item}
                  compacto
                  soloLectura
                />
              ))}

              {!cargando && !errorValidacion && itemsVisibles.length > 0 && (
                <Link
                  className="link-secondary text-decoration-none"
                  to="/carrito"
                >
                  Editar cantidades en el carrito
                </Link>
              )}
            </section>

            <ResumenCarrito
              items={itemsVisibles}
              envio={envio}
              nota="El envío es sin cargo por tiempo limitado (valor provisional)."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
