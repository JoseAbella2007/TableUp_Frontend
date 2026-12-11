TableUp - Frontend

Frontend del sistema de gestión de reservas de mesas para restaurantes TableUp.

Estructura del proyecto

El proyecto está desarrollado con React y Vite, utilizando una estructura modular para facilitar el mantenimiento y la organización del código.

Organización de carpetas

components/: componentes reutilizables de la interfaz.

pages/: páginas principales de la aplicación.

services/: servicios encargados de comunicarse con el backend.

context/: contextos globales para compartir estados entre componentes.

routes/: configuración de las rutas de navegación.

Tecnologías utilizadas

React

Vite

React Router DOM

Tailwind CSS

SweetAlert2

Instalación y ejecución

Instalar las dependencias:

pnpm install

Iniciar el servidor de desarrollo:

pnpm run dev

Variables de entorno

Crear un archivo .env tomando como referencia .env.example y configurar las variables necesarias.

Backend

El frontend se comunica con el backend de TableUp para gestionar usuarios, mesas y reservas.

Formulario de contacto

Decisión del equipo: los mensajes del formulario de la página Contacto se guardan en el backend.

El front los envía con POST /api/contacto (servicio src/assets/service/contactoService.js) y el back los guarda en la colección "mensajes" de MongoDB. El administrador puede verlos con GET /api/contacto.

El formulario valida lo mismo en el front y en el back: nombre de 2 a 50 caracteres, correo con formato válido y mensaje de 10 a 500 caracteres.
