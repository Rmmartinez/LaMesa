# Entrega 4: Diseño de API – La Mesa

API REST del backend de **La Mesa**, construida con Node.js, Express y PostgreSQL:

## Convenciones generales

| Aspecto | Definición |
|---|---|
| URL base | `http://localhost:3000/api` |
| Formato | JSON (`Content-Type: application/json`) en peticiones y respuestas |
| Autenticación | JWT firmado con `JWT_SECRET` (HS256), enviado como `Authorization: Bearer <token>` |
| Claims del token | `id`, `rol` (`user` \| `admin`), `exp` |
| Middlewares | `verificarToken` (401 si falta o expiró), `autorizar('admin')` (403 si el rol no alcanza), `validarId` (400 si `:id` no es un entero positivo) |
| Paginado | `?page=1&limit=10` (10 productos por página por defecto) |
| Formato de error | `{ "error": "mensaje descriptivo" }`, devuelto por `errorHandler.js` |
| Seguridad | Contraseñas guardadas con `bcrypt`; `password_hash` nunca se devuelve. Consultas SQL parametrizadas (`$1, $2...`) |

**Niveles de acceso:** 🌐 Público · 🔒 Usuario autenticado · 👑 Solo admin

## Tabla de endpoints

### Auth – `/api/auth`

| Método | Endpoint | Acceso | Descripción | Body / Query | Respuesta exitosa | Errores |
|---|---|---|---|---|---|---|
| POST | `/api/auth/registro` | 🌐 | Registra un usuario con rol `user` | `{ nombre, email, password }` | `201` `{ usuario, token }` | `400` datos inválidos, `409` email ya registrado |
| POST | `/api/auth/login` | 🌐 | Valida credenciales con `bcrypt.compare` y emite un JWT | `{ email, password }` | `200` `{ usuario, token }` | `400` faltan datos, `401` credenciales incorrectas |
| GET | `/api/auth/me` | 🔒 | Devuelve el usuario del token (comprobación de sesión) | – | `200` `{ id, nombre, email, rol }` | `401` token inválido o expirado |

### Productos – `/api/productos`

| Método | Endpoint | Acceso | Descripción | Body / Query | Respuesta exitosa | Errores |
|---|---|---|---|---|---|---|
| GET | `/api/productos` | 🌐 | Lista el catálogo paginado y filtrado | `?page, limit, q, categoria, jugadores, precio_min, precio_max, orden` | `200` `{ datos: [...], total, page, totalPages }` | `400` parámetros inválidos |
| GET | `/api/productos/destacados` | 🌐 | Lista los productos con `destacado = true` (página de inicio) | – | `200` `[ ...productos ]` | – |
| GET | `/api/productos/categorias` | 🌐 | Lista las categorías disponibles | – | `200` `[ "Estrategia", ... ]` | – |
| GET | `/api/productos/:id` | 🌐 | Detalle de un producto con sus imágenes | – | `200` `{ producto }` | `400` id inválido, `404` no existe |
| POST | `/api/productos` | 👑 | Crea un producto | `{ nombre, descripcion, categoria[], precio, precio_compra, stock, imagenes[], jugadores_min, jugadores_max, edad_minima, duracion_minima, duracion_maxima, destacado }` | `201` `{ producto }` | `400`, `401`, `403` |
| PUT | `/api/productos/:id` | 👑 | Actualiza un producto | Mismos campos que POST | `200` `{ producto }` | `400`, `401`, `403`, `404` |
| DELETE | `/api/productos/:id` | 👑 | Elimina un producto | – | `204` sin contenido | `401`, `403`, `404`, `409` si tiene pedidos asociados |

### Carrito – `/api/carrito`

| Método | Endpoint | Acceso | Descripción | Body / Query | Respuesta exitosa | Errores |
|---|---|---|---|---|---|---|
| POST | `/api/carrito/validar` | 🌐 | Revalida precios y stock de los ítems guardados en `localStorage` | `{ items: [{ producto_id, cantidad }] }` | `200` `{ items, subtotal, envio, total, avisos[] }` | `400` formato inválido |
| GET | `/api/carrito` | 🔒 | Obtiene el carrito guardado del usuario (sincroniza entre pestañas y dispositivos) | – | `200` `{ items, subtotal }` | `401` |
| PUT | `/api/carrito` | 🔒 | Reemplaza el carrito del usuario | `{ items: [{ producto_id, cantidad }] }` | `200` `{ items, subtotal }` | `400` stock insuficiente, `401` |
| DELETE | `/api/carrito` | 🔒 | Vacía el carrito del usuario | – | `204` | `401` |

