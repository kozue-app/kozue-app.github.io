// Ayuda de kozue.app en español (el original; los demás idiomas son traducciones de este).
// Marcas: `código`, **negrita**, [texto](url). Los nombres entre «» son los de la app en este idioma.
export default {
  nav: 'Ayuda',
  changes: 'Novedades',
  title: 'Ayuda · Kozue',
  description: 'Cómo conectar Kozue con Miniflux, FreshRSS, Inoreader, Feedbin, Nextcloud News, NewsBlur, Tiny Tiny RSS o Fever, o usarlo sin servidor, y respuestas a las preguntas frecuentes.',
  h1: 'Ayuda',
  toc: 'En esta página',
  guidesH: 'Conectar tu servicio',
  guidesIntro: 'La primera vez que abres Kozue te pregunta qué servicio usas. Para añadir otra cuenta más tarde: el botón «Ajustes», arriba en la barra lateral, y luego «Conexión» → «Añadir cuenta». Puedes tener varias y pasar de una a otra pulsando el logo de Kozue.',
  inService: 'En {s}',
  inServer: 'En tu servidor',
  inKozue: 'En Kozue',
  guides: [
    {
      id: 'local', h: 'Sin servidor',
      p: 'Kozue descarga tus feeds él mismo y lo guarda todo en tu PC. No necesitas registrarte en nada.',
      kozue: [
        'Elige «Sin servidor» y pulsa «Empezar sin servidor».',
        'Añade fuentes con el botón **+** de la barra lateral: vale la dirección del feed o la de la web, y Kozue encuentra su feed.',
        'Si vienes de otro lector, importa tus suscripciones con «Importar OPML…».',
      ],
      note: 'Funciona todo, también el texto completo. Lo único que no hay es sincronización con otros dispositivos: para eso, usa un servicio.',
    },
    {
      id: 'miniflux', h: 'Miniflux',
      service: [
        'Abre «Ajustes» → «Claves API» y crea una clave nueva (por ejemplo, con el nombre Kozue).',
        'Copia la clave.',
      ],
      kozue: [
        '«Servicio»: Miniflux.',
        '«URL del servidor»: la dirección con la que entras en Miniflux, sin `/v1` (por ejemplo, `https://miniflux.example.com`).',
        '«API key»: la clave que acabas de copiar.',
      ],
      note: 'Con Miniflux funciona todo: texto completo, búsqueda en el servidor y sincronización de etiquetas, enlaces y filtros entre tus PC.',
    },
    {
      id: 'freshrss', h: 'FreshRSS',
      service: [
        'Como administrador, en «Administración» → «Autenticación», activa el acceso a la API.',
        'En tu perfil, ponle una contraseña de API. Es distinta de la de entrar en la web.',
      ],
      kozue: [
        '«Servicio»: API de Google Reader.',
        '«URL del servidor»: la dirección de tu FreshRSS terminada en `/api/greader.php` (por ejemplo, `https://freshrss.example.com/api/greader.php`). FreshRSS la enseña en tu perfil.',
        '«Usuario o correo»: tu usuario de FreshRSS. «Contraseña»: la contraseña de API.',
      ],
      note: 'FreshRSS también tiene API de Fever (ver más abajo), pero con la de Google Reader puedes además añadir fuentes y carpetas.',
    },
    {
      id: 'greader', h: 'The Old Reader, BazQux y otros con API de Google Reader',
      kozue: [
        '«Servicio»: API de Google Reader.',
        '«URL del servidor»: `https://theoldreader.com` para The Old Reader o `https://bazqux.com` para BazQux.',
        '«Usuario o correo» y «Contraseña»: los de tu cuenta.',
      ],
      note: 'Miniflux también tiene esta API: actívala en Miniflux en «Ajustes» → «Integraciones» → «Google Reader», con un usuario y una contraseña propios, y usa la dirección de tu Miniflux. Aun así, con Miniflux es mejor su conexión propia, que tiene más funciones.',
    },
    {
      id: 'inoreader', h: 'Inoreader',
      service: [
        'Abre «Preferencias» → «Desarrollador» y crea una app (el nombre da igual, por ejemplo Kozue).',
        'Copia su App ID y su App Key.',
        'Si entras en Inoreader con Google o Apple, ponle antes una contraseña a tu cuenta: Kozue entra con correo y contraseña.',
      ],
      kozue: [
        '«Servicio»: Inoreader. La «URL del servidor» puede quedarse vacía.',
        '«Usuario o correo» y «Contraseña»: los de tu cuenta de Inoreader.',
        '«App ID» y «App Key»: los de tu app.',
      ],
    },
    {
      id: 'nextcloud', h: 'Nextcloud News',
      service: [
        'Instala la app News en tu Nextcloud, si no la tienes.',
        'En «Ajustes personales» → «Seguridad» → «Dispositivos y sesiones», crea una contraseña de aplicación con el nombre Kozue.',
      ],
      kozue: [
        '«Servicio»: Nextcloud News.',
        '«URL del servidor»: la dirección principal de tu Nextcloud (por ejemplo, `https://nube.example.com`).',
        '«Usuario o correo»: tu usuario de Nextcloud. «Contraseña»: la contraseña de aplicación.',
      ],
    },
    {
      id: 'feedbin', h: 'Feedbin',
      kozue: [
        '«Servicio»: Feedbin. La «URL del servidor» puede quedarse vacía.',
        '«Usuario o correo» y «Contraseña»: el correo y la contraseña de tu cuenta de Feedbin.',
      ],
      note: 'Feedbin ofrece texto completo. Sus etiquetas salen en Kozue como carpetas.',
    },
    {
      id: 'newsblur', h: 'NewsBlur',
      kozue: [
        '«Servicio»: NewsBlur. Deja vacía la «URL del servidor», salvo que tengas tu propio servidor de NewsBlur.',
        '«Usuario o correo» y «Contraseña»: los de tu cuenta de NewsBlur.',
      ],
      note: 'NewsBlur ofrece texto completo.',
    },
    {
      id: 'ttrss', h: 'Tiny Tiny RSS',
      service: [
        'En «Preferencias», activa «Habilitar API» y guarda.',
      ],
      kozue: [
        '«Servicio»: Tiny Tiny RSS.',
        '«URL del servidor»: la dirección con la que abres Tiny Tiny RSS (por ejemplo, `https://example.com/tt-rss`).',
        '«Usuario o correo» y «Contraseña»: los de tu usuario.',
      ],
      note: 'Las carpetas se crean y se ordenan en la web de Tiny Tiny RSS.',
    },
    {
      id: 'fever', h: 'API de Fever (FreshRSS, Miniflux, Selfoss)',
      service: [
        'FreshRSS: usa la misma contraseña de API que para Google Reader (ver FreshRSS).',
        'Miniflux: en «Ajustes» → «Integraciones» → «Fever», actívala y ponle un usuario y una contraseña.',
      ],
      kozue: [
        '«Servicio»: API de Fever.',
        '«URL del servidor»: en FreshRSS, la dirección terminada en `/api/fever.php`; en Miniflux, en `/fever/`.',
        '«Usuario o correo» y «Contraseña»: los de la API de Fever.',
      ],
      note: 'Fever solo deja leer y marcar: las fuentes se añaden y se borran en el servidor, y no se puede importar un OPML desde Kozue. Si tu servidor tiene otra API, mejor esa.',
    },
  ],
  troubleH: 'Si no conecta',
  trouble: [
    'Kozue te dice qué ha pasado y qué hacer. Lo más frecuente:',
    '**Contraseña no válida:** en FreshRSS va la contraseña de API, no la de la web; en Nextcloud, mejor una contraseña de aplicación (obligatoria si usas la verificación en dos pasos).',
    '**«Esa dirección no es la de…»:** revisa el final de la dirección (`/api/greader.php`, `/api/fever.php`, `/fever/`). En Miniflux, sin `/v1`.',
    '**`http://`:** Kozue solo usa `http://` dentro de tu red de casa o de Tailscale. En Internet, la dirección tiene que ser `https://`.',
    '**Certificado no válido:** caducado, autofirmado o de otro nombre. Kozue no envía tu contraseña así.',
    '**Tailscale o una VPN:** si tu servidor está en Tailscale, comprueba que Tailscale está conectado. Con una VPN como NordVPN, pon Kozue y Tailscale en su «split tunneling».',
  ],
  youtubeH: "Directos de YouTube: la clave de la API",
  youtube: {
    p: "Kozue puede avisarte cuando tus canales de YouTube empiezan un directo. Para eso necesita una clave de la API de YouTube, gratis y tuya: Kozue no lee las páginas de YouTube, porque sus condiciones no lo permiten. Sin clave, los canales de YouTube que añades a Directos son accesos directos a su página.",
    steps: [
      "Entra en [Google Cloud Console](https://console.cloud.google.com/) con tu cuenta de Google y crea un proyecto (por ejemplo, «Kozue»). No hace falta poner una tarjeta.",
      "En «APIs y servicios» → «Biblioteca», busca **YouTube Data API v3** y pulsa «Habilitar».",
      "En «APIs y servicios» → «Credenciales», pulsa «Crear credenciales» → «Clave de API» y copia la clave.",
      "Recomendado: en esa clave, «Restricciones de API» → «Restringir clave», y elige solo YouTube Data API v3.",
      "En Kozue: «Ajustes» → «Lectura» → «Clave de la API de YouTube». Pega la clave y pulsa «Guardar la clave».",
    ],
    note: "Google da 10.000 unidades al día por proyecto, y Kozue gasta una por cada 50 vídeos que consulta: con 100 canales, unas 4.000 al día. Kozue mira los últimos 15 vídeos de cada canal, así que puede no ver un directo continuo que empezó hace meses. Con la clave también puedes añadir canales por su @nombre; sin ella, usa el ID del canal (en YouTube, «Compartir canal» → «Copiar ID del canal»). La clave se guarda cifrada en tu PC y solo se envía a Google.",
  },
  faqH: 'Preguntas frecuentes',
  faq: [
    ['¿Kozue es gratis?', 'Sí. Gratis en la Microsoft Store y en GitHub, sin anuncios ni compras dentro de la app.'],
    ['¿Necesito una cuenta o un servidor?', 'No. Con «Sin servidor», Kozue descarga los feeds en tu PC. Si ya usas un servicio de feeds, conéctalo y leerás lo mismo que en el móvil.'],
    ['¿Se sincroniza con el móvil o con otros PC?', 'Con un servicio, sí: lo leído, los favoritos y las fuentes están en el servidor, así que cualquier app conectada a esa cuenta ve lo mismo. Sin servidor, todo se queda en este PC.'],
    ['¿Qué datos recoge Kozue?', 'Ninguno. No hay estadísticas ni telemetría, y Kozue no envía nada por su cuenta. Los errores se apuntan solo en tu PC, y se mandan únicamente si tú pulsas «Enviar a GitHub…». Más en la [política de privacidad]({privacy}).'],
    ['¿Dónde se guardan mis contraseñas?', 'En tu PC, cifradas por Windows. No salen de él, ni siquiera en la copia de los ajustes.'],
    ['¿Cómo me traigo mis suscripciones de otro lector?', 'Exporta un archivo OPML en tu lector anterior. En Kozue, impórtalo al terminar el asistente, o más tarde en «Ajustes» → «Datos» → «Suscripciones (OPML)» → «Importar…».'],
    ['¿Funciona sin conexión?', 'Sí. Con un servicio, Kozue guarda en el PC hasta 1000 artículos sin leer y todos los favoritos, y lo que marques sin conexión se envía solo cuando vuelve la red. Sin servidor, todo está ya en tu PC.'],
    ['¿Cómo paso Kozue a otro PC?', 'En «Ajustes» → «Datos» → «Ajustes de Kozue», pulsa «Exportar…» y, en el otro PC, «Importar…». Las contraseñas no viajan en el archivo: Kozue te las pedirá. Con un servicio, tus fuentes ya están en el servidor; sin servidor, expórtalas también como OPML.'],
    ['¿Qué diferencia hay entre la versión de la Store y la de GitHub?', 'Es el mismo Kozue. La de la Store está firmada por Microsoft y se actualiza sola. La de GitHub (el instalador) también se actualiza sola desde la 0.40.0; se puede desactivar en «Ajustes» → «Datos» → «Buscar actualizaciones». La portable solo avisa de que hay versión nueva. Pueden estar instaladas a la vez: cada una guarda sus datos aparte.'],
    ['Windows dice que el instalador no es reconocido. ¿Es seguro?', 'El instalador de GitHub aún no está firmado, y Windows avisa con las apps nuevas sin firma. Pulsa «Más información» → «Ejecutar de todas formas». Si prefieres evitar el aviso, instala Kozue desde la Microsoft Store.'],
    ['¿Tiene atajos de teclado?', 'Muchos: `j` y `k` para pasar de artículo, Espacio para avanzar, `m` para leído o no leído, `t` para el texto completo… Pulsa `?` en Kozue para verlos todos.'],
    ['¿Puedo cambiar el idioma?', 'Sí, en «Ajustes» → «Apariencia» → «Idioma». Kozue está en 13 idiomas; en «Automático» usa el de Windows.'],
    ['¿Qué necesito para usarlo?', 'Windows 10 (1809) o posterior, de 64 bits.'],
    ['He encontrado un error o tengo una idea. ¿Dónde lo cuento?', 'En [GitHub](https://github.com/kozue-app/kozue/issues), o escribiendo a hello@kozue.app. Si Kozue ha tenido un error, «Ajustes» → «Diagnóstico» → «Enviar a GitHub…» prepara el informe, sin tus direcciones ni contraseñas, y lo revisas antes de enviarlo.'],
  ],
};
