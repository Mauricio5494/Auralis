package com.sparky.auralis.saffs;

import android.content.ContentResolver;
import android.content.ContentUris;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ResolveInfo;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.os.PowerManager;
import android.provider.DocumentsContract;
import android.provider.MediaStore;
import android.provider.OpenableColumns;
import android.util.Log;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import android.content.UriPermission;
import android.provider.Settings;

@CapacitorPlugin(name = "SafFs")
public class SafFsPlugin extends Plugin {

    private static final String TAG = "SafFsPlugin";
    // Versión del plugin para diagnóstico
    private static final String PLUGIN_VERSION = "AURALIS-SAF-FIX-R3";

    @PluginMethod
    public void listDirectory(PluginCall call) {
        String uriString = call.getString("uri");
        if (uriString == null) {
            call.reject("URI requerido");
            return;
        }

        boolean recursive = call.getBoolean("recursive", false);

        Uri treeUri = Uri.parse(uriString);
        ContentResolver resolver = getContext().getContentResolver();

        try {
            // NO tomar persistencia aquí: listDirectory solo enumera.
            // La persistencia se gestiona exclusivamente en getUriPermission().

            // Obtener el nombre del directorio (display name)
            String dirName = getDirectoryDisplayName(resolver, treeUri);

            // Listar archivos en el directorio (recursivo si se solicita)
            List<JSObject> files = new ArrayList<>();
            if (recursive) {
                listDirectoryRecursive(resolver, treeUri, DocumentsContract.getTreeDocumentId(treeUri), files);
            } else {
                listDirectorySingle(resolver, treeUri, DocumentsContract.getTreeDocumentId(treeUri), files);
            }

            Log.d(TAG, "listDirectory: total files=" + files.size() + (recursive ? " (recursive)" : " (single)") + " version=" + PLUGIN_VERSION);

            // Convertir List<JSObject> a JSONArray explícitamente para evitar problemas de serialización
            JSONArray filesArray = new JSONArray();
            for (JSObject file : files) {
                filesArray.put(file);
            }

            JSObject result = new JSObject();
            result.put("files", filesArray);
            result.put("dirName", dirName);
            result.put("pluginVersion", PLUGIN_VERSION);
            call.resolve(result);

        } catch (Exception e) {
            Log.e(TAG, "Error listando directorio", e);
            call.reject("Error listando directorio: " + e.getMessage());
        }
    }

    private void listDirectorySingle(ContentResolver resolver, Uri treeUri, String parentDocId, List<JSObject> files) {
        Uri childrenUri = DocumentsContract.buildChildDocumentsUriUsingTree(treeUri, parentDocId);

        String[] projection = {
            DocumentsContract.Document.COLUMN_DOCUMENT_ID,
            DocumentsContract.Document.COLUMN_DISPLAY_NAME,
            DocumentsContract.Document.COLUMN_MIME_TYPE,
            DocumentsContract.Document.COLUMN_SIZE,
            DocumentsContract.Document.COLUMN_LAST_MODIFIED
        };

        Cursor cursor = null;
        try {
            cursor = resolver.query(childrenUri, projection, null, null, null);
            if (cursor == null) {
                return;
            }

            while (cursor.moveToNext()) {
                JSObject file = new JSObject();
                String documentId = cursor.getString(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_DOCUMENT_ID));
                file.put("id", documentId);
                file.put("name", cursor.getString(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_DISPLAY_NAME)));
                file.put("mimeType", cursor.getString(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_MIME_TYPE)));