### Pedidos – `/api/pedidos`

| Método | Endpoint | Acceso | Descripción | Body / Query | Respuesta exitosa | Errores |
|---|---|---|---|---|---|---|
| POST | `/api/pedidos` | 🔒 | Confirma una compra (checkout): guarda los datos de envío, crea el pedido en estado `en_espera` y descuenta stock dentro de una transacción | `{ items: [{ producto_id, cantidad }], envio: { nombre, email, telefono, direccion, ciudad, provincia, codigo_postal, nota } }` | `201` `{ pedido }` | `400` datos o stock inválidos, `401` |
| GET | `/api/pedidos/mis-pedidos` | 🔒 | Historial de pedidos del usuario autenticado | – | `200` `[ ...pedidos ]` | `401` |
| GET | `/api/pedidos/:id` | 🔒 | Detalle de un pedido con sus productos y datos de envío (el dueño o un admin) | – | `200` `{ pedido, items, envio }` | `401`, `403` no es el dueño, `404` |
| GET | `/api/pedidos` | 👑 | Lista todos los pedidos | `?estado, page, limit` | `200` `{ datos: [...], total, page, totalPages }` | `401`, `403` |
| PATCH | `/api/pedidos/:id/estado` | 👑 | Cambia el estado según el flujo `en_espera → confirmado → enviado → recibido` (o `cancelado` desde un estado no final) | `{ estado }` | `200` `{ pedido }` | `400` transición inválida, `401`, `403`, `404` |

### Usuarios – `/api/usuarios`

| Método | Endpoint | Acceso | Descripción | Body / Query | Respuesta exitosa | Errores |
|---|---|---|---|---|---|---|
| GET | `/api/usuarios` | 👑 | Lista los usuarios (sin `password_hash`) | `?page, limit, q` | `200` `{ datos: [...], total, page, totalPages }` | `401`, `403` |
| GET | `/api/usuarios/:id` | 👑 | Detalle de un usuario | – | `200` `{ usuario }` | `401`, `403`, `404` |
| PUT | `/api/usuarios/:id` | 👑 | Edita nombre, email o rol | `{ nombre, email, rol }` | `200` `{ usuario }` | `400`, `401`, `403`, `404`, `409` email duplicado |
| DELETE | `/api/usuarios/:id` | 👑 | Elimina un usuario | – | `204` | `401`, `403`, `404` |

### Analíticas – `/api/admin`

| Método | Endpoint | Acceso | Descripción | Body / Query | Respuesta exitosa | Errores |
|---|---|---|---|---|---|---|
| GET | `/api/admin/metricas` | 👑 | Métricas del dashboard: ventas totales, pedidos por estado, ganancia (`precio_unitario − costo_unitario`), producto más vendido | `?desde, hasta` | `200` `{ ventas, pedidos, ganancia, masVendido, gananciaPorProducto }` | `401`, `403` |
| GET | `/api/admin/metricas/categorias` | 👑 | Cantidad de juegos y unidades vendidas por categoría | – | `200` `[ { categoria, cantidad, vendidos } ]` | `401`, `403` |

## Códigos de estado utilizados

| Código | Significado en esta API |
|---|---|
| `200 OK` | Lectura o actualización correcta |
| `201 Created` | Recurso creado (usuario, producto, pedido) |
| `204 No Content` | Eliminación correcta |
| `400 Bad Request` | Validación fallida o transición de estado no permitida |
| `401 Unauthorized` | Token ausente, inválido o expirado |
| `403 Forbidden` | Rol sin permiso u operación sobre un recurso ajeno |
| `404 Not Found` | El recurso no existe |
| `409 Conflict` | Email duplicado o eliminación bloqueada por referencias |
| `500 Internal Server Error` | Error no controlado, capturado por `errorHandler.js` |


## Correspondencia con los módulos del backend

| Recurso | Módulo (`src/modules/`) |
|---|---|
| `/api/auth` | `auth/` |
| `/api/productos` | `productos/` |
| `/api/carrito` | `carrito/` |
| `/api/pedidos` | `pedidos/` |
| `/api/usuarios` | `usuarios/` |
| `/api/admin` | `admin/` |

