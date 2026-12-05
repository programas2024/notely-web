/* ==========================================================================
   Notely — lógica compartida del sitio oficial
   ========================================================================== */

const SUPPORT_EMAIL = 'joacoxx2340@gmail.com';

/* Supabase: solo URL y clave publicable (pública), nunca service_role.
   Se usan para verificar la identidad y ejecutar delete_my_account. */
const SUPABASE_URL = 'https://lhujwrpjdhoytlucokja.supabase.co';
const SUPABASE_KEY = 'sb_publishable_rGbAp3YBcb33d8Kt3W__pg_uYrb0sxj';

/* Set de iconos SVG (trazo de línea, 24×24). Se insertan en los
   elementos con data-icon para no repetir el markup en cada página. */
const ICONS = {
  play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4V8Z"/>',
  phone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
  'hard-drive': '<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01"/><path d="M10 16h.01"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="14" rx="1.5"/><rect width="7" height="7" x="3" y="14" rx="1.5"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
  'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  'zoom-in': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/>',
  'zoom-out': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  type: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  guide: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  'trending-up': '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
  sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
  crown: '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.735H5.81a1 1 0 0 1-.957-.735L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
  note: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'
};

function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach(slot => {
    const name = slot.getAttribute('data-icon');
    if (!ICONS[name] || slot.querySelector('svg')) return;
    slot.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
  });
}

/* --------------------------------------------------------------------------
   Tooltips claros y bilingües para los botones
   -------------------------------------------------------------------------- */
function setTip(el, es, en) {
  if (!el) return;
  el.setAttribute('data-tooltip', es);
  el.setAttribute('data-tooltip-es', es);
  if (en) el.setAttribute('data-tooltip-en', en);
}

function syncTooltips() {
  document.querySelectorAll('[data-tooltip]').forEach(el => {
    if (!el.hasAttribute('data-tooltip-es')) {
      el.setAttribute('data-tooltip-es', el.getAttribute('data-tooltip'));
    }
    const es = el.getAttribute('data-tooltip-es');
    const en = el.getAttribute('data-tooltip-en');
    el.setAttribute('data-tooltip', currentLang === 'en' && en ? en : es);
  });
}

function applyTooltips() {
  const page = document.body.dataset.page || '';
  const helpText = page === 'eliminar-cuenta'
    ? ['Cómo eliminar tu cuenta paso a paso', 'How to delete your account step by step']
    : page === 'soporte'
      ? ['Cómo reportar un problema paso a paso', 'How to report a problem step by step']
      : page === 'privacidad'
        ? ['Qué cubre la página de privacidad', 'What the privacy page covers']
        : page === 'app'
          ? ['Cómo descargar e instalar la app', 'How to download and install the app']
          : ['Ayuda para usar esta página', 'Help using this page'];

  setTip(document.getElementById('hamburgerBtn'), 'Abrir el menú de navegación', 'Open the navigation menu');
  setTip(document.getElementById('btn-es'), 'Cambiar el sitio a español', 'Switch the site to Spanish');
  setTip(document.getElementById('btn-en'), 'Cambiar el sitio a inglés', 'Switch the site to English');

  document.querySelectorAll('.font-btn').forEach(btn => {
    const action = btn.getAttribute('onclick') || '';
    if (action.includes('-0.1')) setTip(btn, 'Reducir el tamaño del texto', 'Decrease text size');
    else if (action.includes('resetFontSize')) setTip(btn, 'Tamaño de texto normal', 'Normal text size');
    else if (action.includes('0.1')) setTip(btn, 'Aumentar el tamaño del texto', 'Increase text size');
  });

  document.querySelectorAll('.drawer-close').forEach(el => {
    el.classList.add('tooltip-bottom');
    setTip(el, 'Cerrar el menú', 'Close the menu');
  });
  setTip(document.querySelector('.drawer-video-btn'), 'Ver los 7 tutoriales en video', 'Watch the 7 video tutorials');
  setTip(document.querySelector('.drawer-help-btn'), helpText[0], helpText[1]);

  setTip(document.querySelector('.btn-video-hero'), 'Ver los tutoriales en video', 'Watch the video tutorials');
  setTip(document.querySelector('.btn-hero-secondary'), 'Ver todos los módulos con capturas', 'See all modules with screenshots');
  setTip(document.querySelector('.floating-help'), helpText[0], helpText[1]);

  document.querySelectorAll('.lightbox-close').forEach(el => {
    el.classList.add('tooltip-bottom');
    const action = el.getAttribute('onclick') || '';
    if (action.includes('closePageInfoModal')) setTip(el, 'Cerrar la ayuda', 'Close help');
    else if (action.includes('closeVideoModal')) setTip(el, 'Cerrar el reproductor', 'Close the video player');
    else setTip(el, 'Cerrar la imagen ampliada', 'Close the enlarged image');
  });

  document.querySelectorAll('.zoom-btn').forEach(el => {
    const action = el.getAttribute('onclick') || '';
    const key = el.getAttribute('data-i18n');
    if (action.includes('adjustZoom(-0.5)')) setTip(el, 'Reducir el zoom de la imagen', 'Zoom out');
    else if (action.includes('adjustZoom(0.5)')) setTip(el, 'Aumentar el zoom de la imagen', 'Zoom in');
    else if (action.includes('resetZoom')) setTip(el, 'Restablecer el zoom al 100%', 'Reset zoom to 100%');
    else if (key === 'modal_page_ok') setTip(el, 'Cerrar esta ayuda', 'Close this help');
  });

  setTip(document.getElementById('prevVideoBtn'), 'Ver el tutorial anterior', 'Watch the previous tutorial');
  setTip(document.getElementById('nextVideoBtn'), 'Ver el tutorial siguiente', 'Watch the next tutorial');

  const chaptersEs = ['Registrarse', 'Iniciar sesión', 'Contraseña', 'Escribir nota', 'Ver publicaciones', 'Perfil', 'Ranking'];
  const chaptersEn = ['Sign up', 'Log in', 'Password', 'Write a note', 'View posts', 'Profile', 'Ranking'];
  document.querySelectorAll('#videoChaptersBar .chapter-btn').forEach((btn, i) => {
    setTip(btn, `Ver el tutorial: ${chaptersEs[i] || ''}`, `Watch tutorial: ${chaptersEn[i] || ''}`);
  });

  setTip(document.querySelector('.cta-section a[href="como-funciona.html"]'), 'Ver la guía de todos los módulos', 'View the guide for all modules');
  setTip(document.querySelector('.cta-section a[href="privacidad.html"]'), 'Leer la política de privacidad', 'Read the privacy policy');
  setTip(document.querySelector('a[data-i18n="modal_page_contact"]'), 'Abrir la página de Soporte', 'Open the Support page');

  document.querySelectorAll('a.btn-primary[href*="mail.google.com"]').forEach(el => {
    if (el.getAttribute('data-i18n') === 'modal_page_contact') return;
    setTip(el, 'Abrir Gmail con el mensaje ya redactado', 'Open Gmail with the message already written');
  });
  document.querySelectorAll('a.btn-outline[href="privacidad.html"]').forEach(el => {
    if (el.getAttribute('data-i18n') === 'cta_privacy') return;
    setTip(el, 'Leer la política de privacidad', 'Read the privacy policy');
  });

  setTip(document.getElementById('directDeleteBtn'), 'Verificar mi cuenta y continuar', 'Verify my account and continue');
  setTip(document.querySelector('#deleteForm .btn-danger'), 'Abrir el correo con tu solicitud de eliminación', 'Open an email with your deletion request');
  setTip(document.querySelector('#supportForm .btn-primary'), 'Abrir el correo con tu reporte', 'Open an email with your report');

  const formTip = page === 'eliminar-cuenta'
    ? ['Bajar al formulario de eliminación', 'Go to the deletion form']
    : page === 'soporte'
      ? ['Bajar al formulario de reporte', 'Go to the report form']
      : ['Abrir la página de Soporte', 'Open the Support page'];
  setTip(document.querySelector('#pageInfoOverlay .btn-primary'), formTip[0], formTip[1]);
  setTip(document.querySelector('#pageInfoOverlay .btn-outline'), 'Escribir al soporte oficial', 'Email official support');
  setTip(document.querySelector('a[data-i18n="support_help_go"]'), 'Bajar al formulario de reporte', 'Go to the report form');
  setTip(document.querySelector('a[data-i18n="support_cta_delete"]'), 'Ir a la página para eliminar tu cuenta', 'Go to the account deletion page');

  document.querySelectorAll('.btn-retry').forEach(el => {
    const action = el.getAttribute('onclick') || '';
    if (action.includes('retryPageLoad')) setTip(el, 'Volver a cargar la página', 'Reload the page');
    else setTip(el, 'Entrar al sitio', 'Enter the site');
  });
}

const splashTimeout = setTimeout(() => {
  const retryBox = document.getElementById('splashRetryBox');
  if (retryBox) retryBox.classList.add('show');
}, 4000);

function hideSplash() {
  clearTimeout(splashTimeout);
  const splash = document.getElementById('splashScreen');
  if (splash) splash.classList.add('hidden');
}

function retryPageLoad() {
  window.location.reload();
}

/* El splash nunca debe bloquear el contenido: se oculta en cuanto el DOM
   está listo y, como red de seguridad, a los 2,5 s aunque falte algún recurso. */
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(hideSplash, 450);
});

window.addEventListener('load', () => {
  setTimeout(hideSplash, 150);
});

setTimeout(hideSplash, 2500);

const videoPlaylist = [
  {
    src: 'video/1-registrarse.mp4',
    title_es: '1. Registrarse en Notely',
    desc_es: 'Cómo crear tu cuenta nueva paso a paso con correo y contraseña.',
    title_en: '1. Sign Up on Notely',
    desc_en: 'How to create your new account step by step with email and password.'
  },
  {
    src: 'video/2-iniciar-sesion.mp4',
    title_es: '2. Iniciar sesión',
    desc_es: 'Cómo ingresar rápidamente a tu cuenta y cargar tus notas guardadas.',
    title_en: '2. Log In',
    desc_en: 'How to quickly log into your account and load your saved notes.'
  },
  {
    src: 'video/3-contrasena.mp4',
    title_es: '3. Recuperar o cambiar contraseña',
    desc_es: 'Cómo actualizar tu clave de seguridad o recuperarla si la olvidaste.',
    title_en: '3. Password Recovery & Change',
    desc_en: 'How to update your security password or recover it if forgotten.'
  },
  {
    src: 'video/4-escribir-nota.mp4',
    title_es: '4. Escribir nota y enviar a revisión',
    desc_es: 'Cómo redactar notas privadas con estilos o enviarlas para publicar en la comunidad.',
    title_en: '4. Write a Note & Submit for Review',
    desc_en: 'How to write private notes with styles or submit them to publish in the community.'
  },
  {
    src: 'video/5-ver-publicaciones.mp4',
    title_es: '5. Ver publicaciones de la comunidad',
    desc_es: 'Explorar cuentos por categorías, dar likes, guardar en favoritos y usar boosts.',
    title_en: '5. Browse Community Posts',
    desc_en: 'Explore stories by category, give likes, save favorites, and use boosts.'
  },
  {
    src: 'video/6-perfil.mp4',
    title_es: '6. Perfil, VIP y tienda',
    desc_es: 'Editar avatar, ver tu ID cifrado, insignias, marcos VIP/SVIP y tienda virtual.',
    title_en: '6. Profile, VIP & Shop',
    desc_en: 'Edit your avatar, view encrypted ID, badges, VIP/SVIP frames, and virtual shop.'
  },
  {
    src: 'video/7-ranking.mp4',
    title_es: '7. Ranking, riqueza y recompensas',
    desc_es: 'Cómo subir en la tabla de posiciones por XP y reclamar cofres y oro gratis.',
    title_en: '7. Rankings, Wealth & Rewards',
    desc_en: 'How to climb the XP leaderboard and claim free chests and gold.'
  }
];

