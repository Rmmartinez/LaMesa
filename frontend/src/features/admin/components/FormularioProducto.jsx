import { useState } from "react";

// Campos numéricos del producto: en el formulario se manejan como string
// (así el input puede quedar vacío mientras se escribe) y se convierten al guardar.
const CAMPOS_NUMERICOS = [
  "precio",
  "stock",
  "jugadores_min",
  "jugadores_max",
  "edad_minima",
  "duracion_minima",
  "duracion_maxima",
];

const PRODUCTO_VACIO = {
  id: null,
  nombre: "",
  descripcion: "",
  categoria: [],
  precio: "",
  stock: "",
  imagenes: [""],
  jugadores_min: "",
  jugadores_max: "",
  edad_minima: "",
  duracion_minima: "",
  duracion_maxima: "",
  destacado: false,
};

function productoAForm(producto) {
  if (!producto) return PRODUCTO_VACIO;
  const form = { ...PRODUCTO_VACIO, ...producto };
  CAMPOS_NUMERICOS.forEach((campo) => {
    form[campo] = String(producto[campo] ?? "");
  });
  form.imagenes = producto.imagenes?.length ? [...producto.imagenes] : [""];
  form.categoria = [...(producto.categoria ?? [])];
  return form;
}

function validar(form) {
  const errores = {};
  const num = (campo) => Number(form[campo]);
  const vacio = (campo) => form[campo] === "";

  if (!form.nombre.trim()) errores.nombre = "El nombre es obligatorio.";
  if (vacio("precio") || num("precio") < 0)
    errores.precio = "Ingresá un precio mayor o igual a 0.";
  if (vacio("stock") || num("stock") < 0 || !Number.isInteger(num("stock")))
    errores.stock = "El stock debe ser un entero mayor o igual a 0.";
  if (form.categoria.length === 0)
    errores.categoria = "Seleccioná al menos una categoría.";

  if (vacio("jugadores_min") || num("jugadores_min") < 1)
    errores.jugadores_min = "Mínimo 1 jugador.";
  if (vacio("jugadores_max") || num("jugadores_max") < 1)
    errores.jugadores_max = "Mínimo 1 jugador.";
  else if (num("jugadores_min") > num("jugadores_max"))
    errores.jugadores_max = "Debe ser mayor o igual al mínimo.";

  if (vacio("edad_minima") || num("edad_minima") < 0)
    errores.edad_minima = "Ingresá una edad válida.";

  if (vacio("duracion_minima") || num("duracion_minima") < 1)
    errores.duracion_minima = "Ingresá una duración válida.";
  if (vacio("duracion_maxima") || num("duracion_maxima") < 1)
    errores.duracion_maxima = "Ingresá una duración válida.";
  else if (num("duracion_minima") > num("duracion_maxima"))
    errores.duracion_maxima = "Debe ser mayor o igual a la mínima.";

  return errores;
}

