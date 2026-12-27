# Plan SEO · Creixensa Pilates & Fitness Studio

Dominio oficial: https://creixensastudio.com/ · Fase 1 cerrada el 10/12/2026 · **Próxima optimización: 10/01/2027** · Documento interno, no se publica en la web (`docs/` está en `.vercelignore`).

## 0. Trabajo realizado en la fase 1 (hasta el 10/12/2026)

| Fecha | Cambio | Estado |
|---|---|---|
| 04/12/2026 | Favicon en los tamaños que pide Google (`favicon.ico` 16/32/48, PNG 48/96/192, icono de Apple 180, `site.webmanifest`) | Publicado |
| 04/12/2026 | Dirección oficial cambiada a `www` y redirección desde `vercel.app` | **Revertido el 10/12**: causó la caída de posiciones |
| 10/12/2026 | Dirección oficial sin www en canonical, Open Graph, JSON-LD, sitemap y robots. En Vercel, `www` → sin www (308) y `vercel.app` → sin www (308) | Publicado |
| 10/12/2026 | Title «Pilates en Zaragoza · Primera clase gratis \| Creixensa» y meta description nuevos. H3 «Etapas Especiales: embarazo y posparto». JSON-LD con descripción ampliada | Publicado |
| 10/12/2026 | Imágenes adaptables (`srcset`): foto principal en 1280/1920/2732 y fotos de servicios en 800. Logos de cabecera (132 px) y pie (440 px) más ligeros | Publicado |
| 10/12/2026 | Carga anticipada de la fuente cursiva del H1 | Publicado |
| 10/12/2026 | Página `/pilates-mat` (`pilates-mat.html`): **borrador** con noindex, fuera del sitemap y sin enlaces desde la portada. `/pilates-mat.html` redirige a `/pilates-mat` | Publicada como borrador |
| 10/12/2026 | `assets/js/analytics.js` con 8 eventos de conversión. **PostHog apagado** (`data-posthog-key` vacío) | Publicado sin efecto |
| 10/12/2026 | Search Console: indexación solicitada de `https://creixensastudio.com/` y sitemap enviado | Hecho |
| 10/12/2026 | Investigación de 5 competidores, palabras clave, plan local, plan de enlaces y calendario de contenidos (este documento). Dos borradores de artículos en `borradores-articulos.md` | Documentado |

## Datos de referencia de Search Console (10/12/2026)

Punto de partida para medir la evolución el 10/01/2027 (últimos 3 meses).

| Métrica | Total | Sin www | Con www |
|---|---|---|---|
| Impresiones | 1.351 | 1.266 | 85 |
| Clics | 31 | 31 | 0 |
| CTR medio | 2,3 % | — | — |
| Posición media | 6,4 | 2,9 | 58,26 |

| Consulta | Impresiones | Posición |
|---|---|---|
| pilates zaragoza | 132 | 10,1 |

Posiciones anotadas a primeros de diciembre, antes de la caída: «pilates zaragoza» 4,0 · «pilates» 2,4 · «pilates reformer» 1,3 · «pilates en zaragoza» 3,7 · «pilates cerca de mí» 5,8 · «clases pilates» 1,0.
Desde el 04/12/2026 hubo una caída por el cambio a `www`, corregido el 10/12/2026.

## 1. Diagnóstico de partida

| Dato (Search Console) | Valor |
|---|---|
| Impresiones / clics / CTR | 1.351 / 31 / 2,3 % |
| Posición media | 6,4 |
| «pilates zaragoza» | 132 impresiones, posición 10,1 |

- La caída desde el 4/12 vino del cambio de dirección oficial a `www`. Ya está corregido: la dirección oficial vuelve a ser sin www y `www` y `vercel.app` redirigen con 308. Hay que esperar a que Google reprocese.
- **Rendimiento (laboratorio, navegador de Claude, móvil 375 px, conexión sin limitar):** LCP 1,5 s (foto principal), CLS 0, 271 KB transferidos, 8 peticiones, 3 KB de JavaScript propio. Son métricas de laboratorio con buena conexión. **Datos reales de usuarios (CrUX/Core Web Vitals): sin datos.** PageSpeed Insights devolvió «cuota agotada» y, con el tráfico actual, lo normal es que Google aún no tenga datos de campo. Hay que revisarlo en Search Console › «Métricas web principales» cuando aparezcan.
- **No se han usado herramientas de volumen de búsqueda** (no hay acceso a Semrush, Ahrefs ni Keyword Planner). No se dan volúmenes. La demanda relativa se deduce de las impresiones de Search Console.

