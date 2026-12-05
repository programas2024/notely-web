# Notely — Sitio oficial

Sitio web estático de **Notely**, la app de notas privadas, historias, misiones diarias y comunidad.

## Enlaces públicos

- Sitio: https://programas2024.github.io/notely-web/
- App para Android: https://programas2024.github.io/notely-web/app.html
- Privacidad: https://programas2024.github.io/notely-web/privacidad.html
- Eliminar cuenta: https://programas2024.github.io/notely-web/eliminar-cuenta.html
- Soporte: https://programas2024.github.io/notely-web/soporte.html

## Páginas

| Archivo | Contenido |
| --- | --- |
| `index.html` | Inicio, características y acceso a las secciones |
| `como-funciona.html` | Guía visual de los módulos y capturas |
| `app.html` | Descarga oficial para Android, versión y verificación SHA-256 |
| `creador.html` | Información del desarrollador y contacto |
| `soporte.html` | Reportes de problemas, preguntas frecuentes y contacto |
| `privacidad.html` | Política de privacidad, moderación y derechos |
| `eliminar-cuenta.html` | Borrado directo verificado o solicitud por correo |
| `404.html` | Página de error personalizada |

## Eliminación de cuenta

`eliminar-cuenta.html` ofrece dos vías:

1. **Borrado directo:** el usuario introduce correo y contraseña, se verifica la identidad con Supabase Auth y se ejecuta la RPC `delete_my_account`. La página se bloquea, muestra las etapas “Comprobando datos…” y “Verificando tus datos…”, y exige deslizar un control para confirmar.
2. **Solicitud por correo:** se abre Gmail con el mensaje ya redactado (usuario, ID cifrado y motivo) para que el usuario solo pulse Enviar.

La página también explica cómo eliminar la cuenta desde la app.

## App para Android

`app.html` es el punto oficial de descarga:

- Muestra el icono, la versión y el tamaño del APK.
- **Android:** botón de descarga directa del APK firmado.
- **iOS:** aparece como **Próximamente**.
- Incluye los pasos de instalación y las huellas SHA-256 del archivo y de la firma.
- La versión, el tamaño, la fecha y el enlace se actualizan solos desde el último *release* de GitHub.

### Publicar una nueva versión

1. Compila el APK de release en el proyecto Flutter.
2. Crea el release en GitHub con el APK adjunto:

```bash
gh release create v1.0.1 "ruta/al/app-release.apk" \
  -R programas2024/notely-web \
  -t "Notely 1.0.1" \
  -n "Notas de la versión"
```

3. Actualiza la huella SHA-256 estática de `app.html` si cambió el archivo. La página toma el tamaño, la fecha y el enlace del release automáticamente.

## Estructura

```
.
├── index.html
├── como-funciona.html
├── app.html
├── creador.html
├── soporte.html
├── privacidad.html
├── eliminar-cuenta.html
├── 404.html
├── manifest.webmanifest
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── notely.css
│   └── notely.js
└── img/
```

No requiere compilación ni backend. Los formularios de correo usan enlaces de Gmail y el borrado directo usa la API pública de Supabase.

## Seguridad

- Todas las páginas incluyen **Content-Security-Policy** (solo recursos propios, Google Fonts y Supabase), **Referrer-Policy** y protección anti-clickjacking.
- El repositorio no contiene secretos: solo la **clave publicable** de Supabase, pensada para el cliente. La clave `service_role` nunca se publica.
- La eliminación de cuenta exige contraseña, verifica la identidad con Supabase Auth, mantiene el token solo en memoria y ejecuta `delete_my_account`, que borra únicamente la cuenta de quien la invoca (`auth.uid()`).
- GitHub Pages fuerza **HTTPS**, y el repositorio tiene **secret scanning** y **push protection** activos.
- Para reportar una vulnerabilidad, consulta [`SECURITY.md`](SECURITY.md).

## Publicación

El sitio se publica con **GitHub Pages** desde la rama `main` (carpeta raíz). Cada push a `main` actualiza el sitio automáticamente.

## Contacto

- Correo: joacoxx2340@gmail.com
- Desarrollador: Jhonnatan Ceron Amariles
