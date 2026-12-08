package com.utalong.app;

import android.content.Context;
import android.util.AttributeSet;
import android.view.View;
import com.getcapacitor.CapacitorWebView;

// A WebView pauses its video when the window is hidden. This one is always told it is visible,
// so music carries on without ever stopping and restarting.
public class BgWebView extends CapacitorWebView {
    public BgWebView(Context context, AttributeSet attrs) { super(context, attrs); }

    @Override
    protected void onWindowVisibilityChanged(int visibility) { super.onWindowVisibilityChanged(View.VISIBLE); }
}
