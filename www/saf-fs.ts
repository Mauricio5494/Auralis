// TypeScript definitions for SafFs Capacitor plugin
// This file provides type definitions for the custom SAF plugin

interface SafFsPlugin {
  /**
   * Lista archivos en un directorio SAF
   * @param options.uri - URI SAF del directorio (ej: content://com.android.externalstorage.documents/tree/primary%3AMusic)
   * @param options.recursive - Si true, escanea recursivamente subdirectorios
   */
  listDirectory(options: { uri: string; recursive?: boolean }): Promise<{
    dirName: string;
    files: Array<{
      id: string;
      name: string;
      mimeType: string;
      size: number;
      modifiedAt: number;
      uri: string; // URI completo del archivo
    }>;
    pluginVersion: string;
  }>;

  /**
   * Lee un archivo SAF y lo copia a un archivo temporal local
   * @param options.uri - URI SAF del archivo
   */
  readFile(options: { uri: string }): Promise<{
    fileUri: string; // file:// URI del archivo temporal
    size: number;
    pluginVersion: string;
  }>;

  /**
   * Libera un archivo temporal creado por readFile()
   * @param options.uri - file:// URI del archivo temporal
   */
  releaseTempFile(options: { uri: string }): Promise<{
    success: boolean;
    pluginVersion: string;
  }>;

  /**
   * Toma persistencia del permiso URI (solo lectura)
   * @param options.uri - URI SAF del directorio (tree URI)
   */
  getUriPermission(options: { uri: string }): Promise<{ success: boolean; pluginVersion: string }>;
}

// Extender Capacitor Plugins
declare global {
  interface Window {
    Capacitor?: {
      Plugins: {
        SafFs: SafFsPlugin;
      };
    };
  }
}

export {};