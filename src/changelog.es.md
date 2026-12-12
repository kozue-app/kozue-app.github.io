# Novedades de Kozue

Lo que cambia en cada versión, desde la primera publicada. La Microsoft Store actualiza Kozue sola; el instalador de cada versión está en [GitHub](https://github.com/kozue-app/kozue/releases).

## 0.45.1 · 12 dic 2026

### Arreglado
- Si abrías un artículo justo mientras se actualizaba la lista, quedaba abierto pero sin seleccionar, y las teclas (m, f, j…) no actuaban sobre él.

## 0.45.0 · 12 dic 2026

Los artículos nuevos se ven, y la lista no se mueve al actualizar.

### Añadido
- «5 nuevos arriba»: si llegan artículos por encima de lo que estás viendo en la lista, sale un botón que lleva a ellos. Cuenta solo los que aún no has visto, también los que llegan con una fecha anterior (algunos vídeos), y no hace falta activar «Posición en la línea de tiempo».

### Arreglado
- **Actualizar ya no mueve la lista**: si no había ningún artículo abierto (o el abierto ya no estaba en la lista, como en «Sin leer» al quedar leído), volvía arriba del todo, también al actualizarse sola. Ahora se queda en lo que estabas viendo.
- Volver a la posición guardada y «Hoy» (S y D) llevan al artículo exacto. Antes la lista podía quedarse unos artículos más allá.
- Al eliminar una cuenta se borra también lo que Kozue guardaba de ella en el PC: etiquetas, enlaces, filtros, emisoras, canales, ajustes de cada fuente y posiciones. Antes se quedaba guardado, y si era la única cuenta, la siguiente que añadías lo heredaba. El aviso dice ahora qué se borra; con la cuenta «En este PC», también que sus fuentes y artículos no se podrán recuperar.
- Al eliminar la cuenta en uso teniendo otras, Kozue pasa a la siguiente. Antes seguía con la eliminada abierta.

## 0.44.0 · 4 dic 2026

Accesibilidad: probado de principio a fin con NVDA.

### Cambiado
- Intro avanza una columna y Esc vuelve a la anterior: en la barra lateral, Intro abre la vista y lleva a la lista; en la lista, lleva al texto del artículo. Para abrir el artículo en el navegador, o o v.
- m (y el botón o el menú de leído) avisa «Marcado como leído» o «Marcado como no leído», y recargar (r, Shift+R o ↻) avisa al empezar y al terminar, con los artículos sin leer.

### Arreglado
- Con NVDA, j/k no movían la lista (NVDA se quedaba en modo exploración y las letras eran atajos suyos) y no había forma de leer el artículo abierto. Ahora la barra lateral es un árbol y la lista, una lista de opciones: NVDA pasa solo a modo foco, las teclas llegan a Kozue y el artículo se lee entero (Insert+↓).
- Con NVDA, al actualizarse Kozue sola o al marcar un artículo como leído, ya no se anuncia una fila sin nombre ni se repite el artículo.
- El lector de pantalla oye «1003 sin leer» en la barra lateral, en vez del número suelto, y «Sin leer» en los artículos de la lista que no se han leído.
- Diálogos con lector de pantalla: cada campo lee su etiqueta (antes, el texto de ejemplo o nada), los grupos de opciones se recorren con las flechas, los botones de elegir icono tienen nombre y la ayuda (?) se lee atajo a atajo, cada tecla con lo que hace.
- El lector de pantalla lee los avisos de Kozue (antes no se oía ninguno).

## 0.43.0 · 2 dic 2026

### Cambiado
- Sin conexión con cuentas de Google Reader (FreshRSS, Inoreader, BazQux…): la descarga en segundo plano ya no vuelve a bajar todos los no leídos y favoritos cada vez. Pide solo la lista de artículos, la compara con lo guardado y baja únicamente lo nuevo o lo que cambió en el servidor desde la última vez; lo que leíste o quitaste de favoritos en otro equipo se corrige sin volver a bajarlo. Menos datos y sincronizaciones más rápidas.

## 0.42.0 · 1 dic 2026

### Cambiado
- Directos de YouTube, sin leer las páginas de YouTube (sus condiciones no lo permiten): con una clave de la API de YouTube, gratis y tuya (Ajustes → Lectura → «Clave de la API de YouTube»; cómo sacarla, en la ayuda de kozue.app), Kozue mira el feed RSS de cada canal y pregunta a la API cuáles emiten. Sin clave, los canales de YouTube de Directos son accesos directos a su página, como los de Twitch, y se añaden con el ID del canal en vez de `@nombre`.
- La política de privacidad cuenta qué se manda a la API de YouTube si pones la clave.

## 0.41.0 · 1 dic 2026

### Añadido
- Canal beta: «Probar versiones beta» (Ajustes → Datos, desactivado de serie) hace que Kozue reciba también las versiones de prueba (X.Y.Z-beta.N), que salen en GitHub antes que la versión final. Nunca baja de versión: al desactivarlo, se queda en la beta hasta la siguiente versión final.
- En la ayuda (`?`), «Comentarios y sugerencias» abre las Discussions de Kozue en GitHub.

## 0.40.1 · 1 dic 2026

### Añadido
- Mientras Kozue descarga una versión nueva, Ajustes → Datos enseña cuánto lleva: el porcentaje en el estado y una barra de progreso.

## 0.40.0 · 1 dic 2026

### Añadido
- Actualizaciones automáticas: Kozue instalado con `Kozue-Setup` busca versiones nuevas al abrirse y cada 6 horas, las descarga en segundo plano y las instala al cerrarse (o al pulsar «Reiniciar ahora» en el aviso). La versión portable solo avisa y lleva a la descarga; la de la Microsoft Store la sigue actualizando la Store. Se puede desactivar en Ajustes → Datos → «Buscar actualizaciones», donde también está el estado y «Buscar ahora».
- La política de privacidad cuenta la consulta a GitHub para buscar actualizaciones.

## 0.39.0 · 30 nov 2026

### Cambiado
- Twitch, sin su API: Kozue ya no pregunta a Twitch si un canal emite, porque usaba una API interna de twitch.tv que sus condiciones no permiten a otras apps (la oficial exige iniciar sesión con Twitch). Los canales de Twitch siguen en Directos como accesos directos: «Abrir el canal» (o doble clic) lo abre en su ventana de Kozue o en la ventana flotante, donde ves si está en directo. Ya no hay aviso ni insignia de directo para Twitch.
- En la cuenta «En este PC», «twitch @canal» en «Añadir fuente» añade el canal a Directos. Twitch como fuente (añadido en la 0.38.0) ya no está: esas fuentes avisan de que hay que añadir el canal en Directos.
- La política de privacidad ya no cuenta las consultas a Twitch.
- YouTube: Kozue ya no toca el reproductor de YouTube por dentro, porque sus condiciones no lo permiten. Para pasar un vídeo a la ventana flotante por el mismo segundo y para pausarlo cuando suena otra cosa, usa la API del reproductor. Sobre un vídeo de YouTube, la flecha del ratón se esconde cuando lo decide YouTube, no a los 4 s. Una ventana con la web de YouTube (un canal abierto desde Directos) se silencia cuando suena otra cosa, y vuelve a sonar al volver a ella.

### Arreglado
- Con Bionic Reading activado, el botón «Ventana flotante» junto a un vídeo de YouTube salía con el texto partido y desfasado («Vent ana flot ante»).

## 0.38.0 · 30 nov 2026

### Añadido
- Nostr sin servidor: en la cuenta «En este PC», los autores de Nostr (npub, nprofile, naddr o usuario@dominio) se siguen sin el servicio kozue-nostr. Kozue pide sus artículos directamente a los relays (los de siempre y los que el autor anuncia) y los muestra con su formato.
- Twitch como fuente sin servidor: en la cuenta «En este PC», un canal de Twitch (twitch @canal o la dirección del canal) se sigue sin el servicio Directos, con su directo (🔴) y sus últimos vídeos. Sus artículos llevan «Ver el directo» o «Ver el vídeo» (en una ventana de Kozue), «Ventana flotante» y «En el navegador»: Twitch no deja incrustar su reproductor dentro de Kozue. Al importar el OPML de una cuenta con servidor, sus canales de Twitch también pasan.
- Emisoras desde su web: en «Añadir emisora» vale la dirección de la web de la radio (por ejemplo, bbradio.de). Kozue busca el stream en la página y, si no está, en Radio Browser (radio-browser.info), solo con el nombre de la radio; si hay varias emisoras, te deja elegir. La dirección del stream sigue valiendo como antes.

### Cambiado
- La política de privacidad cuenta también los relays de Nostr, Twitch como fuente y Radio Browser.
- Ajustes → Lectura: en la cuenta «En este PC» ya no salen «Servicio Directos» ni «Servicio Nostr», que ahí no se usan (Twitch y Nostr van sin servidor).
- Directos: al abrir un canal de Twitch, Kozue pregunta en ese momento si está emitiendo. Antes se fiaba de la última comprobación (cada 10 minutos) y un directo que acababa de empezar salía como «Abrir el canal».
- Directos: doble clic en un canal de Twitch lo abre en su ventana de Kozue, como «Ver el directo» (antes, en el navegador). Enter sigue abriéndolo en el navegador.
- Emisoras, canales de Directos (Twitch y los canales de YouTube añadidos con @canal) y filtros son ahora de cada cuenta: una cuenta nueva empieza limpia. Antes los compartían todas, aunque se sincronizaban con el servidor de cada una. Al actualizar, las cuentas que ya tenías se quedan una copia de lo que había.

### Arreglado
- Añadir una cuenta «En este PC» desde Ajustes → Conexión daba «t is not a function» y Kozue no pasaba a ella (desde la 0.31.0; desde el asistente sí funcionaba).

## 0.37.0 · 25 nov 2026

### Añadido
- La licencia de uso (en inglés y español) y los avisos de las licencias de terceros van junto a Kozue.exe.

### Cambiado
- En la ayuda de atajos (?): Shift+clic en el botón de actualizar también pide a Miniflux que actualice las fuentes.

### Arreglado
- La ventana flotante de los vídeos de YouTube vuelve a tener su barra, ahora encima del vídeo (no lo tapa): título, «Volver al artículo» y cerrar. «Volver al artículo» abre siempre el artículo del vídeo, aunque ya hayas pasado a otro y la lista sea de no leídos, y trae al frente la ventana de Kozue.

## 0.36.0 · 22 nov 2026

### Añadido
- Kozue en la [Microsoft Store](https://apps.microsoft.com/detail/9N1N12TKRVL7), gratis: con su propia carpeta de datos, así puede convivir con la versión de GitHub.

### Arreglado
- Sin ninguna cuenta (en la bienvenida), encima de la lista salía un botón redondo vacío.

## 0.35.0 · 18 nov 2026

Primera versión pública.

### Cambiado
- Las versiones se publican en [github.com/kozue-app/kozue](https://github.com/kozue-app/kozue/releases), y ahí se pueden abrir issues (también con «Enviar a GitHub…», en Ajustes → Diagnóstico). El editor en Windows («Aplicaciones instaladas») es ahora «Kozue».

### Arreglado
- «Añadir fuente» abierto antes de que carguen las carpetas (o sin ninguna) dejaba elegida «Nueva carpeta…» sin el campo del nombre, y al suscribirse fallaba. Ahora el nombre se pide a la vista.
