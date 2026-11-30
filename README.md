# kozue.app

La web de [Kozue](https://github.com/kozue-app/kozue), lector de feeds para Windows. Estática, sin dependencias, publicada con GitHub Pages desde la raíz de `main`.

- `src/strings.mjs`: los textos en los 13 idiomas de Kozue (`es` es el original).
- `src/privacy.es.md` y `src/privacy.en.md`: la política de privacidad (la de la app y la de esta web).
- `src/eula.es.md` y `src/eula.en.md`: la licencia de uso (copias de `legal/` de `kozue-source`).
- `src/help/<idioma>.mjs`: la ayuda (guía de conexión de cada servicio, «Si no conecta» y preguntas frecuentes) en los 13 idiomas. `es.mjs` es el original; los nombres de botones y menús entre comillas son los de la app en ese idioma (sus diccionarios, `src/i18n/<idioma>.js` de `kozue-source`). Un cambio en la ayuda se hace en los 13.
- `src/changelog.es.md` y `src/changelog.en.md`: las novedades desde la 0.35.0 (la primera pública), solo en español e inglés; los demás idiomas enlazan a la de inglés. En cada release, copiar la entrada del `CHANGELOG.md` de `kozue-source` a la española y traducirla en la inglesa.
- `src/build.mjs`: genera `/<idioma>/index.html` y `/<idioma>/help.html`, `/` (elige el idioma del navegador, o el que se eligió antes, o inglés), `privacy.html`, `eula.html` y `changelog.html` en `/es/` y `/en/`, `/impressum.html` y `/404.html`. `STORE_LIVE` y `WINGET_LIVE` muestran los botones de la Microsoft Store y el comando de winget cuando estén publicados.
- `assets/`: estilos, imágenes (capturas con fuentes de ejemplo y grabados de dominio público) y las fuentes, alojadas aquí (SIL OFL 1.1, licencias en `assets/fonts/`) para que la IP de quien visita la web no llegue a Google.

- `.well-known/atproto-did`: el DID de la cuenta de Bluesky, para el identificador `@kozue.app` (escrito a mano; `src/build.mjs` no lo toca).
- `.well-known/nostr.json`: la verificación NIP-05 de Nostr. La cuenta de Kozue (`npub1k0zuehy9…`, en hexadecimal) con dos nombres: `_` (se ve como `kozue.app`) y `kozue` (`kozue@kozue.app`). Para añadir otra persona, otra línea en `names` con su clave en hexadecimal (nunca la `nsec`).

`sitemap.xml` y `robots.txt` se escriben a mano: una página nueva se añade también al sitemap.

Para cambiar algo: editar `src/`, `node src/build.mjs` y subir también lo generado.