Cada módulo sigue las capas `routes → controller → service → repository`.

# Estructura del Backend – La Mesa

Estructura de carpetas y archivos que va a tener el backend cuando estén implementados todos los endpoints: cada módulo tiene `routes → controller → service → repository`.

```text
backend/
├── src/
│   ├── config/
│   │   ├── env.js                     # Lee .env con process.loadEnvFile() y valida variables obligatorias
│   │   ├── db.js                      # Pool de pg (Singleton), testConnection() y helper de transacciones
│   │   └── cors.js                    # Orígenes, métodos y headers permitidos
│   │
│   ├── middlewares/
│   │   ├── authMiddleware.js          # verificarToken, tokenOpcional y autorizar('rol')
│   │   ├── validarId.js               # 400 si :id no es un entero positivo
│   │   └── errorHandler.js            # Ruta no encontrada (404) e interceptor global de errores
│   │
│   ├── utils/
│   │   ├── HttpError.js               # Error con código HTTP que traduce errorHandler.js
│   │   ├── validar.js                 # Validaciones de texto, email, números e ítems
│   │   ├── paginacion.js              # Lectura de ?page y ?limit y armado de la respuesta paginada
│   │   └── envio.js                   # Cálculo de costo de envío y totales
│   │
│   ├── modules/
│   │   ├── auth/                      # /api/auth: registro, login y sesión
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js        # bcrypt (hash/compare) y firma de JWT
│   │   │   └── auth.repository.js
│   │   │
│   │   ├── productos/                 # /api/productos: catálogo y ABM de productos
│   │   │   ├── productos.routes.js
│   │   │   ├── productos.controller.js
│   │   │   ├── productos.service.js
│   │   │   └── productos.repository.js
│   │   │
│   │   ├── carrito/                   # /api/carrito: validación y carrito guardado por usuario
│   │   │   ├── carrito.routes.js
│   │   │   ├── carrito.controller.js
│   │   │   ├── carrito.service.js
│   │   │   └── carrito.repository.js
│   │   │
│   │   ├── pedidos/                   # /api/pedidos: checkout, historial y estados
│   │   │   ├── pedidos.routes.js
│   │   │   ├── pedidos.controller.js
│   │   │   ├── pedidos.service.js     # Checkout dentro de una transacción (stock + pedido)
│   │   │   ├── pedidos.repository.js
│   │   │   └── pedidos.constants.js   # Estados y flujo en_espera → confirmado → enviado → recibido
│   │   │
│   │   ├── usuarios/                  # /api/usuarios: gestión de usuarios (admin)
│   │   │   ├── usuarios.routes.js
│   │   │   ├── usuarios.controller.js
│   │   │   ├── usuarios.service.js
│   │   │   └── usuarios.repository.js
│   │   │
│   │   └── admin/                     # /api/admin: métricas del dashboard
│   │       ├── admin.routes.js
│   │       ├── admin.controller.js
│   │       ├── admin.service.js
│   │       └── admin.repository.js
│   │
│   ├── app.js                         # Express: CORS, JSON, imágenes estáticas, rutas y errorHandler
│   └── server.js                      # testConnection(), app.listen() y cierre ordenado del pool
│
├── database/
│   └── db/
│       ├── schema.sql                 # DDL: tablas, restricciones e índices en claves foráneas
│       └── seed.sql                   # DML: datos iniciales de prueba
│
├── .env                               # Credenciales locales (en .gitignore)
├── .env.example                       # Plantilla de variables sin valores reales
├── .gitignore                         # node_modules/ y .env
└── package.json                       # "type": "module", scripts y dependencias
```

## Responsabilidad de cada capa

| Capa | Archivo | Responsabilidad |
|---|---|---|
| Rutas | `*.routes.js` | Define verbos HTTP, rutas y middlewares (autenticación, rol, validación de id) |
| Controlador | `*.controller.js` | Lee y valida `req` (params, query, body) y arma la respuesta `res` |
| Servicio | `*.service.js` | Lógica de negocio: reglas, cálculos, permisos sobre recursos y transacciones |
| Repositorio | `*.repository.js` | Única capa con SQL; consultas parametrizadas (`$1, $2...`) sobre el pool |
