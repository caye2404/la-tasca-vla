# La Tasca y Santori en Villa La Angostura

Auditoría del 27 de diciembre de 2026 · Base `860691f` · CayeLab (Cayetano Benítez)

**Estado** — Propuesta para revisión. Las respuestas HTTP corresponden a producción antes del PR. Las pruebas del código propuesto se hicieron en local. Sin cambios en Cloudflare, Search Console, perfiles comerciales, Supabase ni en la disponibilidad de mesas.

## Diagnóstico y decisiones

El repositorio estático tenía 446 archivos versionados y 16 HTML. Se revisaron las rutas públicas, variantes, recursos, catálogo, internacionalización, formularios, controles de ubicación, scripts de disponibilidad y flujo de generación de audio. El workflow de voz escucha cambios específicos en main. No se modificó. El repositorio carecía de un 404 raíz y de pruebas SEO.

| Hallazgo | Tratamiento |
|---|---|
| La portada compartía una campaña de diciembre incluso fuera de la página del evento. El H1 era un lema sin marcas. | H1 localizado, propuesta gastronómica por planta y vista previa permanente. La campaña y su URL especial conservan su contenido y lógica. |
| La portada presentaba resúmenes con datos personales y estrellas. Enlaces de Google apuntaban a Restaurant Guru. | Enlaces estáticos por local en los tres idiomas, invitación neutral y reconocimiento atribuido solo a La Tasca. Sin testimonios, puntuaciones, Review ni AggregateRating. Se retiró la dependencia del widget externo en portada. |
| Las fichas ya tenían canonical, idiomas y entidades separadas. | Se conservaron las URL e identificadores. Se unificaron los datos entre idiomas, se añadió hasMenu, se revisaron títulos y descripciones y se incorporaron alternates recíprocos al sitemap. Las páginas compartidas con selector de idioma conservan un canonical sin parámetros. |
| El visor reconstruía la consulta al seleccionar la carta. | Ahora solo cambia restaurante. Conserva idioma, campaña y fragmento. Los enlaces principales usan rutas limpias. |
| Las vistas alternativas y la campaña del Día de la Madre competían con páginas vigentes. | noindex,follow para ambas vistas y esa campaña. Revisar al reactivarla. Compras y Año Nuevo ya tenían noindex. Se excluye este informe de indexación con _headers. |
| robots.txt ya permite rastrear y apunta al sitemap HTTPS correcto. | Se conserva para que los robots puedan leer canonical y noindex. El sitemap incluye 11 páginas, sin filtros, archivos internos ni fechas ficticias. |

## Identidad comprobada

Dirección compartida del sitio y las fichas del repositorio — Av. Arrayanes 6155, Puerto Manzano, Villa La Angostura, Neuquén, Argentina. Horario habitual publicado todos los días de 12:00 a 15:30 y de 20:00 a 23:30. Las excepciones y los cupos se consultan en reservas. Los horarios se contrastaron internamente, sin verificación telefónica ni acceso al administrador de Google.