## 2. Palabras clave

| Grupo | Palabras clave | Intención | Página destino | Notas |
|---|---|---|---|---|
| Principal local | pilates zaragoza, pilates en zaragoza, clases de pilates zaragoza, estudio de pilates zaragoza | Comercial local | Portada | La más disputada. La portada ya la cubre en el título, el H1, la descripción y los datos estructurados |
| Modalidad | pilates mat zaragoza, pilates suelo zaragoza | Comercial | /pilates-mat (borrador) | Un único término principal, «Pilates Mat», con «suelo» como sinónimo en la misma página. No crear dos páginas |
| Principiantes | pilates para principiantes zaragoza, primera clase pilates gratis zaragoza | Comercial / informativa | /pilates-mat (preguntas frecuentes) + artículo | La primera clase gratis es el argumento diferencial frente a True Pilates (35 €) |
| Etapas | pilates embarazadas zaragoza, pilates posparto zaragoza | Comercial | Portada (hoy) → página propia cuando haya contenido | **Ningún competidor analizado tiene página propia**: es la mayor oportunidad. Hace falta información de la clienta (ver §5) |
| Entrenamiento | entrenamiento personal zaragoza | Comercial | Portada → página propia con contenido | Muy competida, porque también compiten gimnasios y entrenadores |
| Cerca de mí | pilates cerca de mí, pilates zaragoza [zona] | Local (mapa) | Ficha de Google | Se gana sobre todo con la ficha de Google, no con la web |
| No trabajar | pilates reformer, pilates con máquinas, reformer precio | — | — | El servicio no existe. La página de Pilates Mat lo aclara en las preguntas frecuentes para no frustrar a quien llega por esa búsqueda |
| No trabajar | pilates zaragoza delicias (u otros barrios) | — | — | Restricción de la clienta. Solo se cambiaría con su autorización |

**Canibalización:** hoy no la hay, porque la web tiene una sola página indexable. Al publicar /pilates-mat, la portada debe seguir apuntando a «pilates zaragoza» y la página interior a «pilates mat / suelo». Así está planteado el título de cada una.

## 3. Competidores (webs leídas el 10/12/2026)

| Estudio | Zona | Reseñas Google | Páginas por servicio | Embarazo | Prueba | Puntos débiles |
|---|---|---|---|---|---|---|
| True Pilates (truepilateszaragoza.com) | Parque Goya | 5,0 (43) | No (anclas) | No | 35 € | Dirección distinta en web y en directorio |
| Namasté Pilates (namastepilates.es) | Romareda | 4,9 (58) | Sí: Mat y Studio | No | Gratis (según directorio) | No hay H1 de texto, la web es antigua y el contacto se ve poco |
| Seele Pilates (seelepilates.com) | Actur / Parque Goya | 5,0 (18) | No | No | Evaluación gratis | Solo máquinas, ubicación contradictoria |
| Pilates Avenue (pilatesavenue.es) | Valdefierro | 4,9 (43) | Sí + blog | Mención sin página propia | No visible | Portada confusa y con erratas |
| Body Mind Center (bodymindcentersc.com) | Centro | 4,9 (55) | No | No | No visible | Mezcla Pilates y psicología |

Fuente de zonas y valoraciones: fichas de StudioMaps (studiomaps.app). No ha sido posible verificar datos estructurados, autoridad ni enlaces entrantes de los competidores, por falta de herramientas.

**Conclusiones accionables**
1. Creixensa ya supera a la mayoría en reseñas (4,9 con 67) y en claridad de la oferta de prueba. Hay que mantener la primera clase gratis como argumento principal.
2. Nadie tiene una página propia de embarazo y posparto ni de Pilates Mat bien trabajada. Son las dos páginas con más recorrido.
3. Solo uno tiene blog y ninguno tiene preguntas frecuentes. El contenido útil de verdad diferencia.
4. **Creixensa no aparece en StudioMaps.** El alta es gratuita (studiomaps.app/es/para-estudios) y la plataforma tiene páginas por zona de Zaragoza.

## 4. Arquitectura de páginas

| URL | Estado | Motivo |
|---|---|---|
| /pilates-mat | **Borrador hecho** (`pilates-mat.html`, con noindex, fuera del sitemap y sin enlaces desde la portada) | Hay información real suficiente: modalidades, TRX, grupos reducidos, primera clase y horario. Necesita la aprobación de la clienta |
| /pilates-embarazadas y /posparto | Estructura preparada, sin publicar | Hoy solo hay una frase. Mejor **una sola página**, «Embarazo y posparto», para no repartir fuerzas, salvo que la clienta tenga contenido distinto para cada etapa |
| /entrenamiento-personal | Estructura preparada, sin publicar | Solo hay una frase |
| /masajes-y-terapias | Estructura preparada, sin publicar | Una línea por servicio, sin duración ni profesional |