const sharedTranslations = {
  es: {
    hero_pill: 'Notas Privadas • Historias • Misiones Diarias • 100% Gratis',
    hero_sub: 'Escribe tus notas personales, comparte cuentos e historias con la comunidad, cumple misiones diarias y colecciona insignias, marcos y niveles VIP / SVIP con oro virtual.',
    hl1: 'Notas privadas',
    hl2: 'Historias',
    hl3: 'Misiones diarias',
    hl4: 'VIP / SVIP',
    btn_video: 'Ver Videos de cómo funciona',
    btn_how_page: 'Ver Módulos y Capturas',
    vid_tab_0: '1. Registrarse', vid_tab_1: '2. Iniciar sesión', vid_tab_2: '3. Contraseña',
    vid_tab_3: '4. Escribir nota', vid_tab_4: '5. Ver publicaciones', vid_tab_5: '6. Perfil', vid_tab_6: '7. Ranking',
    vid_prev: 'Anterior', vid_next: 'Siguiente',
    video_soon_title: 'Próximamente',
    video_soon_desc: 'Estamos grabando los tutoriales paso a paso. Muy pronto podrás verlos aquí.',
    nav_home: 'Inicio', nav_how: 'Cómo funciona', nav_creator: 'Creador', nav_support: 'Soporte', nav_privacy: 'Privacidad', nav_delete: 'Cuenta',
    nav_how_short: 'Guía', nav_creator_short: 'Creador', nav_support_short: 'Soporte', nav_privacy_short: 'Privacidad', nav_delete_short: 'Cuenta',
    nav_app: 'App',
    app_hero_pill: 'App oficial • Android • iOS próximamente',
    app_hero_sub: 'Descarga Notely en tu Android y lleva tus notas, historias y misiones a todas partes. La versión para iPhone llegará pronto.',
    app_download_cta: 'Descargar para Android',
    app_version_word: 'Versión',
    app_card_sub: 'Notas privadas, historias y comunidad en tu teléfono.',
    app_android: 'Android',
    app_android_meta: 'APK · Android 7.0 o superior',
    app_download: 'Descargar',
    app_ios: 'iOS',
    app_ios_meta: 'iPhone y iPad',
    app_soon: 'Próximamente',
    app_note_ready: 'Descarga directa desde GitHub. También puedes ver todas las versiones publicadas.',
    app_release_date: 'Publicada',
    app_size: 'Tamaño',
    app_requirements: 'Requisitos',
    app_requirements_value: 'Android 7.0 o superior',
    app_ios_note: 'La versión para iPhone está en desarrollo. Te avisaremos cuando esté disponible.',
    app_all_releases: 'Ver todas las versiones',
    app_what_title: 'Qué incluye Notely',
    app_what_1_t: 'Notas privadas', app_what_1_d: 'Escribe y organiza tus notas con privacidad y sincronización.',
    app_what_2_t: 'Historias y comunidad', app_what_2_d: 'Publica cuentos, lee a otros autores, comenta y da me gusta.',
    app_what_3_t: 'Misiones diarias', app_what_3_d: 'Completa retos, gana oro y sube de nivel todos los días.',
    app_what_4_t: 'Personalización', app_what_4_d: 'Insignias, marcos, auras y estilos VIP/SVIP para tu perfil.',
    app_install_title: 'Cómo instalar en Android',
    app_install_1: 'Pulsa <strong>Descargar</strong> y espera a que termine el APK.',
    app_install_2: 'Abre el archivo. Si Android lo pide, permite instalar apps de esta fuente.',
    app_install_3: 'Pulsa <strong>Instalar</strong> y espera unos segundos.',
    app_install_4: 'Abre Notely, crea tu cuenta y empieza a escribir.',
    app_verify_title: 'Verifica tu descarga',
    app_verify_note: 'Compara la huella SHA-256 del archivo con la de abajo. Si no coincide, no lo instales.',
    app_verify_file: 'APK — SHA-256',
    app_copy: 'Copiar',
    app_copied: '¡Copiado!',
    app_copy_failed: 'No se pudo copiar',
    app_verify_signer: 'Firma del desarrollador — SHA-256',
    app_verify_help: 'La huella cambia con cada versión. Consulta el release correspondiente si descargas otra versión.',
    app_support_title: '¿Problemas para instalar?',
    app_support_text: 'Escríbenos y te ayudamos con la instalación o con tu cuenta.',
    app_support_btn: 'Contactar soporte',
    app_help_title: 'Descargar e instalar Notely',
    app_help_intro: 'Esta página tiene la versión oficial de la app para Android:',
    app_help_li1: '<strong>Android:</strong> descarga el APK firmado y verifica su huella SHA-256.',
    app_help_li2: '<strong>iOS:</strong> la versión para iPhone está en desarrollo.',
    app_help_li3: '<strong>Instalación:</strong> permite instalar apps de esta fuente si Android lo pide.',
    app_help_li4: '<strong>Problemas:</strong> escríbenos y te ayudamos con la instalación.',
    app_help_go: 'Ir a la descarga',
    hub_app_t: 'App para Android',
    hub_app_d: 'Descarga la versión oficial de Notely, revisa la versión y verifica el archivo.',
    about_title: '¿Qué es Notely?',
    about_badge: '100% Gratuita • Recompensas virtuales • Comunidad moderada',
    about_p1: '<strong>Notely</strong> reúne un espacio personal para guardar tus notas con estilo y una comunidad creativa para leer y publicar cuentos, fantasía, miedo, novelas y comunicados.',
    sys1_t: 'Misiones Diarias', sys1_d: 'Completa retos diarios para reclamar oro y experiencia (XP) gratis todos los días.',
    sys2_t: 'Ranking, Riqueza y XP', sys2_d: 'Suma XP por los likes de tus historias, escala en el ranking y reclama cofres y oro.',
    sys3_t: 'Sistema de Encanto', sys3_d: 'La constancia al escribir historias sube tu encanto y desbloquea bonificaciones extras.',
    sys4_t: 'VIP, SVIP (1–6) y Tienda', sys4_d: 'Usa el oro ganado en la app para desbloquear marcos, insignias, auras y niveles VIP/SVIP.',
    hub_title: 'Secciones de Notely', hub_sub: 'Accede directamente a cada apartado dedicado:',
    hub1_t: 'Cómo funciona', hub1_d: 'Guía visual de los 17 módulos y capturas reales de la app.',
    hub2_t: 'Creador', hub2_d: 'Información del desarrollador y canales de soporte.',
    hub3_t: 'Privacidad', hub3_d: 'Política de protección de datos y normas de moderación.',
    hub4_t: 'Eliminar Cuenta', hub4_d: 'Borrado directo desde la web (verificación + deslizador) o solicitud por correo.',
    hub5_t: 'Soporte', hub5_d: 'Reporta problemas de la app o de la página y recibe ayuda.',
    hub_go: 'Abrir →',
    cta_title: 'Tu espacio para escribir ya está listo',
    cta_text: 'Notely es gratis. Guarda tus notas, publica tus historias, completa misiones y personaliza tu perfil con insignias, marcos y estilos VIP.',
    cta_how: 'Ver cómo funciona',
    cta_privacy: 'Leer privacidad',
    how_title: 'Módulos de Notely',
    how_sub: 'Toca una captura para abrirla: en PC actúa como lupa hacia el punto que indiques; en móvil puedes hacer zoom y desplazarte con naturalidad.',
    m1_t: '1. Notas Personales y Creación', m1_c1: 'Estilos de escritura', m1_c2: 'Enviar publicación a revisión',
    m2_t: '2. Buzón de Notificaciones', m2_c1: 'Bandeja de mensajes', m2_c2: 'Ayuda de buzón',
    m3_t: '3. Publicaciones y Comunidad', m3_c1: 'Feed por categorías', m3_c2: 'Opciones',
    m4_t: '4. Perfil de Usuario', m4_c1: 'Vista principal del perfil', m4_c2: 'Opciones de perfil', m4_c3: 'Opciones de cuenta',
    m5_t: '5. Misiones Diarias', m5_c1: 'Lista de misiones diarias', m5_c2: 'Reclamo de recompensas',
    m6_t: '6. Riqueza y Ranking', m6_c1: 'Retos de riqueza', m6_c2: 'Liga y cofres',
    m7_t: '7. Sistema de Encanto', m7_c1: 'Progreso de encanto',
    m8_t: '8. Soporte Técnico', m8_c1: 'Pantalla de soporte',
    m9_t: '9. Preguntas Frecuentes (FAQ)', m9_c1: 'Preguntas frecuentes',
    m10_t: '10. Privacidad en la App', m10_c1: 'Aviso de privacidad',
    m11_t: '11. Propósito de Notely', m11_c1: 'Propósito de la plataforma',
    m12_t: '12. Cambio de Contraseña', m12_c1: 'Seguridad y cambio de clave',
    m13_t: '13. Mis Favoritos', m13_c1: 'Colección de favoritos',
    m14_t: '14. Historial de Envíos', m14_c1: 'Estado de publicaciones enviadas',
    m15_t: '15. Eliminar Cuenta desde la App', m15_c1: 'Confirmación con contraseña',
    m16_t: '16. Niveles VIP y SVIP (1 al 6)', m16_c1: 'Beneficios VIP', m16_c2: 'Contenido de VIP', m16_c3: 'Marcos y boosts activos',
    m17_t: '17. Tienda Virtual', m17_c1: 'Catálogo de marcos y auras', m17_c2: 'Canje de insignias con oro',
    creator_title: 'Creador y Desarrollador',
    creator_role: '<strong>Desarrollador de Software</strong> • Creador y administrador oficial de <strong>Notely</strong>.',
    creator_contact: '<strong>Contacto directo y soporte:</strong> <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Soporte%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a>',
    creator_country: 'Colombia • Proyecto independiente de escritura creativa y notas.',
    creator_reply: 'Respondemos solicitudes de soporte, privacidad y eliminación de cuenta en un máximo de 7 días hábiles.',
    priv_title: 'Política de Privacidad y Moderación',
    priv_update: 'Última actualización: Diciembre de 2026',
    priv_p1: 'Esta Política de Privacidad explica cómo <strong>Notely</strong> (desarrollada por <strong>Jhonnatan Ceron Amariles</strong>) protege y gestiona la información de sus usuarios.',
    priv_li1: '<strong>Datos de acceso:</strong> Correo electrónico y contraseña cifrada para iniciar sesión y recuperar tu cuenta. El correo electrónico es privado y solo es visible para el dueño de la cuenta.',
    priv_li2: '<strong>Perfil y actividad:</strong> Nombre de usuario, avatar interno, ID cifrado, enlaces sociales opcionales, notas privadas, publicaciones públicas, likes, favoritos y progreso de misiones.',
    priv_li3: '<strong>Sin venta de datos:</strong> No vendemos ni compartimos tus datos personales con terceros con fines publicitarios.',
    priv_li4: '<strong>Moderación y reportes (UGC):</strong> Está prohibido publicar discurso de odio, acoso, contenido sexual explícito, violencia extrema o spam. Los reportes enviados desde la app se revisan en menos de 24 horas.',
    priv_li5: '<strong>Responsable del tratamiento:</strong> Jhonnatan Ceron Amariles, desarrollador independiente de Notely, con contacto en <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Privacidad%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a>.',
    priv_li6: '<strong>Proveedores tecnológicos:</strong> Usamos Supabase para autenticación y base de datos y Google Fonts para tipografía. Estos servicios procesan únicamente los datos necesarios para funcionar.',
    priv_li7: '<strong>Conservación:</strong> Mantenemos tus datos mientras tu cuenta esté activa. Si eliminas tu cuenta, borramos tu perfil, notas, publicaciones, reacciones y progreso asociado, salvo obligaciones legales o registros de seguridad anonimizados.',
    priv_li8: '<strong>Tus derechos:</strong> Puedes acceder, corregir o eliminar tu información desde la app, desde la página <a href="eliminar-cuenta.html">Cuenta</a> (borrado directo o solicitud por correo) o escribiendo al correo de soporte.',
    priv_li9: '<strong>Seguridad:</strong> La sesión se guarda cifrada en el dispositivo, las contraseñas se gestionan con Supabase Auth y las tablas aplican reglas de acceso por fila (RLS). Nunca pedimos tu contraseña por correo ni por teléfono.',
    priv_li10: '<strong>Menores de edad:</strong> Notely no está dirigida a menores de 13 años. Si detectamos una cuenta de un menor, podemos suspenderla y eliminar sus datos.',
    priv_li11: '<strong>Cambios:</strong> Si modificamos esta política, actualizaremos la fecha de la parte superior y avisaremos dentro de la app cuando el cambio sea importante.',
    priv_li12: '<strong>Contacto de privacidad:</strong> Para cualquier duda escribe a <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Privacidad%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a>.',
    priv_help_title: 'Privacidad y tus datos',
    priv_help_intro: 'Esta es la página de Privacidad de Notely. Aquí explicamos qué datos usamos y cómo los protegemos:',
    priv_help_li1: '<strong>Datos de la cuenta:</strong> tu correo y una contraseña cifrada, gestionados por Supabase Auth.',
    priv_help_li2: '<strong>Tu contenido:</strong> notas privadas, historias, comentarios, likes y perfil.',
    priv_help_li3: '<strong>Tus derechos:</strong> puedes acceder, corregir o eliminar tu información cuando quieras.',
    priv_help_li4: '<strong>Eliminar tu cuenta:</strong> hazlo desde la página Cuenta con verificación y confirmación.',
    priv_help_go: 'Leer la política completa',
    priv_help_account: 'Gestionar mi cuenta',
    del_title: 'Eliminar mi cuenta',
    del_intro: 'Desde esta página puedes eliminar tu cuenta de <strong>Notely</strong> y todos tus datos. Elige la opción que prefieras: borrado directo ahora mismo o solicitud por correo.',
    direct_title: 'Borrado directo (inmediato)',
    direct_sub: 'Escribe el correo y la contraseña de tu cuenta. Verificaremos tu identidad y te pediremos deslizar para confirmar. Nada se borra hasta que completes la confirmación.',
    direct_email_lbl: 'Correo de tu cuenta *',
    direct_pass_lbl: 'Contraseña *',
    direct_reason_lbl: 'Motivo (opcional)',
    direct_note: 'Solo funciona con cuentas de correo y contraseña. La cuenta exclusiva no se puede eliminar desde aquí.',
    direct_privacy_note: 'Tu contraseña se envía cifrada directamente a Supabase para verificar tu identidad. Esta página no la guarda.',
    direct_btn: 'Eliminar mi cuenta ahora',
    direct_loading: 'Eliminando tu cuenta...',
    direct_success: 'Tu cuenta y todos tus datos fueron eliminados. Ya puedes cerrar esta página.',
    direct_err_credentials: 'Correo o contraseña incorrectos. Por favor, revisa tus credenciales e inténtalo de nuevo.',
    direct_err_confirm: 'Tu correo aún no está confirmado. Revisa tu bandeja de entrada o usa la solicitud por correo.',
    direct_err_exclusive: 'La cuenta exclusiva no se puede eliminar. Escríbenos a joacoxx2340@gmail.com.',
    direct_err_network: 'No pudimos conectar con el servidor. Revisa tu conexión o usa la solicitud por correo.',
    direct_err_rate: 'Demasiados intentos seguidos. Espera un momento y vuelve a intentarlo.',
    direct_err_generic: 'No se pudo eliminar la cuenta. Inténtalo de nuevo o usa la solicitud por correo.',
    del_modal_title: 'Confirma que es tu cuenta',
    del_modal_found_title: 'Cuenta encontrada',
    del_modal_notfound_title: 'No pudimos verificar la cuenta',
    del_modal_account: 'Cuenta verificada:',
    del_modal_verifying: 'Verificando tu cuenta…',
    del_modal_checking: 'Comprobando datos…',
    del_modal_verifying_data: 'Verificando tus datos…',
    del_modal_warn: 'Se borrarán permanentemente tu cuenta, notas, historias, comentarios, progreso, insignias y oro virtual. Esta acción no se puede deshacer.',
    del_modal_lock_note: 'Por seguridad, la página queda bloqueada mientras confirmas. Nada se borra hasta que completes el deslizador.',
    del_slide_lbl: 'Desliza el control hasta el final para confirmar',
    del_slide_aria: 'Desliza para confirmar la eliminación de la cuenta',
    del_slide_confirmed: 'Confirmado. Pulsa Eliminar definitivamente.',
    del_slide_not: 'No se confirmó. Desliza el control hasta el final.',
    del_modal_cancel: 'Cancelar',
    del_modal_final: 'Eliminar definitivamente',
    del_modal_deleting: 'Eliminando tu cuenta y todos tus datos…',
    del_modal_success_title: 'Cuenta eliminada',
    del_modal_close: 'Cerrar',
    del_or: '¿Prefieres solicitarlo por correo?',
    del_opt2_t: 'Solicitud por correo (hasta 7 días hábiles)',
    del_opt2_d: 'Completa el formulario con tu <strong>nombre de usuario</strong>, tu <strong>ID cifrado</strong> y el motivo. Se abrirá <strong>Gmail</strong> con la solicitud ya redactada y tus datos escritos, lista para enviar.',
    del_app_note: 'También puedes eliminar tu cuenta desde la app: abre <strong>Notely</strong>, toca tu <strong>foto de perfil</strong>, entra en las opciones de cuenta y pulsa <strong>Eliminar cuenta</strong>.',
    del_mail: 'También puedes escribir directamente a <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Eliminaci%C3%B3n%20de%20cuenta%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a> desde el correo asociado a tu cuenta.',
    lbl_user: 'Nombre de usuario (exactamente como aparece en la app) *',
    lbl_id: 'ID cifrado de tu perfil *',
    hint_id: 'Es el código identificador único que aparece en tu perfil al iniciar sesión en Notely.',
    lbl_reason: 'Motivo de la eliminación *',
    del_ph_user: 'Ej. EscritorNotely',
    del_ph_id: 'ID cifrado / Encrypted ID',
    del_ph_reason: 'Motivo / Reason...',
    del_ph_email: 'tucorreo@ejemplo.com',
    del_ph_pass: 'Tu contraseña',
    del_ph_direct_reason: 'Ej. Ya no uso la cuenta',
    btn_del: 'Solicitar eliminación definitiva',
    del_success: 'Se abrió Gmail con la solicitud ya redactada. Revisa el mensaje y pulsa Enviar. Procesaremos el borrado en un máximo de 7 días hábiles.',
    gmail_reopen: '¿No se abrió Gmail? Ábrelo aquí',
    support_title: 'Soporte y reportes',
    support_intro: '¿Tienes un problema con la app o con esta página? Cuéntanos qué ocurre y te ayudaremos lo antes posible.',
    support_contact_t: 'Contacto directo',
    support_contact_d: 'También puedes escribirnos a <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Soporte%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a>. Respondemos en un máximo de 7 días hábiles.',
    support_form_title: 'Reportar un problema',
    support_form_sub: 'Completa los campos y se abrirá <strong>Gmail</strong> con el reporte listo para enviar. Cuanta más información nos des, más rápido podremos ayudarte.',
    support_name: 'Tu nombre o usuario en la app',
    support_email_lbl: 'Tu correo de contacto *',
    support_type_lbl: '¿Qué tipo de problema tienes? *',
    support_type_app: 'Error o fallo en la app',
    support_type_web: 'Error en la página web',
    support_type_account: 'Problema con mi cuenta o acceso',
    support_type_content: 'Reportar una historia, usuario o comentario',
    support_type_suggestion: 'Sugerencia o mejora',
    support_type_other: 'Otro',
    support_desc_lbl: 'Describe el problema *',
    support_desc_hint: 'Incluye qué estabas haciendo, qué esperabas que pasara y qué mensaje de error viste.',
    support_steps_lbl: 'Pasos para reproducirlo (opcional)',
    support_steps_hint: 'Si puedes, indica los pasos exactos para que podamos reproducir el problema.',
    support_form_note: 'Los campos con * son obligatorios. Nunca te pediremos tu contraseña por correo.',
    support_submit: 'Enviar reporte por correo',
    support_success: 'Se abrió Gmail con el reporte ya redactado. Revisa el mensaje y pulsa Enviar. Si no se abrió, usa el enlace de abajo.',
    support_faq_title: 'Ayuda rápida',
    support_faq1_t: 'No puedo iniciar sesión',
    support_faq1_d: 'Revisa que tu correo y contraseña estén bien escritos. Si olvidaste la contraseña, usa la opción de recuperación en la pantalla de inicio de sesión. Si sigue fallando, envíanos tu nombre de usuario.',
    support_faq2_t: 'Quiero eliminar mi cuenta',
    support_faq2_d: 'Puedes borrarla al instante desde la app o desde la <a href="eliminar-cuenta.html">página de Cuenta</a> con tu correo y contraseña; también puedes solicitar el borrado por correo. La eliminación es permanente.',
    support_faq3_t: 'Reportar contenido o a un usuario',
    support_faq3_d: 'Envíanos el nombre del usuario y el título de la historia o una captura del comentario. Revisaremos el caso según las normas de la comunidad.',
    support_faq4_t: 'La página no carga bien',
    support_faq4_d: 'Actualiza la página, prueba con otro navegador o desactiva bloqueadores. Si continúa, cuéntanos tu dispositivo, navegador y qué ves en pantalla.',
    support_cta_title: 'Tu privacidad también importa',
    support_cta_text: 'Consulta cómo tratamos tus datos o solicita la eliminación de tu cuenta cuando lo necesites.',
    support_cta_delete: 'Eliminar mi cuenta',
    support_help_title: 'Cómo pedir ayuda',
    support_help_intro: 'Esta página sirve para reportar problemas con la app o con el sitio web:',
    support_help_li1: '<strong>Formulario:</strong> elige el tipo de problema, descríbelo y envía el reporte por correo.',
    support_help_li2: '<strong>Correo directo:</strong> también puedes escribir a <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Soporte%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a>.',
    support_help_li3: '<strong>Respuesta:</strong> revisamos todos los reportes en un máximo de 7 días hábiles.',
    support_help_go: 'Ir al formulario',
    support_help_contact: 'Escribir a soporte',
    modal_page_support_note: '¿No encuentras lo que buscas? Visita la página de <a href="soporte.html">Soporte</a> para reportar un problema o escribirnos directamente.',
    support_ph_name: 'Ej. EscritorNotely',
    support_ph_email: 'tucorreo@ejemplo.com',
    support_ph_desc: 'Cuéntanos qué pasó y qué mensaje de error viste...',
    support_ph_steps: '1. Abrí la app... 2. Toqué Perfil... 3. Vi el error...',
    help_del_title: 'Cómo eliminar tu cuenta',
    help_del_intro: 'Puedes eliminar tu cuenta y todos tus datos de Notely de tres formas. Elige la que te resulte más fácil:',
    help_del_o1_t: '1. Borrado directo desde esta página (inmediato)',
    help_del_o1_d: 'Escribe tu correo y contraseña y pulsa Eliminar mi cuenta ahora. Verificamos tu identidad, te mostramos la cuenta encontrada y te pedimos deslizar un control para confirmar. Nada se borra hasta que completes esa confirmación.',
    help_del_o2_t: '2. Desde la app',
    help_del_o2_d: 'Abre Notely y toca tu foto de perfil. Entra en las opciones de cuenta, pulsa Eliminar cuenta, escribe tu contraseña y confirma. La cuenta y tus datos se eliminan al instante.',
    help_del_o3_t: '3. Solicitud por correo',
    help_del_o3_d: 'Completa el formulario con tu nombre de usuario, ID cifrado y motivo. Se abrirá Gmail con la solicitud lista para enviar al soporte. Te responderemos en un máximo de 7 días hábiles.',
    help_del_note: 'Se eliminan de forma permanente: cuenta, notas, historias, comentarios, likes, perfil, progreso, insignias y oro virtual. Esta acción no se puede deshacer.',
    help_del_time: 'Si no recibes respuesta, revisa la carpeta de spam o vuelve a escribirnos con el mismo correo.',
    help_del_go: 'Ir al borrado directo',
    help_del_contact: 'Escribir a soporte',
    modal_page_title: '¿Qué hace esta página?',
    modal_page_sub: 'Esta es la página oficial de <strong>Notely</strong>:',
    modal_page_li1: '<strong>Videos cortos:</strong> Registrarse, Iniciar sesión, Contraseña, Escribir nota, Publicaciones, Perfil y Ranking.',
    modal_page_li2: '<strong>Secciones unificadas:</strong> Inicio, Cómo funciona, Creador, Soporte, Privacidad y Cuenta.',
    modal_page_li3: '<strong>Zoom inteligente:</strong> Lupa en el punto que indiques en PC y zoom táctil natural en móvil.',
    modal_page_contact: 'Contactar Soporte', modal_page_support: 'Ir a Soporte', modal_page_ok: 'Entendido', float_help: 'Ayuda / Help',
    footer_rights: 'Todos los derechos reservados.',
    footer_privacy: 'Privacidad', footer_delete: 'Eliminar cuenta', footer_contact: 'Soporte',
    not_found_title: 'Página no encontrada',
    not_found_text: 'La dirección que abriste no existe o cambió de lugar. Vuelve al inicio o escríbenos si necesitas ayuda.',
    not_found_home: 'Volver al inicio',
    not_found_support: 'Ir a Soporte',
    not_found_hint_title: '¿Buscabas otra página?',
    not_found_hint: 'Desde el inicio puedes ver la guía, la política de privacidad y la página para eliminar tu cuenta.'
  },
  en: {
    hero_pill: 'Private Notes • Stories • Daily Missions • 100% Free',
    hero_sub: 'Write your personal notes, share stories and tales with the community, complete daily missions, and collect badges, frames, and VIP / SVIP tiers with virtual gold.',
    hl1: 'Private notes',
    hl2: 'Stories',
    hl3: 'Daily missions',
    hl4: 'VIP / SVIP',
    btn_video: 'Watch How It Works Videos',
    btn_how_page: 'View Modules & Screenshots',
    vid_tab_0: '1. Sign Up', vid_tab_1: '2. Log In', vid_tab_2: '3. Password',
    vid_tab_3: '4. Write Note', vid_tab_4: '5. Browse Posts', vid_tab_5: '6. Profile', vid_tab_6: '7. Ranking',
    vid_prev: 'Previous', vid_next: 'Next',
    video_soon_title: 'Coming soon',
    video_soon_desc: 'We are recording the step-by-step tutorials. You will be able to watch them here very soon.',
    nav_home: 'Home', nav_how: 'How it works', nav_creator: 'Creator', nav_support: 'Support', nav_privacy: 'Privacy', nav_delete: 'Account',
    nav_how_short: 'Guide', nav_creator_short: 'Creator', nav_support_short: 'Support', nav_privacy_short: 'Privacy', nav_delete_short: 'Account',
    nav_app: 'App',
    app_hero_pill: 'Official app • Android • iOS coming soon',
    app_hero_sub: 'Download Notely on Android and take your notes, stories, and missions everywhere. The iPhone version is coming soon.',
    app_download_cta: 'Download for Android',
    app_version_word: 'Version',
    app_card_sub: 'Private notes, stories, and community on your phone.',
    app_android: 'Android',
    app_android_meta: 'APK · Android 7.0 or later',
    app_download: 'Download',
    app_ios: 'iOS',
    app_ios_meta: 'iPhone and iPad',
    app_soon: 'Coming soon',
    app_note_ready: 'Direct download from GitHub. You can also browse every published version.',
    app_release_date: 'Published',
    app_size: 'Size',
    app_requirements: 'Requirements',
    app_requirements_value: 'Android 7.0 or later',
    app_ios_note: 'The iPhone version is in development. We will let you know when it is available.',
    app_all_releases: 'View all versions',
    app_what_title: 'What Notely includes',
    app_what_1_t: 'Private notes', app_what_1_d: 'Write and organize your notes with privacy and sync.',
    app_what_2_t: 'Stories and community', app_what_2_d: 'Publish stories, read other authors, comment, and like.',
    app_what_3_t: 'Daily missions', app_what_3_d: 'Complete challenges, earn gold, and level up every day.',
    app_what_4_t: 'Customization', app_what_4_d: 'Badges, frames, auras, and VIP/SVIP styles for your profile.',
    app_install_title: 'How to install on Android',
    app_install_1: 'Tap <strong>Download</strong> and wait for the APK to finish.',
    app_install_2: 'Open the file. If Android asks, allow installing apps from this source.',
    app_install_3: 'Tap <strong>Install</strong> and wait a few seconds.',
    app_install_4: 'Open Notely, create your account, and start writing.',
    app_verify_title: 'Verify your download',
    app_verify_note: 'Compare the file SHA-256 fingerprint with the one below. If it does not match, do not install it.',
    app_verify_file: 'APK — SHA-256',
    app_copy: 'Copy',
    app_copied: 'Copied!',
    app_copy_failed: 'Could not copy',
    app_verify_signer: 'Developer signature — SHA-256',
    app_verify_help: 'The fingerprint changes with each version. Check the matching release if you download another version.',
    app_support_title: 'Trouble installing?',
    app_support_text: 'Write to us and we will help you with the installation or your account.',
    app_support_btn: 'Contact support',
    app_help_title: 'Download and install Notely',
    app_help_intro: 'This page has the official Android version of the app:',
    app_help_li1: '<strong>Android:</strong> download the signed APK and verify its SHA-256 fingerprint.',
    app_help_li2: '<strong>iOS:</strong> the iPhone version is in development.',
    app_help_li3: '<strong>Installation:</strong> allow installing apps from this source if Android asks.',
    app_help_li4: '<strong>Problems:</strong> write to us and we will help you install it.',
    app_help_go: 'Go to download',
    hub_app_t: 'Android app',
    hub_app_d: 'Download the official Notely build, check the version, and verify the file.',
    about_title: 'What is Notely?',
    about_badge: '100% Free • Virtual rewards • Moderated community',
    about_p1: '<strong>Notely</strong> brings together a personal space to keep styled notes and a creative community to read and publish short stories, fantasy, horror, novels, and announcements.',
    sys1_t: 'Daily Missions', sys1_d: 'Complete daily challenges to claim free gold and experience points (XP) every day.',
    sys2_t: 'Rankings, Wealth & XP', sys2_d: 'Earn XP from story likes, climb the leaderboard, and claim chests and gold.',
    sys3_t: 'Charm System', sys3_d: 'Writing consistency raises your charm level and unlocks extra bonuses.',
    sys4_t: 'VIP, SVIP (1–6) & Shop', sys4_d: 'Spend in-app earned gold to unlock frames, badges, auras, and VIP/SVIP tiers.',
    hub_title: 'Notely Sections', hub_sub: 'Jump directly to each dedicated page:',
    hub1_t: 'How it works', hub1_d: 'Visual guide of all 17 modules and real app screenshots.',
    hub2_t: 'Creator', hub2_d: 'Developer details and support channels.',
    hub3_t: 'Privacy', hub3_d: 'Data protection policy and moderation guidelines.',
    hub4_t: 'Delete Account', hub4_d: 'Direct web deletion (verification + slider) or an email request.',
    hub5_t: 'Support', hub5_d: 'Report problems with the app or the website and get help.',
    hub_go: 'Open →',
    cta_title: 'Your writing space is ready',
    cta_text: 'Notely is free. Save your notes, publish your stories, complete missions, and personalize your profile with badges, frames, and VIP styles.',
    cta_how: 'See how it works',
    cta_privacy: 'Read privacy',
    how_title: 'Notely Modules',
    how_sub: 'Tap a screenshot to open it: on desktop it acts as a loupe toward where you point; on mobile you can pinch and pan naturally.',
    m1_t: '1. Personal Notes & Writing', m1_c1: 'Writing styles', m1_c2: 'Submit a post for review',
    m2_t: '2. Notification Inbox', m2_c1: 'Message inbox', m2_c2: 'Inbox help',
    m3_t: '3. Posts & Community', m3_c1: 'Category feed', m3_c2: 'Options',
    m4_t: '4. User Profile', m4_c1: 'Main profile view', m4_c2: 'Profile options', m4_c3: 'Account options',
    m5_t: '5. Daily Missions', m5_c1: 'Daily mission list', m5_c2: 'Reward claiming',
    m6_t: '6. Wealth & Ranking', m6_c1: 'Wealth challenges', m6_c2: 'League & chests',
    m7_t: '7. Charm System', m7_c1: 'Charm progress',
    m8_t: '8. Technical Support', m8_c1: 'Support screen',
    m9_t: '9. Frequently Asked Questions (FAQ)', m9_c1: 'Frequently asked questions',
    m10_t: '10. In-App Privacy', m10_c1: 'Privacy notice',
    m11_t: '11. Notely Purpose', m11_c1: 'Platform purpose',
    m12_t: '12. Change Password', m12_c1: 'Security & password change',
    m13_t: '13. My Favorites', m13_c1: 'Favorite collection',
    m14_t: '14. Submission History', m14_c1: 'Status of submitted posts',
    m15_t: '15. Delete Account in the App', m15_c1: 'Confirmation with password',
    m16_t: '16. VIP & SVIP Tiers (1–6)', m16_c1: 'VIP benefits', m16_c2: 'VIP content', m16_c3: 'Active frames & boosts',
    m17_t: '17. Virtual Shop', m17_c1: 'Frames & auras catalog', m17_c2: 'Redeem badges with gold',
    creator_title: 'Creator & Developer',
    creator_role: '<strong>Software Developer</strong> • Official creator and administrator of <strong>Notely</strong>.',
    creator_contact: '<strong>Direct contact & support:</strong> <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Soporte%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a>',
    creator_country: 'Colombia • Independent creative writing and notes project.',
    creator_reply: 'We answer support, privacy, and account deletion requests within 7 business days.',
    priv_title: 'Privacy Policy & Moderation',
    priv_update: 'Last updated: December 2026',
    priv_p1: 'This Privacy Policy explains how <strong>Notely</strong> (developed by <strong>Jhonnatan Ceron Amariles</strong>) protects and manages user information.',
    priv_li1: '<strong>Account credentials:</strong> Email address and encrypted password for authentication and account recovery. Your email is strictly private and visible only to the account owner.',
    priv_li2: '<strong>Profile & activity:</strong> Username, in-app avatar, encrypted ID, optional social links, private notes, public posts, likes, favorites, and mission progress.',
    priv_li3: '<strong>No data selling:</strong> We do not sell or share your personal data with third parties for advertising purposes.',
    priv_li4: '<strong>Moderation & reporting (UGC):</strong> Hate speech, harassment, sexually explicit content, extreme violence, and spam are strictly prohibited. Reports submitted in-app are reviewed within 24 hours.',
    priv_li5: '<strong>Data controller:</strong> Jhonnatan Ceron Amariles, independent developer of Notely, contactable at <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Privacidad%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a>.',
    priv_li6: '<strong>Technology providers:</strong> We use Supabase for authentication and database, and Google Fonts for typography. These services process only the data needed to work.',
    priv_li7: '<strong>Retention:</strong> We keep your data while your account is active. If you delete your account, we remove your profile, notes, posts, reactions, and associated progress, except for legal obligations or anonymized security logs.',
    priv_li8: '<strong>Your rights:</strong> You can access, correct, or delete your information from the app, from the <a href="eliminar-cuenta.html">Account</a> page (direct deletion or email request), or by writing to the support email.',
    priv_li9: '<strong>Security:</strong> Your session is stored encrypted on the device, passwords are managed by Supabase Auth, and database tables enforce row-level security (RLS). We never ask for your password by email or phone.',
    priv_li10: '<strong>Minors:</strong> Notely is not directed to children under 13. If we detect a minor’s account, we may suspend it and delete its data.',
    priv_li11: '<strong>Changes:</strong> If we modify this policy, we will update the date above and notify you in the app when the change is important.',
    priv_li12: '<strong>Privacy contact:</strong> For any questions, write to <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Privacidad%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a>.',
    priv_help_title: 'Privacy & your data',
    priv_help_intro: 'This is the Notely Privacy page. Here we explain what data we use and how we protect it:',
    priv_help_li1: '<strong>Account data:</strong> your email and an encrypted password, managed by Supabase Auth.',
    priv_help_li2: '<strong>Your content:</strong> private notes, stories, comments, likes, and profile.',
    priv_help_li3: '<strong>Your rights:</strong> you can access, correct, or delete your information at any time.',
    priv_help_li4: '<strong>Delete your account:</strong> do it from the Account page with verification and confirmation.',
    priv_help_go: 'Read the full policy',
    priv_help_account: 'Manage my account',
    del_title: 'Delete my account',
    del_intro: 'From this page you can delete your <strong>Notely</strong> account and all your data. Choose the option you prefer: direct deletion right now or an email request.',
    direct_title: 'Direct deletion (immediate)',
    direct_sub: 'Enter your account email and password. We will verify your identity and ask you to slide to confirm. Nothing is deleted until you complete the confirmation.',
    direct_email_lbl: 'Your account email *',
    direct_pass_lbl: 'Password *',
    direct_reason_lbl: 'Reason (optional)',
    direct_note: 'Only works for email and password accounts. The exclusive account cannot be deleted here.',
    direct_privacy_note: 'Your password is sent encrypted directly to Supabase to verify your identity. This page does not store it.',
    direct_btn: 'Delete my account now',
    direct_loading: 'Deleting your account...',
    direct_success: 'Your account and all your data were deleted. You can close this page now.',
    direct_err_credentials: 'Incorrect email or password. Please check your credentials and try again.',
    direct_err_confirm: 'Your email is not confirmed yet. Check your inbox or use the email request option.',
    direct_err_exclusive: 'The exclusive account cannot be deleted. Write to joacoxx2340@gmail.com.',
    direct_err_network: 'We could not connect to the server. Check your connection or use the email request option.',
    direct_err_rate: 'Too many attempts in a row. Wait a moment and try again.',
    direct_err_generic: 'The account could not be deleted. Try again or use the email request option.',
    del_modal_title: 'Confirm this is your account',
    del_modal_found_title: 'Account found',
    del_modal_notfound_title: 'We could not verify the account',
    del_modal_account: 'Verified account:',
    del_modal_verifying: 'Verifying your account…',
    del_modal_checking: 'Checking your details…',
    del_modal_verifying_data: 'Verifying your details…',
    del_modal_warn: 'Your account, notes, stories, comments, progress, badges, and virtual gold will be permanently deleted. This action cannot be undone.',
    del_modal_lock_note: 'For your safety, the page is locked while you confirm. Nothing is deleted until you complete the slider.',
    del_slide_lbl: 'Slide the control all the way to confirm',
    del_slide_aria: 'Slide to confirm account deletion',
    del_slide_confirmed: 'Confirmed. Press Delete permanently.',
    del_slide_not: 'Not confirmed. Slide the control all the way to the end.',
    del_modal_cancel: 'Cancel',
    del_modal_final: 'Delete permanently',
    del_modal_deleting: 'Deleting your account and all your data…',
    del_modal_success_title: 'Account deleted',
    del_modal_close: 'Close',
    del_or: 'Prefer to request it by email?',
    del_opt2_t: 'Email request (up to 7 business days)',
    del_opt2_d: 'Fill in the form with your <strong>username</strong>, <strong>encrypted ID</strong>, and reason. <strong>Gmail</strong> will open with the request already written and your details filled in, ready to send.',
    del_app_note: 'You can also delete your account from the app: open <strong>Notely</strong>, tap your <strong>profile photo</strong>, go to the account options, and tap <strong>Delete Account</strong>.',
    del_mail: 'You can also write directly to <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Eliminaci%C3%B3n%20de%20cuenta%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a> from the email associated with your account.',
    lbl_user: 'Username (exactly as shown in the app) *',
    lbl_id: "Your profile's encrypted ID *",
    hint_id: 'This is the unique identifier code displayed on your profile when logged into Notely.',
    lbl_reason: 'Reason for deletion *',
    del_ph_user: 'E.g. WriterNotely',
    del_ph_id: 'Encrypted ID',
    del_ph_reason: 'Reason...',
    del_ph_email: 'youremail@example.com',
    del_ph_pass: 'Your password',
    del_ph_direct_reason: 'E.g. I no longer use the account',
    btn_del: 'Request permanent deletion',
    del_success: 'Gmail opened with the request already written. Review the message and press Send. We will process the deletion within 7 business days.',
    gmail_reopen: 'Gmail did not open? Open it here',
    support_title: 'Support & reports',
    support_intro: 'Do you have a problem with the app or with this website? Tell us what is happening and we will help as soon as possible.',
    support_contact_t: 'Direct contact',
    support_contact_d: 'You can also email us at <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Soporte%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a>. We reply within 7 business days.',
    support_form_title: 'Report a problem',
    support_form_sub: 'Fill in the fields and <strong>Gmail</strong> will open with the report ready to send. The more details you give us, the faster we can help.',
    support_name: 'Your name or in-app username',
    support_email_lbl: 'Your contact email *',
    support_type_lbl: 'What kind of problem do you have? *',
    support_type_app: 'App error or crash',
    support_type_web: 'Website error',
    support_type_account: 'Account or login problem',
    support_type_content: 'Report a story, user, or comment',
    support_type_suggestion: 'Suggestion or improvement',
    support_type_other: 'Other',
    support_desc_lbl: 'Describe the problem *',
    support_desc_hint: 'Include what you were doing, what you expected to happen, and the error message you saw.',
    support_steps_lbl: 'Steps to reproduce it (optional)',
    support_steps_hint: 'If possible, list the exact steps so we can reproduce the problem.',
    support_form_note: 'Fields marked with * are required. We will never ask for your password by email.',
    support_submit: 'Send report by email',
    support_success: 'Gmail opened with the report already written. Review the message and press Send. If it did not open, use the link below.',
    support_faq_title: 'Quick help',
    support_faq1_t: 'I cannot log in',
    support_faq1_d: 'Check that your email and password are correct. If you forgot your password, use the recovery option on the app login screen. If it still fails, send us your username.',
    support_faq2_t: 'I want to delete my account',
    support_faq2_d: 'You can delete it instantly from the app or from the <a href="eliminar-cuenta.html">Account page</a> with your email and password; you can also request deletion by email. Deletion is permanent.',
    support_faq3_t: 'Report content or a user',
    support_faq3_d: 'Send us the username and the story title or a screenshot of the comment. We will review the case under the community guidelines.',
    support_faq4_t: 'The page does not load properly',
    support_faq4_d: 'Refresh the page, try another browser, or disable blockers. If it continues, tell us your device, browser, and what you see on screen.',
    support_cta_title: 'Your privacy matters too',
    support_cta_text: 'Learn how we handle your data or request account deletion whenever you need it.',
    support_cta_delete: 'Delete my account',
    support_help_title: 'How to get help',
    support_help_intro: 'This page is for reporting problems with the app or the website:',
    support_help_li1: '<strong>Form:</strong> choose the problem type, describe it, and send the report by email.',
    support_help_li2: '<strong>Direct email:</strong> you can also write to <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=joacoxx2340%40gmail.com&amp;su=Soporte%20Notely" target="_blank" rel="noopener">joacoxx2340@gmail.com</a>.',
    support_help_li3: '<strong>Response:</strong> we review every report within 7 business days.',
    support_help_go: 'Go to the form',
    support_help_contact: 'Email support',
    modal_page_support_note: 'Cannot find what you need? Visit the <a href="soporte.html">Support</a> page to report a problem or email us directly.',
    support_ph_name: 'E.g. WriterNotely',
    support_ph_email: 'youremail@example.com',
    support_ph_desc: 'Tell us what happened and the error message you saw...',
    support_ph_steps: '1. I opened the app... 2. I tapped Profile... 3. I saw the error...',
    help_del_title: 'How to delete your account',
    help_del_intro: 'You can delete your Notely account and all your data in three ways. Choose the one that is easiest for you:',
    help_del_o1_t: '1. Direct deletion from this page (immediate)',
    help_del_o1_d: 'Enter your email and password and tap Delete my account now. We verify your identity, show you the account we found, and ask you to slide a control to confirm. Nothing is deleted until you complete that confirmation.',
    help_del_o2_t: '2. From the app',
    help_del_o2_d: 'Open Notely and tap your profile photo. Go to the account options, tap Delete account, enter your password, and confirm. Your account and data are deleted immediately.',
    help_del_o3_t: '3. Email request',
    help_del_o3_d: 'Fill in the form with your username, encrypted ID, and reason. Gmail will open with the request ready to send to support. We reply within 7 business days.',
    help_del_note: 'This permanently deletes your account, notes, stories, comments, likes, profile, progress, badges, and virtual gold. This action cannot be undone.',
    help_del_time: 'If you do not receive a reply, check your spam folder or write to us again from the same email address.',
    help_del_go: 'Go to direct deletion',
    help_del_contact: 'Email support',
    modal_page_title: 'What does this page do?',
    modal_page_sub: 'This is the official page for <strong>Notely</strong>:',
    modal_page_li1: '<strong>Short videos:</strong> Sign Up, Log In, Password, Write Note, Browse Posts, Profile, and Ranking.',
    modal_page_li2: '<strong>Unified sections:</strong> Home, How it works, Creator, Support, Privacy, and Account.',
    modal_page_li3: '<strong>Smart zoom:</strong> Point-based loupe on desktop and natural pinch/scroll zoom on mobile.',
    modal_page_contact: 'Contact Support', modal_page_support: 'Go to Support', modal_page_ok: 'Got it', float_help: 'Help / Ayuda',
    footer_rights: 'All rights reserved.',
    footer_privacy: 'Privacy', footer_delete: 'Delete account', footer_contact: 'Support',
    not_found_title: 'Page not found',
    not_found_text: 'The address you opened does not exist or has moved. Go back home or contact us if you need help.',
    not_found_home: 'Back to home',
    not_found_support: 'Go to Support',
    not_found_hint_title: 'Looking for another page?',
    not_found_hint: 'From the home page you can open the guide, the privacy policy, and the account deletion page.'
  }
};

