# Vignette para Android

Proyecto de Capacitor que convierte el editor Vignette en una app de Android.
GitHub Actions compila el APK automáticamente en cada push a `main`.

## Pasos

1. Reemplaza `www/index.html` (es un ejemplo) por el `index.html` real del editor.
   `thumb.png` y `lib/flashraw/` ya están incluidos.
2. Sube todo a un repositorio de GitHub (rama `main`).
3. Ve a la pestaña **Actions** → **Compilar APK**. Al terminar (unos 5 min), descarga
   **Vignette-APK** en la sección *Artifacts*.
4. Descomprime el zip, pasa `app-debug.apk` a tu teléfono e instálalo
   (Android pedirá permitir "instalar apps desconocidas").

## Notas

- Las funciones de Claude dentro del editor (pedirle cambios, sugerencias) no funcionan
  fuera de claude.ai; el resto del editor sí.
- Para cambiar el nombre o el identificador de la app, edita `capacitor.config.json`.
- Este APK es de depuración (para instalar tú mismo). Para publicarlo en Google Play
  hace falta firmarlo con una clave de release.