**Estructura tipo** de las páginas pendientes: H1 «[Servicio] en Zaragoza», «Qué es / para quién», «Cómo son las sesiones», «Quién las imparte», «Duración y formato», «Primera sesión», «Preguntas frecuentes» (solo reales), llamada a la acción por WhatsApp y teléfono, migas de pan, Service + BreadcrumbList en JSON-LD y entrada en el sitemap.

**Para publicar /pilates-mat:** quitar `<meta name="robots" content="noindex, follow">`, añadir `https://creixensastudio.com/pilates-mat` al `sitemap.xml` y enlazarla desde la portada (por ejemplo, en el bloque «Especialistas en Pilates & Control Corporal» y en el pie).

## 5. Información que hay que pedir a la clienta

1. ¿Aprueba el texto de /pilates-mat? ¿Cómo describiría cada modalidad (clásico, contemporáneo, funcional, con implementos) y qué implementos usa?
2. Número máximo de personas por clase de Pilates y duración de cada clase.
3. Formación y titulaciones de Osiris (y de quien imparta los masajes y la osteopatía).
4. Embarazo y posparto: ¿son clases en grupo o sesiones individuales? ¿Desde qué semana del embarazo y a partir de cuándo tras el parto? ¿Hace falta autorización médica? ¿Cómo se adaptan los ejercicios?
5. Entrenamiento personal: duración, dónde se hace, a quién va dirigido y cómo es la primera sesión.
6. Masajes y terapias: duración de cada sesión y quién la imparte.
7. ~~**Horario nuevo**~~ Recibido y publicado el 27/12/2026. Es el del trimestre de 2027: falta confirmar hasta qué fecha vale.
8. ¿Autoriza mencionar la zona o el barrio? Hoy no se publica.
9. ¿Se puede publicar algún precio o «desde X €»? Los competidores sí los muestran. Hoy no se publican, por decisión suya.
10. Fotos nuevas en alta resolución: sala, clases de mat, fachada y entrada (las fotos de la entrada ayudan a la gente a encontrar el sitio).

## 6. SEO local

**Nombre, dirección y teléfono (verificados en la web):** Creixensa Pilates & Fitness Studio · C/ Desiderio Escosura, 45, bajo izquierda, 50005 Zaragoza · 611 55 01 83. Hay que usar exactamente estos datos en todos los directorios. En la ficha de Google, el barrio y el horario están sin revisar: los tiene que revisar la clienta.

**Descripción para la ficha de Google (máx. 750 caracteres, sin URL ni precios):**
> Creixensa Pilates & Fitness Studio es un estudio de Pilates en Zaragoza, en la calle Desiderio Escosura, 45. Impartimos Pilates Mat (suelo) en todas sus modalidades —clásico, contemporáneo, funcional y con implementos— y Pilates con TRX, siempre en grupos reducidos y con atención personalizada. También ofrecemos fitness y actividades dirigidas (Body Tono, Body Studio, Aérofit, Stretching, Ritmos latinos…), entrenamientos personales individuales o en pareja, programas para el embarazo y el posparto, quiromasaje, osteopatía deportiva, shiatsu y kobido. Tu primera clase de Pilates es gratuita y sirve de valoración inicial para adaptar los ejercicios a ti. Reserva por WhatsApp o llamando al 611 55 01 83.

**Categorías propuestas:** principal «Estudio de pilates». Secundarias: «Gimnasio», «Entrenador personal», «Masajista», «Osteópata» (solo si la osteopatía la ejerce un profesional habilitado).
**Servicios para la ficha:** Pilates Mat, Pilates con TRX, clase de prueba gratuita, fitness y actividades dirigidas, entrenamiento personal, embarazo y posparto, quiromasaje, osteopatía deportiva, shiatsu y kobido.
**Atributos:** reserva por WhatsApp, enlace a la web `https://creixensastudio.com/` y horario igual al de la web.

**Cómo conseguir reseñas auténticas:**
1. Crear el enlace corto de reseña desde la ficha («Pedir reseñas») y guardarlo como mensaje rápido de WhatsApp Business.
2. Pedirla en un momento natural: tras el primer mes, al renovar o después de una sesión de masaje. Una petición por persona, sin incentivos (Google prohíbe ofrecer algo a cambio).
3. Responder a todas las reseñas en 48 h, mencionando el servicio con naturalidad.
4. Objetivo realista: de 4 a 6 reseñas nuevas al mes.

