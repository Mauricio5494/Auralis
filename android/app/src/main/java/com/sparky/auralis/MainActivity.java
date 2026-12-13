package com.sparky.auralis;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;

import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.media.app.NotificationCompat.MediaStyle;
import android.support.v4.media.session.MediaSessionCompat;
import android.support.v4.media.session.MediaSessionCompat.Callback;
import android.support.v4.media.MediaMetadataCompat;
import android.support.v4.media.session.PlaybackStateCompat;
import android.support.v4.media.session.MediaControllerCompat;

import com.getcapacitor.BridgeActivity;

import org.json.JSONObject;
import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;

public class MainActivity extends BridgeActivity {

    public static MediaSessionCompat mediaSession;
    public static boolean isPlaying = false;

    private static final String CHANNEL_ID = "auralis_media_playback";
    private static final int NOTIFICATION_ID = 1;
    private static final String PREFS_NAME = "AuralisPrefs";
    private static final String KEY_LAST_BUILD_ID = "last_build_identifier";
    private static final String TAG = "AuralisUpdate";

    private NotificationManagerCompat notificationManager;
    private String currentTitle = "";
    private String currentArtist = "";
    private String currentAlbum = "";
    private String currentArtUrl = "";
    private long currentPosition = 0;
    private long currentDuration = 0;
    private boolean cacheInvalidated = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Registrar plugin SafFs local ANTES de super.onCreate() para que se incluya en initialPlugins
        registerPlugin(com.sparky.auralis.saffs.SafFsPlugin.class);
        Log.d("Auralis", "Plugin SafFs registrado en initialPlugins");

        super.onCreate(savedInstanceState);

        // Habilitar depuración WebView para ver console.log en chrome://inspect
        android.webkit.WebView.setWebContentsDebuggingEnabled(true);

        // Verificar si hay una nueva build y limpiar caché si es necesario
        verificarActualizacionYLimpiarCache();

        notificationManager = NotificationManagerCompat.from(this);
        createNotificationChannel();
        setupMediaSession();

        // Exponer interfaz a JavaScript para que app.js pueda actualizar la sesión de medios
        new Handler(Looper.getMainLooper()).post(() -> {
            android.webkit.WebView webView = getBridge().getWebView();
            if (webView != null) {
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
        });
    }

