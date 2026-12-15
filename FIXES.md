# FIXES — Auralis

Registro de correcciones aplicadas al reproductor (Capacitor + WebView, IndexedDB).
Ruta del proyecto: /home/sparky/Documentos/GitHub/Auralis

## 1. Bug visual al cambiar portada de álbum (imagen estática vs GIF)

**Síntoma:** al tocar "Portada" en el encabezado de un álbum y elegir una imagen estática (JPG/PNG), la portada se veía cortada o con zoom forzado, distinta del comportamiento con GIF.

**Causa raíz:** `coverHTML()` asignaba la clase `cover-gif` solo cuando la URL terminaba en `image/gif`. El CSS de `.cover-gif > img` usaba `object-fit: contain` (la imagen cabía completa en la caja de 128×128 px), mientras que `.cover > img` usaba `object-fit: cover` (rellenaba y recortaba la caja). Las imágenes estáticas rectangulares se veían recortadas; los GIF cuadrados no lo notaban.

**Archivos modificados:**

* `www/index.html` — CSS
  - Agregada regla `.playlist-hero .cover > img { object-fit: contain; }` para que las portadas estáticas del héroe del álbum se ajusten completa con letterbox, igual que los GIF.
  - Cambiado `.cover-gif` de `overflow: visible` a `overflow: hidden` (medida defensiva; hoy es inerte por `object-fit: contain`, pero evita derrames futuros si el contenido crece).

* `www/app-v2.js`
  - Quitado el texto `<span>Portada</span>` del botón `data-cover-album` en la vista de álbum. El botón muestra solo el icono SVG dentro del círculo de 48×48 px (ya con `overflow: hidden`). Se conserva `aria-label="Cambiar portada del álbum"`.

**Validación:** `./gradlew assembleDebug` → BUILD SUCCESSFUL; `adb install -r` → Success en dispositivo `cf68f6a0`.


## 2. Preservación de scroll al cambiar portada de álbum

**Síntoma:** tras cambiar la portada de un álbum y sus canciones, el `render()` reconstruía el DOM y el usuario volvía al principio de la lista, perdiendo la posición de scroll.

**Causa raíz:** `cambiarPortadaAlbum()` llamaba a `await render()` sin capturar ni restaurar el scroll previo.

**Archivo modificado:**

* `www/app-v2.js` — `cambiarPortadaAlbum()`
  - Antes del `await render()` se lee `scroller.scrollTop` en `scrollY`; tras el render se restaura `scroller.scrollTop = scrollY`, para que el usuario se quede parado en el mismo sitio de la lista del álbum.

**Validación:** `node --check www/app-v2.js` → OK; `./gradlew assembleDebug` → BUILD SUCCESSFUL; `adb install -r` → Success en dispositivo `cf68f6a0`.


## 3. Selección residual activa al cambiar portada

**Síntoma:** si había una selección múltiple previa (long-press sobre una canción), al tocar "Portada" el nav inferior de edición aparecía (Editar/Eliminar/Listo) y la app se corría a la izquierda.

**Causa raíz:** `cambiarPortada()`, `cambiarPortadaAlbum()` y el handler de `data-cover` no limpiaban la selección previa antes de abrir el picker de archivo. `modoSeleccion` permanecía en true y `render()` volvía a pintar el nav de edición.

**Archivo modificado:**

* `www/app-v2.js`
  - Agregado `cancelarSeleccion()` al inicio de `cambiarPortada()` (antes de crear el input de archivo).
  - Agregado `cancelarSeleccion()` al inicio de `cambiarPortadaAlbum()` (antes de crear el input de archivo).
  - Agregado `cancelarSeleccion()` en el handler `d.songCover` antes de llamar a `cambiarPortada()`.

**Validación:** `node --check www/app-v2.js` → OK; `./gradlew assembleDebug` → BUILD SUCCESSFUL; `adb install -r` → Success en dispositivo `cf68f6a0`.


## 4. Overlay de carga bloqueante en operaciones masivas

**Síntoma:** el toast "Espera…" era imperceptible al operar con muchos elementos; no había feedback que impidiera el uso de la app durante operaciones masivas.

**Causa raíz:** las acciones masivas usaban `toast("Espera…")`, un mensaje sutil sin bloqueo de interfaz.

**Archivo modificado:**

* `www/app-v2.js`
  - `accionMasivaEliminar()`: usa `mostrarCargando("Eliminando…")` / `ocultarCargando()` en try/finally.
  - `cambiarPortadaAlbum()`: usa `mostrarCargando("Guardando portada…")` / `ocultarCargando()` en try/finally.
  - `pickplTarget` (agregar selección masiva a playlist): usa `mostrarCargando("Agregando a playlist…")` / `ocultarCargando()` en try/finally.
  - Ya estaban integrados antes: `accionMasivaFavoritos`, `accionMasivaPin`, `editMasivoGuardar` (playlists y canciones).

**Validación:** `node --check www/app-v2.js` → OK; `./gradlew assembleDebug` → BUILD SUCCESSFUL; `adb install -r` → Success en dispositivo `cf68f6a0`.


## 5. Portada no se resetea al cambiar el álbum de una canción

**Síntoma:** al cambiar el álbum de una canción, la portada antigua (perteneciente al álbum previo) se mantenía.

**Causa raíz:** `guardarCancion()` hacía un `Object.assign` superficial sin descartar `portadaUrl` cuando el álbum cambiaba.

**Archivo modificado:**

* `www/app-v2.js` — `guardarCancion()`
  - Si `cambios.album` difiere del valor existente, se fuerza `cambios.portadaUrl = null` antes de persistir, descargando la portada asociada al álbum anterior.

**Validación:** `node --check www/app-v2.js` → OK.