                long size = cursor.getLong(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_SIZE));
                file.put("size", size);

                long modified = cursor.getLong(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_LAST_MODIFIED));
                file.put("modifiedAt", modified);

                // Construir URI completo del archivo hijo
                Uri fileUri = DocumentsContract.buildDocumentUriUsingTree(treeUri, documentId);
                file.put("uri", fileUri.toString());

                files.add(file);
            }
        } finally {
            if (cursor != null) {
                cursor.close();
            }
        }
    }

    private void listDirectoryRecursive(ContentResolver resolver, Uri treeUri, String parentDocId, List<JSObject> files) {
        // Primero listar hijos directos
        Uri childrenUri = DocumentsContract.buildChildDocumentsUriUsingTree(treeUri, parentDocId);

        String[] projection = {
            DocumentsContract.Document.COLUMN_DOCUMENT_ID,
            DocumentsContract.Document.COLUMN_DISPLAY_NAME,
            DocumentsContract.Document.COLUMN_MIME_TYPE,
            DocumentsContract.Document.COLUMN_SIZE,
            DocumentsContract.Document.COLUMN_LAST_MODIFIED
        };

        Cursor cursor = null;
        try {
            cursor = resolver.query(childrenUri, projection, null, null, null);
            if (cursor == null) {
                return;
            }

            // Guardar directorios para procesar después (evitar recursión mientras iteramos cursor)
            List<String> subDirs = new ArrayList<>();
            // Guardar archivos de la carpeta actual para agregarlos al final (después de las sub-carpetas)
            List<JSObject> archivosDirectos = new ArrayList<>();

            while (cursor.moveToNext()) {
                String documentId = cursor.getString(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_DOCUMENT_ID));
                String mimeType = cursor.getString(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_MIME_TYPE));

                // Si es directorio, guardar para recursión (se procesan antes que los archivos de esta carpeta)
                if (DocumentsContract.Document.MIME_TYPE_DIR.equals(mimeType)) {
                    subDirs.add(documentId);
                    continue;
                }

                // Es archivo, guardar para agregarlo después de las sub-carpetas
                JSObject file = new JSObject();
                file.put("id", documentId);
                file.put("name", cursor.getString(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_DISPLAY_NAME)));
                file.put("mimeType", mimeType);

                long size = cursor.getLong(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_SIZE));
                file.put("size", size);

                long modified = cursor.getLong(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_LAST_MODIFIED));
                file.put("modifiedAt", modified);

                Uri fileUri = DocumentsContract.buildDocumentUriUsingTree(treeUri, documentId);
                file.put("uri", fileUri.toString());

                archivosDirectos.add(file);
            }

            // Procesar subdirectorios recursivamente PRIMERO (cursor ya cerrado)
            for (String subDirId : subDirs) {
                listDirectoryRecursive(resolver, treeUri, subDirId, files);
            }

            // Luego agregar los archivos de la carpeta actual
            for (JSObject file : archivosDirectos) {
                files.add(file);
            }
        } finally {
            if (cursor != null) {
                cursor.close();
            }
        }
    }

    private String getDirectoryDisplayName(ContentResolver resolver, Uri treeUri) {
        String treeDocId = DocumentsContract.getTreeDocumentId(treeUri);
        Cursor cursor = null;
        try {
            // Consultar el documento del árbol para obtener su display name
            Uri docUri = DocumentsContract.buildDocumentUriUsingTree(treeUri, treeDocId);
            cursor = resolver.query(docUri, new String[]{DocumentsContract.Document.COLUMN_DISPLAY_NAME}, null, null, null);
            if (cursor != null && cursor.moveToFirst()) {
                String name = cursor.getString(cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_DISPLAY_NAME));
                Log.d(TAG, "getDirectoryDisplayName: raw name='" + name + "', treeDocId='" + treeDocId + "'");

                // Validar: si el nombre parece un document ID codificado (contiene %3A que es ':' codificado)
                // o coincide con el patrón del treeDocId, usar fallback
                if (name != null && (name.contains("%3A") || name.equals(treeDocId) || name.contains("%"))) {
                    Log.d(TAG, "getDirectoryDisplayName: nombre basura detectado, usando fallback");
                } else {
                    Log.d(TAG, "getDirectoryDisplayName: nombre válido: " + name);
                    return name;
                }
            }
        } catch (Exception e) {
            Log.w(TAG, "No se pudo obtener nombre del directorio", e);
        } finally {
            if (cursor != null) {
                cursor.close();
            }
        }
        // Fallback: extraer del treeDocId
        try {
            return java.net.URLDecoder.decode(treeDocId, "UTF-8").split(":")[1];
        } catch (Exception e) {
            return "Carpeta";
        }
    }

    @PluginMethod
    public void readFile(PluginCall call) {
        String uriString = call.getString("uri");
        if (uriString == null) {
            call.reject("URI requerido");
            return;
        }

        Uri fileUri = Uri.parse(uriString);
        ContentResolver resolver = getContext().getContentResolver();

        try {
            // NO llamar takePersistableUriPermission aquí: el permiso del tree URI (directorio)
            // ya cubre la lectura de documentos hijos.
            InputStream inputStream = resolver.openInputStream(fileUri);
            if (inputStream == null) {
                call.reject("No se pudo abrir el archivo");
                return;
            }

            // Obtener nombre del archivo para extensión
            String fileName = getFileName(resolver, fileUri);
            String extension = "";
            int dotIndex = fileName.lastIndexOf('.');
            if (dotIndex > 0) {
                extension = fileName.substring(dotIndex); // incluye el punto
            }

            // Crear archivo temporal en directorio de caché dedicado
            File cacheDir = getContext().getCacheDir();
            File safCacheDir = new File(cacheDir, "saf_temp");
            if (!safCacheDir.exists() && !safCacheDir.mkdirs()) {
                Log.e(TAG, "No se pudo crear directorio de caché SAF");
                // Fallback al cache dir principal
                safCacheDir = cacheDir;
            }

            File tempFile = File.createTempFile("auralis_" + UUID.randomUUID().toString().substring(0, 8), extension, safCacheDir);

            // Copiar stream SAF -> archivo local (streaming, sin cargar todo en memoria)
            // try-with-resources garantiza cierre de ambos streams
            try (InputStream in = inputStream; OutputStream out = new FileOutputStream(tempFile)) {
                byte[] buffer = new byte[8192];
                int bytesRead;
                while ((bytesRead = in.read(buffer)) != -1) {
                    out.write(buffer, 0, bytesRead);
                }
                out.flush();
            }

            // Devolver file:// URI para que JS haga fetch() directo → Blob (sin base64)
            String fileUriString = "file://" + tempFile.getAbsolutePath();
            long fileSize = tempFile.length();

            JSObject result = new JSObject();
            result.put("fileUri", fileUriString);
            result.put("size", fileSize);
            call.resolve(result);

        } catch (Exception e) {
            Log.e(TAG, "Error leyendo archivo", e);
            call.reject("Error leyendo archivo: " + e.getMessage());
        }
    }

    @PluginMethod
    public void releaseTempFile(PluginCall call) {
        String uriString = call.getString("uri");
        if (uriString == null || !uriString.startsWith("file://")) {
            call.reject("URI file:// requerido");
            return;
        }

        try {
            String filePath = uriString.substring("file://".length());
            File tempFile = new File(filePath);
            File cacheDir = getContext().getCacheDir();
            File safCacheDir = new File(cacheDir, "saf_temp");

            // Validar que el archivo está dentro del directorio de caché SAF (seguridad)
            String canonicalTemp = tempFile.getCanonicalPath();
            String canonicalSafCache = safCacheDir.getCanonicalPath();
            String canonicalCache = cacheDir.getCanonicalPath();

            boolean isInSafCache = canonicalTemp.startsWith(canonicalSafCache + File.separator) || canonicalTemp.equals(canonicalSafCache);
            boolean isInCache = canonicalTemp.startsWith(canonicalCache + File.separator) || canonicalTemp.equals(canonicalCache);

            if (!isInSafCache && !isInCache) {
                Log.w(TAG, "Intento de eliminar archivo fuera de caché: " + canonicalTemp);
                call.reject("Archivo fuera de directorio de caché permitido");
                return;
            }

            boolean deleted = tempFile.delete();
            JSObject result = new JSObject();
            result.put("success", deleted);
            result.put("pluginVersion", PLUGIN_VERSION);
            call.resolve(result);

        } catch (Exception e) {
            Log.e(TAG, "Error liberando archivo temporal", e);
            call.reject("Error liberando archivo: " + e.getMessage());
        }
    }

    @PluginMethod
    public void getUriPermission(PluginCall call) {
        String uriString = call.getString("uri");
        if (uriString == null) {
            call.reject("URI requerido");
            return;
        }

        Uri treeUri = Uri.parse(uriString);
        ContentResolver resolver = getContext().getContentResolver();

        try {
            // Solo permisos de lectura son necesarios para escanear y reproducir música
            final int takeFlags = Intent.FLAG_GRANT_READ_URI_PERMISSION;
            resolver.takePersistableUriPermission(treeUri, takeFlags);

            // Verificar que el permiso se persistió realmente
            List<UriPermission> persisted = resolver.getPersistedUriPermissions();
            boolean persistedOk = false;
            for (UriPermission up : persisted) {
                if (up.getUri().equals(treeUri)) {
                    persistedOk = true;
                    break;
                }
            }

            JSObject result = new JSObject();
            result.put("success", persistedOk);
            result.put("pluginVersion", PLUGIN_VERSION);
            call.resolve(result);
        } catch (Exception e) {
            Log.e(TAG, "Error obteniendo permiso URI", e);
            call.reject("Error obteniendo permiso: " + e.getMessage());
        }
    }

    private String getFileName(ContentResolver resolver, Uri fileUri) {
        String fileName = "audio";
        try (Cursor cursor = resolver.query(fileUri, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (cursor != null && cursor.moveToFirst()) {
                int nameIndex = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                if (nameIndex >= 0) {
                    fileName = cursor.getString(nameIndex);
                }
            }
        } catch (Exception e) {
            Log.w(TAG, "No se pudo obtener nombre de archivo", e);
        }
        return fileName;
    }

    @PluginMethod
    public void abrirConfiguracionBateria(PluginCall call) {
        Log.d("AuralisBateria", "SafFsPlugin.abrirConfiguracionBateria() llamado desde JS");
        try {
            Intent[] intentos = new Intent[3];

            // 1. Pantalla de optimizaciones de batería del sistema (API 23+) - PRIMERO
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Intent i1 = new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS);
                i1.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                intentos[0] = i1;
            }

            // 2. Pedir permiso específico para ignorar optimizaciones de batería para esta app (API 23+)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Intent i2 = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
                i2.setData(Uri.fromParts("package", getContext().getPackageName(), null));
                i2.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                intentos[1] = i2;
            }

            // 3. Fallback: detalles de la app en Configuración
            Intent i3 = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
            i3.setData(Uri.fromParts("package", getContext().getPackageName(), null));
            i3.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            intentos[2] = i3;

            boolean lanzado = false;
            for (int idx = 0; idx < intentos.length; idx++) {
                Intent intent = intentos[idx];
                if (intent == null) continue;
                if (getContext().getPackageManager().resolveActivity(intent, 0) != null) {
                    getContext().startActivity(intent);
                    lanzado = true;
                    break;
                }
            }

            if (!lanzado) {
                Log.e("AuralisBateria", "Ningún intent de configuración de batería tiene actividad disponible");
                call.reject("No se pudo abrir la configuración de batería");
            } else {
                call.resolve();
            }
        } catch (Exception e) {
            Log.e("AuralisBateria", "Error abriendo configuración de batería", e);
            call.reject("Error abriendo configuración de batería: " + e.getMessage());
        }
    }

    @PluginMethod
    public void verificarBateriaSinRestricciones(PluginCall call) {
        Log.d("AuralisBateria", "SafFsPlugin.verificarBateriaSinRestricciones() llamado desde JS");
        try {
            boolean esAndroid9Plus = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P;

            if (!esAndroid9Plus) {
                JSObject result = new JSObject();
                result.put("sinRestricciones", true);
                result.put("esAndroid9Plus", false);
                call.resolve(result);
                return;
            }

            PowerManager pm = (PowerManager) getContext().getSystemService(Context.POWER_SERVICE);
            boolean ignorando = pm.isIgnoringBatteryOptimizations(getContext().getPackageName());

            JSObject result = new JSObject();
            result.put("sinRestricciones", ignorando);
            result.put("esAndroid9Plus", true);
            call.resolve(result);
        } catch (Exception e) {
            Log.e("AuralisBateria", "Error verificando configuración de batería", e);
            call.reject("Error verificando configuración de batería: " + e.getMessage());
        }
    }

    @PluginMethod
    public void verificarPermisoAlmacenamiento(PluginCall call) {
        Log.d(TAG, "verificarPermisoAlmacenamiento() llamado desde JS");
        try {
            boolean tienePermiso = false;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                tienePermiso = getContext().checkSelfPermission(android.Manifest.permission.READ_MEDIA_AUDIO)
                        == android.content.pm.PackageManager.PERMISSION_GRANTED;
            } else {
                tienePermiso = getContext().checkSelfPermission(android.Manifest.permission.READ_EXTERNAL_STORAGE)
                        == android.content.pm.PackageManager.PERMISSION_GRANTED;
            }
            JSObject result = new JSObject();
            result.put("tienePermiso", tienePermiso);
            call.resolve(result);
        } catch (Exception e) {
            Log.e(TAG, "Error verificando permiso de almacenamiento", e);
            call.reject("Error verificando permiso de almacenamiento: " + e.getMessage());
        }
    }

    @PluginMethod
    public void abrirConfiguracionAlmacenamiento(PluginCall call) {
        Log.d(TAG, "abrirConfiguracionAlmacenamiento() llamado desde JS");
        try {
            Intent[] intentos = new Intent[2];

            // 1. Pantalla de detalles de la app (incluye apartado de Permisos) - API 23+
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Intent i1 = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
                i1.setData(Uri.fromParts("package", getContext().getPackageName(), null));
                i1.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                intentos[0] = i1;
            }

            // 2. Intent genérico de configuración de la app
            Intent i2 = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
            i2.setData(Uri.fromParts("package", getContext().getPackageName(), null));
            i2.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            intentos[1] = i2;

            boolean lanzado = false;
            for (int idx = 0; idx < intentos.length; idx++) {
                Intent intent = intentos[idx];
                if (intent == null) continue;
                if (getContext().getPackageManager().resolveActivity(intent, 0) != null) {
                    getContext().startActivity(intent);
                    lanzado = true;
                    break;
                }
            }

            if (!lanzado) {
                Log.e("AuralisAlmacenamiento", "Ningún intent de configuración de almacenamiento tiene actividad disponible");
                call.reject("No se pudo abrir la configuración de almacenamiento");
            } else {
                call.resolve();
            }
        } catch (Exception e) {
            Log.e("AuralisAlmacenamiento", "Error abriendo configuración de almacenamiento", e);
            call.reject("Error abriendo configuración de almacenamiento: " + e.getMessage());
        }
    }

    @PluginMethod
    public void escanearAudiosAutomatico(PluginCall call) {
        Log.d(TAG, "escanearAudiosAutomatico() llamado desde JS");
        try {
            // Verificar permiso de lectura de audio según versión de Android
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                // API 33+: READ_MEDIA_AUDIO
                if (getContext().checkSelfPermission(android.Manifest.permission.READ_MEDIA_AUDIO)
                        != android.content.pm.PackageManager.PERMISSION_GRANTED) {
                    call.reject("Permiso de lectura de audio no concedido. Otorga el permiso en Configuración > Aplicaciones > Auralis > Permisos.");
                    return;
                }
            } else {
                // API < 33: READ_EXTERNAL_STORAGE
                if (getContext().checkSelfPermission(android.Manifest.permission.READ_EXTERNAL_STORAGE)
                        != android.content.pm.PackageManager.PERMISSION_GRANTED) {
                    call.reject("Permiso de lectura de almacenamiento no concedido.");
                    return;
                }
            }

            ContentResolver resolver = getContext().getContentResolver();

            // Carpetas de apps de terceros a excluir (por nombre presente en la ruta)
            String[] carpetasExcluidas = {
                    "WhatsApp", "WhatsApp Business",
                    "Facebook", "Facebook Lite",
                    "Instagram",
                    "Telegram",
                    "TikTok",
                    "Messenger",
                    "Twitter", "X",
                    "Snapchat",
                    "Android/media" // carpetas privadas de apps (scoped storage)
            };

            // Consultar MediaStore para archivos de audio en el almacenamiento compartido
            Uri audioUri = MediaStore.Audio.Media.EXTERNAL_CONTENT_URI;
            String[] projection = {
                    MediaStore.Audio.Media._ID,
                    MediaStore.Audio.Media.DISPLAY_NAME,
                    MediaStore.Audio.Media.DATA,
                    MediaStore.Audio.Media.SIZE,
                    MediaStore.Audio.Media.MIME_TYPE
            };

            Cursor cursor = null;
            List<JSObject> archivos = new ArrayList<>();
            try {
                cursor = resolver.query(audioUri, projection, null, null, null);
                if (cursor == null) {
                    JSObject empty = new JSObject();
                    empty.put("archivos", new JSONArray());
                    empty.put("total", 0);
                    call.resolve(empty);
                    return;
                }

                int idCol = cursor.getColumnIndexOrThrow(MediaStore.Audio.Media._ID);
                int nameCol = cursor.getColumnIndexOrThrow(MediaStore.Audio.Media.DISPLAY_NAME);
                int dataCol = cursor.getColumnIndexOrThrow(MediaStore.Audio.Media.DATA);
                int sizeCol = cursor.getColumnIndexOrThrow(MediaStore.Audio.Media.SIZE);
                int mimeCol = cursor.getColumnIndexOrThrow(MediaStore.Audio.Media.MIME_TYPE);

                while (cursor.moveToNext()) {
                    long id = cursor.getLong(idCol);
                    String displayName = cursor.getString(nameCol);
                    String dataPath = cursor.getString(dataCol); // puede ser null en scoped storage
                    long size = cursor.getLong(sizeCol);
                    String mimeType = cursor.getString(mimeCol);

                    // Filtrar rutas excluidas (apps de terceros y carpetas privadas)
                    if (dataPath != null) {
                        boolean excluida = false;
                        for (String carpeta : carpetasExcluidas) {
                            if (dataPath.contains(carpeta)) {
                                excluida = true;
                                break;
                            }
                        }
                        if (excluida) {
                            continue;
                        }
                    }

                    // Construir URI de contenido para el archivo de audio
                    Uri contentUri = ContentUris.withAppendedId(
                            MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, id);

                    JSObject archivo = new JSObject();
                    archivo.put("id", String.valueOf(id));
                    archivo.put("name", displayName != null ? displayName : "Audio");
                    archivo.put("uri", contentUri.toString());
                    archivo.put("size", size);
                    archivo.put("mimeType", mimeType != null ? mimeType : "audio/*");
                    archivo.put("dataPath", dataPath != null ? dataPath : "");
                    archivos.add(archivo);
                }
            } finally {
                if (cursor != null) {
                    cursor.close();
                }
            }

            JSONArray archivosArray = new JSONArray();
            for (JSObject archivo : archivos) {
                archivosArray.put(archivo);
            }

            JSObject result = new JSObject();
            result.put("archivos", archivosArray);
            result.put("total", archivos.size());
            call.resolve(result);

        } catch (Exception e) {
            Log.e(TAG, "Error escaneando audios automáticamente", e);
            call.reject("Error escaneando audios: " + e.getMessage());
        }
    }
}