// esEdicion: true = modifica productoInicial; false = alta con campos vacíos
function FormularioProducto({
  esEdicion,
  productoInicial,
  categoriasDisponibles,
  onGuardar,
  onCancelar,
}) {
  const [form, setForm] = useState(() =>
    productoAForm(esEdicion ? productoInicial : null),
  );
  const [errores, setErrores] = useState({});

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function toggleCategoria(categoria) {
    const categorias = form.categoria.includes(categoria)
      ? form.categoria.filter((c) => c !== categoria)
      : [...form.categoria, categoria];
    setForm({ ...form, categoria: categorias });
  }

  function cambiarImagen(indice, valor) {
    const imagenes = form.imagenes.map((img, i) => (i === indice ? valor : img));
    setForm({ ...form, imagenes });
  }

  function agregarImagen() {
    setForm({ ...form, imagenes: [...form.imagenes, ""] });
  }

  function quitarImagen(indice) {
    const imagenes = form.imagenes.filter((_, i) => i !== indice);
    setForm({ ...form, imagenes: imagenes.length ? imagenes : [""] });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nuevosErrores = validar(form);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    // Mismas claves y tipos que los objetos de productos.json
    const producto = {
      ...form,
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      imagenes: form.imagenes.map((img) => img.trim()).filter(Boolean),
    };
    CAMPOS_NUMERICOS.forEach((campo) => {
      producto[campo] = Number(form[campo]);
    });
    onGuardar(producto);
  }

  // Helpers de presentación para no repetir markup
  const claseInput = (campo) =>
    `form-control${errores[campo] ? " is-invalid" : ""}`;
  const feedback = (campo) =>
    errores[campo] && <div className="invalid-feedback">{errores[campo]}</div>;

  function campoNumerico(name, label, props = {}) {
    return (
      <div className="col-sm-6 col-lg-4">
        <label htmlFor={name} className="form-label">
          {label}
        </label>
        <input
          type="number"
          id={name}
          name={name}
          className={claseInput(name)}
          value={form[name]}
          onChange={handleChange}
          {...props}
        />
        {feedback(name)}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Datos generales */}
      <fieldset className="mb-4">
        <legend className="fs-5">Datos generales</legend>
        <div className="row g-3">
          {esEdicion && (
            <div className="col-sm-3 col-lg-2">
              <label htmlFor="id" className="form-label">
                ID
              </label>
              <input
                id="id"
                className="form-control"
                value={form.id}
                readOnly
                disabled
              />
            </div>
          )}
          <div className="col">
            <label htmlFor="nombre" className="form-label">
              Nombre
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              className={claseInput("nombre")}
              value={form.nombre}
              onChange={handleChange}
            />
            {feedback("nombre")}
          </div>
          <div className="col-12">
            <label htmlFor="descripcion" className="form-label">
              Descripción
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              rows={3}
              className="form-control"
              value={form.descripcion}
              onChange={handleChange}
            />
          </div>
          {campoNumerico("precio", "Precio ($)", { min: 0, step: 0.01 })}
          {campoNumerico("stock", "Stock", { min: 0, step: 1 })}
          <div className="col-sm-6 col-lg-4 d-flex align-items-end">
            <div className="form-check form-switch mb-2">
              <input
                type="checkbox"
                role="switch"
                id="destacado"
                name="destacado"
                className="form-check-input"
                checked={form.destacado}
                onChange={handleChange}
              />
              <label htmlFor="destacado" className="form-check-label">
                Producto destacado
              </label>
            </div>
          </div>
        </div>
      </fieldset>

      {/* Categorías */}
      <fieldset className="mb-4">
        <legend className="fs-5">Categorías</legend>
        <div className="d-flex flex-wrap gap-3">
          {categoriasDisponibles.map((categoria) => (
            <div className="form-check" key={categoria}>
              <input
                type="checkbox"
                id={`cat-${categoria}`}
                className={`form-check-input${errores.categoria ? " is-invalid" : ""}`}
                checked={form.categoria.includes(categoria)}
                onChange={() => toggleCategoria(categoria)}
              />
              <label htmlFor={`cat-${categoria}`} className="form-check-label">
                {categoria}
              </label>
            </div>
          ))}
        </div>
        {errores.categoria && (
          <div className="text-danger small mt-1">{errores.categoria}</div>
        )}
      </fieldset>

      {/* Datos del juego */}
      <fieldset className="mb-4">
        <legend className="fs-5">Datos del juego</legend>
        <div className="row g-3">
          {campoNumerico("jugadores_min", "Jugadores mínimo", { min: 1 })}
          {campoNumerico("jugadores_max", "Jugadores máximo", { min: 1 })}
          {campoNumerico("edad_minima", "Edad mínima (años)", { min: 0 })}
          {campoNumerico("duracion_minima", "Duración mínima (min)", {
            min: 1,
          })}
          {campoNumerico("duracion_maxima", "Duración máxima (min)", {
            min: 1,
          })}
        </div>
      </fieldset>

      {/* Imágenes */}
      <fieldset className="mb-4">
        <legend className="fs-5">Imágenes</legend>
        {form.imagenes.map((imagen, indice) => (
          <div className="d-flex align-items-center gap-2 mb-2" key={indice}>
            {imagen ? (
              <img
                src={imagen}
                alt={`Imagen ${indice + 1}`}
                width={56}
                height={56}
                className="rounded border object-fit-cover"
              />
            ) : (
              <div
                className="rounded border bg-light"
                style={{ width: 56, height: 56 }}
              />
            )}
            <input
              type="text"
              className="form-control"
              placeholder="/database/img/Juego/Juego1.png"
              value={imagen}
              onChange={(e) => cambiarImagen(indice, e.target.value)}
              aria-label={`URL de la imagen ${indice + 1}`}
            />
            <button
              type="button"
              className="btn btn-outline-danger"
              onClick={() => quitarImagen(indice)}
            >
              Quitar
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={agregarImagen}
        >
          + Agregar imagen
        </button>
      </fieldset>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {esEdicion ? "Guardar cambios" : "Crear producto"}
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={onCancelar}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default FormularioProducto;
