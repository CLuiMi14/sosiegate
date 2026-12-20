# Sosiégate

App de bienestar y relajación (PWA): sonidos generados por la app, respiración guiada con campanas, meditación, elongación paso a paso, frases y seguimiento (racha y minutos). Funciona sin internet. Los datos quedan solo en el teléfono.

- Sin dependencias: `index.html` + `sw.js` + `manifest.webmanifest` + íconos (NovaPlantilla, firma LuiLab).
- Los sonidos sintéticos se generan al abrir cada uno (bucles de 30 s); las grabaciones reales están en `sonidos/` (ver `CREDITOS.md`) y se reproducen como audio normal para seguir con la pantalla apagada (por probar en Android).
- Al cambiar archivos, subir el número de `CACHE` en `sw.js`.
- Para publicar: Settings > Pages > main / root.