let currentLang = localStorage.getItem('notely_lang') || 'es';
let currentVideoIndex = 0;
let currentZoom = 1;
let currentFontScale = parseFloat(localStorage.getItem('notely_font') || '1') || 1;
const isTouchDevice = () => window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

function setLanguage(lang) {
  if (!sharedTranslations[lang]) lang = 'es';
  currentLang = lang;
  localStorage.setItem('notely_lang', lang);
  document.documentElement.lang = lang;

  const esBtn = document.getElementById('btn-es');
  const enBtn = document.getElementById('btn-en');
  if (esBtn) {
    esBtn.classList.toggle('active', lang === 'es');
    esBtn.setAttribute('aria-pressed', String(lang === 'es'));
  }
  if (enBtn) {
    enBtn.classList.toggle('active', lang === 'en');
    enBtn.setAttribute('aria-pressed', String(lang === 'en'));
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (sharedTranslations[lang] && sharedTranslations[lang][key]) {
      el.innerHTML = sharedTranslations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (sharedTranslations[lang] && sharedTranslations[lang][key]) {
      el.setAttribute('placeholder', sharedTranslations[lang][key]);
    }
  });

  syncTooltips();
  updateVideoChapterMeta(currentVideoIndex);
  renderVideoNotice();
}

function changeFontSize(delta) {
  currentFontScale = Math.min(1.35, Math.max(0.85, +(currentFontScale + delta).toFixed(2)));
  localStorage.setItem('notely_font', String(currentFontScale));
  document.documentElement.style.setProperty('--font-scale', currentFontScale);
}

