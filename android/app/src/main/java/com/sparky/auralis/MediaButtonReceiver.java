package com.sparky.auralis;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.support.v4.media.session.MediaControllerCompat;

public class MediaButtonReceiver extends BroadcastReceiver {
    public static final String ACTION_PLAY_PAUSE = "com.sparky.auralis.PLAY_PAUSE";
    public static final String ACTION_NEXT = "com.sparky.auralis.NEXT";
    public static final String ACTION_PREVIOUS = "com.sparky.auralis.PREVIOUS";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (MainActivity.mediaSession == null) {
            return;
        }
        MediaControllerCompat controller = new MediaControllerCompat(context, MainActivity.mediaSession.getSessionToken());
        String action = intent.getAction();
        if (ACTION_PLAY_PAUSE.equals(action)) {
            if (MainActivity.isPlaying) {
                controller.getTransportControls().pause();
            } else {
                controller.getTransportControls().play();
            }
        } else if (ACTION_NEXT.equals(action)) {
            controller.getTransportControls().skipToNext();
        } else if (ACTION_PREVIOUS.equals(action)) {
            controller.getTransportControls().skipToPrevious();
        }
    }
}
