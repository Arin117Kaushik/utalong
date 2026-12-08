package com.utalong.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.drawable.Icon;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.IBinder;
import android.os.PowerManager;
import java.net.URL;

// Keeps the process alive while the screen is off and shows the song in the notification with play, pause, next, previous and a seek bar.
public class KeepAlive extends Service {
    static KeepAlive me;
    static MediaControl plugin;
    static String title = "Utalong", artist = "", artUrl = "";
    static boolean playing;
    static long pos, dur;
    static Bitmap art;

    MediaSession ms;
    PowerManager.WakeLock awake;

    static void set(Context c, String t, String a, boolean p, long position, long duration, String url) {
        title = t == null ? "Utalong" : t; artist = a == null ? "" : a; playing = p; pos = position; dur = duration;
        if (url != null && !url.equals(artUrl)) {
            artUrl = url; art = null;
            new Thread(() -> {
                try { art = BitmapFactory.decodeStream(new URL(url).openStream()); } catch (Exception e) { }
                if (me != null) me.refresh();
            }).start();
        }
        if (me != null) me.refresh();
    }

    static void emit(String name, double position) { if (plugin != null) plugin.emit(name, position); }

    @Override
    public void onCreate() {
        super.onCreate();
        me = this;
        getSystemService(NotificationManager.class).createNotificationChannel(new NotificationChannel("play", "Playing", NotificationManager.IMPORTANCE_LOW));
        awake = getSystemService(PowerManager.class).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "utalong:play");
        awake.setReferenceCounted(false);
        ms = new MediaSession(this, "utalong");
        ms.setCallback(new MediaSession.Callback() {
            @Override public void onPlay() { emit("play", 0); }
            @Override public void onPause() { emit("pause", 0); }
            @Override public void onSkipToNext() { emit("next", 0); }
            @Override public void onSkipToPrevious() { emit("prev", 0); }
            @Override public void onSeekTo(long p) { emit("seek", p / 1000.0); }
        });
        ms.setActive(true);
    }

    @Override
    public int onStartCommand(Intent i, int flags, int id) {
        String act = i == null ? null : i.getAction();
        if (act != null) emit(act, 0); // a notification button
        refresh();
        return START_STICKY;
    }

    private Notification.Action button(int icon, String label, String action) {
        PendingIntent pi = PendingIntent.getService(this, action.hashCode(), new Intent(this, KeepAlive.class).setAction(action), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Action.Builder(Icon.createWithResource(this, icon), label, pi).build();
    }

    void refresh() {
        // the processor stays on only while a song is playing
        if (playing) awake.acquire(); else if (awake.isHeld()) awake.release();
        ms.setMetadata(new MediaMetadata.Builder().putString(MediaMetadata.METADATA_KEY_TITLE, title).putString(MediaMetadata.METADATA_KEY_ARTIST, artist).putLong(MediaMetadata.METADATA_KEY_DURATION, dur).putBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART, art).build());
        long acts = PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_PLAY_PAUSE | PlaybackState.ACTION_SKIP_TO_NEXT | PlaybackState.ACTION_SKIP_TO_PREVIOUS | PlaybackState.ACTION_SEEK_TO;
        ms.setPlaybackState(new PlaybackState.Builder().setActions(acts).setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED, pos, playing ? 1f : 0f).build());
        Notification n = new Notification.Builder(this, "play").setSmallIcon(R.mipmap.ic_launcher).setContentTitle(title).setContentText(artist).setLargeIcon(art).setOngoing(playing).setVisibility(Notification.VISIBILITY_PUBLIC)
            .setContentIntent(PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE))
            .addAction(button(android.R.drawable.ic_media_previous, "Previous", "prev"))
            .addAction(playing ? button(android.R.drawable.ic_media_pause, "Pause", "pause") : button(android.R.drawable.ic_media_play, "Play", "play"))
            .addAction(button(android.R.drawable.ic_media_next, "Next", "next"))
            .setStyle(new Notification.MediaStyle().setMediaSession(ms.getSessionToken()).setShowActionsInCompactView(0, 1, 2)).build();
        if (android.os.Build.VERSION.SDK_INT >= 29) startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        else startForeground(1, n);
    }

    @Override
    public void onDestroy() { me = null; if (awake.isHeld()) awake.release(); ms.release(); super.onDestroy(); }

    // swiping the app away ends the music, so the notification goes too
    @Override
    public void onTaskRemoved(Intent i) { stopForeground(true); stopSelf(); }

    @Override
    public IBinder onBind(Intent i) { return null; }
}
