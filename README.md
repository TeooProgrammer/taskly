# Taskly | Trabajo Integrador Final UTN

## Información académica

- **Autor:** Mateo Lavecchia
- **Institución:** Universidad Tecnológica Nacional (UTN)
- **Curso:** Backend Developer
- **Turno:** Mañana
- **Proyecto:** Trabajo Integrador Final (TIF)
- **Año:** 2026

## Contexto del proyecto

Taskly es una aplicación web Full Stack desarrollada como Trabajo Integrador Final del curso Backend Developer de la Universidad Tecnológica Nacional (UTN).

El proyecto tiene como objetivo integrar los conocimientos adquiridos durante el curso mediante el desarrollo de una API REST funcional, incorporando persistencia de datos, autenticación de usuarios, validación de información, arquitectura por capas y despliegue en producción.

Como complemento al backend, se desarrolló una interfaz web con React que permite gestionar tareas y categorías personales mediante una experiencia intuitiva, bilingüe y adaptable a diferentes dispositivos.

## Enlaces de entrega

- **Repositorio GitHub:** https://github.com/TeooProgrammer/taskly
- **Frontend:** https://tasklyutntif.netlify.app
- **Backend:** https://taskly-production-9b2fbbd6.up.railway.app
- **API REST:** https://taskly-production-9b2fbbd6.up.railway.app/api
- **Health check:** https://taskly-production-9b2fbbd6.up.railway.app/health

## Tecnologías utilizadas

| Componente | Tecnología |
|---|---|
| Frontend | React, Vite, CSS, Lucide |
| Backend | Node.js, Express |
| Base de datos | MySQL |
| Autenticación | JWT, bcrypt |
| Validación | Zod |
| Correo electrónico | Nodemailer, Gmail API, OAuth 2.0 |
| Hosting frontend | Netlify |
| Hosting backend y base de datos | Railway |
| Control de versiones | Git y GitHub |
| Pruebas de API | Postman |

## Funcionalidades

- Registro de usuarios.
- Verificación de cuentas mediante correo electrónico.
- Reenvío de correo de activación.
- Inicio y cierre de sesión.
- Autenticación mediante JWT.
- CRUD completo de tareas y categorías.
- Gestión de estados, prioridades y vencimientos.
- Vista de lista.
- Tablero Kanban.
- Calendario de tareas.
- Modo claro y oscuro.
- Idiomas español e inglés.
- Interfaz responsive.
- Persistencia de datos en MySQL.

## Arquitectura

El proyecto utiliza un monorepo con frontend y backend independientes.

El backend implementa una arquitectura por capas:

- Routes: definición de endpoints.
- Controllers: gestión de solicitudes y respuestas HTTP.
- Services: lógica de negocio.
- Repositories: acceso a la base de datos.
- Middlewares: autenticación y gestión de errores.

La base de datos contiene tres tablas relacionadas: users, categories y tasks. Cada usuario administra sus propias tareas y categorías.

## Instalación local

Requisitos: Node.js 22 o superior, npm, MySQL 8 y credenciales de Gmail API.

1. Clonar el repositorio.
2. Crear una base de datos MySQL llamada taskly.
3. Ejecutar backend/schema.sql.
4. Crear los archivos .env a partir de los respectivos .env.example.
5. Configurar las credenciales de MySQL, JWT y Gmail API.
6. Ejecutar npm install y npm run dev dentro de backend.
7. Ejecutar npm install y npm run dev dentro de frontend, en otra terminal.
8. Abrir http://localhost:5173.

## Despliegue en producción

El backend y la base de datos MySQL se encuentran alojados en Railway.

El frontend se encuentra alojado en Netlify, utilizando npm run build y el directorio dist.

El envío de correos electrónicos utiliza Gmail API mediante HTTPS y OAuth 2.0, junto con Nodemailer para construir los mensajes.

Las credenciales se administran mediante variables de entorno y no se incluyen en el repositorio.

## Pruebas con Postman

Importar el archivo backend/Taskly.postman_collection.json.

Configurar la variable base con:

https://taskly-production-9b2fbbd6.up.railway.app/api

La colección incluye los endpoints de registro, verificación, reenvío de activación, inicio de sesión y operaciones CRUD de tareas y categorías.

## Pruebas manuales

- Registro, activación e inicio de sesión.
- Creación, consulta, edición y eliminación de tareas y categorías.
- Persistencia de datos.
- Navegación entre lista, Kanban y calendario.
- Cambio de idioma y tema.
- Validación de datos.
- Autenticación mediante JWT.
- Comprobación responsive entre 320 y 2000 px.

## Documentación adicional

- [Documentación del backend](backend/README.md)
- [Documentación del frontend](frontend/README.md)
- [Esquema de base de datos](backend/schema.sql)
- [Colección Postman](backend/Taskly.postman_collection.json)
- [Política de privacidad](https://tasklyutntif.netlify.app/privacy.html)
- [Condiciones del servicio](https://tasklyutntif.netlify.app/terms.html)

## Autor

**Mateo Lavecchia**

Trabajo Integrador Final - Backend Developer.

Universidad Tecnológica Nacional (UTN) - 2026.
