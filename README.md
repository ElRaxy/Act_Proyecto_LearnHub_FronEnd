# LearnHub – Frontend

<div align="center">

**Plataforma web para la gestión de cursos, usuarios y matrículas en entornos educativos**

Desarrollado con React + Vite | Integración con API REST

</div>

---

## Descripción

LearnHub es una aplicación web diseñada para facilitar la gestión integral de cursos, usuarios y matrículas en instituciones educativas. El frontend está construido con **React** y **Vite**, y se comunica con un backend mediante una **API REST** para realizar todas las operaciones de negocio.

### Características principales

| Módulo | Funcionalidades |
|--------|----------------|
| **Autenticación** | Login y registro de usuarios con gestión de sesión mediante tokens |
| **Cursos** | Listado, creación, edición y eliminación según permisos de rol |
| **Usuarios** | Gestión de perfiles con control de acceso por roles |
| **Matrículas** | Administración de relaciones curso-alumno con estados y notas |

### Control de acceso

El sistema implementa un sistema de **roles y permisos** que controla qué acciones puede realizar cada usuario:

- **ADMINISTRADOR**: Acceso completo a todas las funcionalidades
- **PROFESOR**: Gestión de cursos y matrículas, edición limitada de usuarios
- **ALUMNO**: Visualización de cursos y acceso a su propia información
- **GUESS**: Solo acceso a la página de bienvenida y formularios de autenticación

---

## Tecnologías

| Categoría | Tecnología |
|-----------|-----------|
| Framework | React 18 |
| Build Tool | Vite |
| Routing | React Router |
| Notificaciones | SweetAlert2 |
| Estilos | CSS personalizado |

### Estructura de utilidades

```
src/utils/
├── functions.js    # Función sendRequest para peticiones HTTP
├── auth.js         # Gestión de roles y permisos
└── notify.js       # Helpers de notificaciones (SweetAlert2)
```

---

## Estructura del proyecto

### Rutas principales

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | `Landing` | Página pública de bienvenida |
| `/login` | `Login` | Formulario de acceso |
| `/register` | `Register` | Registro de nuevos usuarios |
| `/panel` | `Panel` | Dashboard principal tras autenticación |
| `/courses` | `IndexCourses` | Listado de cursos |
| `/courses/:id` | `ShowCourses` | Detalle y edición de curso |
| `/courses/new` | `NewCourses` | Creación de nuevo curso |
| `/usuarios` | `IndexUsuarios` | Listado de usuarios |
| `/usuarios/:id` | `ShowUsuarios` | Detalle y edición de usuario |
| `/enrollments` | `IndexEnrollments` | Listado de matrículas |
| `/enrollments/:id` | `ShowEnrollments` | Detalle y edición de matrícula |
| `/enrollments/new` | `NewEnrollments` | Creación de nueva matrícula |

### Componentes principales

- **`TopNav`**: Barra de navegación superior con logo, enlaces y control de sesión
- **`GenericFrom`**: Componente reutilizable para formularios de creación/edición
- **`ThemeToggle`**: Selector de tema claro/oscuro

---

## Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** >= 18 (recomendado 18 o 20)
- **npm** (incluido con Node.js)
- Acceso a la **API backend** de LearnHub

---

## Configuración

### Variables de entorno

El proyecto utiliza un sistema flexible que permite cambiar entre un backend local y uno en la nube (Vercel). Crea un archivo `.env` en la raíz del proyecto basándote en `.env.example`:

```bash
VITE_BACKEND_TARGET=cloud          # Opciones: "local" | "cloud"
VITE_BASE_URL_BACKEND_LOCAL=http://localhost:3010/api/v2
VITE_BASE_URL_BACKEND_CLOUD=https://learn-hub-api.vercel.app/api/v2
```

### Backend disponible

El backend de LearnHub está desplegado en **Vercel** y disponible en:

```
https://learn-hub-api.vercel.app/api/v2
```

### Cambiar entre backend local y cloud

Puedes cambiar fácilmente entre el backend local y el desplegado en Vercel modificando la variable `VITE_BACKEND_TARGET` en tu archivo `.env`:

**Para usar el backend en Vercel (cloud):**
```bash
VITE_BACKEND_TARGET=cloud
```

**Para usar el backend local:**
```bash
VITE_BACKEND_TARGET=local
```

> **Nota de seguridad**: No incluyas valores sensibles (tokens, claves) en el código ni en el repositorio. El archivo `.env` debe estar en `.gitignore`. Puedes usar `.env.example` como referencia.

---

## Instalación y desarrollo