function resetFontSize() {
  currentFontScale = 1;
  localStorage.setItem('notely_font', '1');
  document.documentElement.style.setProperty('--font-scale', 1);
}

function openDrawer() {
  document.getElementById('sideDrawer')?.classList.add('open');
  document.getElementById('drawerBackdrop')?.classList.add('open');
  document.getElementById('hamburgerBtn')?.setAttribute('aria-expanded', 'true');
}

function closeDrawer() {
  document.getElementById('sideDrawer')?.classList.remove('open');
  document.getElementById('drawerBackdrop')?.classList.remove('open');
  document.getElementById('hamburgerBtn')?.setAttribute('aria-expanded', 'false');
}

function openPageInfoModal() {
  document.getElementById('pageInfoOverlay')?.classList.add('open');
}

function closePageInfoModal() {
  document.getElementById('pageInfoOverlay')?.classList.remove('open');
}

function handlePageInfoBackdropClick(e) {
  if (e.target.id === 'pageInfoOverlay') closePageInfoModal();
}

/* --------------------------------------------------------------------------
   Video: muestra un aviso elegante mientras los MP4 no estén disponibles.
   En cuanto exista video/1-registrarse.mp4, el reproductor aparecerá solo.
   -------------------------------------------------------------------------- */
function renderVideoNotice() {
  const notice = document.querySelector('.video-stage .video-notice');
  if (!notice) return;
  const title = notice.querySelector('strong');
  const desc = notice.querySelector('p');
  const t = sharedTranslations[currentLang] || sharedTranslations.es;
  if (title) title.textContent = t.video_soon_title;
  if (desc) desc.textContent = t.video_soon_desc;
}

