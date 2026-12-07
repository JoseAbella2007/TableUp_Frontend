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