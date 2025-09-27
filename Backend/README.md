# 📅 Sistema de Gestión de Citas - Backend

## 🚀 Descripción

API RESTful completa desarrollada en Node.js con Express para gestionar citas de servicios. Incluye autenticación JWT, validaciones robustas, paginación y características empresariales.

## ✨ Características

- 🔐 **Autenticación completa JWT** (registro/login/verificación)
- 📋 **CRUD completo de citas** con validaciones avanzadas
- 🔍 **Paginación y filtros** para consultas eficientes
- ⚡ **Prevención de citas duplicadas** a nivel de aplicación y base de datos
- 🛡️ **Validaciones robustas** de horarios comerciales y formatos
- 📊 **Base de datos optimizada** con índices y restricciones
- 🔒 **Seguridad avanzada** con helmet, rate limiting y CORS

## 🛠️ Tecnologías

- **Backend**: Node.js + Express
- **Base de datos**: PostgreSQL (Supabase)
- **Autenticación**: JWT + Bcrypt
- **Validación**: Middleware personalizado
- **Seguridad**: Helmet + Express Rate Limit

## 📦 Instalación

1. **Clonar el repositorio**
```bash
git clone <repositorio>
cd Backend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
# Editar .env con tus configuraciones
```

4. **Configurar base de datos**
- Ejecutar el script `database/schema.sql` en Supabase
- Configurar las variables de entorno de Supabase

5. **Iniciar el servidor**
```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## 🌐 Endpoints

### Autenticación (Públicos)
- `POST /api/auth/register` - Registro de usuarios
- `POST /api/auth/login` - Inicio de sesión
- `GET /api/auth/verify` - Verificar token

### Citas (Protegidos con JWT)
- `GET /api/appointments` - Listar citas (con paginación y filtros)
- `GET /api/appointments/:id` - Obtener cita específica
- `POST /api/appointments` - Crear nueva cita
- `PUT /api/appointments/:id` - Actualizar cita
- `DELETE /api/appointments/:id` - Eliminar cita

### Utilidad
- `GET /` - Información de la API
- `GET /health` - Estado de salud del servicio

## 📋 Parámetros de Consulta

### GET /api/appointments
- `page` - Número de página (default: 1)
- `limit` - Registros por página (default: 10, max: 100)
- `date_from` - Filtrar desde fecha (YYYY-MM-DD)
- `date_to` - Filtrar hasta fecha (YYYY-MM-DD)
- `service_type` - Filtrar por tipo de servicio

## 🔍 Ejemplos de Uso

### Registro de Usuario
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@email.com",
    "password": "contraseña123",
    "name": "Usuario Ejemplo"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@email.com",
    "password": "contraseña123"
  }'
```

### Crear Cita
```bash
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <tu_token>" \
  -d '{
    "client_name": "Juan Pérez",
    "date": "2025-09-28",
    "time": "10:00",
    "service_type": "Consulta General"
  }'
```

### Listar Citas con Filtros
```bash
curl -X GET "http://localhost:3000/api/appointments?page=1&limit=10&date_from=2025-09-01&service_type=consulta" \
  -H "Authorization: Bearer <tu_token>"
```

## 🛡️ Validaciones Implementadas

### Citas
- ✅ Formato de fecha y hora válidos
- ✅ No permitir citas en fechas pasadas
- ✅ Horario comercial (9:00 AM - 6:00 PM)
- ✅ Intervalos de 30 minutos
- ✅ Prevención de citas duplicadas
- ✅ Longitud de campos (nombre y servicio)

### Usuarios
- ✅ Formato de email válido
- ✅ Contraseñas hasheadas con bcrypt
- ✅ Prevención de emails duplicados

## 📁 Estructura del Proyecto

```
Backend/
├── 📄 package.json
├── 🔧 .env.example
├── 🚀 server.js
├── ⚙️ config/
│   └── supabase.js
├── 🎯 controllers/
│   ├── appointmentController.js
│   └── authController.js
├── 🛡️ middleware/
│   ├── auth.js
│   └── validation.js
├── 🛣️ routes/
│   ├── appointments.js
│   └── auth.js
└── 💾 database/
    └── schema.sql
```

## 📊 Base de Datos

### Tablas
- **users** - Información de usuarios
- **appointments** - Citas agendadas

### Características
- Restricciones UNIQUE para prevenir duplicados
- Índices optimizados para consultas
- Triggers para actualización automática de timestamps
- Row Level Security (RLS) habilitado

## 🔧 Variables de Entorno

Ver `.env.example` para la configuración completa:

- `PORT` - Puerto del servidor
- `SUPABASE_URL` - URL de Supabase
- `SUPABASE_KEY` - Clave de Supabase
- `JWT_SECRET` - Secreto para JWT
- `JWT_EXPIRES_IN` - Expiración del token
- `BUSINESS_HOURS_START/END` - Horario comercial

## 📚 Documentación

- `documentacion.md` - Documentación detallada de la API
- `plan.md` - Plan de desarrollo y arquitectura
- `database/schema.sql` - Esquema de base de datos

## 🤝 Contribuir

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo `LICENSE` para detalles.

---