    /**
     * Verifica si la build actual es diferente a la última ejecutada.
     * Si lo es, invalida la caché del WebView y actualiza el identificador.
     */
    private void verificarActualizacionYLimpiarCache() {
        try {
            // Siempre invalidar caché al iniciar para que el WebView lea assets frescos del APK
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

        // Limpiar caché de HTTP/HTTPS usando el contexto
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

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                "Auralis - Reproducción",
                NotificationManager.IMPORTANCE_LOW);
            channel.setDescription("Notificación de reproducción de música");
            channel.setLockscreenVisibility(NotificationCompat.VISIBILITY_PUBLIC);
            NotificationManager manager = getSystemService(NotificationManager.class);
            manager.createNotificationChannel(channel);
        }
    }

    private void setupMediaSession() {
        mediaSession = new MediaSessionCompat(this, "AuralisMediaSession");
        mediaSession.setFlags(
            MediaSessionCompat.FLAG_HANDLES_MEDIA_BUTTONS |
            MediaSessionCompat.FLAG_HANDLES_TRANSPORT_CONTROLS);

        mediaSession.setCallback(new Callback() {
            @Override
            public void onPlay() {
                super.onPlay();
                sendJsCommand("if(window.auralisMediaPlay){window.auralisMediaPlay();}");
            }

            @Override
            public void onPause() {
                super.onPause();
                sendJsCommand("if(window.auralisMediaPause){window.auralisMediaPause();}");
            }

            @Override
            public void onSkipToNext() {
                super.onSkipToNext();
                sendJsCommand("if(window.auralisMediaNext){window.auralisMediaNext();}");
            }

            @Override
            public void onSkipToPrevious() {
                super.onSkipToPrevious();
                sendJsCommand("if(window.auralisMediaPrev){window.auralisMediaPrev();}");
            }

            @Override
            public void onSeekTo(long pos) {
                super.onSeekTo(pos);
                sendJsCommand("if(window.auralisMediaSeek){window.auralisMediaSeek(" + pos + ");}");
            }
        });

        mediaSession.setSessionActivity(
            PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));

        mediaSession.setActive(true);
    }

    /** Llamado desde JavaScript vía AuralisMediaSession.updateMetadata(...) */
    public void updateMetadata(String title, String artist, String album, String artUrl, boolean isPlaying) {
        MainActivity.isPlaying = isPlaying;
        this.currentTitle = title != null ? title : "";
        this.currentArtist = artist != null ? artist : "";
        this.currentAlbum = album != null ? album : "";
        this.currentArtUrl = artUrl != null ? artUrl : "";

        runOnUiThread(() -> {
            updatePlaybackState();
            showNotification();
        });
    }

    /** Actualiza la posición de reproducción actual (para seek bar en notificación/lockscreen) */
    public void updatePosition(long position, long duration) {
        this.currentPosition = position >= 0 ? position : 0;
        this.currentDuration = duration > 0 ? duration : 0;

        runOnUiThread(() -> {
            updatePlaybackState();
        });
    }

    private void updatePlaybackState() {
        if (mediaSession == null) return;

        int state = isPlaying ? PlaybackStateCompat.STATE_PLAYING : PlaybackStateCompat.STATE_PAUSED;
        PlaybackStateCompat.Builder builder = new PlaybackStateCompat.Builder();
        // Usar posición actual en milisegundos para que la seek bar funcione en notificación/lockscreen
        builder.setState(state, currentPosition, isPlaying ? 1.0f : 0.0f);
        builder.setActions(
            PlaybackStateCompat.ACTION_PLAY |
            PlaybackStateCompat.ACTION_PAUSE |
            PlaybackStateCompat.ACTION_SKIP_TO_NEXT |
            PlaybackStateCompat.ACTION_SKIP_TO_PREVIOUS |
            PlaybackStateCompat.ACTION_SEEK_TO
        );
        mediaSession.setPlaybackState(builder.build());

        MediaMetadataCompat.Builder metaBuilder = new MediaMetadataCompat.Builder();
        metaBuilder.putString(MediaMetadataCompat.METADATA_KEY_TITLE, currentTitle);
        metaBuilder.putString(MediaMetadataCompat.METADATA_KEY_ARTIST, currentArtist);
        metaBuilder.putString(MediaMetadataCompat.METADATA_KEY_ALBUM, currentAlbum);
        if (currentDuration > 0) {
            metaBuilder.putLong(MediaMetadataCompat.METADATA_KEY_DURATION, currentDuration);
        }
        mediaSession.setMetadata(metaBuilder.build());
    }

    private void showNotification() {
        if (mediaSession == null) return;

        Intent playPauseIntent = new Intent(this, MediaButtonReceiver.class);
        playPauseIntent.setAction(MediaButtonReceiver.ACTION_PLAY_PAUSE);
        PendingIntent playPausePending = PendingIntent.getBroadcast(
            this, 100, playPauseIntent, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        Intent nextIntent = new Intent(this, MediaButtonReceiver.class);
        nextIntent.setAction(MediaButtonReceiver.ACTION_NEXT);
        PendingIntent nextPending = PendingIntent.getBroadcast(
            this, 101, nextIntent, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        Intent prevIntent = new Intent(this, MediaButtonReceiver.class);
        prevIntent.setAction(MediaButtonReceiver.ACTION_PREVIOUS);
        PendingIntent prevPending = PendingIntent.getBroadcast(
            this, 102, prevIntent, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        NotificationCompat.Action playPauseAction = new NotificationCompat.Action.Builder(
            android.R.drawable.ic_media_pause,
            isPlaying ? "Pausar" : "Reproducir",
            playPausePending).build();

        NotificationCompat.Action nextAction = new NotificationCompat.Action.Builder(
            android.R.drawable.ic_media_next, "Siguiente",
            nextPending).build();

        NotificationCompat.Action prevAction = new NotificationCompat.Action.Builder(
            android.R.drawable.ic_media_previous, "Anterior",
            prevPending).build();

        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_media_play)
            .setContentTitle(currentTitle.isEmpty() ? "Auralis" : currentTitle)
            .setContentText(currentArtist.isEmpty() ? "" : currentArtist)
            .setContentInfo(currentAlbum.isEmpty() ? "" : currentAlbum)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setOngoing(isPlaying)
            .setWhen(System.currentTimeMillis())
            .setShowWhen(true)
            .setStyle(new MediaStyle()
                .setMediaSession(mediaSession.getSessionToken())
                .setShowActionsInCompactView(0, 1, 2))
            .addAction(prevAction)
            .addAction(playPauseAction)
            .addAction(nextAction);

        notificationManager.notify(NOTIFICATION_ID, builder.build());
    }

    @Override
    public void onBackPressed() {
        // Delegar al JavaScript para manejar navegación interna
        new Handler(Looper.getMainLooper()).post(() -> {
            android.webkit.WebView webView = getBridge().getWebView();
            if (webView != null) {
                webView.evaluateJavascript(
                    "window.handleBackPress ? window.handleBackPress() : false",
                    value -> {
                        // value será "true" o "false" como string
                        if ("false".equals(value)) {
                            // JavaScript indica que no consumió el evento -> salir de la app
                            runOnUiThread(() -> MainActivity.super.onBackPressed());
                        }
                        // Si es "true" o null, el JavaScript consumió el evento, no hacer nada
                    }
                );
            } else {
                // Sin WebView, comportamiento por defecto
                MainActivity.super.onBackPressed();
            }
        });
    }

    private void sendJsCommand(final String command) {
        new Handler(Looper.getMainLooper()).post(() -> {
            android.webkit.WebView webView = getBridge().getWebView();
            if (webView != null) {
                webView.evaluateJavascript(command, null);
            }
        });
    }

    public static class MediaSessionJsInterface {
        private final MainActivity activity;

        public MediaSessionJsInterface(MainActivity activity) {
            this.activity = activity;
        }

        @JavascriptInterface
        public void updateMetadata(String title, String artist, String album, String artUrl, boolean isPlaying) {
            activity.updateMetadata(title, artist, album, artUrl, isPlaying);
        }

        @JavascriptInterface
        public void updatePosition(long position, long duration) {
            activity.updatePosition(position, duration);
        }
    }
}