**Directorios y perfiles (gratuitos):**

| Sitio | Enlace | Estado |
|---|---|---|
| StudioMaps | https://studiomaps.app/es/para-estudios | Verificado: Creixensa no aparece y el alta es gratuita |
| Bing Places | https://www.bingplaces.com | Importa los datos desde la ficha de Google |
| Apple Business Connect | https://businessconnect.apple.com | Para Apple Maps y Siri |
| Páginas Amarillas | https://www.paginasamarillas.es | Alta gratuita básica |
| QDQ | https://www.qdq.com | Alta gratuita básica |
| Cylex | https://www.cylex.es | Alta gratuita |
| Yelp | https://biz.yelp.es | Alta gratuita |
| Instagram | @creixensapilates | Poner `https://creixensastudio.com/` en la biografía, en lugar de Linktree o junto a él |

## 7. Autoridad y enlaces

Sin compra de enlaces ni intercambios artificiales. Las oportunidades reales:
- **Ayuntamiento de Zaragoza:** su agenda (zaragoza.es/sede/servicio/actividades) publica actividades deportivas de entidades y gimnasios, por ejemplo una clase abierta de Pilates de un gimnasio. Se puede proponer una clase abierta gratuita para que aparezca en la agenda.
- **Medios locales** (Heraldo de Aragón, El Periódico de Aragón, Aragón Digital): enviar una nota breve con algo noticiable, como una clase solidaria, un taller de Pilates para el posparto o una colaboración con un centro de matronas o de fisioterapia de suelo pélvico.
- **Negocios colaboradores cercanos:** fisioterapeutas, matronas y centros de suelo pélvico, tiendas de deporte o de maternidad. Se ofrece una charla o una clase para sus clientes y se pide que enlacen la web desde su página de colaboradores.
- **Plataformas de reservas** (Urban Sports Club, ClassPass, Wellhub): dan visibilidad y un enlace, pero cobran comisión. Es una decisión comercial de la clienta.

## 8. Contenidos: calendario de 3 meses (2 artículos al mes)

¿Blog? **Sí, uno ligero:** una página HTML por artículo con la misma plantilla que /pilates-mat, sin dependencias, enlazada desde el pie y desde la página de servicio relacionada. Solo merece la pena si se puede publicar con constancia y con revisión de la clienta.

| Mes | Título SEO | Palabra clave | Intención | Enlaces internos | CTA |
|---|---|---|---|---|---|
| 1 | Pilates Mat: qué es, cómo es una clase y para quién es | pilates mat | Informativa | /pilates-mat, /#horario | Primera clase gratis |
| 1 | Tu primera clase de Pilates en Zaragoza: qué esperar | pilates para principiantes zaragoza | Comercial | /pilates-mat, /#empezar | Reservar por WhatsApp |
| 2 | Pilates durante el embarazo: qué tener en cuenta antes de empezar | pilates embarazo | Informativa | Embarazo y posparto | Consultar por WhatsApp |
| 2 | Volver a moverte tras el parto: Pilates en el posparto | pilates posparto | Informativa | Embarazo y posparto | Consultar por WhatsApp |
| 3 | ¿Cuántas veces a la semana hacer Pilates? | cuántas veces a la semana pilates | Informativa | /#horario, /pilates-mat | Ver horario |
| 3 | Pilates Mat o Reformer: diferencias y cómo elegir | pilates mat o reformer | Informativa / comparativa | /pilates-mat | Probar Pilates Mat gratis |

Los artículos del mes 2 necesitan la revisión de una profesional (matrona o fisioterapeuta) o de la clienta, y no deben dar pautas médicas. Los borradores del mes 1 están en `docs/seo/borradores-articulos.md`.

## 9. Medición de conversiones (PostHog)

PostHog **no estaba instalado**. Ya está preparado `assets/js/analytics.js`, **apagado**: no carga nada mientras `data-posthog-key` esté vacío.

**Para activarlo:**
1. Crear un proyecto en PostHog, región UE (eu.posthog.com) y copiar la clave pública (`phc_…`).
2. En el proyecto: Settings › «Discard client IP data» activado y grabación de sesiones desactivada.
3. Pegar la clave en `data-posthog-key` en `index.html` y `pilates-mat.html`.
4. Actualizar la política de privacidad y de cookies (`legal.html`), que hoy dice que no hay analítica. El script funciona sin cookies ni almacenamiento en el dispositivo (`persistence: 'memory'`), pero hay que informar del tratamiento y de PostHog como encargado.