/* Comprueba si el MP4 existe antes de asignarlo al reproductor, para no
   dejar un reproductor vacío cuando el tutorial aún no está grabado. */
const videoAvailability = new Map();
async function videoExists(src) {
  if (videoAvailability.has(src)) return videoAvailability.get(src);
  let available = false;
  try {
    const res = await fetch(src, { method: 'HEAD', cache: 'no-store' });
    available = res.ok;
  } catch (_) {
    available = false;
  }
  videoAvailability.set(src, available);
  return available;
}

function ensureVideoNotice() {
  document.querySelectorAll('.video-stage').forEach(stage => {
    if (!stage.querySelector('.video-notice')) {
      const notice = document.createElement('div');
      notice.className = 'video-notice';
      notice.innerHTML =
        '<span class="video-notice-icon" data-icon="play" aria-hidden="true"></span>' +
        '<strong></strong>' +
        '<p></p>';
      stage.appendChild(notice);
    }
    const player = stage.querySelector('video');
    if (player) {
      const markReady = () => stage.classList.add('video-ready');
      const markUnavailable = () => stage.classList.remove('video-ready');
      player.addEventListener('loadeddata', markReady);
      player.addEventListener('canplay', markReady);
      player.addEventListener('error', markUnavailable);
      const source = player.querySelector('source');
      if (source) source.addEventListener('error', markUnavailable);
    }
  });
  renderVideoNotice();
}

