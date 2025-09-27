# Plan Detallado - Backend de Gestión de Citas (v2.0)

## 1. Plan de Alto Nivel

El sistema es un backend RESTful completo en Node.js con Express que gestiona citas médicas o de servicios. La arquitectura sigue un patrón MVC con separación clara de responsabilidades, autenticación JWT completa, validaciones robustas y características empresariales.

### Fases de Desarrollo:
1. ✅ Configuración del proyecto y dependencias
2. ✅ Configuración de la base de datos con Supabase
3. ✅ Implementación completa de autenticación JWT (registro/login)
4. ✅ Desarrollo de la lógica de citas con validaciones avanzadas
5. ✅ Implementación de paginación y filtros
6. ✅ Pruebas y documentación actualizada

## 2. Estructura de Archivos Actualizada

```
Backend/
├── package.json
├── .env
├── .env.example          # ✨ NUEVO: Template de variables de entorno
├── server.js
├── config/
│   └── supabase.js
├── controllers/
│   ├── appointmentController.js
│   └── authController.js  # ✨ NUEVO: Controlador de autenticación
├── middleware/
│   ├── auth.js
│   └── validation.js      # ✨ NUEVO: Middleware de validación
├── routes/
│   ├── appointments.js
│   └── auth.js           # ✨ NUEVO: Rutas de autenticación
└── database/
    └── schema.sql        # ✨ NUEVO: Esquema de base de datos
```

### Nuevas Responsabilidades:

- **.env.example**: Template con todas las variables de entorno necesarias
- **authController.js**: Lógica completa de registro, login y verificación de tokens
- **validation.js**: Middleware de validación para datos de entrada y parámetros
- **auth.js (routes)**: Endpoints de autenticación (/register, /login, /verify)
- **schema.sql**: Definición completa del esquema de base de datos con restricciones

## 3. Nuevas Funcionalidades Implementadas

### ✨ Sistema de Autenticación Completo

**Endpoints de Autenticación:**

- `POST /api/auth/register` - Registro de nuevos usuarios
- `POST /api/auth/login` - Inicio de sesión
- `GET /api/auth/verify` - Verificación de token (protegida)

**Características:**

- Hash seguro de contraseñas con bcrypt
- Generación de tokens JWT con expiración
- Validación de formato de email
- Prevención de usuarios duplicados
- Manejo seguro de errores sin exponer información sensible

### ✨ Validaciones Robustas

**Validaciones de Citas:**

- Formato de fecha y hora correctos
- Prevención de citas en fechas pasadas
- Horario comercial (9:00 AM - 6:00 PM)
- Intervalos de 30 minutos
- Longitud de campos
- Sanitización de datos de entrada

**Validaciones de Paginación:**

- Parámetros numéricos válidos
- Límites de registros por página (máximo 100)
- Cálculo automático de offset

### ✨ Sistema de Paginación y Filtros

**Parámetros de Consulta:**

- `page` - Número de página (default: 1)
- `limit` - Registros por página (default: 10, max: 100)
- `date_from` - Filtrar desde fecha
- `date_to` - Filtrar hasta fecha
- `service_type` - Filtrar por tipo de servicio

**Metadatos de Respuesta:**

```json
{
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalRecords": 50,
    "recordsPerPage": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

### ✨ Mejoras de Seguridad y Rendimiento

**Seguridad:**

- Rate limiting mediante express-rate-limit
- Headers de seguridad con helmet
- CORS configurado específicamente
- Logging de requests
- Variables de entorno para configuración

**Rendimiento:**

- Índices de base de datos optimizados
- Consultas paginadas
- Conexión eficiente a Supabase
- Manejo de errores específicos

## 4. Plan de Autenticación y Seguridad (JWT)

### Configuración de JWT:
- Utilizar la librería `jsonwebtoken` para generar y verificar tokens
- Crear un secreto JWT en las variables de entorno
- Implementar endpoints para login/registro que generen tokens
- Crear middleware de autenticación que verifique la validez del token

### Flujo de autenticación:
1. El usuario envía credenciales válidas (en una implementación completa)
2. El servidor genera un token JWT firmado con un secreto
3. El token se envía al cliente
4. Para acceder a rutas protegidas, el cliente debe incluir el token en el header Authorization
5. El middleware verifica la validez del token antes de permitir el acceso

### Middleware de autenticación:
```javascript
FUNCION authMiddleware(req, res, next):
  token = req.headers['authorization']?.split(' ')[1]
  
  SI no token:
    RETORNAR error 401 (Unauthorized)
  
  INTENTAR:
    decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.usuario = decoded.usuario
    next()
  EXCEPTO:
    RETORNAR error 401 (Unauthorized)
```

## 5. Descripción de Cada Archivo

### package.json
Contiene las dependencias del proyecto:
- express: Framework web
- @supabase/supabase-js: Cliente para conectarse a Supabase
- jsonwebtoken: Para manejo de tokens JWT
- bcryptjs: Para hashing de contraseñas (si se implementa autenticación de usuarios)
- dotenv: Para manejo de variables de entorno

### .env
Variables de entorno:
- SUPABASE_URL: URL de la instancia de Supabase
- SUPABASE_KEY: Clave de acceso a Supabase
- JWT_SECRET: Secreto para firmar tokens JWT
- PORT: Puerto en el que correrá el servidor

### server.js
Punto de entrada del servidor:
- Configuración de Express
- Middleware de parsing de JSON
- Rutas
- Manejo de errores global
- Conexión del servidor al puerto

### config/supabase.js
Configuración de la conexión a Supabase:
- Importar cliente de Supabase
- Crear instancia del cliente con credenciales
- Exportar cliente para su uso en otros módulos

### middleware/auth.js
Middleware de autenticación:
- Extraer token del header
- Verificar validez del token
- Adjuntar información del usuario al request si es válido
- Devolver error si el token no es válido

### routes/appointments.js
Definición de rutas REST para citas:
- GET /appointments - Obtener todas las citas
- GET /appointments/:id - Obtener una cita específica
- POST /appointments - Crear una nueva cita
- PUT /appointments/:id - Actualizar una cita existente
- DELETE /appointments/:id - Eliminar una cita

### controllers/appointmentController.js
Lógica de negocio para citas:
- Funciones para cada operación CRUD
- Validación de datos
- Interacción con la base de datos
- Manejo de errores específicos

## 6. Consideraciones de Seguridad

- Validación y sanitización de entradas
- Prevención de inyecciones SQL mediante el uso del cliente de Supabase
- Uso de HTTPS en producción
- Configuración adecuada de CORS
- No exponer información sensible en mensajes de error
- Uso de variables de entorno para credenciales
- Validación de formato de fechas y horas
- Middleware de autenticación para proteger rutas