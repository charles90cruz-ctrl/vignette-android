package com.vignette.editor;

import android.os.Bundle;
import androidx.core.view.WindowCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Que el sistema deje el espacio de la barra de estado, la cámara y la barra de navegación
        WindowCompat.setDecorFitsSystemWindows(getWindow(), true);
    }
}
