package com.sparky.auralis;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.media.AudioManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import android.util.Base64;
import android.util.Log;

import androidx.annotation.Nullable;
import androidx.core.app.NotificationCompat;
import androidx.core.graphics.drawable.IconCompat;
import androidx.media.app.NotificationCompat.MediaStyle;
import android.support.v4.media.session.MediaSessionCompat;
import android.support.v4.media.MediaMetadataCompat;
import android.support.v4.media.session.PlaybackStateCompat;

public class AudioPlaybackService extends Service {

    private static final String TAG = "AuralisAudioService";
    private static final String CHANNEL_ID = "auralis_media_playback";
    private static final int NOTIFICATION_ID = 1;
    private static final long POSITION_UPDATE_INTERVAL_MS = 1000;

    private static AudioPlaybackService instance;

    private PowerManager.WakeLock wakeLock;
    private MediaSessionCompat mediaSession;
    private NotificationManager notificationManager;
    private Handler mainHandler;
    private Handler positionHandler;

    private volatile String currentTitle = "";
    private volatile String currentArtist = "";
    private volatile String currentAlbum = "";
    private volatile String currentArtUrl = "";
    private Bitmap albumArtBitmap = null;
    private volatile boolean isPlaying = false;

    // Tracking de posición para cuando el WebView está suspendido (pantalla apagada)
    private long playbackStartTimeMillis = 0;   // SystemClock.elapsedRealtime() cuando empezó a jugar
    private long playbackStartPositionMillis = 0; // Posición en ms cuando empezó a jugar
    private volatile long currentDurationMillis = 0;

    // Identificador estable de la canción actual y su estado de favorito
    private volatile String currentTrackId = "";
    private volatile boolean currentIsFavorite = false;

    // Estado de reproducción aleatoria (shuffle) de la cola
    private volatile boolean playbackShuffle = false;

    // Acciones personalizadas en la notificación y MediaSession
    private static final String CUSTOM_ACTION_TOGGLE_FAVORITE = "com.sparky.auralis.TOGGLE_FAVORITE";
    private static final String CUSTOM_ACTION_TOGGLE_SHUFFLE = "com.sparky.auralis.TOGGLE_SHUFFLE";

