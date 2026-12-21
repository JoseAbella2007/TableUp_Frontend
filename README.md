# 🍽️ TableUp - Frontend

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7.18-CA4245?logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1.22-5A29E4?logo=axios&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-15-black?logo=framer&logoColor=white)
![SweetAlert2](https://img.shields.io/badge/SweetAlert2-11-7066E0)
![License](https://img.shields.io/badge/Estado-Proyecto_académico-blue)

Aplicación frontend de **TableUp**, un sistema web de reservas para el restaurante **Ónix**. Permite a los usuarios consultar disponibilidad, reservar mesas, gestionar sus reservas y realizar el pago de señas. También cuenta con un panel de administración para gestionar usuarios, reservas, mesas y reseñas.

🌐 **Demo:** https://table-up-frontend.vercel.app

🔗 **Backend:** https://tableup-backend.onrender.com

📦 **Repositorio:** https://github.com/JoseAbella2007/TableUp_Frontend

---

## 📋 Índice

- [Descripción](#-descripción)
- [Tecnologías](#-tecnologías-utilizadas)
- [Funcionalidades](#-funcionalidades)
- [Instalación](#-instalación)
- [Variables de entorno](#-variables-de-entorno)
- [Scripts disponibles](#-scripts-disponibles)
- [Rutas principales](#-rutas-principales)
- [Integración con el backend](#-integración-con-el-backend)
- [Despliegue](#-despliegue)
- [Equipo](#-equipo)

---

## 📝 Descripción

TableUp es una aplicación web desarrollada para digitalizar y facilitar la gestión de reservas del restaurante Ónix.

El frontend ofrece una interfaz intuitiva y adaptable a distintos dispositivos, permitiendo a los clientes realizar reservas y consultar su información. Además, proporciona herramientas de administración para gestionar los distintos recursos del restaurante.

El proyecto se comunica con una API REST desarrollada con Node.js y Express, que administra la lógica del sistema y la persistencia de los datos.

---

### Página de inicio
![Página de inicio](./screenshots/Inicio.jpeg)

### Reservas
![Página de reservas](./screenshots/Reservas.png)

### Panel de administración
![Panel de Gestion de reservas](./screenshots/gestion_de_reservas.jpeg)

## 🛠️ Tecnologías utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| React | 19.3.1 | Construcción de interfaces |
| Vite | 8.4 | Entorno de desarrollo y compilación |
| Tailwind CSS | 4.3 | Estilos y diseño responsive |
| React Router DOM | 7.18 | Navegación y rutas |
| Axios | 1.22 | Comunicación con la API |
| Framer Motion | 15 | Animaciones y transiciones |
| Lucide React | 1.89 | Iconografía |
| Font Awesome | 7.3 | Iconografía adicional |
| React Day Picker | 10 | Selección de fechas |
| date-fns | 4 | Manipulación de fechas |
| SweetAlert2 | 11 | Alertas y confirmaciones |
| ESLint | 10 | Análisis estático del código |

---

## ✨ Funcionalidades

### 👤 Usuarios

- Registro e inicio de sesión.
- Autenticación mediante JWT.
- Gestión de sesión.
- Acceso a rutas privadas según el rol.
- Consulta de perfil.
- Recuperación y restablecimiento de contraseña.
- Visualización de reservas personales.
- Cancelación de reservas propias.

### 📅 Reservas

- Consulta de disponibilidad según fecha y cantidad de comensales.
- Selección de fecha y horario.
- Visualización de disponibilidad de mesas.
- Confirmación de reservas.
- Consulta del estado de las reservas.
- Cancelación de reservas.
- Cálculo y visualización de la seña correspondiente.

### 💳 Pagos

- Integración con Mercado Pago.
- Generación del proceso de pago de la seña.
- Consulta del estado del pago.
- Actualización del estado de la reserva según el resultado del pago.

### ⭐ Reseñas

- Publicación de reseñas asociadas a reservas cumplidas.
- Visualización de reseñas.
- Calificación mediante estrellas.
- Consulta del resumen de valoraciones.

### 🛡️ Administración

- Panel de administración.
- Listado y gestión de usuarios.
- Edición de información de usuarios.
- Activación y suspensión de cuentas.
- Eliminación de usuarios.
- Listado y gestión de reservas.
- Edición y eliminación de reservas.
- Administración de mesas.
- Gestión de reseñas y su visibilidad.
- Consulta de estadísticas y resumen de valoraciones.

🛡️ Usuario administrador

Para probar las funcionalidades del panel de administración, es necesario crear un usuario administrador.

El backend incluye un comando para generar este usuario:

pnpm seed:admin

Antes de ejecutarlo, asegurarse de haber configurado las variables de entorno necesarias en el archivo .env, especialmente MONGO_URI y ADMIN_PASSWORD.

Una vez creado, se puede iniciar sesión desde el frontend utilizando el correo y la contraseña configurados para el administrador.

El usuario administrador cuenta con permisos para acceder al panel de administración y gestionar usuarios, reservas, mesas y reseñas.

Importante: Las credenciales del administrador se configuran en el backend y no deben publicarse en el repositorio.

### 🏠 Secciones institucionales

- Página de inicio.
- Quiénes somos.
- Galería.
- Contacto.
- Formulario de contacto.

### 📱 Diseño y experiencia de usuario

- Diseño responsive.
- Interfaz adaptada a dispositivos móviles y escritorio.
- Animaciones y transiciones.
- Alertas y mensajes de confirmación.
- Validaciones en formularios.
- Navegación mediante rutas protegidas.

---

## 🚀 Instalación

### Requisitos previos

- Node.js compatible con Vite 8.
- pnpm.
- Acceso al backend de TableUp.

### 1. Clonar el repositorio

```bash
git clone https://github.com/JoseAbella2007/TableUp_Frontend.git
```

### 2. Ingresar al proyecto

```bash
cd TableUp_Frontend
```

### 3. Instalar dependencias

```bash
pnpm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:3000/api
```

### 5. Ejecutar el proyecto

```bash
pnpm dev
```

La aplicación estará disponible en:

```text
http://localhost:5173
```

---

## 🔐 Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL base de la API backend |

Ejemplo para desarrollo local:

```env
VITE_API_URL=http://localhost:3000/api
```

Ejemplo para producción:

```env
VITE_API_URL=https://tableup-backend.onrender.com/api
```

**Importante:** Las variables que comienzan con `VITE_` son accesibles desde el código del frontend. No deben contener contraseñas, tokens privados ni credenciales sensibles.

---

## 📜 Scripts disponibles

| Comando | Descripción |
|---|---|
| `pnpm dev` | Inicia el servidor de desarrollo. |
| `pnpm build` | Genera la versión de producción. |
| `pnpm preview` | Previsualiza la compilación de producción. |
| `pnpm lint` | Ejecuta ESLint para analizar el código. |

---

## 🧭 Rutas principales

| Ruta | Descripción | Acceso |
|---|---|---|
| `/` | Página de inicio | Público |
| `/login` | Inicio de sesión | Público |
| `/registro` | Registro de usuarios | Público |
| `/admin` | Panel principal de administración | Administrador |
| `/admin/usuarios` | Gestión de usuarios | Administrador |
| `/admin/reservas` | Gestión de reservas | Administrador |
| `/admin/mesas` | Gestión de mesas | Administrador |
| `/admin/resenas` | Gestión de reseñas | Administrador |

La aplicación también dispone de páginas y secciones para reservas, perfil de usuario e información institucional.

---

## 🔌 Integración con el backend

El frontend se comunica con el backend mediante solicitudes HTTP utilizando Axios.

La autenticación se realiza mediante tokens JWT. Las solicitudes a rutas protegidas incluyen el token correspondiente en el encabezado:

```http
Authorization: Bearer TOKEN
```

El sistema utiliza rutas privadas para restringir el acceso según el estado de autenticación y el rol del usuario.

**Repositorio backend:** https://github.com/JoseAbella2007/TableUp

---

## ☁️ Despliegue

El frontend está desplegado en **Vercel**.

- **Aplicación:** https://table-up-frontend.vercel.app
- **Backend:** https://tableup-backend.onrender.com
- [![Trello](https://img.shields.io/badge/Trello-Tablero-0052CC?logo=trello&logoColor=white)](https://trello.com/b/BJ9f704B/tableup)

Para generar una compilación de producción:

```bash
pnpm build
```

Vite genera los archivos optimizados dentro de la carpeta `dist`, que es la carpeta utilizada para el despliegue.

---

## 👥 Equipo de desarrollo

José Abella: ![Líder técnico](https://img.shields.io/badge/L%C3%ADder_T%C3%A9cnico-blue?style=for-the-badge)

María del Pilar Molina: ![Scrum Master](https://img.shields.io/badge/Scrum_Master-blueviolet?style=for-the-badge)

Nicolás Brizuela: ![Desarrollador](https://img.shields.io/badge/Desarrollador-green?style=for-the-badge)

---

## 🎓 Proyecto académico

TableUp fue desarrollado como proyecto final, aplicando conocimientos de desarrollo frontend, integración con APIs REST, autenticación, gestión de estados, diseño responsive y trabajo colaborativo con Git y GitHub.

**TableUp — Simplificando las reservas de Ónix.** 🍽️
