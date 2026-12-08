# Descargar audio de YouTube a MP3 para Auralis

## YouTube no ofrece descarga oficial a MP3

YouTube no permite descargar videos ni extraer el audio como archivo MP3 de forma oficial. La función de "ver sin conexión" de la app de YouTube guarda el contenido cifrado dentro de la aplicación y solo se reproduce dentro de ella. No se puede copiar ese archivo y usarlo en otra app como Auralis.

## Herramientas de terceros y sus problemas

Existen programas de terceros (por ejemplo yt-dlp y diversas páginas web conversoras) que pueden descargar audio de YouTube. Sin embargo:

- Violaron los términos de servicio de YouTube al evitar las protecciones de la plataforma.
- Pueden infringir derechos de autor si se descarga contenido que no es del usuario o que no tiene permiso para usar.
- Muchas páginas conversoras contienen anuncios agresivos, malware o requieren instalar software dudoso.

No son una vía recomendada ni legítima para integrar en una app propia.

## Limitaciones técnicas para una PWA como Auralis

Auralis es una PWA que guarda música en IndexedDB. Un downloader de YouTube a MP3 no es algo que se pueda hacer directamente dentro del navegador de forma sencilla:

- yt-dlp está escrito en Python y no corre nativamente en el navegador.
- Necesitaría un backend propio que procese la descarga y devuelva el archivo de audio, lo cual implica mantener infraestructura y asumir la responsabilidad legal de las descargas.
- No hay una API oficial de YouTube para obtener el archivo de audio de un video.

## Ruta legítima para Auralis

La forma correcta y segura es que el usuario reproduzca archivos de audio que ya posee y que suba desde su dispositivo:

- `<input type="file">` o la **File System Access API** (`window.showOpenFilePicker`) para que el usuario elija archivos MP3, WAV, etc.
- **IndexedDB** para guardar referencias o almacenar el audio como `Blob` o `ArrayBuffer` y reproducirlo sin conexión.
- Elemento `<audio>` o **Web Audio API** para reproducir el archivo cargado.

Esto requiere contexto seguro (HTTPS) y un gesto del usuario para seleccionar los archivos.

## Conclusión

No es viable ni recomendable integrar un downloader de YouTube a MP3 directamente en Auralis: YouTube no ofrece esa función oficialmente, las herramientas de terceros violan sus términos y pueden infringir derechos de autor, y no hay forma sencilla de hacerlo dentro de una PWA sin un backend propio. La alternativa sólida es dejar que el usuario suba sus propios archivos de audio y los reproduzca localmente.