### Paso 1: Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd Act_Proyecto_LearnHub_FronEnd
```

### Paso 2: Instalar dependencias

```bash
npm install
```

### Paso 3: Configurar variables de entorno

Crea el archivo `.env` copiando `.env.example` y ajusta según necesites:

```bash
cp .env.example .env
```

Por defecto, el proyecto está configurado para usar el backend en Vercel (`VITE_BACKEND_TARGET=cloud`). Si quieres usar un backend local, cambia esta variable a `local`.

### Paso 4: Iniciar servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173/`

---

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo con HMR (Hot Module Replacement) |
| `npm run build` | Genera el build de producción en la carpeta `dist/` |
| `npm run preview` | Sirve localmente el build de producción para pruebas |

---

## Despliegue

### Build de producción

```bash
npm run build
```

Esto genera una carpeta `dist/` con los archivos estáticos optimizados listos para desplegar.

### Opciones de hosting

El frontend de LearnHub se despliega como **archivos estáticos**. Puedes usar:

- **Netlify**
- **Vercel**
- **GitHub Pages**
- **Servidor propio** (Nginx, Apache) sirviendo la carpeta `dist/`

### Configuración en el hosting

1. **Variables de entorno**: Configura las siguientes variables en el panel de tu proveedor:
   - `VITE_BACKEND_TARGET=cloud` (para usar el backend en Vercel)
   - `VITE_BASE_URL_BACKEND_CLOUD=https://learn-hub-api.vercel.app/api/v2`
   - `VITE_BASE_URL_BACKEND_LOCAL=http://localhost:3010/api/v2` (opcional, solo si necesitas local)
2. **CORS**: El backend en Vercel ya está configurado para permitir peticiones desde el frontend
3. **HTTPS**: Recomendado para producción (ya incluido en Vercel)

---

## Roles y permisos

### Matriz de permisos

| Acción | ADMINISTRADOR | PROFESOR | ALUMNO | GUESS |
|--------|---------------|----------|--------|-------|
| Ver cursos | Sí | Sí | Sí | No |
| Crear/editar cursos | Sí | Sí | No | No |
| Borrar cursos | Sí | No | No | No |
| Ver usuarios | Sí | Sí | Sí | No |
| Editar usuarios | Sí | Sí* | No | No |
| Borrar usuarios | Sí | No | No | No |
| Ver matrículas | Sí | Sí | Sí | No |
| Crear/editar matrículas | Sí | Sí | No | No |
| Borrar matrículas | Sí | No | No | No |

\* El profesor puede editar datos de usuario pero no cambiar roles a administrador.

La lógica de permisos está implementada en `src/utils/auth.js` y se aplica en cada vista para mostrar u ocultar elementos de la interfaz.

---

## Flujo de uso

1. **Acceso inicial**: El usuario accede a la Landing y puede iniciar sesión o registrarse
2. **Autenticación**: Tras el login, se guarda el token y el rol en `localStorage`
3. **Panel principal**: Redirección automática al dashboard (`/panel`)
4. **Navegación**: Acceso a Cursos, Usuarios o Matrículas según permisos
5. **Operaciones CRUD**: 
   - Visualización de listados
   - Acceso a detalles
   - Creación, edición y borrado (según rol)
6. **Confirmaciones**: Antes de borrar, se muestra un diálogo de confirmación con SweetAlert
7. **Notificaciones**: Mensajes de éxito o error tras cada operación
8. **Cierre de sesión**: Botón en la barra superior que limpia la sesión y redirige al login

---

## Desarrollo

### Convenciones de código

- **Estructura**: Mantener la organización en `views/`, `components/` y `utils/`
- **Peticiones HTTP**: Usar siempre `sendRequest` de `src/utils/functions.js`
- **Permisos**: Utilizar las funciones de `src/utils/auth.js` para controlar visibilidad
- **Notificaciones**: Usar `notifySuccess`, `notifyError` y `confirmAction` de `src/utils/notify.js`

### Estructura recomendada

```
src/
├── views/          # Vistas principales (Landing, Panel, Courses, etc.)
├── components/     # Componentes reutilizables (TopNav, GenericFrom, etc.)
├── utils/          # Utilidades (functions, auth, notify)
└── App.jsx         # Configuración de rutas
```

---

## Contribución

Al contribuir al proyecto:

1. Sigue la estructura de carpetas existente
2. Reutiliza componentes y utilidades cuando sea posible
3. Mantén consistencia en las notificaciones y mensajes de usuario
4. Respeta el sistema de permisos implementado
5. Documenta cambios significativos

---

## Licencia

Este proyecto forma parte del sistema LearnHub. Consulta la documentación del proyecto completo para más información sobre licencias y uso.

---

<div align="center">

**LearnHub Frontend** | Desarrollado con React + Vite

</div>
