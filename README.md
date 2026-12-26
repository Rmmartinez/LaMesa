# Arquitectura del Backend

El backend sigue una arquitectura modular en capas sobre Node.js (ESM), Express y PostgreSQL, pensada para mantener el acoplamiento bajo y facilitar el crecimiento del proyecto.

## Estructura de carpetas

```text
backend/
├── src/
│   ├── config/
│   │   ├── env.js              # Lee .env con process.loadEnvFile()
│   │   ├── db.js               # Instancia compartida (Singleton) del Pool de pg
│   │   └── cors.js             # Opciones de configuración de CORS
│   ├── middlewares/
│   │   ├── errorHandler.js     # Interceptor global de errores
│   │   ├── authMiddleware.js   # Validación de sesión/token para rutas protegidas
│   │   └── validarId.js        # Middleware de validación de parámetros de entrada
│   ├── modules/
│   │   ├── auth/               # Módulo de Autenticación
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.repository.js
│   │   ├── productos/          # Módulo de Productos
│   │   │   ├── productos.routes.js
│   │   │   ├── productos.controller.js
│   │   │   ├── productos.service.js
│   │   │   └── productos.repository.js
│   │   └── carrito/            # Módulo de Carrito de Compras
│   │       ├── carrito.routes.js
│   │       ├── carrito.controller.js
│   │       ├── carrito.service.js
│   │       └── carrito.repository.js
│   ├── app.js                  # Ensamblado de Express, middlewares y rutas globales
│   └── server.js               # Punto de entrada, testConnection() y app.listen()
├── database/
│   └── db/
│       ├── schema.sql          # DDL: creación de tablas (usuarios, productos, carrito, etc.) e índices
│       └── seed.sql            # DML: inserción de datos iniciales de prueba
├── .env                        # Credenciales reales locales (incluido en .gitignore)
├── .env.example                # Plantilla de variables para el equipo de desarrollo
└── package.json                # Dependencias y configuración "type": "module"
```

## Decisiones clave

### 1. Estructura modular (`src/modules/<feature>/`)
Organizar por dominio funcional aísla cada módulo y separa responsabilidades en capas:
- **`routes`**: define exclusivamente los endpoints REST y los verbos HTTP (`GET`, `POST`, etc.).
- **`controller`**: recibe `req` y `res`, gestiona la validación de entrada y delega al servicio.
- **`service`**: concentra la lógica de negocio y puede coordinar uno o varios repositorios (o fuentes de datos) sin acoplar rutas ni controladores al motor de base de datos.
- **`repository`**: única capa que conoce SQL nativo y habla con el pool de conexiones.

### 2. Arranque y separación entre `app.js` y `server.js`
- **`app.js`**: crea la instancia de Express, registra middlewares globales (CORS, parser JSON), monta las rutas de los módulos y cierra la cadena con `errorHandler.js`.
- **`server.js`**: importa `app`, ejecuta `testConnection()` para validar que PostgreSQL responda antes de abrir el puerto HTTP y evita dejar la API escuchando en un estado inconsistente si fallan red o credenciales.

### 3. Módulos ESM (`package.json`)
Incluir `"type": "module"` habilita `import` y `export` nativos en todo el proyecto.

### 4. Variables de entorno (`.env` y `config/env.js`)
- Centralizar `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD` y `PGDATABASE` fuera del código evita exponer secretos y permite cargarlos con `process.loadEnvFile()`.
- Mantener `.env` en `.gitignore` y versionar solo `.env.example` con las claves sin valores reales.

### 5. CORS centralizado (`config/cors.js`)
Como el frontend (React/Vite) y el backend corren en orígenes o puertos distintos, las políticas de CORS deben definirse en un único punto para autorizar explícitamente al cliente.

### 6. Pool de conexiones y cierre limpio (`config/db.js`)
- **`max: 10`**: acota las conexiones concurrentes abiertas.
- **`idleTimeoutMillis: 30000`**: libera conexiones inactivas tras 30 segundos.
- **`connectionTimeoutMillis: 5000`**: falla rápido si no hay conexión disponible en 5 segundos.
- **Apagado ordenado**: invocar `pool.end()` en las señales de cierre del proceso destruye conexiones activas y evita sockets colgados.

### 7. Consultas parametrizadas y manejo global de errores
- Usar siempre placeholders `$1, $2, ...` con `pool.query(sql, [params])` en los repositorios; nunca interpolar variables dentro de SQL.
- Registrar `errorHandler.js` al final de `app.js` para capturar excepciones no controladas de controladores o servicios y devolver un JSON homogéneo.

### 8. Base de datos e índices (`database/db/`)
- Mantener `schema.sql` (DDL) y `seed.sql` (DML) separados del código de aplicación facilita reproducciones y entornos limpios (por ejemplo, con `TRUNCATE` en desarrollo).
- En PostgreSQL, `PRIMARY KEY` y `UNIQUE` crean índices B-Tree automáticos, pero las claves foráneas (`REFERENCES`) **no**. Agregar `CREATE INDEX` en columnas FK evita *sequential scans* en `JOIN`s y borrados/actualizaciones referenciales.
