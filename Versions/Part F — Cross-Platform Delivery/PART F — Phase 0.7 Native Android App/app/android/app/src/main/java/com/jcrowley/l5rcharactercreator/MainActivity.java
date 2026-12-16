package com.jcrowley.l5rcharactercreator;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    // PART F PHASE 0.7.1 BEGIN register-file-export
    // The Android file export (Phase 0.7.1, Part F): FileExportPlugin.java lets the sheet's Export
    // JSON, Save PDF and Open PDF to print reach Android's Save and print screens. Registered before
    // the bridge is built, so it is in place before the page loads. Found by name: with that file
    // deleted, this registers nothing and the app runs as Phase 0.7 built it.
    @Override
    public void onCreate(android.os.Bundle savedInstanceState) {
        try {
            registerPlugin(Class.forName("com.jcrowley.l5rcharactercreator.FileExportPlugin")
                .asSubclass(com.getcapacitor.Plugin.class));
        } catch (ClassNotFoundException | ClassCastException removed) {
            // Phase 0.7.1 is not installed: nothing to register.
        }
        super.onCreate(savedInstanceState);
    }
    // END PART F PHASE 0.7.1
}
