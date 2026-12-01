# Taskly Web
React + Vite, CSS responsivo, iconos Lucide. Lista, Kanban, calendario, categorías, detalles y formularios CRUD, registro, activación, reenvío y login. Selector ES/EN y claro/oscuro persistente. JWT en sessionStorage, eliminado al cerrar sesión o recibir 401. Los mensajes de error provenientes de la API están en inglés.

Copiar `.env.example` a `.env`, configurar `VITE_API_URL`, ejecutar `npm install` y `npm run dev`. Compilar con `npm run build`. Para Vercel usar raíz frontend y salida dist; se incluye rewrite para la ruta de activación. Ver README raíz para despliegue y pruebas.

## Despliegue en produccion

Frontend alojado en Netlify:

https://tasklyutntif.netlify.app

Configuracion:
- Base directory: frontend
- Build command: npm run build
- Publish directory: dist
- VITE_API_URL=https://taskly-production-9b2fbbd6.up.railway.app/api

El archivo public/_redirects permite acceder directamente a la ruta de activacion de cuentas.
