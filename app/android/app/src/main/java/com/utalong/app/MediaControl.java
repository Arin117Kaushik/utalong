package com.utalong.app;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// The page tells the notification what is playing; the notification buttons come back as "action" events.
@CapacitorPlugin(name = "MediaControl")
public class MediaControl extends Plugin {
    @Override
    public void load() { KeepAlive.plugin = this; }

    @PluginMethod
    public void update(PluginCall c) {
        KeepAlive.set(getContext(), c.getString("title"), c.getString("artist"), Boolean.TRUE.equals(c.getBoolean("playing", false)),
            (long) (c.getDouble("pos", 0.0) * 1000), (long) (c.getDouble("dur", 0.0) * 1000), c.getString("art"));
        c.resolve();
    }

    void emit(String name, double pos) {
        JSObject o = new JSObject(); o.put("name", name); o.put("pos", pos);
        notifyListeners("action", o);
    }
}