    // Receptor para pausar al desconectar auriculares Bluetooth (AUDIO_BECOMING_NOISY)
    private final BroadcastReceiver audioNoisyReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            if (AudioManager.ACTION_AUDIO_BECOMING_NOISY.equals(intent.getAction())) {
                Log.d(TAG, "Audio becoming noisy (auriculares desconectados): pausando reproducción");
                isPlaying = false;
                long now = SystemClock.elapsedRealtime();
                long elapsed = now - playbackStartTimeMillis;
                playbackStartPositionMillis = playbackStartPositionMillis + elapsed;
                playbackStartTimeMillis = now;
                stopPositionTracking();
                MainActivity.sendJsCommand("if(window.auralisMediaPause){window.auralisMediaPause();}");
            }
        }
    };

    @Nullable
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
        mainHandler = new Handler(Looper.getMainLooper());
        positionHandler = new Handler(Looper.getMainLooper());
        Log.d(TAG, "AudioPlaybackService onCreate");

        notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        createNotificationChannel();
        setupMediaSession();
        acquireWakeLock();
        // Registrar receptor para pausar al desconectar auriculares Bluetooth
        IntentFilter noisyFilter = new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY);
        registerReceiver(audioNoisyReceiver, noisyFilter);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        Log.d(TAG, "AudioPlaybackService onStartCommand");
        if (intent != null) {
            String action = intent.getAction();
            if ("PLAY_PAUSE".equals(action)) {
                togglePlayback();
            } else if ("NEXT".equals(action)) {
                skipToNext();
            } else if ("PREVIOUS".equals(action)) {
                skipToPrevious();
            } else if ("TOGGLE_FAVORITE".equals(action)) {
                String trackId = intent.getStringExtra("trackId");
                boolean isFavoriteExtra = intent.getBooleanExtra("isFavorite", false);
                Log.d("AuralisMedia", "AudioPlaybackService: TOGGLE_FAVORITE trackId=" + trackId + " isFavoriteExtra=" + isFavoriteExtra + " currentIsFavorite=" + currentIsFavorite);
                if (trackId != null && !trackId.isEmpty()) {
                    setCurrentTrackId(trackId, isCurrentFavorite());
                }
                toggleFavorite();
            } else {
                String title = intent.getStringExtra("title");
                String artist = intent.getStringExtra("artist");
                String album = intent.getStringExtra("album");
                String artUrl = intent.getStringExtra("artUrl");
                String trackId = intent.getStringExtra("trackId");
                boolean playing = intent.getBooleanExtra("playing", true);
                boolean resetPosition = intent.getBooleanExtra("resetPosition", false);
                boolean isFavorite = intent.getBooleanExtra("isFavorite", false);
                if (resetPosition) {
                    resetPositionTracking();
                }
                updateMetadata(title, artist, album, artUrl, trackId, playing, isFavorite);
            }
        }
        startForeground(NOTIFICATION_ID, buildNotification());
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        Log.d(TAG, "AudioPlaybackService onDestroy");
        // Desregistrar receptor de audio noisy
        try {
            unregisterReceiver(audioNoisyReceiver);
        } catch (Exception e) {
            Log.w(TAG, "Error desregistrando audioNoisyReceiver", e);
        }
        stopPositionTracking();
        releaseWakeLock();
        if (mediaSession != null) {
            mediaSession.setActive(false);
            mediaSession.release();
            mediaSession = null;
        }
        if (albumArtBitmap != null) {
            albumArtBitmap.recycle();
            albumArtBitmap = null;
        }
        instance = null;
        super.onDestroy();
    }

    /** Devuelve la instancia activa del servicio, o null si no está corriendo. */
    public static AudioPlaybackService getInstance() {
        return instance;
    }

    /** Devuelve el token de la MediaSession para que MediaButtonReceiver lo use. */
    public MediaSessionCompat.Token getMediaSessionToken() {
        return mediaSession != null ? mediaSession.getSessionToken() : null;
    }

    /** Devuelve el estado actual de reproducción del servicio. */
    public boolean isPlaying() {
        return isPlaying;
    }

    /** Devuelve la posición actual de reproducción en milisegundos, calculada desde el último punto de referencia. */
    public long getCurrentPosition() {
        if (playbackStartTimeMillis > 0) {
            long now = SystemClock.elapsedRealtime();
            long elapsed = now - playbackStartTimeMillis;
            long position = playbackStartPositionMillis + elapsed;
            return position < 0 ? 0 : position;
        }
        return 0;
    }

    /** Establece el identificador estable de la canción actual y su estado de favorito. */
    public void setCurrentTrackId(String trackId, boolean isFavorite) {
        this.currentTrackId = trackId != null ? trackId : "";
        this.currentIsFavorite = isFavorite;
    }

    /** Devuelve el identificador estable de la canción actual. */
    public String getCurrentTrackId() {
        return currentTrackId;
    }

    /** Devuelve si la canción actual está marcada como favorita. */
    public boolean isCurrentFavorite() {
        return currentIsFavorite;
    }

    /** Alterna el estado de favorito de la canción actual y reconstruye la notificación. */
    public void toggleFavorite() {
        boolean previousIsFavorite = currentIsFavorite;
        currentIsFavorite = !currentIsFavorite;
        Log.d("AuralisMedia", "AudioPlaybackService.toggleFavorite: previous=" + previousIsFavorite + " new=" + currentIsFavorite + " trackId=" + currentTrackId);
        // Notificar a JavaScript para que sincronice IndexedDB y la playlist Favoritos
        if (currentTrackId != null && !currentTrackId.isEmpty()) {
            MainActivity.sendJsCommand(
                "if(window.auralisMediaFavoriteChanged){window.auralisMediaFavoriteChanged(" +
                MainActivity.escapeJsString(currentTrackId) + ", " + currentIsFavorite + ");}");
        }
        runOnMain(() -> {
            updatePlaybackState();
            showNotification();
        });
        Log.d("AuralisMedia", "AudioPlaybackService.toggleFavorite: notificacion reconstruida corazon=" + (currentIsFavorite ? "FILLED" : "BORDER") + " trackId=" + currentTrackId);
    }

    /** Sincroniza el estado de reproducción desde JavaScript. */
    public void setPlayingFromJS(boolean playing) {
        this.isPlaying = playing;
        if (playing) {
            startPositionTracking();
        } else {
            // Guardar la posición actual antes de detener el tracking
            long now = SystemClock.elapsedRealtime();
            long elapsed = now - playbackStartTimeMillis;
            playbackStartPositionMillis = playbackStartPositionMillis + elapsed;
            playbackStartTimeMillis = now;
            stopPositionTracking();
        }
        runOnMain(() -> {
            updatePlaybackState();
            showNotification();
        });
    }

    /** Alterna reproducción/pausa desde control nativo (botones de medios o auriculares). */
    public void togglePlayback() {
        runOnMain(() -> {
            if (mediaSession == null) return;
            if (isPlaying) {
                // Pausa directa sin pasar por el transport controls del controller
                // para evitar bucles entre la sesión y el callback onPause.
                isPlaying = false;
                long now = SystemClock.elapsedRealtime();
                long elapsed = now - playbackStartTimeMillis;
                playbackStartPositionMillis = playbackStartPositionMillis + elapsed;
                playbackStartTimeMillis = now;
                stopPositionTracking();
                MainActivity.sendJsCommand("if(window.auralisMediaPause){window.auralisMediaPause();}");
            } else {
                isPlaying = true;
                playbackStartTimeMillis = SystemClock.elapsedRealtime();
                startPositionTracking();
                MainActivity.sendJsCommand("if(window.auralisMediaPlay){window.auralisMediaPlay();}");
            }
            updatePlaybackState();
            showNotification();
        });
    }

    /** Salta a la siguiente canción desde control nativo. */
    public void skipToNext() {
        runOnMain(() -> {
            if (mediaSession == null) return;
            MainActivity.sendJsCommand("if(window.auralisMediaNext){window.auralisMediaNext();}");
        });
    }

    /** Salta a la canción anterior desde control nativo. */
    public void skipToPrevious() {
        runOnMain(() -> {
            if (mediaSession == null) return;
            MainActivity.sendJsCommand("if(window.auralisMediaPrev){window.auralisMediaPrev();}");
        });
    }

    /** Actualiza la metadata mostrada en la notificación y la sesión de medios. */
    public void updateMetadata(String title, String artist, String album, String artUrl, String trackId, boolean playing, boolean isFavorite) {
        this.currentTitle = title != null ? title : "";
        this.currentArtist = artist != null ? artist : "";
        this.currentAlbum = album != null ? album : "";
        this.currentArtUrl = artUrl != null ? artUrl : "";
        this.currentTrackId = trackId != null ? trackId : "";
        this.currentIsFavorite = isFavorite;
        this.isPlaying = playing;

        if (playing) {
            startPositionTracking();
        } else {
            stopPositionTracking();
        }
        runOnMain(() -> {
            updatePlaybackState();
            showNotification();
        });

    }

    /** Actualiza únicamente el estado de favorito de la canción actual sin tocar la reproducción. */
    public void setFavoriteState(boolean isFavorite) {
        this.currentIsFavorite = isFavorite;
        Log.d("AuralisMedia", "AudioPlaybackService.setFavoriteState(bool): isFavorite=" + isFavorite + " trackId=" + currentTrackId);
        runOnMain(() -> {
            updatePlaybackState();
            showNotification();
        });
    }

    /** Establece el estado de reproducción aleatoria (shuffle) y reconstruye la notificación. */
    public void setShuffleState(boolean shuffle) {
        this.playbackShuffle = shuffle;
        Log.d(TAG, "AudioPlaybackService.setShuffleState: shuffle=" + shuffle);
        runOnMain(() -> {
            updatePlaybackState();
            showNotification();
        });
    }

    /** Actualiza el estado de favorito solo si el trackId coincide con la canción actual del servicio. */
    public void setFavoriteState(String trackId, boolean isFavorite) {
        if (trackId != null && trackId.equals(currentTrackId)) {
            this.currentIsFavorite = isFavorite;
            Log.d("AuralisMedia", "AudioPlaybackService.setFavoriteState(str): trackId=" + trackId + " isFavorite=" + isFavorite + " coincide=true");
            runOnMain(() -> {
                updatePlaybackState();
                showNotification();
            });
        } else {
            Log.d("AuralisMedia", "AudioPlaybackService.setFavoriteState(str): trackId=" + trackId + " isFavorite=" + isFavorite + " currentTrackId=" + currentTrackId + " coincide=false");
        }
    }

    /** Recibe la portada de la canción en base64 y la decodifica a Bitmap para la notificación. */
    public void updateAlbumArt(String base64) {
        Bitmap bmp = null;
        if (base64 != null && !base64.isEmpty()) {
            try {
                String b64 = base64;
                if (b64.contains(",")) {
                    b64 = b64.substring(b64.indexOf(',') + 1);
                }
                byte[] decoded = Base64.decode(b64, Base64.DEFAULT);
                bmp = BitmapFactory.decodeByteArray(decoded, 0, decoded.length);
                // Redimensionar a un tamaño razonable para la notificación (máx 512x512)
                if (bmp != null && (bmp.getWidth() > 512 || bmp.getHeight() > 512)) {
                    Bitmap scaled = Bitmap.createScaledBitmap(bmp, 512, 512, true);
                    if (scaled != bmp) {
                        bmp.recycle();
                        bmp = scaled;
                    }
                }
                Log.d(TAG, "Álbum art decodificado: " + (bmp != null ? bmp.getWidth() + "x" + bmp.getHeight() : "null"));
            } catch (Exception e) {
                Log.e(TAG, "Error decodificando álbum art", e);
                bmp = null;
            }
        }

        // Si no se pudo decodificar la portada, usar un ícono por defecto para que no quede negro
        if (bmp == null) {
            bmp = BitmapFactory.decodeResource(getResources(), android.R.drawable.ic_media_play);
            Log.d(TAG, "Usando ícono por defecto para la notificación");
        }

        if (albumArtBitmap != null) {
            albumArtBitmap.recycle();
        }
        albumArtBitmap = bmp;
    }

    /** Recibe actualizaciones de posición desde JavaScript (cuando la app está en primer plano). */
    public void updatePosition(long position, long duration) {
        this.currentDurationMillis = duration > 0 ? duration : 0;
        // Guardamos como referencia para cuando el WebView se suspenda
        this.playbackStartPositionMillis = position;
        this.playbackStartTimeMillis = SystemClock.elapsedRealtime();
    }

    /** Detiene el servicio y libera recursos. */
    public void stopService() {
        runOnMain(() -> {
            stopForeground(true);
            stopSelf();
        });
    }

    /* ------------------------------------------------------------------ */
    /*  WakeLock                                                          */
    /* ------------------------------------------------------------------ */

    private void acquireWakeLock() {
        if (wakeLock != null) return;
        PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "Auralis:AudioWakeLock");
        wakeLock.setReferenceCounted(false);
        wakeLock.acquire();
        Log.d(TAG, "WakeLock adquirido");
    }

    private void releaseWakeLock() {
        if (wakeLock != null) {
            wakeLock.release();
            wakeLock = null;
            Log.d(TAG, "WakeLock liberado");
        }
    }

    /* ------------------------------------------------------------------ */
    /*  Tracking de posición (funciona con pantalla apagada)              */
    /* ------------------------------------------------------------------ */

    private final Runnable positionUpdateRunnable = new Runnable() {
        @Override
        public void run() {
            if (!isPlaying) {
                return;
            }
            // Calculamos la posición actual basada en el tiempo transcurrido desde que empezó a jugar
            long now = SystemClock.elapsedRealtime();
            long elapsed = now - playbackStartTimeMillis;
            long currentPosition = playbackStartPositionMillis + elapsed;

            // Reprogramamos el siguiente tick
            positionHandler.postDelayed(this, POSITION_UPDATE_INTERVAL_MS);
        }
    };

    private void startPositionTracking() {
        stopPositionTracking(); // evitar duplicados
        playbackStartTimeMillis = SystemClock.elapsedRealtime();
        positionHandler.postDelayed(positionUpdateRunnable, POSITION_UPDATE_INTERVAL_MS);
        Log.d(TAG, "Tracking de posición iniciado");
    }

    /** Resetea la posición de referencia para que una canción nueva empiece desde 0. */
    private void resetPositionTracking() {
        stopPositionTracking();
        playbackStartPositionMillis = 0;
        playbackStartTimeMillis = 0;
        Log.d(TAG, "Tracking de posición reseteado");
    }

    private void stopPositionTracking() {
        positionHandler.removeCallbacks(positionUpdateRunnable);
        Log.d(TAG, "Tracking de posición detenido");
    }

    /* ------------------------------------------------------------------ */
    /*  Notificación y MediaSession                                       */
    /* ------------------------------------------------------------------ */

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                    CHANNEL_ID,
                    "Auralis - Reproducción",
                    NotificationManager.IMPORTANCE_LOW);
            channel.setDescription("Notificación de reproducción de música");
            channel.setLockscreenVisibility(NotificationCompat.VISIBILITY_PUBLIC);
            if (notificationManager != null) {
                notificationManager.createNotificationChannel(channel);
            }
        }
    }

    private void setupMediaSession() {
        mediaSession = new MediaSessionCompat(this, "AuralisAudioService");
        mediaSession.setFlags(
                MediaSessionCompat.FLAG_HANDLES_MEDIA_BUTTONS |
                MediaSessionCompat.FLAG_HANDLES_TRANSPORT_CONTROLS);

        mediaSession.setCallback(new android.support.v4.media.session.MediaSessionCompat.Callback() {
            @Override
            public void onPlay() {
                super.onPlay();
                isPlaying = true;
                playbackStartTimeMillis = SystemClock.elapsedRealtime();
                runOnMain(() -> {
                    startPositionTracking();
                    updatePlaybackState();
                    showNotification();
                });
                Log.d("AuralisMedia", "AudioPlaybackService.onPlay: estado=PLAYING corazon=" + (currentIsFavorite ? "FILLED" : "BORDER") + " trackId=" + currentTrackId);
                MainActivity.sendJsCommand("if(window.auralisMediaPlay){window.auralisMediaPlay();}");
            }

            @Override
            public void onPause() {
                super.onPause();
                isPlaying = false;
                long now = SystemClock.elapsedRealtime();
                long elapsed = now - playbackStartTimeMillis;
                playbackStartPositionMillis = playbackStartPositionMillis + elapsed;
                playbackStartTimeMillis = now;
                stopPositionTracking();
                runOnMain(() -> {
                    updatePlaybackState();
                    showNotification();
                });
                Log.d("AuralisMedia", "AudioPlaybackService.onPause: estado=PAUSED corazon=" + (currentIsFavorite ? "FILLED" : "BORDER") + " trackId=" + currentTrackId);
                MainActivity.sendJsCommand("if(window.auralisMediaPause){window.auralisMediaPause();}");
            }

            @Override
            public void onSkipToNext() {
                super.onSkipToNext();
                MainActivity.sendJsCommand("if(window.auralisMediaNext){window.auralisMediaNext();}");
            }

            @Override
            public void onSkipToPrevious() {
                super.onSkipToPrevious();
                MainActivity.sendJsCommand("if(window.auralisMediaPrev){window.auralisMediaPrev();}");
            }

            @Override
            public void onSeekTo(long pos) {
                super.onSeekTo(pos);
                playbackStartPositionMillis = pos;
                playbackStartTimeMillis = SystemClock.elapsedRealtime();
                MainActivity.sendJsCommand("if(window.auralisMediaSeek){window.auralisMediaSeek(" + pos + ");}");
            }

            @Override
            public void onCustomAction(String action, Bundle extras) {
                super.onCustomAction(action, extras);
                if (CUSTOM_ACTION_TOGGLE_FAVORITE.equals(action)) {
                    toggleFavorite();
                } else if (CUSTOM_ACTION_TOGGLE_SHUFFLE.equals(action)) {
                    Log.d("AuralisMedia", "AudioPlaybackService.onCustomAction: TOGGLE_SHUFFLE recibido");
                    setShuffleState(!playbackShuffle);
                    MainActivity.sendJsCommand("if(window.auralisMediaToggleShuffle){window.auralisMediaToggleShuffle();}");
                }
            }
        });

        mediaSession.setSessionActivity(
                PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class),
                        PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        mediaSession.setActive(true);
    }

    private void updatePlaybackState() {
        if (mediaSession == null) return;

        long position = 0;
        if (playbackStartTimeMillis > 0) {
            long now = SystemClock.elapsedRealtime();
            long elapsed = now - playbackStartTimeMillis;
            position = playbackStartPositionMillis + elapsed;
        }
        if (position < 0) position = 0;

        int state = isPlaying ? PlaybackStateCompat.STATE_PLAYING : PlaybackStateCompat.STATE_PAUSED;
        PlaybackStateCompat.Builder builder = new PlaybackStateCompat.Builder();
        builder.setState(state, position, isPlaying ? 1.0f : 0.0f);
        builder.setActions(
                PlaybackStateCompat.ACTION_PLAY |
                PlaybackStateCompat.ACTION_PAUSE |
                PlaybackStateCompat.ACTION_SKIP_TO_NEXT |
                PlaybackStateCompat.ACTION_SKIP_TO_PREVIOUS |
                PlaybackStateCompat.ACTION_SEEK_TO
        );
        Log.d("AuralisMedia", "AudioPlaybackService.updatePlaybackState: customAction favorite icon=" + (currentIsFavorite ? "FILLED" : "BORDER") + " label=" + (currentIsFavorite ? "Quitar de Favoritos" : "Agregar a Favoritos") + " shuffle=" + playbackShuffle + " state=" + (isPlaying ? "PLAYING" : "PAUSED"));
        builder.addCustomAction(new PlaybackStateCompat.CustomAction.Builder(
                CUSTOM_ACTION_TOGGLE_FAVORITE,
                currentIsFavorite ? "Quitar de Favoritos" : "Agregar a Favoritos",
                currentIsFavorite ? R.drawable.ic_favorite_filled : R.drawable.ic_favorite_border
        ).build());
        builder.addCustomAction(new PlaybackStateCompat.CustomAction.Builder(
                CUSTOM_ACTION_TOGGLE_SHUFFLE,
                playbackShuffle ? "Aleatorio activado" : "Aleatorio desactivado",
                playbackShuffle ? R.drawable.ic_shuffle_on : R.drawable.ic_shuffle
        ).build());
        mediaSession.setPlaybackState(builder.build());

        MediaMetadataCompat.Builder metaBuilder = new MediaMetadataCompat.Builder();
        metaBuilder.putString(MediaMetadataCompat.METADATA_KEY_TITLE, currentTitle);
        metaBuilder.putString(MediaMetadataCompat.METADATA_KEY_ARTIST, currentArtist);
        metaBuilder.putString(MediaMetadataCompat.METADATA_KEY_ALBUM, currentAlbum);
        if (currentDurationMillis > 0) {
            metaBuilder.putLong(MediaMetadataCompat.METADATA_KEY_DURATION, currentDurationMillis);
        }
        mediaSession.setMetadata(metaBuilder.build());
    }

    private Notification buildNotification() {
        if (mediaSession == null) {
            return new NotificationCompat.Builder(this, CHANNEL_ID)
                    .setSmallIcon(android.R.drawable.ic_media_play)
                    .setContentTitle("Auralis")
                    .build();
        }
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

        Intent favoriteIntent = new Intent(this, MediaButtonReceiver.class);
        favoriteIntent.setAction(MediaButtonReceiver.ACTION_TOGGLE_FAVORITE);
        favoriteIntent.putExtra("trackId", currentTrackId);
        favoriteIntent.putExtra("isFavorite", currentIsFavorite);
        PendingIntent favoritePending = PendingIntent.getBroadcast(
                this, 103, favoriteIntent, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        Intent shuffleIntent = new Intent(this, MediaButtonReceiver.class);
        shuffleIntent.setAction(MediaButtonReceiver.ACTION_TOGGLE_SHUFFLE);
        PendingIntent shufflePending = PendingIntent.getBroadcast(
                this, 104, shuffleIntent, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        NotificationCompat.Action playPauseAction = new NotificationCompat.Action.Builder(
                android.R.drawable.ic_media_pause,
                isPlaying ? "Pausar" : "Reproducir",
                playPausePending).build();

        Log.d("AuralisMedia", "AudioPlaybackService.buildNotification: favoriteAction icon=" + (currentIsFavorite ? "FILLED" : "BORDER") + " isPlaying=" + isPlaying + " trackId=" + currentTrackId);
        NotificationCompat.Action favoriteAction = new NotificationCompat.Action.Builder(
                currentIsFavorite ? R.drawable.ic_favorite_filled : R.drawable.ic_favorite_border,
                currentIsFavorite ? "Quitar de Favoritos" : "Agregar a Favoritos",
                favoritePending).build();

        int shuffleIcon = playbackShuffle ? R.drawable.ic_shuffle_on : R.drawable.ic_shuffle;
        NotificationCompat.Action shuffleAction = new NotificationCompat.Action.Builder(
                IconCompat.createWithResource(this, shuffleIcon),
                playbackShuffle ? "Aleatorio activado" : "Aleatorio desactivado",
                shufflePending).build();

        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
                .setSmallIcon(android.R.drawable.ic_media_play)
                .setContentTitle(currentTitle.isEmpty() ? "Auralis" : currentTitle)
                .setContentText(currentArtist.isEmpty() ? "" : currentArtist)
                .setContentInfo(currentAlbum.isEmpty() ? "" : currentAlbum)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setOngoing(true)
                .setWhen(System.currentTimeMillis())
                .setShowWhen(true);
        if (albumArtBitmap != null && !albumArtBitmap.isRecycled()) {
            try {
                builder.setLargeIcon(albumArtBitmap);
            } catch (Exception e) {
                Log.w(TAG, "Error seteando large icon, continuando sin portada", e);
            }
        }
        builder.setStyle(new MediaStyle()
                .setMediaSession(mediaSession.getSessionToken())
                .setShowActionsInCompactView(0, 1, 2, 3))
                .addAction(new NotificationCompat.Action.Builder(
                        android.R.drawable.ic_media_previous, "Anterior", prevPending).build())
                .addAction(playPauseAction)
                .addAction(favoriteAction)
                .addAction(shuffleAction)
                .addAction(new NotificationCompat.Action.Builder(
                        android.R.drawable.ic_media_next, "Siguiente", nextPending).build());

        try {
            return builder.build();
        } catch (Exception e) {
            Log.e(TAG, "Error construyendo notificación completa, usando fallback con corazón", e);
            NotificationCompat.Action favFallback = new NotificationCompat.Action.Builder(
                    currentIsFavorite ? R.drawable.ic_favorite_filled : R.drawable.ic_favorite_border,
                    currentIsFavorite ? "Quitar de Favoritos" : "Agregar a Favoritos",
                    favoritePending).build();
            int shuffleIconFallback = playbackShuffle ? R.drawable.ic_shuffle_on : R.drawable.ic_shuffle;
            NotificationCompat.Action shuffleFallback = new NotificationCompat.Action.Builder(
                    IconCompat.createWithResource(this, shuffleIconFallback),
                    playbackShuffle ? "Aleatorio activado" : "Aleatorio desactivado",
                    shufflePending).build();
            return new NotificationCompat.Builder(this, CHANNEL_ID)
                    .setSmallIcon(android.R.drawable.ic_media_play)
                    .setContentTitle(currentTitle.isEmpty() ? "Auralis" : currentTitle)
                    .setContentText(currentArtist.isEmpty() ? "" : currentArtist)
                    .setOngoing(true)
                    .setWhen(System.currentTimeMillis())
                    .addAction(new NotificationCompat.Action.Builder(
                            android.R.drawable.ic_media_previous, "Anterior", prevPending).build())
                    .addAction(playPauseAction)
                    .addAction(favFallback)
                    .addAction(shuffleFallback)
                    .addAction(new NotificationCompat.Action.Builder(
                            android.R.drawable.ic_media_next, "Siguiente", nextPending).build())
                    .build();
        }
    }

    private void showNotification() {
        if (notificationManager == null) return;
        Log.d("AuralisMedia", "AudioPlaybackService.showNotification: reconstruyendo notificacion estado=" + (isPlaying ? "PLAYING" : "PAUSED") + " corazon=" + (currentIsFavorite ? "FILLED" : "BORDER") + " trackId=" + currentTrackId);
        notificationManager.notify(NOTIFICATION_ID, buildNotification());
    }

    /* ------------------------------------------------------------------ */
    /*  Helpers                                                           */
    /* ------------------------------------------------------------------ */

    private void runOnMain(Runnable r) {
        mainHandler.post(r);
    }
}
