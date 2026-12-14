# ¿Cuánto tarda una canción en morirse?

Minidocumental de Abro Paréntesis. Composición independiente **CuantoDuraUnaCancion**, Remotion + React + TypeScript. Vertical 1080 × 1920, 30 fps, 3:45.2. Locución original de Franco proporcionada por Ivana, sin cambios de velocidad. Las composiciones del proyecto anterior se conservaron.

## Entrega

- `exports/cuanto-dura-una-cancion.mp4`: versión final H.264 / AAC.
- `exports/portada-tiktok.png`: portada vertical.
- `exports/cuanto-dura-una-cancion.es.srt`: subtítulos independientes.
- `public/narracion.mp3`: narración original independiente.
- `public/master.wav`: mezcla final estéreo, 48 kHz.
- `exports/instrumental-original.wav` y `exports/foley-original.wav`: pistas originales separadas.
- `ASSETS_CREDITS.md`: autoría, licencias, originales y modificaciones.
- `FUENTES.md`: investigación y criterios de precisión.

## Abrir y renderizar

Requiere Node.js 20 o posterior. En este equipo se reutilizan las dependencias del proyecto original mediante una unión local de `node_modules`. La entrega ZIP excluye esa unión; en otra computadora ejecutar:

```sh
npm install
npm run studio
npm run typecheck
npm run stills
npm run preview
npm run render
```

`npm run render` produce el montaje completo directamente con Remotion a 30 fps. La entrega se generó con `scripts/render-final.mjs`, que mantiene el audio y los cortes en la grilla de 30 fps, combina cadencia de recortes a 10 fps con datos y gestos a 30 fps y ensambla el MP4 con FFmpeg. Ese proceso admite reanudación por bloques. Para repetirlo fuera de este equipo, definir `FFMPEG_PATH` con la ubicación de un FFmpeg completo y ejecutar:

```sh
node --preserve-symlinks --preserve-symlinks-main scripts/render-final.mjs
```

Todos los recursos utilizados por Remotion están en `public/`. No se necesitan credenciales de ElevenLabs para abrir el proyecto ni renderizarlo. Los scripts de preparación documentan la producción en este equipo; las rutas originales de adjuntos sólo se necesitan para volver a realizar la alineación desde cero.

## Montaje y sincronización

`src/edit.json` contiene los 77 planos, sus cortes a fotograma y las frases que los anclan. `docs/transcript-asr.json` conserva el reconocimiento con tiempos por palabra; `src/words.json` alinea el guion definitivo con esos tiempos. Los subtítulos se corrigieron con el texto original y se agruparon en unidades de hasta dos líneas. Las discrepancias del reconocimiento quedan registradas en `docs/alignment-review.json`.

La persecución del CD evoluciona hacia acumulación, obituario y resurrección. El gráfico de Billboard muestra tres referencias aproximadas, sin inventar una serie anual. La habitación y el casamiento funcionan como recortes ilustrativos; sus fechas no se atribuyen a 1997 ni 2017. Las recreaciones de reglas y del disco ficticio están identificadas.

Música y foley se sintetizaron expresamente para esta pieza, con bloques de carácter distinto y silencios en los remates. El ambiente doméstico es diseño sonoro, no una grabación documental de una familia.

## Publicación

El video funciona con su mezcla incluida. `docs/MARCADORES_TIKTOK.json` propone ventanas opcionales para música añadida desde la biblioteca autorizada de TikTok. Esas ventanas no implican autorización para descargar o incorporar una canción comercial al archivo.

La firma original del canal «Cierro paréntesis» se reproduce desde 3:43.2, después de la pausa a negro, y tiene su placa final.
