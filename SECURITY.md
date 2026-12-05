# Seguridad

## Cómo reportar una vulnerabilidad

Si encuentras un problema de seguridad en el sitio o en la API de Notely, escríbenos a:

**joacoxx2340@gmail.com** — asunto: `Seguridad Notely`

Incluye, si puedes:

- Descripción del problema y su impacto.
- Pasos para reproducirlo.
- Navegador, dispositivo y fecha.
- Capturas o registros (sin contraseñas ni datos de otras personas).

Por favor, **no publiques la vulnerabilidad en un issue público** antes de que podamos revisarla. Respondemos en un máximo de 7 días hábiles.

## Alcance

- Sitio web: https://programas2024.github.io/notely-web/
- API pública de Supabase usada por el sitio (autenticación y eliminación de cuenta).

## Lo que ya está implementado

- **HTTPS obligatorio** en GitHub Pages.
- **Content-Security-Policy** en todas las páginas: solo scripts, estilos, fuentes e imágenes del propio sitio y de Google Fonts; conexiones únicamente a Supabase.
- **Referrer-Policy** `strict-origin-when-cross-origin`.
- **Protección anti-clickjacking** (el sitio no se deja incrustar en marcos de terceros).
- **Sin secretos en el repositorio**: solo se usa la clave publicable de Supabase (`sb_publishable_...`), diseñada para el cliente. La clave `service_role` nunca se incluye.
- **Row Level Security (RLS)** activo en las tablas de Supabase y funciones `security definer` con `search_path` fijo.
- **Eliminación de cuenta** protegida por contraseña, token de sesión en memoria (nunca en `localStorage`) y RPC que solo borra la cuenta de quien la invoca (`auth.uid()`).
- **Mensajes de error genéricos** para no revelar si un correo existe.
- **Sin registro de contraseñas**: la contraseña se envía solo a Supabase por HTTPS y se borra del formulario al terminar.
