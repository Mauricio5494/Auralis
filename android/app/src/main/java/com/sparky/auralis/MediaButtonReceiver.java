package com.sparky.auralis;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.util.Log;

public class MediaButtonReceiver extends BroadcastReceiver {
    public static final String ACTION_PLAY_PAUSE = "com.sparky.auralis.PLAY_PAUSE";
    public static final String ACTION_NEXT = "com.sparky.auralis.NEXT";
    public static final String ACTION_PREVIOUS = "com.sparky.auralis.PREVIOUS";
    public static final String ACTION_TOGGLE_FAVORITE = "com.sparky.auralis.TOGGLE_FAVORITE";
    public static final String ACTION_TOGGLE_SHUFFLE = "com.sparky.auralis.TOGGLE_SHUFFLE";

    @Override
    public void onReceive(Context context, Intent intent) {
        String action = intent.getAction();
        if (action == null) {
            return;
        }
        Log.d("AuralisMedia", "MediaButtonReceiver.onReceive action=" + action);
        // Control nativo primero: enviar comando al servicio de audio si está disponible.
        // Si el servicio no responde, se cae al comando JavaScript como fallback.
        if (ACTION_PLAY_PAUSE.equals(action)) {
            Log.d("AuralisMedia", "MediaButtonReceiver: PLAY_PAUSE");
            if (!enviarComandoServicio(context, "PLAY_PAUSE")) {
                MainActivity.sendJsCommand("if(window.auralisMediaToggle){window.auralisMediaToggle();}");
            }
        } else if (ACTION_NEXT.equals(action)) {
            Log.d("AuralisMedia", "MediaButtonReceiver: NEXT");
            if (!enviarComandoServicio(context, "NEXT")) {
                MainActivity.sendJsCommand("if(window.auralisMediaNext){window.auralisMediaNext();}");
            }
        } else if (ACTION_PREVIOUS.equals(action)) {
            Log.d("AuralisMedia", "MediaButtonReceiver: PREVIOUS");
            if (!enviarComandoServicio(context, "PREVIOUS")) {
                MainActivity.sendJsCommand("if(window.auralisMediaPrev){window.auralisMediaPrev();}");
            }
        } else if (ACTION_TOGGLE_FAVORITE.equals(action)) {
            String trackId = intent.getStringExtra("trackId");
            boolean isFavorite = intent.getBooleanExtra("isFavorite", false);
            Log.d("AuralisMedia", "MediaButtonReceiver: TOGGLE_FAVORITE trackId=" + trackId + " isFavorite=" + isFavorite);
            if (!enviarComandoServicio(context, "TOGGLE_FAVORITE", trackId, isFavorite)) {
                if (trackId != null && !trackId.isEmpty()) {
                    MainActivity.sendJsCommand(
                        "if(window.auralisMediaToggleFavorite){window.auralisMediaToggleFavorite(" +
                        MainActivity.escapeJsString(trackId) + ");}");
                }
            }
        } else if (ACTION_TOGGLE_SHUFFLE.equals(action)) {
            Log.d("AuralisMedia", "MediaButtonReceiver: TOGGLE_SHUFFLE");
            MainActivity.sendJsCommand("if(window.auralisMediaToggleShuffle){window.auralisMediaToggleShuffle();}");
        }
    }

    /**
     * Intenta enviar una acción de control al servicio de audio en primer plano.
     * Devuelve true si se pudo iniciar el envío; false si hubo algún error.
     */
    private boolean enviarComandoServicio(Context context, String accion) {
        return enviarComandoServicio(context, accion, null, false);
    }

    /**
     * Intenta enviar una acción de control al servicio de audio en primer plano,
     * con extras adicionales (trackId, isFavorite).
     */
    private boolean enviarComandoServicio(Context context, String accion, String trackId, boolean isFavorite) {
        try {
            Intent serviceIntent = new Intent(context, AudioPlaybackService.class);
            serviceIntent.setAction(accion);
            if (trackId != null && !trackId.isEmpty()) {
                serviceIntent.putExtra("trackId", trackId);
                serviceIntent.putExtra("isFavorite", isFavorite);
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                context.startForegroundService(serviceIntent);
            } else {
                context.startService(serviceIntent);
            }
            return true;
        } catch (Exception e) {
            Log.e("MediaButtonReceiver", "Error enviando comando nativo al servicio", e);
            return false;
        }
    }
}