function updateVideoChapterMeta(index) {
  const item = videoPlaylist[index];
  if (!item || !document.getElementById('videoChapterTitle')) return;
  document.getElementById('videoChapterTitle').textContent = currentLang === 'en' ? item.title_en : item.title_es;
  document.getElementById('videoChapterDesc').textContent = currentLang === 'en' ? item.desc_en : item.desc_es;
  document.getElementById('videoCounterLabel').textContent = `${index + 1} / ${videoPlaylist.length}`;
  const prev = document.getElementById('prevVideoBtn');
  const next = document.getElementById('nextVideoBtn');
  if (prev) prev.disabled = index === 0;
  if (next) next.disabled = index === videoPlaylist.length - 1;
  document.querySelectorAll('#videoChaptersBar .chapter-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
    btn.setAttribute('aria-pressed', String(i === index));
  });
}

function selectVideoChapter(index, autoPlay = true) {
  if (index < 0 || index >= videoPlaylist.length) return;
  currentVideoIndex = index;
  const item = videoPlaylist[index];
  const player = document.getElementById('demoVideoPlayer');
  const source = document.getElementById('demoVideoSource');
  const stage = player?.closest('.video-stage');
  updateVideoChapterMeta(index);

  if (!player || !source) return;
  stage?.classList.remove('video-ready');
  player.pause();

  /* Solo carga el MP4 si realmente existe: mientras no esté grabado,
     el modal muestra el aviso "Próximamente" sin reproductor vacío. */
  videoExists(item.src).then(available => {
    if (currentVideoIndex !== index) return;
    if (!document.getElementById('videoOverlay')?.classList.contains('open')) return;
    if (!available) {
      source.removeAttribute('src');
      player.removeAttribute('src');
      try { player.load(); } catch (_) { /* noop */ }
      return;
    }
    source.src = item.src;
    player.load();
    if (autoPlay) {
      const attempt = player.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    }
  });
}

function stepVideoChapter(delta) {
  selectVideoChapter(currentVideoIndex + delta, true);
}

function openVideoModal(startIndex = 0) {
  document.getElementById('videoOverlay')?.classList.add('open');
  selectVideoChapter(startIndex, true);
}

function closeVideoModal() {
  const player = document.getElementById('demoVideoPlayer');
  document.getElementById('videoOverlay')?.classList.remove('open');
  if (player) {
    player.pause();
    player.currentTime = 0;
  }
}

function handleVideoBackdropClick(e) {
  if (e.target.id === 'videoOverlay') closeVideoModal();
}

/* --------------------------------------------------------------------------
   Visor de capturas con lupa (PC) y zoom natural (móvil)
   -------------------------------------------------------------------------- */
const stageEl = document.getElementById('lightboxStage');
const imgEl = document.getElementById('lightboxImg');

function openLightbox(src, caption) {
  if (!imgEl) return;
  imgEl.src = src;
  imgEl.alt = caption;
  const cap = document.getElementById('lightboxCaption');
  if (cap) cap.textContent = caption;
  resetZoom();
  document.getElementById('lightboxOverlay')?.classList.add('open');
}

function closeLightbox() {
  resetZoom();
  document.getElementById('lightboxOverlay')?.classList.remove('open');
  if (imgEl) imgEl.src = '';
}

function handleBackdropClick(e) {
  if (e.target.id === 'lightboxOverlay') closeLightbox();
}

function applyZoomAtPoint(newZoom, xPct = 50, yPct = 50) {
  if (!imgEl || !stageEl) return;
  currentZoom = Math.min(3.5, Math.max(1, +newZoom.toFixed(2)));
  if (isTouchDevice()) {
    imgEl.style.transformOrigin = 'center center';
    imgEl.style.transform = currentZoom > 1 ? `scale(${currentZoom})` : 'none';
    stageEl.classList.remove('loupe-active', 'zoomed');
  } else {
    stageEl.classList.add('loupe-active');
    stageEl.classList.toggle('zoomed', currentZoom > 1);
    imgEl.style.transformOrigin = `${xPct}% ${yPct}%`;
    imgEl.style.transform = currentZoom > 1 ? `scale(${currentZoom})` : 'none';
  }
  const label = document.getElementById('zoomLevelLabel');
  if (label) label.textContent = `${Math.round(currentZoom * 100)}%`;
}

function adjustZoom(delta) {
  applyZoomAtPoint(currentZoom + delta, 50, 50);
}

function resetZoom() {
  applyZoomAtPoint(1, 50, 50);
}

if (imgEl) {
  imgEl.addEventListener('mousemove', (e) => {
    if (isTouchDevice() || currentZoom <= 1) return;
    const r = imgEl.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
    imgEl.style.transformOrigin = `${x.toFixed(1)}% ${y.toFixed(1)}%`;
  });

  imgEl.addEventListener('click', (e) => {
    if (isTouchDevice()) return;
    const r = imgEl.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
    if (currentZoom <= 1) applyZoomAtPoint(2.2, x, y);
    else resetZoom();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeVideoModal();
    closePageInfoModal();
    closeDrawer();
    cancelDeleteConfirmation();
  }
});

