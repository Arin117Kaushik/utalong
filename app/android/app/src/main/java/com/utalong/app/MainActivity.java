package com.utalong.app;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(MediaControl.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        if (android.os.Build.VERSION.SDK_INT >= 33) requestPermissions(new String[] { "android.permission.POST_NOTIFICATIONS" }, 1);
        startForegroundService(new Intent(this, KeepAlive.class));
    }

    // The WebView pauses a playing video when the window is hidden; tell it the window is still visible.
    @Override
    public void onStop() {
        super.onStop();
        WebView w = getBridge().getWebView();
        for (int ms : new int[] { 0, 200, 800, 2000 }) w.postDelayed(() -> { w.onResume(); w.dispatchWindowVisibilityChanged(View.VISIBLE); }, ms);
    }
}