**Eventos (sin datos personales: nunca se envían el nombre ni el mensaje del formulario):**

| Evento | Cuándo | Propiedades |
|---|---|---|
| `$pageview` | Al cargar cada página | — |
| `contacto_whatsapp` | Clic en cualquier enlace de WhatsApp | `seccion`, `servicio`, `primera_clase` |
| `contacto_telefono` | Clic en un enlace de teléfono | `seccion` |
| `contacto_email` | Clic en un enlace de correo | `seccion` |
| `como_llegar` | Clic en «Cómo llegar» (Google Maps) | `seccion` |
| `ver_opiniones_google` | Clic en la valoración de Google | `seccion` |
| `cta_interno` | Clic en botones internos (horario, Studio, empezar) | `seccion`, `destino`, `primera_clase` |
| `formulario_whatsapp_preparado` | Formulario válido y WhatsApp abierto | `primera_clase`, `ventana_abierta` |

**Embudo:** visita → interacción con un CTA (`cta_interno`) → contacto (`contacto_whatsapp`, `contacto_telefono` o `formulario_whatsapp_preparado`) → clase de prueba (dato manual de la clienta: cuántos de esos contactos reservaron) → alta.
**Panel comercial propuesto:** visitas por semana, contactos por canal, tasa de contacto (contactos ÷ visitas), contactos por servicio, peticiones de primera clase y contactos por sección. Hay que cruzarlo cada mes con las altas reales que anote la clienta.

## 10. Plan 30 / 60 / 90 días

**Días 1–30**
- Search Console: indexación solicitada y sitemap enviado (hecho). Revisar cada semana «Páginas» y «Rendimiento», solo la versión sin www.
- Ficha de Google: descripción, categorías, servicios, horario nuevo, fotos y enlace a la web. Empezar la rutina de reseñas.
- Darse de alta en StudioMaps, Bing Places y Apple Business Connect. Poner el enlace en la bio de Instagram.
- Conseguir de la clienta la aprobación de /pilates-mat y las respuestas del §5. Publicar /pilates-mat.
- Activar PostHog, si la clienta da la clave y aprueba el texto legal.

**Días 31–60**
- Publicar la página «Embarazo y posparto» con el contenido de la clienta.
- Publicar los 2 primeros artículos.
- Altas en directorios generales (Páginas Amarillas, QDQ, Cylex, Yelp) con datos idénticos.
- Proponer una clase abierta para la agenda municipal o una colaboración con un centro de fisioterapia o de matronas.

**Días 61–90**
- Publicar las páginas de entrenamiento personal y de masajes y terapias, si hay contenido.
- Publicar los artículos de los meses 2 y 3.
- Revisar en Search Console las consultas con muchas impresiones y CTR bajo, y ajustar títulos.
- Revisar las métricas web principales con datos reales y el embudo de PostHog.

## 11. Tareas para la próxima optimización (10/01/2027)

1. **Evolución del posicionamiento:** comparar Search Console (solo la propiedad del dominio, URL sin www) con los datos de referencia del 10/12/2026. Comprobar que la versión `www` ha desaparecido y que «pilates zaragoza» ha vuelto a estar entre los 5 primeros. Revisar «Páginas» (indexación) y «Métricas web principales» (datos reales, si ya los hay).
2. **PostHog:** crear el proyecto en la región UE, desactivar la IP y la grabación de sesiones, pegar la clave en `index.html` y `pilates-mat.html`, actualizar `legal.html` (privacidad y cookies), publicar y comprobar que llegan los eventos. Montar el embudo y el panel del §9.
3. **Google Business Profile:** aplicar la descripción, las categorías y los servicios del §6, el horario nuevo, fotos, el enlace a `https://creixensastudio.com/` y la rutina de reseñas.
4. **Páginas por servicio:** con las respuestas de la clienta (§5), aprobar y publicar `/pilates-mat` (quitar noindex, añadirla al sitemap y enlazarla desde la portada) y preparar «Embarazo y posparto».
5. **Artículos SEO:** revisar con la clienta los borradores del mes 1 y decidir si se monta el blog ligero.
6. **Directorios:** StudioMaps, Bing Places, Apple Business Connect, Páginas Amarillas, QDQ, Cylex y Yelp, con nombre, dirección y teléfono idénticos. Enlace a la web en la bio de Instagram.
7. **Horario:** hecho el 27/12/2026 (trimestre de 2027). Pedir a la clienta el del trimestre siguiente cuando toque.
