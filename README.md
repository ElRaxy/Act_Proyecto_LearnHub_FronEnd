# LearnHub – Frontend

<div align="center">

[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Frontend-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Router](https://img.shields.io/badge/React_Router-SPA-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Status](https://img.shields.io/badge/Estado-Act_Proyecto_LearnHub-blue?style=for-the-badge)](#)

</div>

Aplicación frontend de **LearnHub**, una plataforma para la gestión de **cursos, usuarios y matrículas** en entornos educativos.

---

## Índice

1. [Descripción general](#descripción-general)
2. [Stack tecnológico](#stack-tecnológico)
3. [Arquitectura y estructura](#arquitectura-y-estructura)
4. [Entorno y configuración (.env)](#entorno-y-configuración-env)
5. [Puesta en marcha](#puesta-en-marcha)
6. [Scripts disponibles](#scripts-disponibles)
7. [Flujo funcional](#flujo-funcional)
8. [Roles y permisos](#roles-y-permisos)
9. [Despliegue](#despliegue)
10. [Guía para desarrollo](#guía-para-desarrollo)

---

## Descripción general

LearnHub es una **SPA (Single Page Application)** construida con React + Vite que se conecta a un backend REST para:

- Autenticar usuarios.
- Gestionar cursos (alta, baja, modificación, consulta).
- Gestionar usuarios y sus perfiles.
- Gestionar matrículas (relación curso–alumno).

### Módulos principales

| Módulo        | Funcionalidades principales                                               |
|--------------|---------------------------------------------------------------------------|
| Autenticación | Login, registro y cierre de sesión con token almacenado en `localStorage` |
| Cursos        | Listado, detalle, creación, edición y borrado (según rol)               |
| Usuarios      | Listado, detalle y edición del perfil (solo administradores y profesores)|
| Matrículas    | Listado, detalle, creación, edición y borrado (según rol)               |

---

## Stack tecnológico

| Capa              | Tecnología / Librería                    |
|-------------------|------------------------------------------|
| Framework         | React 19                                 |
| Dev server / Build| Vite                                     |
| Ruteo             | React Router                             |
| Notificaciones    | SweetAlert2 (envolturas en `utils/notify`) |
| Estilos           | CSS personalizado                        |

### Utilidades clave

```text
src/utils/
├── functions.js    # sendRequest: capa común para peticiones HTTP a la API
├── auth.js         # Gestión de roles y permisos (ADMINISTRADOR, PROFESOR, ALUMNO, GUESS)
└── notify.js       # notifySuccess / notifyError / confirmAction (SweetAlert2)
```

---

## Arquitectura y estructura

### Rutas principales (SPA)

| Ruta                  | Componente           | Descripción                                 |
|-----------------------|---------------------|---------------------------------------------|
| `/`                   | `Landing`           | Página pública de bienvenida                |
| `/login`              | `Login`             | Formulario de acceso                        |
| `/register`           | `Register`          | Registro de nuevos usuarios                 |
| `/panel`              | `Panel`             | Dashboard principal tras autenticación      |
| `/courses`            | `IndexCourses`      | Listado de cursos                           |
| `/courses/:id`        | `ShowCourses`       | Detalle / edición de curso                  |
| `/courses/new`        | `NewCourses`        | Creación de curso                           |
| `/usuarios`           | `IndexUsuarios`     | Listado de usuarios                         |
| `/usuarios/:id`       | `ShowUsuarios`      | Detalle / edición de usuario                |
| `/enrollments`        | `IndexEnrollments`  | Listado de matrículas                       |
| `/enrollments/:id`    | `ShowEnrollment`    | Detalle / edición de matrícula              |
| `/enrollments/new`    | `NewEnrollment`     | Creación de matrícula                       |

### Componentes destacados

- `TopNav`: barra superior con logo, navegación y control de sesión.
- `GenericFrom`: formulario genérico reutilizable para CRUD.
- `ThemeToggle`: selector de tema claro/oscuro.

### Vista rápida de carpetas

```text
src/
├── views/          # Vistas principales (Landing, Panel, Courses, Usuarios, Enrollments)
├── components/     # Componentes reutilizables (TopNav, GenericFrom, ThemeToggle, ...)
├── utils/          # Utilidades (functions, auth, notify)
└── App.jsx         # Configuración de rutas de React Router
```

---

## Entorno y configuración (.env)

El frontend está preparado para trabajar **tanto con un backend local como con el backend desplegado en Vercel**, conmutando fácilmente desde el `.env`.

### Archivo `.env.example`

```bash
VITE_BACKEND_TARGET=cloud # local | cloud
VITE_BASE_URL_BACKEND_LOCAL=http://localhost:3010/api/v2
VITE_BASE_URL_BACKEND_CLOUD=https://learn-hub-api.vercel.app/api/v2
```

### Backend en la nube (Vercel)

**La API de demostración ya no funciona** (da error 500 desde, al menos, diciembre de 2026). Para usar la aplicación hace falta un backend propio con la misma API. Estaba en:

```text
https://learn-hub-api.vercel.app/api/v2
```

### Cambiar entre backend local y cloud

- **Usar backend en la nube (Vercel)**  
  ```bash
  VITE_BACKEND_TARGET=cloud
  ```

- **Usar backend local**  
  ```bash
  VITE_BACKEND_TARGET=local
  ```

> Recomendado: partir siempre del archivo `.env.example` y copiarlo a `.env`.

```bash
cp .env.example .env
```

---

## Puesta en marcha

### 1. Clonar el repositorio

```bash
git clone https://github.com/ElRaxy/Act_Proyecto_LearnHub_FronEnd.git
cd Act_Proyecto_LearnHub_FronEnd
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar entorno (`.env`)

```bash
cp .env.example .env
```

- Para trabajar contra el backend en Vercel (por defecto):
  ```bash
  VITE_BACKEND_TARGET=cloud
  ```
- Para trabajar con backend local:
  ```bash
  VITE_BACKEND_TARGET=local
  ```

### 4. Levantar el entorno de desarrollo

```bash
npm run dev
```

La aplicación quedará disponible en:

```text
http://localhost:5173/
```

---

## Scripts disponibles

| Comando         | Descripción                                                       |
|-----------------|-------------------------------------------------------------------|
| `npm run dev`   | Inicia el servidor de desarrollo con HMR                         |
| `npm run build` | Genera el build de producción en la carpeta `dist/`              |
| `npm run preview` | Sirve localmente el build de producción para pruebas finales  |

---

## Flujo funcional

1. El usuario accede a la **Landing** (`/`) y desde ahí puede ir a Login o Registro.
2. Tras autenticarse, se guarda el **token** y el **rol** en `localStorage` y se redirige al `/panel`.
3. Desde el panel, el usuario navega a **Cursos**, **Usuarios** o **Matrículas** según sus permisos.
4. Cada módulo permite:
   - Ver listados.
   - Ver detalles.
   - Crear, editar o borrar (solo si el rol lo permite).
5. Antes de borrar, se muestra una **confirmación con SweetAlert2**.
6. Si la operación es correcta, se muestra un **mensaje de éxito** y se refresca el listado.
7. El usuario puede cerrar sesión desde `TopNav`, limpiando la sesión y volviendo a `/login`.

---

## Roles y permisos

### Perfiles

- `ADMINISTRADOR`
- `PROFESOR`
- `ALUMNO`
- `GUESS` (invitado no autenticado)

### Matriz de permisos (resumen)

| Acción                     | ADMINISTRADOR | PROFESOR | ALUMNO | GUESS |
|----------------------------|---------------|----------|--------|-------|
| Ver cursos                 | Sí            | Sí       | Sí     | No    |
| Crear/editar cursos        | Sí            | Sí       | No     | No    |
| Borrar cursos              | Sí            | No       | No     | No    |
| Ver usuarios               | Sí            | Sí       | Sí     | No    |
| Editar usuarios            | Sí            | Sí*      | No     | No    |
| Borrar usuarios            | Sí            | No       | No     | No    |
| Ver matrículas             | Sí            | Sí       | Sí     | No    |
| Crear/editar matrículas    | Sí            | Sí       | No     | No    |
| Borrar matrículas          | Sí            | No       | No     | No    |

\* El profesor puede editar datos de usuario pero **no** cambiar roles a administrador.

La lógica se implementa en `src/utils/auth.js` y se reutiliza en todas las vistas para mostrar/ocultar botones y secciones.

---

## Despliegue

### 1. Generar build de producción

```bash
npm run build
```

Se generará la carpeta:

```text
dist/
```

### 2. Hosting estático recomendado

Puedes desplegar la carpeta `dist/` en:

- Netlify
- Vercel
- GitHub Pages
- Servidor propio (Nginx, Apache, etc.)

### 3. Variables de entorno en producción

En el proveedor de hosting, configura al menos:

```bash
VITE_BACKEND_TARGET=cloud
VITE_BASE_URL_BACKEND_CLOUD=https://<tu-backend>/api/v2
```

Opcionalmente, si necesitas usar un backend local en algún entorno:

```bash
VITE_BASE_URL_BACKEND_LOCAL=http://localhost:3010/api/v2
```

---

## Guía para desarrollo

### Convenciones

- Mantener la separación en:
  - `views/` para vistas de alto nivel.
  - `components/` para componentes reutilizables.
  - `utils/` para lógica compartida (API, auth, notificaciones).
- Usar siempre:
  - `sendRequest` para las llamadas a la API.
  - Funciones de `auth` para los checks de permisos.
  - `notifySuccess`, `notifyError` y `confirmAction` para feedback al usuario.

### Ejemplo de flujo de borrado

1. El usuario pulsa en **Borrar**.
2. Se llama a `confirmAction` para mostrar un SweetAlert2 de confirmación.
3. Si el usuario confirma, se lanza `sendRequest('DELETE', ...)`.
4. Si la API responde con éxito, se muestra `notifySuccess('... eliminado correctamente')` y se refresca el listado.
5. Si la API devuelve error, se muestra `notifyError` con el mensaje correspondiente.

---

## Notas finales

Este README está pensado para que cualquier persona que llegue al repositorio pueda:

- Entender **qué es LearnHub**.
- Ver rápidamente **qué tecnologías usa**.
- Saber **cómo levantarlo en local**.
- Saber **cómo conectarlo al backend (local o Vercel)**.
- Tener una visión clara de **roles, permisos y flujo funcional** del frontend.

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
| Framework | React 19 |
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

- **Node.js** 20.19 o superior, o 22.12 o superior (lo pide Vite 7)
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

El backend de demostración estuvo en **Vercel** y ya no funciona: hace falta uno propio con la misma API. Estaba en:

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
git clone https://github.com/ElRaxy/Act_Proyecto_LearnHub_FronEnd.git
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
   - `VITE_BACKEND_TARGET=cloud` (para usar un backend desplegado)
   - `VITE_BASE_URL_BACKEND_CLOUD=https://<tu-backend>/api/v2`
   - `VITE_BASE_URL_BACKEND_LOCAL=http://localhost:3010/api/v2` (opcional, solo si necesitas local)
2. **CORS**: Tu backend tiene que permitir peticiones desde el frontend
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

Este proyecto forma parte del sistema LearnHub. No tiene licencia publicada.

---

<div align="center">

**LearnHub Frontend** | Desarrollado con React + Vite

</div>
