# 🚀 Guía de Inicio Rápido - Sistema de Gestión de Citas

## 📋 Descripción del Proyecto

Este es un sistema completo de gestión de citas que incluye:
- ✅ **Backend API RESTful** con Node.js + Express
- ✅ **Frontend responsive** con HTML, CSS y JavaScript vanilla
- ✅ **Sistema de autenticación** con JWT
- ✅ **Base de datos** PostgreSQL con Supabase
- ✅ **Funcionalidades**: Registro, Login, Crear citas, Ver citas

## 🛠️ Configuración Inicial

### 1. **Instalar Dependencias**

#### Backend:
```bash
cd Backend
npm install
```

#### Frontend:
```bash
cd Frontend
npm install
```

### 2. **Configurar Base de Datos**

1. Ve a [Supabase](https://supabase.com) y crea un nuevo proyecto
2. En el SQL Editor, ejecuta el contenido del archivo `Backend/database/schema.sql`
3. El archivo `.env` ya está configurado con las credenciales de desarrollo

### 3. **Iniciar los Servidores**

#### Terminal 1 - Backend (Puerto 3000):
```bash
cd Backend
npm run dev
```

#### Terminal 2 - Frontend (Puerto 8080):
```bash
cd Frontend
npm start
```

## 🌐 Acceso a la Aplicación

1. **Abre tu navegador** en: `http://localhost:8080`
2. **Página de inicio**: Login/Registro
3. **Dashboard**: Gestión de citas (después del login)

## 📱 Funcionalidades Implementadas

### 🔐 **Autenticación**
- [x] Registro de nuevos usuarios
- [x] Inicio de sesión
- [x] Verificación de JWT tokens
- [x] Protección de rutas
- [x] Cerrar sesión

### 📅 **Gestión de Citas**
- [x] Crear nueva cita
- [x] Ver lista de citas propias
- [x] Validaciones de formulario
- [x] Manejo de errores
- [x] Interfaz responsive

## 🔧 **Estructura del Proyecto**

```
Proyecto/
├── Backend/
│   ├── server.js           # Servidor principal
│   ├── config/
│   │   └── supabase.js     # Configuración de Supabase
│   ├── controllers/
│   │   ├── authController.js      # Autenticación
│   │   └── appointmentController.js # Gestión de citas
│   ├── middleware/
│   │   ├── auth.js         # Middleware JWT
│   │   └── validation.js   # Validaciones
│   ├── routes/
│   │   ├── auth.js         # Rutas de autenticación
│   │   └── appointments.js # Rutas de citas
│   └── database/
│       └── schema.sql      # Esquema de la base de datos
│
└── Frontend/
    ├── login.html          # Página de autenticación
    ├── index.html          # Dashboard principal
    ├── static-server.js    # Servidor estático
    ├── css/
    │   └── styles.css      # Estilos globales
    └── js/
        ├── auth.js         # Lógica de autenticación
        └── main.js         # Lógica del dashboard
```

## 🚦 **Endpoints API**

### Autenticación
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión
- `GET /api/auth/verify` - Verificar token (protegida)

### Citas
- `GET /api/appointments` - Obtener citas del usuario (protegida)
- `POST /api/appointments` - Crear nueva cita (protegida)

## 🎯 **Cómo Probar la Aplicación**

### 1. **Registro de Usuario**
1. Ve a `http://localhost:8080`
2. Haz clic en "Registrarse"
3. Completa el formulario:
   - Nombre: Tu nombre completo
   - Email: tu@email.com
   - Contraseña: mínimo 6 caracteres
4. Haz clic en "Registrarse"

### 2. **Crear una Cita**
1. Después del registro, serás redirigido al dashboard
2. Completa el formulario de cita:
   - Nombre del Cliente
   - Tipo de Servicio
   - Fecha (futura)
   - Hora
3. Haz clic en "Agendar Cita"

### 3. **Ver Citas**
- Las citas se cargan automáticamente en la sección derecha
- También puedes usar el botón "Cargar Citas"

## 🔍 **Verificación de Funcionamiento**

### ✅ **Backend está funcionando si:**
- El servidor inicia en puerto 3000
- Puedes ver "Servidor corriendo en el puerto 3000" en consola
- `http://localhost:3000/health` devuelve JSON con status "ok"

### ✅ **Frontend está funcionando si:**
- El servidor inicia en puerto 8080
- Puedes acceder a `http://localhost:8080`
- Ves la página de login/registro

### ✅ **Base de datos está funcionando si:**
- Puedes registrar un usuario sin errores
- Puedes crear citas sin errores
- Las citas se muestran después de crearlas

## 🚨 **Solución de Problemas Comunes**

### Puerto ocupado:
```bash
# Cambiar puerto en .env (Backend) o static-server.js (Frontend)
```

### Error de CORS:
```bash
# Verificar que el frontend esté en puerto 8080
# El backend ya está configurado para permitir CORS
```

### Error de conexión a Supabase:
```bash
# Verificar las credenciales en el archivo .env
# Asegúrate de que las tablas estén creadas en Supabase
```

### Error 401 (No autorizado):
```bash
# Hacer logout y login nuevamente
# El token JWT puede haber expirado (dura 24h)
```

## 📞 **Información de Contacto**

Si tienes problemas o preguntas:
1. Revisa los logs de consola en el navegador (F12)
2. Revisa los logs del servidor backend
3. Verifica que ambos servidores estén corriendo

## 🎉 **¡Listo!**

Tu sistema de gestión de citas está configurado y listo para usar. 
¡Ahora puedes gestionar citas de forma professional desde tu navegador!