/* --------------------------------------------------------------------------
   Eliminación de cuenta vía web
   -------------------------------------------------------------------------- */
/* --------------------------------------------------------------------------
   Borrado directo: verificar identidad, bloquear la página y confirmar con
   un deslizador. Nada se borra hasta completar el gesto.
   -------------------------------------------------------------------------- */
const DELETE_SLIDE_RATIO = 0.92;
let deleteScrollY = 0;
let deleteAccessToken = '';
let deleteVerifiedEmail = '';
let deleteInProgress = false;
let deleteSlideOffset = 0;
let deleteSlideConfirmed = false;
let deleteSlidePointer = null;
let deleteAuthAbort = null;

function deleteTexts() {
  return sharedTranslations[currentLang] || sharedTranslations.es;
}

/* Bloquea el scroll de la página sin saltar al inicio. */
function lockPageScroll() {
  if (document.body.classList.contains('scroll-locked')) return;
  deleteScrollY = window.scrollY || window.pageYOffset || 0;
  document.body.style.top = `-${deleteScrollY}px`;
  document.body.classList.add('scroll-locked');
}

function unlockPageScroll() {
  if (!document.body.classList.contains('scroll-locked')) return;
  document.body.classList.remove('scroll-locked');
  document.body.style.top = '';
  window.scrollTo(0, deleteScrollY);
}

function setDeleteModalStatus(state, message) {
  const box = document.getElementById('deleteConfirmStatus');
  if (!box) return;
  box.className = 'form-status delete-confirm-status' + (state ? ' is-' + state : '');
  box.textContent = message || '';
  box.style.display = message ? 'block' : 'none';
}

function setDeleteSlideStatus(state, message) {
  const box = document.getElementById('deleteSlideStatus');
  if (!box) return;
  box.className = 'delete-slide-status' + (state ? ' is-' + state : '');
  box.textContent = message || '';
}

function deleteMaxTravel() {
  const track = document.getElementById('deleteSlideTrack');
  const handle = document.getElementById('deleteSlideHandle');
  if (!track || !handle) return 0;
  return Math.max(0, track.clientWidth - handle.offsetWidth - 8);
}

function setDeleteSlideOffset(offset) {
  const track = document.getElementById('deleteSlideTrack');
  const handle = document.getElementById('deleteSlideHandle');
  if (!track || !handle) return;
  const max = deleteMaxTravel();
  deleteSlideOffset = Math.max(0, Math.min(max, offset));
  handle.style.transform = `translateX(${deleteSlideOffset}px)`;
  track.style.setProperty('--slide-progress', `${max ? (deleteSlideOffset / max) * 100 : 0}%`);
  handle.setAttribute('aria-valuenow', String(Math.round(max ? (deleteSlideOffset / max) * 100 : 0)));
}

function setDeleteHandleIcon(name) {
  const slot = document.querySelector('#deleteSlideHandle [data-icon]');
  if (!slot || !ICONS[name]) return;
  slot.setAttribute('data-icon', name);
  slot.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
}

function setDeleteConfirmIcon(name, state) {
  const box = document.querySelector('.delete-confirm-icon');
  if (!box) return;
  box.classList.remove('is-success', 'is-error');
  if (state) box.classList.add('is-' + state);
  const slot = box.querySelector('[data-icon]');
  if (!slot || !ICONS[name]) return;
  slot.setAttribute('data-icon', name);
  slot.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
}

function resetDeleteSlide() {
  const track = document.getElementById('deleteSlideTrack');
  const handle = document.getElementById('deleteSlideHandle');
  const finalBtn = document.getElementById('deleteFinalBtn');
  deleteSlideConfirmed = false;
  deleteSlideOffset = 0;
  track?.classList.remove('is-confirmed', 'is-dragging');
  setDeleteSlideOffset(0);
  handle?.setAttribute('aria-disabled', 'false');
  setDeleteHandleIcon('arrow-right');
  if (finalBtn) finalBtn.disabled = true;
  setDeleteSlideStatus('', '');
}

function completeDeleteSlide() {
  const t = deleteTexts();
  const track = document.getElementById('deleteSlideTrack');
  const handle = document.getElementById('deleteSlideHandle');
  const finalBtn = document.getElementById('deleteFinalBtn');
  setDeleteSlideOffset(deleteMaxTravel());
  deleteSlideConfirmed = true;
  track?.classList.add('is-confirmed');
  handle?.setAttribute('aria-valuenow', '100');
  setDeleteHandleIcon('check');
  if (finalBtn) finalBtn.disabled = false;
  setDeleteSlideStatus('success', t.del_slide_confirmed);
}

function setDeleteCancelLabel(closeMode) {
  const label = document.getElementById('deleteCancelLabel');
  if (!label) return;
  const t = deleteTexts();
  if (closeMode) {
    label.removeAttribute('data-i18n');
    label.textContent = t.del_modal_close;
  } else {
    label.setAttribute('data-i18n', 'del_modal_cancel');
    label.textContent = t.del_modal_cancel;
  }
}

function openDeleteConfirmModal(email) {
  const overlay = document.getElementById('deleteConfirmOverlay');
  if (!overlay) return;
  const t = deleteTexts();
  deleteVerifiedEmail = email;
  deleteAccessToken = '';
  deleteInProgress = false;
  deleteAuthAbort = null;

  const title = document.getElementById('deleteConfirmTitle');
  const account = document.getElementById('deleteConfirmAccount');
  const accountText = document.getElementById('deleteConfirmAccountText');
  const verify = document.getElementById('deleteVerifyState');
  const verifyText = document.getElementById('deleteVerifyText');
  const slide = document.getElementById('deleteSlideWrap');
  const finalBtn = document.getElementById('deleteFinalBtn');
  const cancelBtn = document.getElementById('deleteCancelBtn');
  const handle = document.getElementById('deleteSlideHandle');
  const lockNote = document.getElementById('deleteConfirmLockNote');
  const warn = document.getElementById('deleteConfirmWarn');

  if (title) title.textContent = t.del_modal_title;
  if (account) account.hidden = true;
  if (accountText) accountText.textContent = '';
  if (verify) verify.hidden = false;
  if (verifyText) verifyText.textContent = t.del_modal_checking;
  if (slide) slide.hidden = true;
  if (warn) warn.hidden = false;
  if (lockNote) lockNote.hidden = false;
  setDeleteConfirmIcon('alert-triangle', '');
  if (finalBtn) {
    finalBtn.hidden = true;
    finalBtn.disabled = true;
  }
  if (cancelBtn) cancelBtn.disabled = false;
  if (handle) handle.setAttribute('aria-label', t.del_slide_aria);
  setDeleteCancelLabel(false);
  resetDeleteSlide();
  setDeleteModalStatus('', '');
  overlay.classList.add('open');
  lockPageScroll();
  cancelBtn?.focus({ preventScroll: true });
}

function closeDeleteConfirmModal() {
  const overlay = document.getElementById('deleteConfirmOverlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  unlockPageScroll();
  resetDeleteSlide();
  setDeleteModalStatus('', '');
  clearDeletePassword();
}

function clearDeletePassword() {
  const password = document.getElementById('directPassword');
  if (password) password.value = '';
}

function cancelDeleteConfirmation() {
  if (deleteInProgress) return;
  if (deleteAuthAbort) {
    deleteAuthAbort.abort();
    deleteAuthAbort = null;
  }
  deleteAccessToken = '';
  deleteVerifiedEmail = '';
  closeDeleteConfirmModal();
}

async function verifyDeleteAccount(email, password) {
  const t = deleteTexts();
  const verify = document.getElementById('deleteVerifyState');
  const verifyText = document.getElementById('deleteVerifyText');
  const slide = document.getElementById('deleteSlideWrap');
  const finalBtn = document.getElementById('deleteFinalBtn');
  const account = document.getElementById('deleteConfirmAccount');
  const accountText = document.getElementById('deleteConfirmAccountText');
  const title = document.getElementById('deleteConfirmTitle');
  const handle = document.getElementById('deleteSlideHandle');
  const startedAt = Date.now();

  if (verifyText) verifyText.textContent = t.del_modal_checking;
  const stageTimer = setTimeout(() => {
    if (verifyText) verifyText.textContent = t.del_modal_verifying_data;
  }, 350);

  /* Deja ver las dos etapas aunque la respuesta llegue muy rápido. */
  const waitForStage = async () => {
    const elapsed = Date.now() - startedAt;
    if (elapsed < 750) {
      await new Promise(resolve => setTimeout(resolve, 750 - elapsed));
    }
  };

  deleteAuthAbort = new AbortController();
  const { signal } = deleteAuthAbort;

  try {
    const authRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY },
      body: JSON.stringify({ email, password }),
      signal
    });
    const authData = await authRes.json().catch(() => null);

    if (authRes.status === 429) throw new Error('rate');

    if (!authRes.ok || !authData || !authData.access_token) {
      const code = authData ? (authData.error_code || authData.error || '') : '';
      if (code === 'email_not_confirmed' || code === 'email_not_verified') {
        throw new Error('confirm');
      }
      throw new Error('credentials');
    }

    await waitForStage();
    deleteAccessToken = authData.access_token;
    deleteVerifiedEmail = (authData.user && authData.user.email ? authData.user.email : email).trim();
    clearDeletePassword();

    if (verify) verify.hidden = true;
    if (title) title.textContent = t.del_modal_found_title;
    if (account) account.hidden = false;
    if (accountText) accountText.textContent = `${t.del_modal_account} ${deleteVerifiedEmail}`;
    if (handle) handle.setAttribute('aria-label', t.del_slide_aria);
    if (slide) slide.hidden = false;
    if (finalBtn) {
      finalBtn.hidden = false;
      finalBtn.disabled = true;
    }
    setDeleteConfirmIcon('check', 'success');
    setDeleteModalStatus('', '');
  } catch (error) {
    if (error.name === 'AbortError') return;
    await waitForStage();
    clearDeletePassword();
    const isNetwork = error instanceof TypeError;
    const known = {
      credentials: t.direct_err_credentials,
      confirm: t.direct_err_confirm,
      rate: t.direct_err_rate
    };
    if (verify) verify.hidden = true;
    if (title) title.textContent = t.del_modal_notfound_title;
    if (slide) slide.hidden = true;
    if (finalBtn) finalBtn.hidden = true;
    const lockNote = document.getElementById('deleteConfirmLockNote');
    if (lockNote) lockNote.hidden = true;
    const warn = document.getElementById('deleteConfirmWarn');
    if (warn) warn.hidden = true;
    setDeleteConfirmIcon('x', 'error');
    setDeleteCancelLabel(true);
    setDeleteModalStatus('error', isNetwork ? t.direct_err_network : (known[error.message] || t.direct_err_credentials));
  } finally {
    clearTimeout(stageTimer);
    deleteAuthAbort = null;
  }
}

/* El formulario ya no borra: valida los datos, abre el modal y verifica la
   cuenta. El borrado real solo ocurre tras deslizar y confirmar. */
