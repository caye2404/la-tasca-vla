# La Tasca y Santori en Villa La Angostura

**Auditoría del 30 de diciembre de 2026 · Desarrollo del sitio por CayeLab (Cayetano Benítez)**

Rama `seo-tecnico-local-2027` · Base [main 47febd1](https://github.com/caye2404/la-tasca-vla/commit/47febd1899cd293016f188208f8c6b88c4d63924) · [Sitio oficial](https://la-tasca-santori.pages.dev/)

Propuesta en borrador. Las pruebas HTTP describen la web publicada antes de estos cambios. Las comparaciones de la rama se realizaron en local. Sin fusión, publicación manual, cambios en Cloudflare, perfiles, Search Console o Supabase. Sin acceso a métricas privadas de búsquedas, clientes o reservas.

**Prioridades para revisar**

1. Ambas fichas públicas de Maps remiten a Instagram. Comprobar en el Perfil de Empresa si cada una tiene como web su página oficial, su carta y su reserva. Hay diferencias de ubicación para Santori en terceros y de horarios para ambos.
2. Los QR web de las dos cartas dependen del dominio anterior. Mantener el 301 y el proyecto histórico. Una ruta inexistente también devuelve la portada con 200. Inventariar los demás impresos antes de cambiar esa respuesta.
3. El principal riesgo móvil es la portada de temporada. La mediana del LCP simulado supera 12 s en ambas versiones. Medir en producción con datos de usuarios cuando estén disponibles.

## Cambios incluidos en la rama

Se revisaron el [PR #27](https://github.com/caye2404/la-tasca-vla/pull/27) y [su auditoría](https://github.com/caye2404/la-tasca-vla/blob/03c0699447f540afeb4001f0d4e88749fa56d69b/SEO-AUDIT.md). El informe faltaba en main. Se recuperaron el sitemap, criterios de marcado, exclusiones y pruebas adaptadas. Se preservaron las actualizaciones posteriores a `860691f`, incluidos los avisos, horarios, disponibilidad, favicon, campañas y créditos. No se aplicaron los cambios del PR anterior en H1, reseñas, estilos, enlaces visibles o visor. Evitar fusionar ambos en bloque.

| Área | Cambio y comprobación |
|---|---|
| Metadatos | Once títulos y descripciones diferenciados por intención e idioma. La descripción de reservas coincide con la que ya inyecta el selector en español. Se conservó la lógica de traducción existente. |
| Compartir | Open Graph y Twitter Card en las once páginas, con URL, título, descripción, imagen y alternativa. La portada usa la fachada existente, La Tasca una mesa y Santori una tabla horizontal. Se eliminaron las referencias de Año Nuevo solo de los metadatos de la portada. La URL de la campaña conserva su tarjeta. Verificar la caché y compatibilidad WebP en aplicaciones reales. |
| Iconos | Se declaran también en las seis fichas y modo fácil. ICO, PNG 48 y 192, Apple 180 disponibles. El cambio de favicon del domo sigue intacto. |
| Idiomas | El sitemap refleja las mismas alternativas recíprocas del HTML en las seis fichas. Conserva las once canónicas HTTPS y omite parámetros, fechas artificiales y páginas internas. |
| Entidades | Se preservan dos identificadores Restaurant. Se unificaron datos por restaurante en siete grafos, con geo, hasMap, menu y hasMenu, URL de reserva en acceptsReservations y perfiles contrastados. Cada ficha declara su propio negocio y la portada referencia ambos. Sin calificaciones, reseñas, premios, precios ni datos de clientes en el marcado. |
| Indexación | Se agregó noindex,follow a las dos vistas alternativas y al Día de la Madre. Año Nuevo ya tenía noindex y compras ya tenía noindex,nofollow. Se incorporó X-Robots-Tag en `_headers` para compras, su JSON y este informe. Validar las cabeceras en Pages tras autorización. |
| Rendimiento | Se declararon medidas intrínsecas reales en cuatro usos de logos y una foto de galería señalados por Lighthouse. No se cambiaron archivos, fuentes, CSS, scripts ejecutables, carga de la campaña ni animaciones. |

### Rastreo, migración y seguridad

`robots.txt` permite el rastreo y señala [sitemap.xml](https://la-tasca-santori.pages.dev/sitemap.xml). Se conservó para que Google pueda leer los noindex. En producción, portada, robots y sitemap coincidían byte por byte con la base. Las once páginas declaraban canonical propio en main y lo conservan. La selección efectiva de Google y la indexación se verifican dentro de Search Console.

| Prueba pública mediante GET | Resultado observado |
|---|---|
| Dos series de 202 URL cada una | Mismas cadenas en ambas. Por serie, 143 en el host oficial, 34 en el anterior y 25 externas. Se siguieron los saltos y se comparó la consulta. |
| Once URL del sitemap en ambos dominios, robots y sitemap | 200 oficial. 301 desde el host anterior al mismo path y 200 final. Las raíces HTTP terminan en HTTPS oficial. |
| Cartas con restaurante e idioma, reservas con UTM y pedidos | 301 → 200 desde el dominio anterior, conservando parámetros. |
| `/index.html`, `/la-tasca`, cartas y reservas con extensión y consulta | 301 → 308 → 200 desde el anterior. Pages normaliza la extensión o la barra final. 38 destinos de la muestra oficial usaron 308. Mantener los enlaces históricos y revisar futuros cambios junto con la lógica de idioma. |
| PDF de ambos locales y `/ano-nuevo-2027/` | 301 → 200. PDF con tipo application/pdf. El salto de campaña posterior a la portada se ejecuta en el navegador. |
| `/seo-prueba-no-existe-47febd1` | 200 con los mismos 566 933 bytes de la portada. Desde el host viejo, 301 → 200. Riesgo de soft 404. |
| Enlaces externos | Instagram, Tripadvisor, búsquedas Maps, CayeLab y PDF.js respondieron. Restaurant Guru devolvió 503 para los dos restaurantes. Wine Is Art y dos proveedores de compras devolvieron 403. Verificar en navegador normal antes de declararlos rotos. |

**Pendiente de autorización.** Un [404.html de raíz en Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/) desactiva la portada para cualquier URL desconocida. Se dejó pendiente para preservar las rutas históricas que puedan depender de esa respuesta y evitar introducir una pantalla nueva. Primero revisar en Search Console y registros disponibles los enlaces antiguos, QR de mesas, cartelería y campañas. Conservar cada ruta válida y probar 404 real para las demás. No redirigir masivamente a inicio.

**QR y enlaces.** Se leyeron las 20 páginas de ambos PDF antes y después con PyMuPDF y ZXing. En cada carta, la página 8 abre el Instagram propio, la 9 enlaza a `https://la-tasca-vla.pages.dev/` y la 10 a su WhatsApp. Coinciden con las anotaciones de enlace. Los dos QR web llegan por 301 a la portada oficial. Sin cambios en los PDF ni en los enlaces. Mantener el proyecto anterior y su redirección al menos un año y mientras circulen impresos. No reconectar Austral. No se comprobaron piezas físicas ajenas al repositorio.

**Privacidad.** Las rutas de compras y el JSON devuelven 200 públicamente. Noindex limita la aparición en buscadores y no restringe el acceso. Si deben ser confidenciales, el propietario debe autorizar protección de acceso y revisar también el repositorio público. No se abrió la planilla de compras ni se consultaron registros de reservas. No se encontraron otras páginas de administración entre los 16 HTML ni patrones evidentes de clave privada o service_role en la revisión estática. No se probaron permisos de base de datos. No incluir datos de clientes en URLs, informes o analítica. Revisar los encabezados sin bloquear imágenes, PDF públicos, CSS o JavaScript.

## Identidad local y discrepancias externas

Dirección del sitio para ambos locales en el mismo edificio, **Av. Arrayanes 6155, Puerto Manzano, Villa La Angostura, Neuquén, Patagonia argentina**. Cada pin proviene del destino de Google Maps cuyo nombre y enlace a Instagram coincidieron con el sitio. Se usaron las coordenadas del lugar, sin inferirlas del centro de la localidad.

| Fuente | La Tasca | Santori |
|---|---|---|
| Web y contacto | [Planta baja](https://la-tasca-santori.pages.dev/la-tasca/) · +54 9 294 478 8994 | [Planta alta](https://la-tasca-santori.pages.dev/santori/) · +54 9 294 455 5129 |
| Maps y red enlazada | [La Tasca](https://www.google.com/maps/place/La+Tasca/@-40.7942919,-71.5935775,17z/data=!3m1!4b1!4m6!3m5!1s0x9610be3852fb9a6f:0x9343b22509758dcc!8m2!3d-40.7942919!4d-71.5935775!16s%2Fg%2F11gdz6gw3f) · −40.7942919, −71.5935775 · [@latascavla](https://www.instagram.com/latascavla/) | [Santori](https://www.google.com/maps/place/Santori/@-40.7942875,-71.5934711,17z/data=!3m1!4b1!4m6!3m5!1s0x9610bfe1b25acb19:0x7d78ad39c83ed77e!8m2!3d-40.7942875!4d-71.5934711!16s%2Fg%2F11vyhbtgws) · −40.7942875, −71.5934711 · [@santoriangostura](https://www.instagram.com/santoriangostura/) |
| Destinos para revisar en Google | [Carta](https://la-tasca-santori.pages.dev/cartas?restaurante=tasca) · [Reserva](https://la-tasca-santori.pages.dev/reservas?restaurante=La%20Tasca) | [Carta](https://la-tasca-santori.pages.dev/cartas?restaurante=santori) · [Reserva](https://la-tasca-santori.pages.dev/reservas?restaurante=Santori) |
| Tripadvisor | [d4762076](https://www.tripadvisor.com.ar/Restaurant_Review-g312844-d4762076-Reviews-La_Tasca-Villa_La_Angostura_Province_of_Neuquen_Patagonia.html) coincide en localidad, altura, teléfono y oferta argentina y de mariscos. Incluido en sameAs. | [d33332723](https://www.tripadvisor.com.ar/Restaurant_Review-g312844-d33332723-Reviews-Santori_Resto_Bar_Sushi_Nikkei-Villa_La_Angostura_Province_of_Neuquen_Patagonia.html) muestra Blvd. Pascotto 195 esquina Retamas, otro teléfono y horario nocturno. Figura sushi y fusión japonesa. Excluido hasta confirmar titularidad y eventual traslado. |

**Acciones del responsable de cada ficha, sin ejecutar**

- En Google Maps o Búsqueda, abrir el Perfil de Empresa con cuenta administradora. En Editar perfil, cotejar nombre real, pin y acceso, piso, dirección, teléfono, categoría principal, horarios regulares y especiales. La vista pública consultada enlaza a Instagram y no permitió confirmar los teléfonos, categorías configuradas ni todos los campos de URL. Revisar las tres URL de cada fila anterior y el enlace de pedidos. Comprobarlas en móvil desde una sesión sin acceso administrativo.
- Evaluar «Restaurante» o la categoría de cocina argentina para La Tasca y «Restaurante de sushi» para Santori si describen la actividad principal y están disponibles. Usar pocas categorías, señalización y teléfonos reales. Descartar coincidencias de La Tasca en San Martín de los Andes y Buenos Aires por domicilio, pin, teléfono y perfil social. No agregar palabras al nombre ni crear duplicados.
- [Turismo municipal](https://www.villalaangosturaturismo.gob.ar/directorio/la-tasca) confirma barrio y dirección de La Tasca, pero su teléfono difiere. [InterPatagonia](https://interpatagonia.com/villalaangostura/comidas.html) coincide con Santori en Arrayanes 6155 y 455-5129. [Otro directorio](https://villalaangostura.com.ar/santori) muestra Las Retamas 319 con el mismo teléfono. Confirmar con el titular y corregir primero las fuentes que desvían visitantes. Revisar después biografías y enlaces de Instagram. No se vinculó otro perfil social sin confirmar.
- En la web, el horario habitual publicado es diario de 12:00 a 15:30 y 20:00 a 23:30. Las últimas reservas y el cierre de cocina son conceptos distintos. Maps mostró cierre de mediodía a las 16:00 para ambos. Instagram de La Tasca mostró 12:30–16:00 y Tripadvisor alterna aperturas a las 12:00 y 12:30. Confirmar atención al público frente a cocina antes de unificar fuentes. Se mantuvo el horario de la web.
- La recepción del 31/12 a las 21:00, el retiro especial y la pausa de reservas de salón en la cena del 1/1 no confirman un intervalo de apertura o cierre excepcional. Se omitió specialOpeningHoursSpecification hasta verificar por local, fecha y turno. Sin inferencias sobre cupos o deck.
- Los enlaces de Maps visibles buscan la dirección. En `reviews.js`, enlaces rotulados como Google apuntan a Restaurant Guru. Proponer aparte su corrección con URLs verificadas y revisar la necesidad de reproducir opiniones. No se alteraron enlaces, testimonios, invitaciones ni el JavaScript.

## Búsquedas, estructura e idiomas

Se consultaron resultados públicos orientados a Argentina, Brasil y Estados Unidos. Son indicios sobre intención y competidores. No permiten conocer volumen, posición propia ni tráfico. Las consultas de marca devuelven fichas, redes y directorios con datos dispares. Para búsquedas genéricas, [Puerto Manzano](https://puertomanzano.com/info-gral/gastronomia.html) destaca la trucha y el cordero. El [directorio turístico en portugués](https://www.villalaangosturaturismo.gob.ar/pt/directorio?cat=gastronomia&zona=puerto-manzano) incluye La Tasca. Es prioritario mantener esas referencias locales actualizadas.

| Intención que conviene medir | Destino actual | Oportunidad pendiente si se autoriza contenido visible |
|---|---|---|
| La Tasca Villa La Angostura, cocina patagónica, trucha y mariscos | `/la-tasca/` | Mantener platos confirmados, planta baja y ubicación junto a la carta. Revisar la información en guías y alojamientos de la zona. |
| Santori Villa La Angostura, sushi y cocina Nikkei | `/santori/` | Corregir referencias a otras direcciones. Explicar el acceso a planta alta y cómo retirar pedidos. |
| Dónde comer en Villa La Angostura, restaurante en Puerto Manzano, almuerzo y cena | `/` y las dos fichas | Evaluar una presentación breve permanente de ambas propuestas junto al lema actual. Separar horario de cocina, recepción y disponibilidad. |
| Reservas online, carta, Take Away | `/reservas`, `/cartas`, `/pedidos`, `/modo-facil` | Verificar desde Maps el destino por restaurante y que cada visitante pueda distinguir retiro y reserva. |
| Brasil, “onde comer”, “truta”, “frutos do mar”, “sushi”, “reservar mesa” | `/pt/la-tasca/` y `/pt/santori/` | Validar con un hablante brasileño el paso desde cardápio a reserva y retiro. |
| EE. UU. y otros mercados, “where to eat”, “Patagonian trout”, “Nikkei sushi”, “book a table”, “takeout” | `/en/la-tasca/` y `/en/santori/` | Revisar vocabulario y orientación de llegada en inglés. Evaluar otros idiomas solo con demanda comprobada. |

Las seis fichas tienen canonical propio, idioma coherente y alternativas completas `es-AR`, `en`, `pt-BR` y `x-default` a la versión española de cada restaurante. El inglés es genérico. En portada y páginas de servicio el selector actúa sobre una URL compartida. Se conservan sus canónicas limpias, sin generar páginas por país, parámetros de idioma en el sitemap ni traducciones ficticias.

Cada URL canónica tiene un H1. La portada usa «El Jardín de la Patagonia» y 18 H2 en el HTML, incluidos bloques estacionales. Cada ficha tiene tres H2 sobre propuesta, carta y ubicación. Cartas tiene uno, reservas dos y pedidos y modo fácil tres cada una. Algunos títulos de servicio son genéricos. No se cambiaron. Las vistas alternativas repetían título y descripción. No se agregaron textos ocultos, páginas puerta ni variantes por palabra clave.

## Evidencia de validación

- Desde la raíz, con Python, Beautiful Soup y Pillow instalados, ejecutar `python .github/tests/seo.py` y `git diff --check`. Resultado de la rama, 16 HTML, 11 canónicas, 169 destinos internos distintos con consultas y fragmentos, dos entidades en siete grafos y 309 archivos de audio del manifiesto ES/EN/PT localizados. El test comprueba archivos, anclas, WhatsApp, reciprocidad, entidades, imágenes sociales y exclusiones. No valida el estado de Google.
- Comparación contra main de los 16 cuerpos HTML, scripts ejecutables, estilos, controles y enlaces. Únicas diferencias dentro de los cuerpos, cinco pares de dimensiones. Los scripts y archivos de operación permanecen idénticos. El análisis HTML5 sitúa las once canónicas y los siete grafos dentro del head. Se detectaron separadores de consulta sin escapar y una comilla sobrante en data-no-translate del enlace de reserva de portada. Corregir por separado y repetir pruebas de traducción para evitar cambios de comportamiento.
- Chromium con Playwright en 390 × 844 y 1440 × 900. Se recorrieron 22 escenarios por tamaño y revisión, con reloj fijo al 30/12/2026, animaciones suspendidas solo al capturar, solicitudes externas interceptadas y escrituras bloqueadas. Las 44 capturas iniciales por versión coinciden píxel por píxel en el área de pantalla. En una segunda serie con Cormorant Garamond y Montserrat cargadas desde copias locales, 43 de 44 pares fueron idénticos. En la campaña móvil variaron 23 píxeles del borde, hasta 2 niveles de color sobre 255. En tres repeticiones por versión hubo variación también en main y dos capturas por versión compartieron el mismo hash. No se detectó una diferencia visual persistente, excepciones JS ni desborde horizontal. No es una prueba de cada cuadro animado o dispositivo físico.
- Se probaron portada ES/EN/PT, seis fichas, diálogo de reserva, selección de ambos locales y fechas 31/12 y 1/1, validación de formulario incompleto, reserva EN, suma al carrito ES/PT, modo fácil, visor con PDF.js 3.11.174 local, cambio de carta, aviso de localidad previo a WhatsApp, campañas y vistas anteriores. No hubo envíos, confirmaciones ni pruebas de cupos reales. No se verificaron mensajes, cobros o integraciones de terceros en vivo.
- **Incidencia previa reproducida.** Al entrar a `/cartas?restaurante=santori&lang=pt&utm_source=qr` el visor muestra Santori pero queda en español. Al cambiar a La Tasca, `history.replaceState` deja solo `?restaurante=tasca`. El 301 conserva la consulta. Hace falta autorización para corregir el JavaScript. No tocar enlaces históricos para disimular el problema.

### Rendimiento móvil

[Lighthouse, 18 resultados individuales](.github/tests/lighthouse.csv) · versión 13.9.1, Chromium, perfil móvil simulado, tres corridas por ruta y versión sobre servidores HTTP locales. Se repitió la serie sin ejecutar pruebas de pantalla en paralelo para reducir interferencias. Se bloquearon Supabase y el widget de terceros. Algunos recursos externos, incluidas fuentes, no cargaron en Lighthouse. Las mediciones no representan la red de un visitante ni la caché de Cloudflare. Las cifras siguientes son medianas de laboratorio.

| Página | Rendimiento antes → rama | SEO antes → rama | LCP en segundos | CLS | TBT en ms |
|---|---:|---:|---:|---:|---:|
| Portada | 58 → 62 | 92 → 92 | 12,15 → 12,38 | 0,095 → 0,083 | 76 → 109 |
| La Tasca ES | 100 → 100 | 100 → 100 | 1,38 → 1,38 | 0 → 0 | 0 → 0 |
| Santori ES | 100 → 100 | 100 → 100 | 1,38 → 1,38 | 0 → 0 | 0 → 0 |

La comprobación de imágenes sin dimensiones bajó de ocho a tres en portada. El LCP y el TBT medianos de portada aumentaron y el CLS varió entre corridas. No se puede atribuir una mejora global al cambio. Lighthouse señala como LCP la imagen festiva activada mediante data-holiday-src y detecta desplazamientos junto al aviso de retiro. El hallazgo SEO de portada incluye un enlace de cancelaciones sin href en un aviso dinámico. Sin cambiar el banner ni su lógica, repetir el análisis al terminar la campaña y evaluar con autorización carga temprana condicionada y espacio reservado. Evitar precargar una campaña ya vencida.

La API móvil de [PageSpeed Insights](https://pagespeed.web.dev/) devolvió 429 por cuota diaria. Sin datos de campo disponibles en esta sesión. INP no medido. TBT no lo sustituye. Tras una publicación autorizada, analizar portada, fichas y servicios en móvil y escritorio. Separar datos de URL y de origen en CrUX. En ventanas de 28 días revisar percentil 75, con objetivos LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1. Si no hay muestra, registrar esa ausencia y repetir laboratorio sin presentar estimaciones de usuarios reales.

## Configuración de Google Search Console por el propietario

No se contó con acceso verificado a Search Console ni al panel de Perfil de Empresa. No se enviaron sitemaps, solicitudes de indexación o cambios de dirección.

1. En [Search Console](https://search.google.com/search-console), con la misma cuenta propietaria, elegir Añadir propiedad → Prefijo de URL. Registrar `https://la-tasca-santori.pages.dev/` y comprobar también `https://la-tasca-vla.pages.dev/`. No corresponde verificar el dominio compartido pages.dev.
2. En Configuración → Verificación de la propiedad, comprobar si hay un método vigente. En la nueva, descargar el archivo HTML exacto de Google, colocarlo tras revisión en la raíz publicada y verificar una respuesta 200 con el contenido exigido. Otra opción es la etiqueta emitida por Google dentro del head de la portada. Mantener el método activo. En la anterior, preservar cualquier verificación vigente. Si el 301 impide verificar el archivo, coordinar con el administrador una excepción exclusiva para ese archivo o un método ya admitido. No desactivar la migración ni reconectar Austral.
3. Tras aprobar y publicar, repetir los GET de la tabla, comprobar el X-Robots-Tag y validar en [Rich Results Test](https://search.google.com/test/rich-results) y [Schema Markup Validator](https://validator.schema.org/) portada y fichas. En Indexación → Sitemaps de la propiedad oficial enviar `sitemap.xml`. Revisar estado, fecha de lectura y URL descubiertas. El archivo declara once, sin garantía de indexación.
4. En Inspección de URL, revisar cada canónica. Usar Probar URL publicada para acceso, recursos, HTML renderizado y directivas. En el informe indexado comparar canónica declarada y elegida por Google. Solicitar una vez la indexación de portada, fichas y servicios actualizados aptos. Evitar parámetros, noindex y solicitudes repetidas. Inspeccionar una muestra del host viejo y revisar Indexación → Páginas por redirecciones, duplicados, soft 404, 404, rastreada o descubierta sin indexar y bloqueos inesperados.
5. Desde la propiedad raíz anterior, Configuración → Cambio de dirección. Comprobar si ya se realizó, elegibilidad, propiedad y validación de redirecciones. Solo confirmar con el titular si sigue pendiente y ambas propiedades califican. Si no se ofrece, mantener 301, canónicas y sitemap. No eliminar el dominio viejo ni solicitar retiradas masivas.
6. En Rendimiento → Resultados de búsqueda, tipo Web, activar clics, impresiones, CTR y posición media. Exportar por consulta, página, país y dispositivo. Separar marcas de búsquedas genéricas y filtrar AR, BR, EE. UU. y otros países con muestra. Aproximar idioma por ruta e idioma de consulta. Registrar la fecha real de publicación y comparar períodos equivalentes. En Perfil de Empresa medir por separado clics al sitio, llamadas e indicaciones. Un clic no demuestra una reserva.

### Seguimiento desde la publicación autorizada

| Plazo | Trabajo del responsable | Evidencia para decidir |
|---|---|---|
| 0–30 días | Guardar línea base de los 28 días previos. Revisar días 1 y 7 la migración, QR, sitemap, inspección, exclusiones y perfiles. A los 30 días comparar los últimos 28 con los anteriores. | Tabla por URL y país con estado, canónica, clics, impresiones, CTR y posición. Lista de diferencias NAP y errores con responsable. |
| 60 días | Revisar consultas de marca y genéricas por restaurante, páginas que compiten, destinos de Maps, horarios, incidencias del visor y CWV móviles. | Comparar ventanas consecutivas de 28 días. Investigar páginas con impresiones y bajo CTR a posición comparable, separando móviles y escritorio. |
| 90 días | Comparar 90 días con el período previo y el mismo tramo del año anterior cuando exista. Anotar estacionalidad, fiestas, cambios de cupos y efecto del traslado. | Priorizar correcciones según evidencia. Someter por separado a aprobación los cambios visibles, de rendimiento, rutas o fichas. Mantener seguimiento del dominio histórico. |

### Documentación consultada

- Google Search Central sobre [negocios locales](https://developers.google.com/search/docs/appearance/structured-data/local-business), [títulos](https://developers.google.com/search/docs/appearance/title-link) y [versiones localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions).
- Google Search Central sobre [canónicas](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [migración](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) y [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals).
- Ayuda de Google sobre [verificación de propiedad](https://support.google.com/webmasters/answer/9008080), [cambio de dirección](https://support.google.com/webmasters/answer/9370220) y [representación de empresas](https://support.google.com/business/answer/3038177).