## 6. Campo de álbum interactivo con chips (edición masiva y mono)

**Síntoma:** al agregar/quitar canciones de un álbum había que escribir el nombre del álbum manualmente; no existía forma interactiva de elegir uno existente o crear uno nuevo desde el mismo campo.

**Archivos modificados:**

* `www/index.html` — HTML y CSS
  - En el modal `modalEditarCancion`, el `<select>` de álbum se reemplazó por un `<input type="text">` más un contenedor de chips `#modalEditarAlbumChips`, con un párrafo de ayuda.
  - Agregados estilos CSS para `.album-chip` (pastilla clickeable, hover con borde acentuado).

* `www/app-v2.js`
  - Agregada función `albumesExistentes()` que devuelve la lista ordenada de álbumes presentes en la biblioteca.
  - Modo mono (`editarDetallesCancion`): los chips de álbum se renderizan en `#modalEditarAlbumChips`; al tocar un chip se escribe su nombre en el input. El texto libre sigue funcionando (escribir un álbum nuevo lo crea al guardar).
  - Modo masivo (`abrirEdicionMasiva`): debajo del input de Álbum se muestran los chips existentes; al tocar uno se escribe su nombre en el input.
  - `cerrarModalEditar()` limpia el input y los chips al cerrar.

**Validación:** `node --check www/app-v2.js` → OK.


## 7. Fix de Gradle (no trackeado por git)

**Síntoma:** `./gradlew assembleDebug` fallaba con "Could not get unknown property 'cdvPluginPostBuildExtras'".

**Causa raíz:** el plugin Cordova referenciaba `cdvPluginPostBuildExtras` sin inicializarlo.

**Archivo modificado:**

* `android/capacitor-cordova-android-plugins/build.gradle` (no trackeado por git; se sobrescribe con `npx cap sync android`, hay que re-aplicar antes de cada compilación)
  - Agregado `cdvPluginPostBuildExtras = []` en el bloque `ext`.

**Validación:** `./gradlew assembleDebug` → BUILD SUCCESSFUL.


## 8. Portada de álbum no se resetea al agregar canciones sin portada

**Síntoma:** al agregar canciones sin portada a un álbum que ya tiene portada, el álbum perdía la portada y se mostraba la letra/fondo por defecto ("a fábrica"). Los ítems internos no perdían su portada.

**Causa raíz:** la portada del álbum se tomaba de `albumSongs[0]?.portadaUrl` (la primera canción del álbum). Si esa primera canción no tenía portada, el álbum se mostraba sin portada aunque otra canción del álbum sí la tuviera. Lo mismo ocurría en `renderHomeAlbums()`, que usaba `primeraCancion?.portadaUrl` (la primera canción encontrada para ese álbum).

**Archivos modificados:**

* `www/app-v2.js` — `openAlbum()` (vista de álbum)
  - Cambiado `albumSongs[0]?.portadaUrl` por `albumSongs.find(s => s.portadaUrl)?.portadaUrl`, de modo que el álbum muestre la portada de la primera canción que tenga una, no necesariamente la primera en el listado.

* `www/app-v2.js` — `renderHomeAlbums()` (lista de álbumes en home)
  - Ahora se rastrea `primeraConPortada` (la primera canción del álbum que tiene portada) y se pasa a `albumTile()` en lugar de la primera canción sin importar si tiene portada. Si ninguna canción del álbum tiene portada, se muestra la letra/fondo por defecto, que es el comportamiento correcto.

**Validación:** `node --check www/app-v2.js` → OK; `./gradlew assembleDebug` → BUILD SUCCESSFUL; `adb install -r` → Success en dispositivo `cf68f6a0`.

## 9. Canciones heredan la portada del álbum al ser agregadas (portada compartida por álbum)

**Síntoma:** al agregar canciones (con portada diferente o sin portada) a un álbum que ya tiene portada, las canciones mantenían su portada propia o se quedaban sin portada, en lugar de tomar la portada del álbum de destino. Los álbumes no tenían una entidad propia con portada compartida.

**Causa raíz:** no existía una entidad "álbum" separada con su propia portada; los álbumes eran solo canciones agrupadas por el campo `album`. Cada canción podía tener una portada distinta, por lo que el álbum no tenía una portada propia.

**Archivo modificado:**

* `www/app-v2.js`
  - Agregada función `propagarPortadaAlbum(nombreAlbum, portadaUrl)` que lee directamente de IndexedDB todas las canciones del álbum y les asigna la misma `portadaUrl`, de modo que todas las canciones de un álbum compartan una única portada.
  - Modificada `guardarCancion()`: cuando se cambia el `album` de una canción y la canción tiene portada, se propaga esa portada a todo el álbum destino. Si la canción no tiene portada, se busca en IndexedDB si alguna canción del álbum destino ya tiene portada y se le asigna a la canción que se mueve. Si se cambia solo la portada de una canción, se propaga a todo su álbum.
  - Reescrito `cambiarPortadaAlbum()` para usar `propagarPortadaAlbum()` directamente en lugar de llamar a `guardarCancion()` en bucle sobre cada canción.
  - Eliminada `obtenerPortadaAlbum()` (que recorría la lista en memoria `canciones`); la lectura de portada se hace ahora directamente sobre IndexedDB.
  - `openAlbum()` muestra la portada de la primera canción del álbum que tenga una (`albumSongs.find(s => s.portadaUrl)`).
  - `renderHomeAlbums()` rastrea `primeraConPortada` (primera canción del álbum con portada) para mostrarla en el listado de home.

**Validación:** `node --check www/app-v2.js` → OK; `./gradlew assembleDebug` → BUILD SUCCESSFUL; `adb install -r` → Success en dispositivo `cf68f6a0`.
