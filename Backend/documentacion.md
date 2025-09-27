# Documentación del Backend - Sistema de Gestión de Citas v2.0

## 1. Descripción General del Sistema

El sistema de gestión de citas es una API RESTful completa desarrollada en Node.js con Express que permite gestionar citas para servicios (médico, estética, etc.). El sistema incluye autenticación completa JWT, validaciones robustas, paginación, filtros y características empresariales avanzadas.

## 2. Tecnologías Utilizadas

- **Node.js**: Entorno de ejecución de JavaScript del lado del servidor
- **Express**: Framework web para Node.js que facilita la creación de APIs
- **PostgreSQL**: Sistema de base de datos relacional utilizado en Supabase
- **Supabase**: Plataforma de base de datos basada en PostgreSQL con funcionalidades avanzadas
- **JSON Web Tokens (JWT)**: Estándar para crear tokens de acceso seguros
- **Bcrypt.js**: Librería para hashing de contraseñas
- **Helmet**: Middleware de seguridad para Express
- **Express Rate Limit**: Middleware de limitación de velocidad
- **Dotenv**: Manejo de variables de entorno
- **@supabase/supabase-js**: Cliente oficial de JavaScript para Supabase

## 3. Instrucciones de Instalación y Uso

### Requisitos Previos

- Node.js (versión 14 o superior)
- npm (gestor de paquetes de Node.js)
- Cuenta en Supabase

### Instalación

1. Clonar el repositorio
2. Navegar al directorio del proyecto
3. Ejecutar `npm install` para instalar las dependencias
4. Copiar `.env.example` a `.env` y configurar las variables de entorno
5. Ejecutar el script SQL en `database/schema.sql` en Supabase
6. Ejecutar `npm start` para iniciar el servidor en producción
7. Ejecutar `npm run dev` para desarrollo con nodemon

### Variables de Entorno

Crear un archivo `.env` basado en `.env.example`:

```env
# Variables de entorno del servidor
PORT=3000
NODE_ENV=development

# Configuración de Supabase
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_KEY=tu_supabase_anon_key

# JWT Configuration
JWT_SECRET=tu_jwt_secreto_muy_seguro_aqui
JWT_EXPIRES_IN=24h

# Configuración de la aplicación
BUSINESS_HOURS_START=09:00
BUSINESS_HOURS_END=18:00
APPOINTMENT_DURATION=60
TIMEZONE=America/Mexico_City
```

## 4. Estructura de Archivos Actualizada

```
Backend/
├── package.json
├── .env
├── .env.example
├── server.js
├── config/
│   └── supabase.js
├── controllers/
│   ├── appointmentController.js
│   └── authController.js
├── middleware/
│   ├── auth.js
│   └── validation.js
├── routes/
│   ├── appointments.js
│   └── auth.js
└── database/
    └── schema.sql
```
│   └── supabase.js
├── middleware/
│   └── auth.js
├── routes/
│   └── appointments.js
└── controllers/
    └── appointmentController.js
