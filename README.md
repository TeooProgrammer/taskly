# Taskly
Gestor personal de tareas bilingüe con React, Express y MySQL. Monorepo: [frontend](frontend/README.md) y [backend](backend/README.md). Cada usuario administra sus propias tareas y categorías. Incluye lista, Kanban por estado y calendario por vencimiento.

## Inicio local
Requisitos: Node.js 22, npm, MySQL 8 y una cuenta SMTP. Crear la base `taskly`, ejecutar `backend/schema.sql` dentro de ella y configurar los archivos `.env` de ambos proyectos a partir de `.env.example`. Ejecutar `npm install` y `npm run dev` en cada carpeta, en terminales separadas. Abrir http://localhost:5173. Registrar un usuario, verificar el correo, iniciar sesión y crear una categoría antes de crear tareas.

## Entrega y despliegue
Subir este directorio a GitHub sin archivos `.env`. Provisionar MySQL accesible desde el backend, ejecutar schema.sql y configurar las variables del backend con los datos reales. Crear un servicio Node en un proveedor compatible (por ejemplo Render), directorio raíz `backend`, build `npm install`, inicio `npm start`. Configurar SMTP compatible con el proveedor y TLS según corresponda. Crear un proyecto Vercel con raíz `frontend`, build `npm run build`, salida `dist`, y `VITE_API_URL` igual a la URL HTTPS del backend seguida de `/api`. Configurar `FRONTEND_URL` en el backend con el origen HTTPS del frontend sin barra final. Verificar `/health` y probar registro, activación y CRUD. Los proveedores y sus planes deben verificarse antes de contratar. No hay URLs públicas creadas todavía.

## Pruebas manuales
Importar backend/Taskly.postman_collection.json. Registrar, verificar mediante el token del correo, iniciar sesión, crear categoría y tarea, consultar, editar y eliminar tarea, luego categoría. Probar JWT ausente/expirado, correo sin verificar, datos inválidos, acceso cruzado con otro usuario y eliminación de categoría con tareas. Revisar las tres vistas, ambos idiomas y temas a 320, 768 y 2000 px. Estas pruebas requieren infraestructura configurada.
