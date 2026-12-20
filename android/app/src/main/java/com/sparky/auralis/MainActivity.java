package com.sparky.auralis;

import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.provider.Settings;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.KeyEvent;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;

import androidx.core.app.NotificationManagerCompat;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.core.graphics.Insets;

import com.getcapacitor.BridgeActivity;

import org.json.JSONObject;
import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;

public class MainActivity extends BridgeActivity {

    private static final String CHANNEL_ID = "auralis_media_playback";
    private static final int NOTIFICATION_ID = 1;
    private static final String PREFS_NAME = "AuralisPrefs";
    private static final String KEY_LAST_BUILD_ID = "last_build_identifier";
    private static final String TAG = "AuralisUpdate";

    private boolean cacheInvalidated = false;
    private static boolean isPlaying = false;
    private static int systemInsetTop = 0;
    private View decorView;
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        currentInstance = this;
        // Registrar plugin SafFs local ANTES de super.onCreate() para que se incluya en initialPlugins
        registerPlugin(com.sparky.auralis.saffs.SafFsPlugin.class);
        Log.d("Auralis", "Plugin SafFs registrado en initialPlugins");
        super.onCreate(savedInstanceState);

        // Android 13+: el botón atrás por gestos se intercepta mediante onBackPressed()
        // (enableOnBackInvokedCallback está deshabilitado en AndroidManifest.xml).
        // No se usa OnBackInvokedDispatcher porque BridgeActivity de Capacitor no lo expone.

        // Habilitar depuración WebView para ver console.log en chrome://inspect
        android.webkit.WebView.setWebContentsDebuggingEnabled(true);

        // Handler de render para Samsung exclusivamente: en dispositivos Samsung con One UI
        // el WebView no reporta correctamente el inset de la status bar, dejando un espacio
        // blanco arriba. Aplicamos padding nativo directamente en el WebView (fondo oscuro)
        // y forzamos la variable CSS como respaldo.
        android.webkit.WebView webView = getBridge().getWebView();
        if (webView != null) {
            // La compensación de la barra de estado para Samsung se inyecta desde el HTML
            // (script síncrono en <head>) para que esté lista antes del primer paint.
        }

        // Verificar si hay una nueva build y limpiar caché si es necesario
        verificarActualizacionYLimpiarCache();

        // Leer los márgenes reales del sistema (status bar, notch, etc.) para pasarlos a JavaScript
        this.decorView = getWindow().getDecorView();
        this.webView = getBridge().getWebView();

        // Zeroing approach: listener en el WebView directamente (según workaround Capacitor #7951 y doc oficial Android).
        // Retornar WindowInsetsCompat con tipos manejados seteados a INSETS_NONE evita ghost padding
        // y permite que la notificación de cambio llegue al WebView.
        if (this.webView != null) {
            ViewCompat.setOnApplyWindowInsetsListener(this.webView, (v, insets) -> {
                int types = WindowInsetsCompat.Type.systemBars();
                int newTop = insets.getInsets(types).top;
                if (newTop != systemInsetTop) {
                    systemInsetTop = newTop;
                    Log.d(TAG, "systemInsetTop actualizado via WebView listener: " + systemInsetTop);
                    aplicarSafeTopDesdeAndroid();
                }
                return new WindowInsetsCompat.Builder(insets)
                        .setInsets(types, Insets.NONE)
                        .build();
            });
        }

        // Listener en decorView como respaldo (zeroing approach también).
        ViewCompat.setOnApplyWindowInsetsListener(this.decorView, (v, insets) -> {
            int types = WindowInsetsCompat.Type.systemBars();
            int top = insets.getInsets(types).top;
            if (top != systemInsetTop) {
                systemInsetTop = top;
                Log.d(TAG, "systemInsetTop actualizado via decorView listener: " + systemInsetTop);
                aplicarSafeTopDesdeAndroid();
            }
            return new WindowInsetsCompat.Builder(insets)
                    .setInsets(types, Insets.NONE)
                    .build();
        });

        // Primera lectura
        this.decorView.requestApplyInsets();

