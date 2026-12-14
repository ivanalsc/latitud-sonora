# Latitud Sonora · Edición 01

Experiencia editorial local para Ivana Sosa Cordero. Next.js App Router, React, TypeScript estricto. No se publicó ni desplegó.

## Ejecutar

Requiere Node 20.9 o posterior y npm. Desde esta carpeta:

```sh
npm ci
npm run dev
```

Abrir http://127.0.0.1:3000/es. Portugués en `/pt`, inglés en `/en`.

La web pública y su compilación usan `content/editorial.json` y `content/notas.es.json`, que se deben incluir en Git. La exportación contiene agregados, 63 selecciones de las fichas y ejemplos editoriales; no contiene las listas completas. Ambos archivos se leen solo en el servidor y no son rutas estáticas públicas.

Los insumos originales se conservan en `.private/Latitud_Sonora_01/`, excluidos por `.gitignore`. Solo se necesitan para revisar las listas completas, cotejar el estudio o regenerar la exportación de manera explícita. No subir esa carpeta a Git ni copiarla a `public`. No hay API pública de observaciones ni backend de usuarios.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run start
```

`build` valida la exportación editorial antes de compilar y funciona sin `.private`. `npm test` también es independiente del paquete privado; `npm run test:research` coteja la exportación contra los originales y requiere el paquete local. Las pruebas de navegador usan el puerto 3000 o `PLAYWRIGHT_BASE_URL` si se configura otro puerto. Las capturas se guardan en `output/` y el informe en `playwright-report/`.

## Vercel

Usar el framework Next.js, instalación `npm ci` y build `npm run build`, con la raíz del proyecto en esta carpeta. Incluir en el commit `content/`, `lib/editorial-data.ts` y los cambios de código; no generar la exportación durante el build remoto. No hacen falta variables con JSON, credenciales ni archivos privados.

`next.config.ts` incluye explícitamente los JSON editoriales y la geometría en el empaquetado de las funciones. Excluye `.private` de las trazas de producción. Esto resuelve tanto el build como las lecturas de archivos al abrir una página en Vercel.

Para actualizar esta exportación desde un paquete revisado, únicamente en local:

```sh
npm run test:research
npm run export:editorial
npm test
npm run build
```

Revisar y versionar los cambios de `content/` junto con el código. La exportación no modifica los originales.

## Revisión privada

Copiar `.env.example` a `.env.local` y poner `LATITUD_PRIVATE_REVIEW=1`, luego ejecutar **npm run dev**. El modo agrega las diez posiciones y el conteo de puestos por primer crédito con empates. En `next build` y `next start` se bloquea incondicionalmente aunque la variable valga 1. Las fichas públicas muestran solo líder y selección editorial, con agregados propios. Las matrices de historias y comparaciones son ejemplos editoriales acotados; no se simula el listado completo de Top 50.

## Rutas y decisiones

La portada abre la información de cada país en un modal sobre el mapa. Funciona desde las geometrías, la lista y el selector, sin cambiar de página ni perder el punto de lectura. `/es?market=py&panel=s` reproduce la ficha abierta. Escape, el botón de cierre y el historial permiten volver al mapa; el foco regresa al control que abrió la ficha. Dentro del modal se puede cambiar de fuente y saltar al país anterior/siguiente.

Cada país tiene un color editorial propio, repetido en mapa, lista y ficha. Los colores identifican países y no representan consumo ni preferencias. El tramado distingue la falta de observaciones; la capa cuantitativa mantiene su escala separada y su alternativa numérica. La ficha prioriza canciones, escucha y una frase de contexto; alcances y notas de método se despliegan a pedido.

- `/es/mercado/py?panel=s`: ficha compartible. La selección por `descubrir` se resuelve buscando el puesto, no indexando el array.
- `/es/comparar?a=br&b=py&panel=s&k=50`: pares sin dirección, denominador 10/50. Cero conserva su significado; ausencia no se transforma en cero.
- `/es/historias`: cuatro recorridos y cierre adaptado del PDF con conclusión.
- `/es/metodo`: definiciones, límites y fuentes. La documentación técnica de licencias queda en `licenses/`.
- `/es/portfolio`: perfil profesional independiente de la portada.

El selector cambia panel y fecha juntos. Conserva los dos mercados al cambiar fuente aunque uno carezca de ficha. No existe un selector ficticio de semanas. El gráfico de Pós usa doce cierres, posición 1 arriba y segmentos interrumpidos ante `null`. Las cinco series del caso BR–PY aportan los puestos finales comprobables. El Top 50 general tiene solamente el total de coincidencias.

ES toma las notas exportadas en `content/notas.es.json`, copiadas del paquete original. PT y EN contienen adaptaciones editoriales traducidas en `lib/notes.ts`; deben recibir revisión lingüística humana. Nombres de obras y artistas se conservan.

Los reproductores se crean solo tras una acción explícita en un diálogo nativo, se desmontan al cerrar o navegar y no tienen autoplay. No se carga un iframe, script ni fuente de terceros antes de esa acción. Las búsquedas dicen “Buscar en YouTube”; los enlaces siempre están disponibles. Se validan dominios, HTTPS e IDs. No se verificó reproducción efectiva ni permisos de inserción de las 350 referencias; no se garantiza duración ni disponibilidad. No hay analítica, historial personal, descarga de audio ni portadas.

## Actualizar

1. Conservar el nuevo paquete fuera del repositorio público y revisar su método, fuente, derechos y cobertura.
2. Reemplazar juntos `latitud.json` y `notas.json` dentro del directorio privado. No regenerar ni alterar los originales de esta edición por iniciativa de la aplicación.
3. Rehacer historias, traducciones y ejemplos. Esta edición fija fechas y expectativas de 17/18 listas; otra edición necesita revisar explícitamente los tests y el contrato, no quitar sus controles.
4. Regenerar la exportación con `npm run export:editorial`, cotejarla con `npm run test:research` y ejecutar lint, tipos, datos, build, navegador y auditoría de salida pública.
5. Revisar nuevamente vínculos de artistas, fuentes dinámicas, IDs y derechos antes de publicar.

## Procedencia y licencias

- Investigación: paquete suministrado por la autora, consulta declarada 14/12/2026. Kworb, corte YouTube 12/11/2026 y Spotify 10/12/2026. No se actualizó ni sustituyó dato alguno. No se asume permiso de redistribuir listas completas.
- Mapa: Natural Earth, Admin 0 Countries, escala 1:50m, [GeoJSON original](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson), descargado el 14/12/2026. [Dominio público](https://www.naturalearthdata.com/about/terms-of-use/). `scripts/geo.mjs` conserva geometrías originales de América del Norte y América del Sur, y reduce las propiedades a código/nombre. Puerto Rico conserva su propio polígono. No se inventaron coordenadas: llamadas e inset usan centroides calculados por d3-geo sobre la geometría real. Los límites son cartográficos, no una toma de posición política.
- Fuentes: Space Grotesk y DM Sans, archivos variables locales obtenidos de google/fonts el 14/12/2026. Licencias SIL OFL 1.1 completas en `licenses/`. No hay llamadas a Google Fonts desde el sitio.
- d3-geo: ISC (ver `node_modules/d3-geo/LICENSE`). Dependencias fijadas en `package-lock.json`.
- Integración: [YouTube IFrame](https://developers.google.com/youtube/iframe_api_reference), [Spotify Embeds](https://developer.spotify.com/documentation/embeds), consultadas el 14/12/2026. Los reproductores oficiales conservan controles.

## Antes de publicar

- [ ] Autorizar uso público de agregados y ejemplos; revisar condiciones de Kworb y plataformas, atribución y cualquier restricción aplicable.
- [ ] Revisar todas las referencias de escucha, equivalencia de versiones, IDs y permisos de inserción con reproducción real donde corresponda.
- [ ] Revisar vínculos biográficos/escenas con segunda lectura independiente; no inferir nacionalidad o gustos de oyentes.
- [ ] Aprobar los textos ES/PT/EN, notas y adaptación del informe y su conclusión.
- [ ] Completar contacto público únicamente con información confirmada por Ivana.
- [ ] Inspeccionar HTML, RSC, rutas estáticas y bundles de la compilación a publicar. No incluir `.private`, PDF, `datos/`, mapas de fuente de servidor ni insumos en el artefacto público.
- [ ] Confirmar bloqueo de revisión privada en producción con la variable activada.
- [ ] Revisar accesibilidad manual con teclado, lector de pantalla, zoom, móvil real y los servicios musicales permitidos.
- [ ] Obtener aprobación editorial final. Este trabajo no autoriza despliegue.

Ver `VERIFICACION.md` para resultados reales y limitaciones de la revisión local.
