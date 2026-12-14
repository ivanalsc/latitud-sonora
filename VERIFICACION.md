# Verificación local · 14/12/2026

Estado: versión funcional para revisión editorial local. No se desplegó ni publicó. Insumos originales conservados en `.private/Latitud_Sonora_01`, fuera de `public` y excluidos del control de versiones.

## Datos

Cinco pruebas automatizadas aprobadas:

- 21 mercados, 17 fichas YouTube y 18 Spotify; clave compuesta sin duplicados.
- Diez puestos ordenados y únicos por ficha; 350 posiciones Top 10.
- 578 pares: 136 por corte de YouTube y 153 por corte de Spotify, sin duplicar dirección.
- Cruces de Spotify confirmados en Top 10 / Top 50: Brasil–Paraguay 1 / 5; Nicaragua–El Salvador 9 / 41; Argentina–Brasil 0 / 0. Se recalcularon todos los cruces Top 10 a partir de las etiquetas observadas.
- Selección por menor alcance Top 10 y mejor puesto; fechas, doce cierres, cinco series BR–PY y nulos preservados. Validación de HTTPS, dominio e identificador en los 350 enlaces de escucha. Esto no comprueba reproducción efectiva.

No se actualizó, sustituyó ni inventó dato. Las adaptaciones editoriales y traducciones están separadas de los insumos.

## Código y navegador

Compilación de producción, TypeScript estricto y ESLint ejecutados correctamente. Instalación inicial: 0 vulnerabilidades informadas por npm audit.

Suite de 16 pruebas Playwright en Chromium aprobada. Cobertura:

- Inicio y comparador a 360, 390, 768 y 1440 px, con comprobación de ausencia de desbordamiento horizontal de la página.
- Selección por lista/selector, navegación atrás, intercambio de mercados y conservación de un país sin ficha al cambiar de panel.
- Recorrido por Tab y Enter sin audio; cambio Top 10 → Top 50 conserva el tema y actualiza alcance.
- Reflujo en área CSS 720×500, equivalente al espacio de 1440×1000 con zoom 200 %. No reemplaza una prueba manual de zoom real con navegador y lector de pantalla.
- Diálogo de reproductor creado tras acción explícita, nombre accesible, cierre con Escape y retorno de foco. Sin iframe inicial.
- ES/PT/EN con atributo de idioma del documento coherente, cuatro historias, seis secciones de método y `prefers-reduced-motion` con desplazamiento suave desactivado.
- axe-core con reglas WCAG 2 A/AA y 2.1 AA en las cuatro anchuras del inicio y en muestras de ficha, comparador, historias y método: sin infracciones detectadas. No constituye una certificación integral WCAG.
- Cero solicitudes de terceros antes de una acción de reproducción. Rutas y códigos de mercado inválidos devuelven 404.

Se corrigieron durante la revisión el rol del SVG del mapa, los roles del gráfico de puestos y el nombre accesible del diálogo. Se ajustó el inset para evitar cortar Puerto Rico. Las capturas móviles motivaron conservar un ancho legible para el eje temporal en un contenedor desplazable por teclado, con tabla alternativa.

## Exploración en modal

Las fichas se abren sobre la portada desde mapa, lista y selector. Se verificaron a 390 y 1440 px: colores por país, permanencia en la misma página, cierre con Escape, retorno de foco, atrás/adelante, cambio de panel dentro del modal y cierre del reproductor sin cerrar la ficha. Los enlaces con `market` reproducen la ficha abierta en ES/PT/EN, incluso tras recargar. El caso sin observación conserva su estado. Paraguay en YouTube unifica líder y descubrimiento; en Spotify muestra dos selecciones. Los detalles de alcance y método son desplegables. Capturas adicionales: `output/modal-390.png`, `output/modal-1440.png` y `output/modal-spotify-390.png`, `output/modal-spotify-1440.png`.

## Privacidad de salida


ode scripts/audit.mjs`: aprobado. Inspección automatizada de `public`, bundles de `.next/static`, ausencia de mapas de fuente de navegador, HTML y respuestas RSC de inicio, ficha, comparador, historias y método. Las rutas directas a `.private`, `datos/observaciones.json`, `web/latitud.json` y al PDF devolvieron 404. No se detectaron campos característicos de la exportación completa en esas salidas.


ode scripts/review-check.mjs`: aprobado con `LATITUD_PRIVATE_REVIEW=1` en ambos procesos. Puerto 3000, producción: revisión bloqueada. Puerto 3001, desarrollo: revisión habilitada con listas completas. El proceso privado temporal se cerró tras la comprobación.

Esta auditoría es acotada a la compilación local; debe repetirse sobre el artefacto concreto antes de cualquier publicación.

## Capturas

En `output/`: inicio y comparador a 360 / 390 / 768 / 1440 px; ficha de Paraguay; historias; método en inglés. Se inspeccionaron visualmente las capturas de escritorio y móvil, incluyendo portada, mapa, ficha y comparador. Informe detallado de la última suite: `playwright-report/index.html`.

## Pendientes antes de publicar

- Revisión editorial y lingüística humana de las adaptaciones ES/PT/EN.
- Revisión de derechos de agregados y ejemplos, condiciones aplicables y atribución final. No se afirma permiso de redistribuir rankings completos.
- Comprobar equivalencia de versiones, reproducción regional y permisos de inserción de los enlaces con las plataformas reales. Las pruebas no reproducen audio ni verifican las 350 referencias una por una.
- Segunda revisión documental de vínculos de artistas. No se infiere nacionalidad única, identidad de público ni causalidad.
- Lectores de pantalla reales, zoom real 200 %, dispositivos táctiles físicos y navegadores adicionales. Los controles principales tienen dimensiones mínimas de 44 px; los enlaces de texto y las geometrías pequeñas tienen alternativas de lista/selector.
- Aprobar un canal de contacto público si se desea incorporarlo. No se inventó email ni redes.

La lista de publicación y las instrucciones de ejecución/actualización están en `README.md`.


