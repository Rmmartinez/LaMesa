// Campo de formulario con su label y su mensaje de error.
// Lo usan las páginas de Login y Registro.
function CampoFormulario({ id, label, error, ...inputProps }) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className={`form-control ${error ? "is-invalid" : ""}`}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <div id={`${id}-error`} className="invalid-feedback">
          {error}
        </div>
      )}
    </div>
  );
}

export default CampoFormulario;
