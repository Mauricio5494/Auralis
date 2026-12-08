# Importación masiva de carpetas

El usuario selecciona una carpeta completa y Auralis agrega todos los archivos de audio que contiene de una vez.

## Cómo funcionaría

- El usuario elige una carpeta con la File System Access API (window.showDirectoryPicker).
- Auralis recorre la carpeta y subcarpetas buscando archivos de audio compatibles (MP3, WAV, OGG, etc.).
- Lee los metadatos de cada archivo (título, artista, álbum, portada embebida) y los agrega a la biblioteca local en IndexedDB.
- Muestra un avance de la importación y avisa al terminar.

## Ventaja diferencial

El usuario no tiene que subir canción por canción. Puede importar toda su colección en pocos pasos y empezar a escuchar de inmediato.