function handleDirectDelete(event) {
  event.preventDefault();
  const form = event.currentTarget || document.getElementById('directDeleteForm');
  if (form && typeof form.checkValidity === 'function' && !form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const email = (document.getElementById('directEmail')?.value || '').trim();
  const password = document.getElementById('directPassword')?.value || '';
  if (!email || !password) return;
  openDeleteConfirmModal(email);
  verifyDeleteAccount(email, password);
}

/* Borrado real: usa el token verificado y ejecuta delete_my_account. */
async function confirmDirectDelete() {
  if (deleteInProgress || !deleteSlideConfirmed || !deleteAccessToken) return;
  const t = deleteTexts();
  const finalBtn = document.getElementById('deleteFinalBtn');
  const cancelBtn = document.getElementById('deleteCancelBtn');
  const handle = document.getElementById('deleteSlideHandle');
  const slide = document.getElementById('deleteSlideWrap');
  const warn = document.getElementById('deleteConfirmWarn');
  const account = document.getElementById('deleteConfirmAccount');
  const title = document.getElementById('deleteConfirmTitle');
  const reasonInput = (document.getElementById('directReason')?.value || '').trim();
  const reason = reasonInput || 'web_user_request';

  deleteInProgress = true;
  if (finalBtn) finalBtn.disabled = true;
  if (cancelBtn) cancelBtn.disabled = true;
  if (handle) handle.setAttribute('aria-disabled', 'true');
  setDeleteSlideStatus('', '');
  setDeleteModalStatus('loading', t.del_modal_deleting);

  try {
    const rpcRes = await fetch(`${SUPABASE_URL}/rest/v1/rpc/delete_my_account`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${deleteAccessToken}`
      },
      body: JSON.stringify({ p_reason: reason })
    });

    if (!rpcRes.ok) {
      const rpcData = await rpcRes.json().catch(() => null);
      const message = String((rpcData && (rpcData.message || rpcData.error)) || '');
      const code = String((rpcData && rpcData.code) || '');
      if (code === '22023' || /exclusiv/i.test(message)) throw new Error('exclusive');
      if (rpcRes.status === 401) throw new Error('credentials');
      throw new Error('generic');
    }

    // La cuenta ya no existe; cerramos la sesión por cortesía.
    fetch(`${SUPABASE_URL}/auth/v1/logout`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${deleteAccessToken}` }
    }).catch(() => {});

    deleteAccessToken = '';
    setDeleteModalStatus('success', t.direct_success);
    if (title) title.textContent = t.del_modal_success_title;
    if (account) account.hidden = true;
    if (warn) warn.hidden = true;
    if (slide) slide.hidden = true;
    if (finalBtn) finalBtn.hidden = true;
    const lockNote = document.getElementById('deleteConfirmLockNote');
    if (lockNote) lockNote.hidden = true;
    setDeleteCancelLabel(true);
    const form = document.getElementById('directDeleteForm');
    if (form) form.reset();
    const password = document.getElementById('directPassword');
    if (password) password.value = '';
  } catch (error) {
    const isNetwork = error instanceof TypeError;
    const known = {
      credentials: t.direct_err_credentials,
      exclusive: t.direct_err_exclusive,
      generic: t.direct_err_generic
    };
    setDeleteModalStatus('error', isNetwork ? t.direct_err_network : (known[error.message] || t.direct_err_generic));
    if (finalBtn) finalBtn.disabled = false;
    if (handle) handle.setAttribute('aria-disabled', 'false');
  } finally {
    deleteInProgress = false;
    if (cancelBtn) cancelBtn.disabled = false;
  }
}

/* Deslizador táctil, con ratón y con teclado (flechas, Inicio y Fin). */
function initDeleteSlide() {
  const track = document.getElementById('deleteSlideTrack');
  const handle = document.getElementById('deleteSlideHandle');
  const finalBtn = document.getElementById('deleteFinalBtn');
  if (!track || !handle) return;

  const release = (event) => {
    if (!deleteSlidePointer || (event && event.pointerId !== deleteSlidePointer.id)) return;
    deleteSlidePointer = null;
    track.classList.remove('is-dragging');
    if (deleteSlideConfirmed) return;
    if (deleteSlideOffset >= deleteMaxTravel() * DELETE_SLIDE_RATIO) {
      completeDeleteSlide();
    } else {
      resetDeleteSlide();
      setDeleteSlideStatus('error', deleteTexts().del_slide_not);
    }
  };

  handle.addEventListener('pointerdown', (event) => {
    if (deleteInProgress || deleteSlideConfirmed) return;
    event.preventDefault();
    deleteSlidePointer = {
      id: event.pointerId,
      startX: event.clientX,
      startOffset: deleteSlideOffset
    };
    handle.setPointerCapture?.(event.pointerId);
    track.classList.add('is-dragging');
    handle.focus({ preventScroll: true });
  });

  handle.addEventListener('pointermove', (event) => {
    if (!deleteSlidePointer || event.pointerId !== deleteSlidePointer.id) return;
    setDeleteSlideOffset(deleteSlidePointer.startOffset + (event.clientX - deleteSlidePointer.startX));
  });

  handle.addEventListener('pointerup', release);
  handle.addEventListener('pointercancel', release);
  handle.addEventListener('lostpointercapture', release);

  handle.addEventListener('keydown', (event) => {
    if (deleteInProgress) return;
    const t = deleteTexts();
    const max = deleteMaxTravel();
    const step = Math.max(24, max * 0.12);

    if (deleteSlideConfirmed) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        confirmDirectDelete();
      } else if (event.key === 'ArrowLeft' || event.key === 'Home') {
        event.preventDefault();
        deleteSlideConfirmed = false;
        track.classList.remove('is-confirmed');
        setDeleteHandleIcon('arrow-right');
        if (finalBtn) finalBtn.disabled = true;
        setDeleteSlideOffset(0);
        setDeleteSlideStatus('', '');
      }
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      setDeleteSlideOffset(deleteSlideOffset + step);
      if (deleteSlideOffset >= max - 1) completeDeleteSlide();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      setDeleteSlideOffset(deleteSlideOffset - step);
    } else if (event.key === 'End') {
      event.preventDefault();
      completeDeleteSlide();
    } else if (event.key === 'Home') {
      event.preventDefault();
      setDeleteSlideOffset(0);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setDeleteSlideStatus('error', t.del_slide_not);
    }
  });

  window.addEventListener('resize', () => {
    if (!track.offsetParent) return;
    setDeleteSlideOffset(deleteSlideConfirmed ? deleteMaxTravel() : deleteSlideOffset);
  });
}

/* Abre Gmail web con el mensaje ya redactado. Si el navegador bloquea la
   pestaña, el enlace de respaldo queda visible debajo del formulario. */
function buildGmailComposeUrl(subject, body) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    tf: '1',
    to: SUPPORT_EMAIL,
    su: subject,
    body
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function openGmailDraft(subject, body, fallbackId) {
  const url = buildGmailComposeUrl(subject, body);
  const fallback = fallbackId ? document.getElementById(fallbackId) : null;
  if (fallback) {
    fallback.href = url;
    fallback.hidden = false;
  }
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function handleDeleteRequest(event) {
  event.preventDefault();
  const username = document.getElementById('username').value.trim();
  const encryptedId = document.getElementById('encryptedId').value.trim();
  const reason = document.getElementById('reason').value.trim();
  const subject = `Account Deletion Request / Eliminación Notely - ${username}`;
  const body =
    'Hello Notely Support,\n\nI request the permanent deletion of my account and all associated data.\n\n' +
    `• In-app Username: ${username}\n• Encrypted Profile ID: ${encryptedId}\n• Reason: ${reason}\n\nThank you.`;
  openGmailDraft(subject, body, 'deleteGmailFallback');
  const success = document.getElementById('successMsg');
  if (success) success.style.display = 'block';
}

/* --------------------------------------------------------------------------
   Reporte de problemas desde la página de soporte
   -------------------------------------------------------------------------- */
function handleSupportRequest(event) {
  event.preventDefault();
  const name = document.getElementById('supportName')?.value.trim() || 'Not provided';
  const email = document.getElementById('supportEmail')?.value.trim() || '';
  const typeSelect = document.getElementById('supportType');
  const type = typeSelect?.options[typeSelect.selectedIndex]?.text || 'Other';
  const description = document.getElementById('supportDescription')?.value.trim() || '';
  const steps = document.getElementById('supportSteps')?.value.trim() || 'Not provided';

  const subject = `Notely Support - ${type}`;
  const body =
    'Hello Notely Support,\n\n' +
    `• Name / username: ${name}\n• Contact email: ${email}\n• Problem type: ${type}\n\n` +
    `Description:\n${description}\n\n` +
    `Steps to reproduce:\n${steps}\n\n` +
    '---\nSent from the Notely support page.';
  openGmailDraft(subject, body, 'supportGmailFallback');

  const success = document.getElementById('supportSuccessMsg');
  if (success) success.style.display = 'block';
}

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const focusable = section.querySelector('input, textarea, select, a, button');
  if (focusable) setTimeout(() => focusable.focus({ preventScroll: true }), 450);
}

function goToSupportForm() {
  closePageInfoModal();
  scrollToSection('supportForm');
}

function goToDeleteForm() {
  closePageInfoModal();
  scrollToSection('directDeleteForm');
}

/* Mantiene el foco dentro del modal de borrado mientras está abierto. */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const overlay = document.getElementById('deleteConfirmOverlay');
  if (!overlay || !overlay.classList.contains('open')) return;
  const focusables = Array.from(
    overlay.querySelectorAll('button:not([disabled]):not([hidden]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ).filter(el => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

/* --------------------------------------------------------------------------
   Inicialización
   -------------------------------------------------------------------------- */
ensureVideoNotice();
initDeleteSlide();
applyTooltips();
setLanguage(currentLang);
hydrateIcons();
document.documentElement.style.setProperty('--font-scale', currentFontScale);

/* --------------------------------------------------------------------------
   Página App: versión, tamaño y enlace de descarga desde GitHub Releases
   -------------------------------------------------------------------------- */
async function initAppPage() {
  const versionEl = document.getElementById('appVersion');
  if (!versionEl) return;
  const repo = 'programas2024/notely-web';
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) return;
    const data = await res.json();
    const apk = (data.assets || []).find(a => /\.apk$/i.test(a.name));
    const tag = (data.tag_name || '').replace(/^v/i, '');
    if (tag) versionEl.textContent = tag;
    if (!apk) return;

    const link = document.getElementById('appAndroidLink');
    if (link) link.href = apk.browser_download_url;

    const size = document.getElementById('appSize');
    if (size) size.textContent = `${(apk.size / (1024 * 1024)).toFixed(1)} MB`;

    const date = document.getElementById('appReleaseDate');
    if (date && data.published_at) {
      date.textContent = new Date(data.published_at).toLocaleDateString(
        currentLang === 'en' ? 'en-US' : 'es-CO',
        { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }
      );
    }

    const sha = document.getElementById('appSha');
    if (sha && apk.digest) sha.textContent = apk.digest.replace(/^sha256:/i, '');
  } catch (err) {
    /* Sin conexión o límite de la API: se mantiene la información estática. */
  }
}

function copyAppSha(btn) {
  const code = document.getElementById('appSha');
  if (!code) return;
  const text = code.textContent.trim();
  const t = sharedTranslations[currentLang] || sharedTranslations.es;
  const finish = (ok) => {
    if (!btn) return;
    const original = btn.textContent;
    btn.textContent = ok ? (t.app_copied || 'Copiado') : (t.app_copy_failed || 'Error');
    setTimeout(() => { btn.textContent = original; }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => finish(true)).catch(() => finish(false));
  } else {
    finish(false);
  }
}

initAppPage();