        // Pantalla completa: oculta la barra de estado y la barra de navegación
        // para aprovechar todo el display en todos los dispositivos Android.
        Window window = getWindow();
        window.addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        window.clearFlags(WindowManager.LayoutParams.FLAG_FORCE_NOT_FULLSCREEN);
        window.setDecorFitsSystemWindows(false);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            // Android 11+: usar WindowInsetsControllerCompat (API moderna)
            WindowInsetsControllerCompat controller = ViewCompat.getWindowInsetsController(window.getDecorView());
            if (controller != null) {
                controller.hide(WindowInsetsCompat.Type.systemBars());
                controller.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_DEFAULT);
            }
        } else {
            // Android 10 y menor: usar setSystemUiVisibility
            View decorView = window.getDecorView();
            decorView.setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN);
        }

        // Exponer interfaz a JavaScript para controlar el servicio de audio en primer plano.
        // Registro síncrono: las interfaces deben estar disponibles antes de que el JavaScript
        // del WebView empiece a ejecutarse, de lo contrario startAudioService() se omite y la
        // notificación multimedia nunca aparece.
        if (webView != null) {
            webView.addJavascriptInterface(new AudioServiceJsInterface(this), "AuralisAudioService");
            webView.addJavascriptInterface(new MediaSessionJsInterface(this), "AuralisMediaSession");

            // Exponer información de versión a JavaScript
            final String bundleId = obtenerBundleId();
            final int versionCode = obtenerVersionCode();
            final String versionName = obtenerVersionName();

            webView.evaluateJavascript(
                "window.AuralisBuildInfo = {" +
                "bundleId: '" + bundleId + "', " +
                "versionCode: " + versionCode + ", " +
                "versionName: '" + versionName + "', " +
                "cacheCleared: " + cacheInvalidated + "};",
                null
            );
        }
    }

    /**
     * Verifica si la build actual es diferente a la última ejecutada.
     * Si lo es, invalida la caché del WebView y actualiza el identificador.
     */
    private void verificarActualizacionYLimpiarCache() {
        try {
            Log.d(TAG, "Invalidando caché del WebView al iniciar");
            invalidarCacheWebView();
            cacheInvalidated = true;
            Log.d(TAG, "Caché invalidada al iniciar");
        } catch (Exception e) {
            Log.e(TAG, "Error al invalidar caché", e);
        }
    }

    /**
     * Invalida la caché del WebView usando APIs oficiales de Android.
     */
    private void invalidarCacheWebView() {
        Log.d(TAG, "=== invalidarCacheWebView() inicio ===");
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            WebView webView = getBridge().getWebView();
            if (webView != null) {
                Log.d(TAG, "WebView obtenido, llamando clearCache(true)");
                webView.clearCache(true);
                Log.d(TAG, "WebView.clearCache(true) ejecutado");
                webView.getSettings().setCacheMode(WebSettings.LOAD_NO_CACHE);
                Log.d(TAG, "WebView.setCacheMode(LOAD_NO_CACHE) ejecutado");
            } else {
                Log.e(TAG, "WebView es null, no se pudo invalidar caché");
            }
        } else {
            Log.w(TAG, "SDK menor a LOLLIPOP, no se puede limpiar caché del WebView");
        }

        SharedPreferences prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        long lastClearHttpCache = prefs.getLong("last_clear_http_cache", 0);
        long ahora = System.currentTimeMillis();
        if (ahora - lastClearHttpCache > 24L * 60 * 60 * 1000) {
            Log.d(TAG, "Limpiando caché HTTP/HTTPS (última limpieza: " + lastClearHttpCache + ")");
            prefs.edit().putLong("last_clear_http_cache", ahora).apply();
        } else {
            Log.d(TAG, "Caché HTTP/HTTPS aún vigente, omite limpieza periódica");
        }
        Log.d(TAG, "=== invalidarCacheWebView() fin ===");
    }

    /**
     * Obtiene el bundle identifier desde el archivo bundle-id.json en assets.
     */
    private String obtenerBundleId() {
        try {
            InputStream is = getAssets().open("public/bundle-id.json");
            BufferedReader reader = new BufferedReader(new InputStreamReader(is));
            StringBuilder json = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                json.append(line);
            }
            reader.close();
            is.close();

            JSONObject obj = new JSONObject(json.toString());
            return obj.optString("bundleId", "unknown");
        } catch (Exception e) {
            Log.e(TAG, "Error leyendo bundle-id.json", e);
            return "unknown";
        }
    }

    /**
     * Obtiene el versionCode actual de la app.
     */
    private int obtenerVersionCode() {
        try {
            PackageInfo pkg = getPackageManager().getPackageInfo(getPackageName(), 0);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                return (int) pkg.getLongVersionCode();
            } else {
                return pkg.versionCode;
            }
        } catch (Exception e) {
            Log.e(TAG, "Error obteniendo versionCode", e);
            return 0;
        }
    }

    /**
     * Obtiene el versionName actual de la app.
     */
    private String obtenerVersionName() {
        try {
            PackageInfo pkg = getPackageManager().getPackageInfo(getPackageName(), 0);
            return pkg.versionName != null ? pkg.versionName : "unknown";
        } catch (Exception e) {
            Log.e(TAG, "Error obteniendo versionName", e);
            return "unknown";
        }
    }

    /**
     * Aplica el valor actual de systemInsetTop al WebView como variable CSS --safe-top,
     * invocando la función JavaScript aplicarSafeTopDesdeAndroid(valor).
     */
    private void aplicarSafeTopDesdeAndroid() {
        if (webView == null) return;
        webView.post(() -> {
            webView.evaluateJavascript(
                    "if (typeof window.aplicarSafeTopDesdeAndroid === 'function') { window.aplicarSafeTopDesdeAndroid(" + systemInsetTop + "); }",
                    null);
        });
    }

    /**
     * Devuelve la altura en píxeles de la status bar del sistema, leyéndola
     * del recurso interno de Android. Retorna 0 si no se puede determinar.
     * Se usa como fallback en Samsung, donde el WebView no reporta el inset.
     */
    private int obtenerAlturaStatusBar() {
        try {
            int resourceId = getResources().getIdentifier("status_bar_height", "dimen", "android");
            if (resourceId > 0) {
                return getResources().getDimensionPixelSize(resourceId);
            }
        } catch (Exception e) {
            Log.e(TAG, "Error obteniendo altura de la status bar", e);
        }
        return 0;
    }

    public static int getSystemInsetTop() {
        return systemInsetTop;
    }

    public void setSystemInsetTop(int value) {
        systemInsetTop = value;
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            Window window = getWindow();
            // Re-aplicar modo pantalla completa (One UI puede resetearlo al volver del home)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                WindowInsetsControllerCompat controller = ViewCompat.getWindowInsetsController(window.getDecorView());
                if (controller != null) {
                    controller.hide(WindowInsetsCompat.Type.systemBars());
                    controller.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_DEFAULT);
                }
            } else {
                View decorView = window.getDecorView();
                decorView.setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_FULLSCREEN);
            }

            // Forzar recalculo de insets en decorView y WebView
            if (this.decorView != null) {
                this.decorView.requestApplyInsets();
            }

            // Fallback síncrono: leer status_bar_height si el listener no entregó valor reciente
            int inset = obtenerAlturaStatusBar();
            if (inset > 0) {
                systemInsetTop = inset;
                Log.d(TAG, "Fallback status_bar_height en onWindowFocusChanged: " + systemInsetTop);
            }

            // Forzar re-layout y redibujo del WebView con los insets correctos (clave en One UI)
            if (this.webView != null) {
                this.webView.requestLayout();
                this.webView.invalidate();
            }

            // Notificar a JavaScript para que aplique --safe-top con el valor actualizado
            new Handler(Looper.getMainLooper()).postDelayed(() -> {
                if (systemInsetTop > 0) {
                    aplicarSafeTopDesdeAndroid();
                } else {
                    // Último recurso: usar el recurso del sistema
                    int fb = obtenerAlturaStatusBar();
                    if (fb > 0) {
                        systemInsetTop = fb;
                        aplicarSafeTopDesdeAndroid();
                    }
                }
            }, 100);
        }
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        if (event.getKeyCode() == KeyEvent.KEYCODE_BACK) {
            android.webkit.WebView webView = getBridge().getWebView();
            if (webView != null) {
                webView.evaluateJavascript(
                    "if (typeof window.clickBackButton === 'function') { window.clickBackButton(); }",
                    null
                );
            }
            Log.e("AuralisBack", "dispatchKeyEvent KEYCODE_BACK acción=" + event.getAction() + " consumido");
            // Evento consumido en DOWN y UP: el sistema no recibe el evento y no minimiza.
            return true;
        }
        return super.dispatchKeyEvent(event);
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK) {
            Log.e("AuralisBack", "onKeyDown KEYCODE_BACK consumido");
            android.webkit.WebView webView = getBridge().getWebView();
            if (webView != null) {
                webView.evaluateJavascript(
                    "if (typeof window.clickBackButton === 'function') { window.clickBackButton(); }",
                    null
                );
            }
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    public void onBackPressed() {
        // Botón atrás del SO: consumir siempre, nunca cerrar ni minimizar la app.
        // La navegación interna la maneja window.clickBackButton desde JavaScript.
        Log.e("AuralisBack", "onBackPressed: ejecutando clickBackButton, app no se cierra");
        android.webkit.WebView webView = getBridge().getWebView();
        if (webView != null) {
            webView.evaluateJavascript(
                "if (typeof window.clickBackButton === 'function') { window.clickBackButton(); }",
                null
            );
        }
    }

    public static void sendJsCommand(final String command) {
        MainActivity activity = MainActivity.currentInstance();
        if (activity == null) {
            return;
        }
        new Handler(Looper.getMainLooper()).post(() -> {
            android.webkit.WebView webView = activity.getBridge().getWebView();
            if (webView != null) {
                webView.evaluateJavascript(command, null);
            }
        });
    }

    /** Escapa una cadena para insertarla de forma segura como literal de string en JavaScript. */
    public static String escapeJsString(String s) {
        if (s == null) return "null";
        return org.json.JSONObject.quote(s);
    }

    private static MainActivity currentInstance;

    public static MainActivity currentInstance() {
        return currentInstance;
    }

    public static boolean isPlaying() {
        return isPlaying;
    }

    public static void setIsPlaying(boolean playing) {
        isPlaying = playing;
    }

    /** Abre la configuración de batería del SO. Prueba varios intents en orden hasta encontrar uno que tenga actividad disponible. */
    public void abrirConfiguracionBateria() {
        runOnUiThread(() -> {
            try {
                Intent[] intentos = new Intent[3];

                // 1. Pedir permiso específico para ignorar optimizaciones de batería para esta app (API 23+)
                if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.M) {
                    Intent i1 = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
                    i1.setData(android.net.Uri.fromParts("package", getPackageName(), null));
                    i1.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    intentos[0] = i1;
                }

                // 2. Pantalla de optimizaciones de batería del sistema (API 23+)
                if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.M) {
                    Intent i2 = new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS);
                    i2.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    intentos[1] = i2;
                }

                // 3. Fallback: detalles de la app en Configuración
                Intent i3 = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
                i3.setData(android.net.Uri.fromParts("package", getPackageName(), null));
                i3.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                intentos[2] = i3;

                boolean lanzado = false;
                for (int idx = 0; idx < intentos.length; idx++) {
                    Intent intent = intentos[idx];
                    if (intent == null) continue;
                    if (getPackageManager().resolveActivity(intent, 0) != null) {
                        startActivity(intent);
                        lanzado = true;
                        break;
                    }
                }
            } catch (Exception e) {
                Log.e("AuralisBateria", "Error abriendo configuración de batería", e);
            }
        });
    }

    /** Inicia el servicio de audio en primer plano con la metadata de la canción actual. */
    public void startAudioService(String title, String artist, String album, String artUrl, String trackId, boolean resetPosition, boolean isFavorite) {
        Intent intent = new Intent(this, AudioPlaybackService.class);
        intent.putExtra("title", title != null ? title : "");
        intent.putExtra("artist", artist != null ? artist : "");
        intent.putExtra("album", album != null ? album : "");
        intent.putExtra("artUrl", artUrl != null ? artUrl : "");
        intent.putExtra("trackId", trackId != null ? trackId : "");
        intent.putExtra("playing", true);
        intent.putExtra("resetPosition", resetPosition);
        intent.putExtra("isFavorite", isFavorite);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            startForegroundService(intent);
        } else {
            startService(intent);
        }
    }

    /** Detiene el servicio de audio en primer plano. */
    public void stopAudioService() {
        AudioPlaybackService svc = AudioPlaybackService.getInstance();
        if (svc != null) {
            svc.stopService();
        } else {
            stopService(new Intent(this, AudioPlaybackService.class));
        }
    }

    /** Actualiza la metadata mostrada en la notificación del servicio. */
    public void updateAudioServiceMetadata(String title, String artist, String album, String artUrl, String trackId, boolean playing, boolean isFavorite) {
        AudioPlaybackService svc = AudioPlaybackService.getInstance();
        if (svc != null) {
            svc.updateMetadata(title, artist, album, artUrl, trackId, playing, isFavorite);
        }
    }

    /** Establece el estado de favorito de la canción actual en el servicio, solo si el trackId coincide. */
    public void setFavoriteState(String trackId, boolean isFavorite) {
        AudioPlaybackService svc = AudioPlaybackService.getInstance();
        if (svc != null) {
            svc.setFavoriteState(trackId, isFavorite);
        }
    }

    /** Actualiza la portada del álbum mostrada en la notificación (recibe base64). */
    public void updateAudioServiceAlbumArt(String base64) {
        AudioPlaybackService svc = AudioPlaybackService.getInstance();
        if (svc != null) {
            svc.updateAlbumArt(base64);
        }
    }

    /** Sincroniza el estado de reproducción (play/pause) con el servicio. */
    public void setAudioServicePlaying(boolean playing) {
        AudioPlaybackService svc = AudioPlaybackService.getInstance();
        if (svc != null) {
            svc.setPlayingFromJS(playing);
        }
    }

    public static class AudioServiceJsInterface {
        private final MainActivity activity;

        public AudioServiceJsInterface(MainActivity activity) {
            this.activity = activity;
        }

        @JavascriptInterface
        public void abrirConfiguracionBateria() {
            activity.abrirConfiguracionBateria();
        }

        @JavascriptInterface
        public void startAudioService(String title, String artist, String album, String artUrl, String trackId, boolean resetPosition, boolean isFavorite) {
            activity.startAudioService(title, artist, album, artUrl, trackId, resetPosition, isFavorite);
        }

        @JavascriptInterface
        public void stopAudioService() {
            activity.stopAudioService();
        }

        @JavascriptInterface
        public void updateAudioServiceMetadata(String title, String artist, String album, String artUrl, String trackId, boolean playing, boolean isFavorite) {
            activity.updateAudioServiceMetadata(title, artist, album, artUrl, trackId, playing, isFavorite);
        }

        @JavascriptInterface
        public void setFavoriteState(String trackId, boolean isFavorite) {
            activity.setFavoriteState(trackId, isFavorite);
        }

        @JavascriptInterface
        public void updateAudioServiceAlbumArt(String base64) {
            activity.updateAudioServiceAlbumArt(base64);
        }

        @JavascriptInterface
        public void setAudioServicePlaying(boolean playing) {
            activity.setAudioServicePlaying(playing);
        }

        @JavascriptInterface
        public void setShuffleState(boolean shuffle) {
            AudioPlaybackService svc = AudioPlaybackService.getInstance();
            if (svc != null) {
                svc.setShuffleState(shuffle);
            }
        }

        @JavascriptInterface
        public void setIsPlaying(boolean playing) {
            MainActivity.setIsPlaying(playing);
        }

        @JavascriptInterface
        public long getAudioServicePosition() {
            AudioPlaybackService svc = AudioPlaybackService.getInstance();
            if (svc != null) {
                return svc.getCurrentPosition();
            }
            return 0;
        }

        @JavascriptInterface
        public int getSystemInsetTop() {
            return systemInsetTop;
        }
    }

    public static class MediaSessionJsInterface {
        private final MainActivity activity;

        public MediaSessionJsInterface(MainActivity activity) {
            this.activity = activity;
        }

        @JavascriptInterface
        public void updateMetadata(String title, String artist, String album, String artUrl, String trackId, boolean isPlaying, boolean isFavorite) {
            AudioPlaybackService svc = AudioPlaybackService.getInstance();
            if (svc != null) {
                svc.updateMetadata(title, artist, album, artUrl, trackId, isPlaying, isFavorite);
            }
        }

        @JavascriptInterface
        public void updatePosition(long position, long duration) {
            AudioPlaybackService svc = AudioPlaybackService.getInstance();
            if (svc != null) {
                svc.updatePosition(position, duration);
            }
        }
    }
}
