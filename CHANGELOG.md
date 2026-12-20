# v0.4b-4

[![Android SDK](https://img.shields.io/badge/Android%20SDK-36-blue?logo=android)](https://developer.android.com) [![Versión](https://img.shields.io/badge/versión-v0.4b_4-E1289F)](https://github.com/Mauricio5494/Auralis) [![Build](https://img.shields.io/badge/build-44-black)](https://github.com/Mauricio5494/Auralis) [![Ads = No](https://img.shields.io/badge/Ads-No-E1289F)](https://github.com/Mauricio5494/Auralis)

## Novedades

- Al presionar el botón atrás del teléfono, la app ahora retrocede dentro de sí misma en lugar de cerrarse o minimizarse.

## Correcciones

- **Antes:** al volver desde una canción usando el botón atrás del teléfono, el gradiente de la pestaña de inicio no se movía y se quedaba en la pestaña anterior.  
  **Después:** el gradiente se desplaza hasta la pestaña correcta al regresar desde cualquier canción o vista interna.
- **Antes:** al cambiar de canción varias veces seguidas rápido, la app se cerraba inesperadamente y había que volver a abrirla.  
  **Después:** se pueden cambiar las canciones tan rápido como se quiera sin que la app se cierre.
- **Antes:** se podían presionar botones de la app sin haber creado ningún usuario, lo que podía causar errores al usar funciones que requieren usuario.  
  **Después:** si no hay ningún usuario creado, al presionar cualquier botón aparece una advertencia invitando a crear uno antes de continuar.
- **Antes:** al importar archivos se aceptaban videos (MP4) como si fueran canciones de audio.  
  **Después:** al importar canciones o escanear carpetas solo se aceptan archivos de audio válidos (mp3, flac, wav, ogg, m4a, aac); los videos y otros archivos no de audio son rechazados automáticamente.
- **Antes:** al cambiar de canción varias veces seguidas rápido desde "Todos" o "Recientes", la app se cerraba inesperadamente y había que volver a abrirla.  
  **Después:** se pueden cambiar las canciones tan rápido como se quiera desde cualquier vista sin que la app se cierre.

# v0.4b-3

[![Android SDK](https://img.shields.io/badge/Android%20SDK-36-blue?logo=android)](https://developer.android.com) [![Versión](https://img.shields.io/badge/versión-v0.4b_4-E1289F)](https://github.com/Mauricio5494/Auralis) [![Build](https://img.shields.io/badge/build-44-black)](https://github.com/Mauricio5494/Auralis) [![Ads = No](https://img.shields.io/badge/Ads-No-E1289F)](https://github.com/Mauricio5494/Auralis)

## Novedades

- Al presionar el botón atrás del teléfono, la app ahora retrocede dentro de sí misma en lugar de cerrarse o minimizarse.

## Correcciones

- **Antes:** al volver desde una canción usando el botón atrás del teléfono, el gradiente de la pestaña de inicio no se movía y se quedaba en la pestaña anterior.  
  **Después:** el gradiente se desplaza hasta la pestaña correcta al regresar desde cualquier canción o vista interna.

# v0.4b-3

[![Android SDK](https://img.shields.io/badge/Android%20SDK-36-blue?logo=android)](https://developer.android.com) [![Versión](https://img.shields.io/badge/versión-v0.4b_3-E1289F)](https://github.com/Mauricio5494/Auralis) [![Build](https://img.shields.io/badge/build-43-black)](https://github.com/Mauricio5494/Auralis) [![Ads = No](https://img.shields.io/badge/Ads-No-E1289F)](https://github.com/Mauricio5494/Auralis)

## Novedades

- Todas las pantallas de la app (inicio, biblioteca, playlists, álbumes y búsqueda) bajan un poco más respecto al borde superior, para que la cámara punch no quede superpuesta sobre los botones.

## Cambios

- El encabezado de inicio ya no se queda pegado arriba al desplazarse; ahora baja junto con el resto del contenido en lugar de quedarse fijo mientras el resto se mueve.
- Se eliminó el desplazamiento doble entre el cuerpo y el área de scroll que dejaba una franja vacía con el fondo del layout en la parte superior de playlists y álbumes.

## Correcciones

- **Antes:** en playlists y álbumes se veía una franja de espacio vacío con el fondo del layout en la parte superior, por un desplazamiento duplicado entre el cuerpo y el área de scroll.  
  **Después:** el margen superior se aplica una sola vez en el área de scroll, así todas las pantallas bajan juntas como un solo bloque sin dejar huecos blancos.

## Problemas resueltos

- La cámara punch tapaba los botones de navegación en la parte superior; ahora hay un margen adicional de 18 píxeles que aleja todo el contenido de ese borde.
- Al actualizar la app ya no hace falta desinstalar la versión anterior: se instala directamente por encima y no se pierden las canciones, playlists ni los datos guardados.

Antes cada compilación se firmaba con una clave distinta, por lo que Android no permitía actualizar sobre la versión instalada y obligaba a desinstalar primero, borrando todo lo guardado. Ahora todas las builds usan la misma firma, así se actualizan normalmente.

Nota: por cámara punch se entiende el orificio o recorte en la pantalla donde está integrada la cámara frontal, común en teléfonos modernos.

# v0.4b-2

[![Android SDK](https://img.shields.io/badge/Android%20SDK-36-blue?logo=android)](https://developer.android.com) [![Versión](https://img.shields.io/badge/versión-v0.4b_2-E1289F)](https://github.com/Mauricio5494/Auralis) [![Build](https://img.shields.io/badge/build-42-black)](https://github.com/Mauricio5494/Auralis) [![Ads = No](https://img.shields.io/badge/Ads-No-E1289F)](https://github.com/Mauricio5494/Auralis)

## Novedades

- Ahora cada playlist recuerda su propio orden de canciones, incluso al cerrar y volver a abrir la app.
- Ahora se pueden escanear los audios guardados en el teléfono automáticamente, excluyendo las carpetas de aplicaciones de terceros. Los audios se buscan en las carpetas comunes (como Descargas y Música); si algún archivo no aparece, se puede agregar seleccionando la carpeta manualmente o importando varios archivos a la vez desde el botón de Operaciones.
- Ahora hay un botón rojo "Eliminar escaneo automático" que borra de la app solo las canciones importadas por escaneo automático (no borra los archivos del teléfono). Al confirmar, se eliminan de la biblioteca y, si hay una carpeta configurada, se reescanea para volver a traer esos audios. Las canciones importadas manualmente no se ven afectadas.

## Cambios

- Los botones "Operaciones" y "Crear" del nav ahora abren un modal sheet en lugar de un dropdown, evitando que el layout del nav se desplace o se desface al tocarlos.
- El botón "Crear" del nav ahora ofrece 4 opciones: "Escanear teléfono por canciones", "Importar canciones", "Crear Playlist" y "Crear Album" (antes solo permitía crear playlist o subir una canción suelta).


### Problemas resueltos

- **Antes:** al poner play en una canción desde la vista de un álbum, se reproducían canciones de toda la biblioteca como si fuera la sección "Todas las canciones", no solo las del álbum.
  **Después:** al poner play desde un álbum, la cola solo incluye las canciones de ese álbum y el origen de reproducción se muestra correctamente como "Álbum".

# v0.4b-1

## Novedades

- Ahora se puede renombrar una playlist desde un modal dedicado, sin usar el cuadro de texto nativo del sistema.
- Ahora se pueden editar las etiquetas de una playlist desde un modal dedicado.
- Al crear una playlist, se pueden agregar etiquetas opcionales desde un modal dedicado.
- Al eliminar una canción, se muestra un modal de confirmación en lugar del cuadro de diálogo nativo del sistema.
- La app ahora se ejecuta en pantalla completa en todos los dispositivos Android, no solo en Samsung.
- Al bajar las notificaciones o al abrir el teclado, la app ya no deja un espacio en blanco en la parte superior; los márgenes del sistema se leen dinámicamente y se aplican al render.

### Cambios

- La pantalla de inicio y los botones de pestaña y acceso rápido conservan el gradiente horizontal y la animación de escala al presionarlos.
- Al abrir la app en Android 9 o superior, se verifica si Auralis está en modo "Sin restricciones" de batería; si no lo está, se muestra un modal tutorial de optimización de batería que explica cómo configurarlo (Configuración > Aplicaciones > Auralis > Batería > Sin restricciones) para evitar que el sistema cierre la app inesperadamente; al tocar "Entendido" se abre la configuración de batería del SO y luego aparece el modal de creación de usuario.

## Correcciones

- Al bajar las notificaciones o al abrir el teclado, aparecía un espacio en blanco de 5 píxeles en la parte superior que cortaba las palabras de los botones de navegación; ahora los márgenes del sistema se leen dinámicamente y el render se reaplica para evitarlo.
- Al bajar las notificaciones o al abrir el teclado, la app dejaba de estar en pantalla completa y se veía la barra de notificaciones; ahora se mantiene en pantalla completa en todos los dispositivos Android.
- **Antes:** al escribir en el buscador de una playlist, la lista no se filtraba y no pasaba nada.  
  **Después:** al escribir en el buscador de una playlist, las canciones que coinciden se mueven primero en cabeza; las que no coinciden quedan visibles pero desactivadas (grisadas y sin interacción). Al borrar el texto, la lista vuelve al orden normal del usuario.
- **Antes:** desde la notificación de reproducción no se podía marcar ni desmarcar una canción como favorita; el botón de corazón no respondía.  
  **Después:** el botón de corazón de la notificación agrega la canción actual a Favoritos o la quita, y el estado se sincroniza con la app y la playlist Favoritos.

## Problemas resueltos

- **Antes:** en la notificación de reproducción, el temporizador y la barra de progreso se quedaban en 0 al iniciar la primera canción de una sesión hasta que se pausaba y se volvía a dar play.  
  **Después:** el temporizador y la barra de progreso de la notificación arrancan con el tiempo correcto desde la primera canción de la sesión; dentro de la aplicación el reproductor seguía funcionando con normalidad.

## Problemas conocidos

### Prioridad: Baja

- Al iniciar la app con un tema diferente al predeterminado, primero se carga el tema default y luego se aplica el tema seleccionado, provocando un pequeño parpadeo entre temas.
- Ciertos problemas de dibujado en pantalla completa en dispositivos Samsung.

# v0.4b

## Novedades

- Ahora se pueden ver listas largas de canciones sin que queden espacios en blanco al desplazar hacia arriba y hacia abajo.
- Se agregó un botón para cargar más canciones de a diez, permitiendo ver toda la lista poco a poco sin saturar la pantalla, RAM y CPU en un período muy corto de tiempo.
- Se aplicó renderizado diferido a las filas de canciones; al desplazarse por listas largas se usa menos CPU y RAM, disminuyendo notablemente el consumo de recursos y manteniendo el desplazamiento fluido sin saturar el dispositivo.
- Se agregaron cuatro temas prefabricados en el menú swipe: Oscuro, Zulu, Carmesí y Azul. Al elegir uno, cambia al instante el fondo, los botones, las letras y los menús y pestañas de toda la app.

### Cambios

- Las portadas de canciones y álbumes ya no aceptan GIF (solo imágenes estáticas); las playlists sí pueden usar GIF como portada. Anteriormente, los GIFs en las portadas hacían que el rendimiento de la app fuera paupérrimo con más de 10 canciones reproduciendo un GIF.
- Los botones del tab y los de acceso rápido tienen ahora el mismo gradiente horizontal de izquierda a derecha, y los botones del tab tienen además una animación de escala al ser presionados.

## Correcciones

- Al desplazarse por una lista larga de canciones y luego volver hacia arriba, aparecían grandes espacios en blanco que impedían ver las canciones; ahora el desplazamiento se mantiene estable y las canciones siempre se ven.
- Al cargar canciones de a diez con el botón "Cargar más", aparecían huecos vacíos entre los bloques; ahora se muestran las canciones de forma continua sin interrupciones visuales.
- Al bloquear el teléfono mientras se escuchaba música, el audio se cortaba al cabo de unos segundos y los controles de la notificación dejaban de responder; ahora la reproducción se mantiene activa con la pantalla apagada y los botones de la notificación siguen funcionando.
- La notificación de reproducción no mostraba ninguna portada; ahora se muestra la portada de la canción que se está reproduciendo.
- Al desconectar auriculares Bluetooth mientras se escuchaba música, la canción seguía reproduciéndose; ahora la reproducción se pausa automáticamente al desconectarlos.
- Al pausar y reanudar una canción, el temporizador y la barra de progreso volvían a cero; ahora conservan el tiempo transcurrido de la canción.
- Al iniciar una nueva canción, el temporizador y la barra de progreso no mostraban el tiempo correcto; ahora arrancan desde el comienzo de la canción.

## Problemas conocidos

### Prioridad: Alta

- El buscador dentro de las playlists no filtra las canciones: al escribir un nombre o artista en el campo de búsqueda, la lista no se actualiza. Se recomienda usar el ordenamiento de canciones o buscar la canción directamente en la biblioteca.

### Prioridad: Baja

- En la notificación de reproducción, el temporizador y la barra de progreso se quedan en 0 al iniciar la primera canción de una sesión hasta que se pausa la canción y se vuelve a dar play. Dentro de la aplicación el reproductor funciona con normalidad; el problema solo afecta a la notificación y solo ocurre con la primera canción de la sesión.
- Al iniciar la app con un tema diferente al predeterminado, primero se carga el tema default y luego se aplica el tema seleccionado, provocando un pequeño parpadeo entre temas.

# v0.3b-Hotfix2

## Novedades

- Ahora se puede eliminar un álbum desde su propia vista, con una confirmación previa. Las canciones que pertenecían al álbum quedan sin álbum y sus portadas se resetean.
- El menú swipe incluye ahora una sección de temas con cuatro opciones prefabricadas: Oscuro, Zulu, Carmesí y Azul. Al elegir uno, cambia al instante el fondo, los botones, las letras y los menús y pestañas de toda la app.
- En el tema predeterminado (Oscuro), los botones de acceso rápido pasan de rosa a gris oscuro, con un gradiente horizontal de izquierda a derecha.
- Los botones del tab (menos el de Buscar) tienen ahora el mismo gradiente horizontal, y todos los botones (tabs y accesos rápidos) tienen una animación de escala al ser presionados.
- La playlist "Favoritos" ahora es una playlist del sistema: no se puede editar su nombre, no se puede cambiar su portada y muestra siempre el ícono del corazón (el mismo del acceso rápido "Tus favoritos").
- Rendimiento: las imágenes de portada de canciones y álbumes ya no aceptan GIF (solo imágenes estáticas); las playlists sí pueden usar GIF como portada. Todas las portadas se decodifican de forma asíncrona para no bloquear la interfaz.

## Correcciones

- Al crear una playlist con un nombre que ya existe, se aceptaba y quedaba duplicado; ahora se avisa que ya existe una playlist con ese nombre y no se crea nada.
- Al crear un álbum con un nombre que ya existe, se aceptaba y quedaba duplicado; ahora se avisa que ya existe un álbum con ese nombre y no se crea nada.
- Al eliminar varias playlists a la vez, se podía borrar la playlist Favoritos sin aviso; ahora se cancela la operación y se muestra un aviso de que esa playlist no se puede eliminar.

# v0.3b-Hotfix1

## Correcciones

- Al editar los detalles de una canción, al cambiar la portada o al hacer una edición masiva, la canción dejaba de reproducirse; ahora se conserva el archivo de audio y la canción sigue reproduciéndose normalmente después de editarla.

# v0.3b-Hotfix

## Novedades

- La app avisa cuando hay una actualización nueva disponible, de forma discreta sin interrumpir el uso.

## Correcciones

- Al presionar "Buscar updates" no aparecía ningún aviso; ahora siempre se muestra si hay una versión nueva, si ya tienes la última o si no se pudo verificar.
- La versión de la app no se detectaba correctamente en algunas instalaciones, haciendo que el aviso de actualizaciones no fuera fiable; ahora se muestra la versión correcta siempre.