```

### Descripción de Archivos

- **package.json**: Define las dependencias del proyecto y scripts de ejecución
- **.env**: Almacena variables de entorno sensibles (credenciales, claves JWT)
- **server.js**: Punto de entrada principal del servidor, configuración de Express
- **config/supabase.js**: Configuración y conexión con la base de datos Supabase
- **middleware/auth.js**: Middleware para verificar tokens JWT en rutas protegidas
- **authController.js**: Lógica de negocio para registro, login y verificación de tokens
- **validation.js**: Middleware de validación para datos de entrada y parámetros
- **auth.js (routes)**: Definición de rutas de autenticación
- **schema.sql**: Esquema completo de la base de datos con restricciones y triggers

## 5. Descripción de Endpoints

### 🔐 Rutas de Autenticación (Públicas)

#### POST /api/auth/register

- **Descripción**: Registra un nuevo usuario en el sistema
- **Requiere autenticación**: No
- **Cuerpo de la petición**:

```json
{
  "email": "usuario@email.com",
  "password": "contraseña_segura",
  "name": "Nombre Completo"
}
```

- **Respuesta exitosa**: 201 Created con token JWT
- **Respuesta de error**: 409 Conflict si el email ya existe

#### POST /api/auth/login

- **Descripción**: Inicia sesión de un usuario existente
- **Requiere autenticación**: No
- **Cuerpo de la petición**:

```json
{
  "email": "usuario@email.com",
  "password": "contraseña"
}
```

- **Respuesta exitosa**: 200 OK con token JWT
- **Respuesta de error**: 401 Unauthorized si las credenciales son incorrectas

#### GET /api/auth/verify

- **Descripción**: Verifica si un token JWT es válido
- **Requiere autenticación**: Sí
- **Headers**: `Authorization: Bearer <token>`
- **Respuesta exitosa**: 200 OK con información del usuario

### 📅 Rutas de Citas (Protegidas)

Todas las rutas de citas requieren autenticación JWT en el header:
`Authorization: Bearer <token>`

#### GET /api/appointments

- **Descripción**: Obtiene todas las citas con paginación y filtros
- **Requiere autenticación**: Sí
- **Parámetros de consulta opcionales**:
  - `page` (número): Página actual (default: 1)
  - `limit` (número): Registros por página (default: 10, max: 100)
  - `date_from` (string): Fecha desde (YYYY-MM-DD)
  - `date_to` (string): Fecha hasta (YYYY-MM-DD)
  - `service_type` (string): Filtrar por tipo de servicio
- **Respuesta exitosa**: 200 OK con datos y metadata de paginación

#### POST /api/appointments

- **Descripción**: Crea una nueva cita
- **Requiere autenticación**: Sí
- **Validaciones automáticas**:
  - Formato de fecha y hora válidos
  - Fecha no puede ser en el pasado
  - Horario comercial (9:00 AM - 6:00 PM)
  - Intervalos de 30 minutos
  - No duplicar citas en misma fecha/hora

## 6. Ejemplos de Uso

### Crear una cita
```
POST /appointments
Headers: 
  Content-Type: application/json
  Authorization: Bearer <token_jwt>
Body:
{
  "client_name": "Juan Pérez",
  "date": "2023-12-25",
  "time": "14:30",
  "service_type": "Consulta general"
}
```

### Obtener todas las citas
```
GET /appointments
Headers:
  Authorization: Bearer <token_jwt>
```

### Actualizar una cita
```
PUT /appointments/123
Headers:
  Content-Type: application/json
  Authorization: Bearer <token_jwt>
Body:
{
  "client_name": "Juan Pérez Jr.",
  "service_type": "Consulta de seguimiento"
}
```

## 7. Consideraciones de Seguridad

### Autenticación JWT
- Todas las rutas están protegidas con tokens JWT
- El token debe incluirse en el header `Authorization: Bearer <token>`
- Los tokens tienen un tiempo de expiración configurado
- Se utiliza un secreto almacenado en variables de entorno para firmar los tokens

### Validación de Datos
- Validación de formato de fechas y horas
- Validación de campos requeridos
- Prevención de inyecciones SQL mediante el uso del cliente de Supabase

### Prevención de Citas Duplicadas
- Restricción UNIQUE en la base de datos para (date, time)
- Validación adicional en la capa de aplicación antes de crear citas
- Retorno de error 409 Conflict si se intenta crear una cita duplicada

### Manejo de Errores
- Manejo global de errores con middleware de Express
- Respuestas de error consistentes con códigos HTTP apropiados
- No exposición de información sensible en mensajes de error

## 8. Estrategia de Validación de Citas Duplicadas

La validación de citas duplicadas se implementa en dos niveles:

### Nivel de Base de Datos
- Se define una restricción UNIQUE en los campos (date, time) en la tabla de citas
- Esto previene la inserción de duplicados a nivel de base de datos

### Nivel de Aplicación
- Antes de crear una nueva cita, se consulta si ya existe una cita en la misma fecha y hora
- Si existe, se devuelve un error 409 (Conflict) indicando que ya hay una cita en ese horario
- Esta validación adicional mejora la experiencia del usuario al proporcionar mensajes de error más claros

## 9. Plan de Autenticación y Seguridad (JWT)

### Generación de Tokens
- Al momento del login (simulado), se genera un JWT firmado con una clave secreta
- El token contiene información del usuario y una fecha de expiración

### Middleware de Autenticación
- Extrae el token del header `Authorization: Bearer <token>`
- Verifica la validez del token usando la clave secreta
- Decodifica el payload del token y adjunta la información del usuario al objeto `req`
- Devuelve error 401 (Unauthorized) si el token no es válido

### Seguridad Adicional
- Uso de HTTPS en producción
- Configuración adecuada de CORS
- No exposición de información sensible en mensajes de error
- Validación de formato de fechas y horas
- Uso de variables de entorno para credenciales