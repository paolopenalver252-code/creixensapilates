# Creixensa Pilates & Fitness Studio · demo de rediseño

Propuesta **no oficial** de web para Creixensa (C/ Desiderio Escosura, 45, 50005 Zaragoza). Es un sitio estático (HTML, CSS y JS) sin dependencias ni proceso de build. Está publicada en https://creixensastudio.com/ sin www: las direcciones `www` y `vercel.app` redirigen ahí, y `legal.html` lleva `noindex`.

## Ejecutar

```bash
npm start          # http://localhost:4321
npm run check      # comprobaciones estáticas (anclas, recursos, alt, labels, JSON-LD, NAP) + sintaxis JS
```

Requiere Node 18 o superior. No hay que instalar nada.

## Estructura

- `index.html`: página principal (inicio, Studio, clases, horario, cómo empezar, opiniones, contacto).
- `pilates-mat.html`: página de Pilates Mat, servida en `/pilates-mat`. **Borrador** con `noindex`, fuera del sitemap y sin enlaces desde la portada hasta que la clienta la apruebe.
- `assets/js/analytics.js`: medición de conversiones con PostHog, apagada mientras `data-posthog-key` esté vacío.
- `docs/seo/`: plan SEO y borradores de artículos (no se publican: `docs` está en `.vercelignore`).
- `legal.html`: aviso legal, política de privacidad y política de cookies con los datos del titular (noindex para no exponer el NIF en buscadores).
- `assets/css/styles.css`, `assets/js/main.js`: estilos e interacciones (menú, filtro del horario, mapa bajo demanda, formulario hacia WhatsApp, barra de contacto en móvil).
- `assets/fonts/`: Cormorant Garamond y Figtree (Google Fonts, licencia OFL), servidas desde el propio sitio.
- `scripts/serve.mjs`, `scripts/check.mjs`: servidor local y comprobaciones.

## Fuentes de los datos (consultadas el 15/10/2026)

| Dato | Fuente |
|---|---|
| Horario de clases del trimestre de 2027 | Imagen facilitada por la clienta, recibida el 27/12/2026 |
| Clase de prueba de Pilates gratuita, reserva por WhatsApp o DM | Publicación de Instagram del 22/09/2026 |
| Quiromasaje | Publicación de Instagram del 10/09/2026 |
| Entrenamientos personales, osteopatía deportiva | Biografía de Instagram |
| WhatsApp 611 55 01 83 | Linktree oficial `linktr.ee/creixensa`, enlazado desde Instagram |
| Dirección, teléfono, 4,9 ★ con 67 opiniones | Ficha de Google Maps |
| Extractos de opiniones | Google Maps (y el widget de Google de la web archivada) |

## Confirmado por la clienta (29/10/2026)

- La clase de prueba gratuita de Pilates sigue vigente y es la valoración inicial.
- El horario se publica sin fechas (decisión de la clienta). El actual es el del trimestre de 2027, publicado el 27/12/2026: hay que cambiarlo cuando la clienta envíe el siguiente.
- No se publican referencias al barrio (decisión de la clienta).
- No se publican precios en la web (decisión de la clienta).
- Servicios añadidos a petición de la clienta: shiatsu y kobido.

## Pendiente de validar con el negocio

- Foto de quiromasaje (`quiromasaje-espalda-creixensa-zaragoza.jpg`): parece de banco de imágenes; la clienta debe confirmar su procedencia y que tiene derecho a usarla.
- Foto del hero (`sala-pilates-clara-creixensa-zaragoza.jpg`): parece retocada o generada con IA; la clienta debe confirmar que representa bien la sala.
- Logotipo oficial en vectorial (SVG/PDF). Ahora se usa el logo real recortado de una imagen JPG de 1050 px facilitada por el cliente (`assets/img/logo-*.png`), que se ve algo suave en pantallas de alta densidad.
- Fotografías originales en alta resolución y autorización para usarlas. Las actuales son de su Instagram, a 640 px.
- Cómo continuar después de la clase de prueba gratuita (bonos, precios de las clases).
- Duración y formato de las demás clases de fitness (Body Tono, Body Studio, Gluteband, Coreband, HIIT, Stretching y Ritmos latinos). La descripción de Aérofit la ha facilitado la clienta.
- Alcance y duración de las sesiones de quiromasaje, osteopatía deportiva, shiatsu y kobido, y quién las imparte.
- La ficha de Google Maps sigue mostrando el barrio y un horario propio: debe revisarla la clienta.