| Restaurante | Datos y evidencia |
|---|---|
| [La Tasca](https://la-tasca-santori.pages.dev/la-tasca/) | Planta baja · +54 9 294 478 8994 · [Carta](https://la-tasca-santori.pages.dev/cartas?restaurante=tasca) · [Instagram](https://www.instagram.com/latascavla/) HTTP 200, título La Tasca VLA. El catálogo incluye filet de trucha. |
| [Santori](https://la-tasca-santori.pages.dev/santori/) | Planta alta · +54 9 294 455 5129 · [Carta](https://la-tasca-santori.pages.dev/cartas?restaurante=santori) · [Instagram](https://www.instagram.com/santoriangostura/) HTTP 200, título Santori Restó - Bar. Sushi Nikkei, ceviches y tiraditos. |

[Tripadvisor de La Tasca](https://www.tripadvisor.com.ar/Restaurant_Review-g312844-d4762076-Reviews-La_Tasca-Villa_La_Angostura_Province_of_Neuquen_Patagonia.html) devolvió 200. Coincidieron el nombre, Villa La Angostura, Arrayanes 6155 y la sección de premios Travellers’ Choice 2026. Se añadió a sameAs únicamente para La Tasca. Revisar la distinción anualmente. No se confirmó una ficha de Tripadvisor propia de Santori.

Las búsquedas de [La Tasca](https://www.google.com/maps/search/?api=1&query=La+Tasca+Av.+Arrayanes+6155+Villa+La+Angostura) y [Santori](https://www.google.com/maps/search/?api=1&query=Santori+Av.+Arrayanes+6155+Villa+La+Angostura) en Google Maps devolvieron 429 desde el entorno de auditoría. Se rotularon como búsquedas y quedaron fuera de sameAs. Verificar en móvil y escritorio desde cada Perfil de Empresa, cotejar teléfono, pin y local, copiar el vínculo compartido y el enlace oficial para solicitar reseñas. Sustituir las búsquedas solo tras esa validación. Actualizar sitio, carta y reserva de cada perfil. Invitar a todos por igual, sin incentivos, filtros ni instrucciones sobre qué escribir.

## Migración observada

Origen `https://la-tasca-vla.pages.dev` → destino `https://la-tasca-santori.pages.dev`. Se hicieron GET comprobando Location sin seguir la primera respuesta y verificando después el destino.

| Rutas probadas | Resultado |
|---|---|
| Todas las 11 URL del sitemap, robots.txt y sitemap.xml | 301 al mismo path del nuevo host y 200 final. |
| /cartas?restaurante=santori&lang=pt, /reservas?restaurante=Santori&utm_source=qr y /pedidos?restaurante=tasca | 301 → 200 con parámetros. |
| /cartas.html?restaurante=tasca&utm_source=qr y /reservas.html?restaurante=La%20Tasca&fecha=2026-12-31&turno=cena | 301 → 308 de Pages para quitar .html → 200. Consulta conservada. |
| /index.html y /la-tasca | 301 → 308 → 200 en / y /la-tasca/ respectivamente. |
| /ano-nuevo-2027/ y las dos cartas PDF | 301 → 200. Los dos archivos devolvieron application/pdf. |
| /no-existe-seo-404 | 301 → 200 inesperado. Se incluye 404.html para desactivar el fallback SPA de Pages. Confirmar **404 real** tras el despliegue y revisar rutas antiguas en Search Console antes de aprobar. |

No se encontró un segundo 200 en las rutas antiguas comprobadas. El muestreo no descarta otras copias o subdominios. Sin referencias al host antiguo en HTML o JavaScript. Se leyeron las 20 páginas de los dos PDF con PyMuPDF y ZXing. En ambos, los QR de las páginas 8, 9 y 10 llevan al Instagram propio, la raíz anterior y el WhatsApp propio respectivamente. Los enlaces web internos de los PDF también conservan esa raíz. Se mantienen los originales y la redirección funcional. En la próxima edición, regenerar los QR web con el dominio nuevo y revisar las piezas impresas que no están en Git. No se comprobaron carteles físicos.

Conservar el proyecto anterior sin reconectar la cuenta Austral a GitHub. Mantener las redirecciones al menos un año desde la migración y mientras existan impresos. No instalar una regla global hacia el propio dominio en el proyecto nuevo. Ante una regresión, revertir únicamente la versión del sitio nuevo desde Pages, sin tocar la redirección anterior ni los datos.

## Pruebas y rendimiento

Desde la raíz con Python, beautifulsoup4, html5lib, Playwright y Chromium disponibles:

```sh
python .github/tests/seo.py
python .github/tests/mobile.py
node --check reviews.js
git diff --check
```

- 17 HTML sin errores de análisis de html5lib. Se corrigieron delimitadores de atributos y entidades. 11 URL canónicas con un H1 cada una y 137 destinos internos distintos comprobados en disco, incluidos fragmentos. No equivale a validar todos los recursos remotos ni a certificación W3C.
- Siete grafos JSON-LD analizados en portada y fichas. WebSite, WebPage, dos Restaurant estables, contactos, horarios, imágenes, menús, sameAs y enlaces de idioma coherentes. Son comprobaciones de estructura y consistencia. Pendiente Rich Results Test y Schema Markup Validator sobre la versión revisada.
- Chromium 390 × 844, 17 escenarios sin excepciones JS, desborde horizontal ni imágenes sin atributo alt. Apertura del diálogo de Santori, preselección de ambos locales, carga con fecha 31/12, aviso festivo presente en el DOM, cambio de carta con idioma y UTM, suma al carrito, confirmación de localidad de WhatsApp en seis fichas y 404 simulado. Sin envíos. Se bloquearon recursos externos y escrituras. No se validaron cupos reales, render de PDF.js por CDN, entrega de mensajes ni transacciones. Comparación de scripts con la base sin diferencias en reservas, pedidos, modo fácil ni Día de la Madre.
- Una corrida local con observadores y ventana corta de 800 ms tras carga registró LCP inicial de 908 ms en portada y 188–232 ms en las fichas. Suma de desplazamientos sin interacción de 0,071 en portada y 0 en las fichas. No son métricas de campo ni un CLS de sesión completa. INP sin medir. No se tuvo acceso a CrUX privado ni a Search Console.
- Se reservaron dimensiones para logos y galería, se mantuvo prioridad alta en fotos principales y carga diferida en galería. Sin animaciones nuevas. Portada de 530 515 a 526 635 bytes sin comprimir. Los dos PNG de marca de 2172 × 724 suman unos 560 KiB. Evaluar variantes ligeras con control visual, imágenes responsivas y extracción de CSS repetido. Revisar con lector de pantalla, teclado, zoom y contraste en dispositivo real.

## Search Console y seguimiento

1. Antes de aprobar, verificar en una vista de prueba de Pages el 404, el visor PDF con internet, los controles por teclado, los enlaces de reseñas, fechas especiales, deck, Take Away y disponibilidad en lectura. Revisar además los créditos CayeLab y los enlaces de contacto. No enviar operaciones reales.
2. En [Search Console](https://search.google.com/search-console), agregar propiedades de prefijo URL para `https://la-tasca-vla.pages.dev/` y `https://la-tasca-santori.pages.dev/` con la misma cuenta propietaria. No se controla el DNS de pages.dev. Usar el archivo exacto emitido por Google en la raíz de cada proyecto o un método admitido ya existente. Comprobar que el archivo responde 200 con su contenido en el host correspondiente. Si el 301 lo captura, coordinar una excepción exclusiva para ese archivo en el proyecto anterior. No inventar tokens ni retirar verificaciones.
3. Tras publicación autorizada, repetir la tabla HTTP y probar [resultados enriquecidos](https://search.google.com/test/rich-results) y [Schema.org](https://validator.schema.org/). Enviar [sitemap.xml](https://la-tasca-santori.pages.dev/sitemap.xml) en la propiedad nueva. Inspeccionar en vivo la portada, las seis fichas, cartas y reservas. Comparar canonical declarado y elegido por Google una vez rastreadas. Solicitar indexación de las URL principales, sin parámetros.
4. Desde la propiedad anterior, entrar en Configuración → [Cambio de dirección](https://support.google.com/webmasters/answer/9370220). Si ambas raíces son elegibles y se superan las validaciones de propiedad y redirecciones, seleccionar la nueva y confirmar con el responsable. Si la herramienta no admite el par, documentarlo y mantener 301, sitemap y enlaces actualizados. No usar retiradas masivas. Ninguna de estas operaciones se ejecutó.
5. Días 1 y 7, controlar errores de rastreo, 404, duplicados, redirecciones, canonical y detección del sitemap. Días 28 y 56, comparar clics, impresiones, CTR y posición por URL, país, idioma y dispositivo frente a los 28 días previos, anotando la estacionalidad. Separar búsquedas de marca y reseñas de términos como restaurantes en Puerto Manzano, dónde comer en Villa La Angostura, trucha y sushi Nikkei. Revisar visitas a carta y reservas con datos disponibles, sin atribuir reservas completadas a un clic.
6. Verificar Core Web Vitals móviles en PageSpeed Insights y Search Console al percentil 75 de 28 días si hay muestra. Objetivos LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Si faltan datos de campo, repetir tres corridas móviles de laboratorio con red y fuentes reales y registrar la mediana por plantilla.
