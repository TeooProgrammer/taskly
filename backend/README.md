# Taskly API
Node.js, Express, MySQL. `routes` valida y enruta; `controllers` maneja HTTP; `services` aplica reglas; `repositories` ejecuta SQL parametrizado. Middleware CORS, JWT, Zod, rate limit y errores centralizados.

## Instalación
Crear base MySQL, ejecutar schema.sql, copiar `.env.example` a `.env`, completar credenciales SMTP y BD, generar secreto con `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. `npm install`, `npm run dev`. En producción `npm start`. Usar HTTPS y configurar el origen exacto del frontend. Si el proveedor exige CA propia para MySQL, adaptar configuración TLS con su certificado; no desactivar verificación.

## Endpoints
Base `/api`. JSON. Bearer JWT obligatorio en todas las rutas de entidades. JWT vence en 2 horas; token de activación aleatorio, almacenado como hash, vence en 24 horas y es de un solo uso. Contraseña bcrypt con costo 12. Si falla SMTP tras registrar, usar resend. Las categorías con tareas no se pueden eliminar hasta reasignarlas o eliminarlas.

| Método | Ruta | Cuerpo / respuesta |
|---|---|---|
| GET | /health (sin /api) | Estado de conexión |
| POST | /auth/register | name, email, password; 201 |
| POST | /auth/verify | token; 200 |
| POST | /auth/resend | email; 200 |
| POST | /auth/login | email, password; token y user |
| GET | /tasks, /categories | Listado propio |
| GET | /tasks/:id, /categories/:id | Detalle propio |
| POST | /tasks, /categories | Crear; 201 |
| PUT | /tasks/:id, /categories/:id | Reemplazar campos editables; 200 |
| DELETE | /tasks/:id, /categories/:id | Eliminar; 204 |

Categoría: `{ "name":"Estudio", "color":"#22c55e" }`.
Tarea: `{ "title":"Estudiar", "description":"React", "category_id":1, "status":"pending", "priority":"medium", "due_date":"2026-12-15" }`. Estados pending/progress/done; prioridades low/medium/high; fecha admite null. Contraseña mínimo 8 caracteres y máximo 72 bytes. Errores JSON con message: 400, 401, 403, 404, 409, 429, 500. Importar la colección Postman incluida. Ver README raíz para despliegue y pruebas.
