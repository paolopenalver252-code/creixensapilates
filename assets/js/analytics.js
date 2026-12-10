/* Medición de conversiones con PostHog, preparada pero APAGADA.
 *
 * No carga nada ni envía ningún dato mientras el atributo data-posthog-key de la etiqueta
 * <script> esté vacío. Para activarla: pegar la clave pública del proyecto (phc_…) en
 * data-posthog-key, actualizar la política de privacidad (legal.html) y publicar.
 *
 * Privacidad: sin cookies ni almacenamiento en el dispositivo (persistence: 'memory'),
 * sin grabación de sesiones, sin autocaptura y sin enviar nunca lo que la persona escribe
 * en el formulario (nombre, mensaje). Solo se registran clics anónimos en los contactos.
 */
(function () {
  'use strict';

  var tag = document.currentScript;
  var key = tag && tag.getAttribute('data-posthog-key');
  if (!key) return;
  var host = (tag.getAttribute('data-posthog-host') || 'https://eu.i.posthog.com').replace(/\/$/, '');

  var queue = [];
  var ready = false;

  function track(event, props) {
    props = props || {};
    props.pagina = location.pathname;
    if (ready && window.posthog) window.posthog.capture(event, props);
    else queue.push([event, props]);
  }

  // Stub mínimo del snippet oficial: array.js lee window.posthog._i al cargarse y se inicializa solo.
  var stub = window.posthog = [];
  stub._i = [];
  stub.__SV = 1;
  stub.init = function (k, c, n) { stub._i.push([k, c, n]); };
  stub.init(key, {
    api_host: host,
    persistence: 'memory',
    autocapture: false,
    capture_pageview: true,
    capture_pageleave: false,
    disable_session_recording: true,
    disable_surveys: true
  });

  var s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
  s.onload = function () {
    if (!window.posthog || typeof window.posthog.capture !== 'function') return;
    ready = true;
    queue.splice(0).forEach(function (e) { window.posthog.capture(e[0], e[1]); });
  };
  document.head.appendChild(s);

  // Sección de la página donde está el enlace (hero, clases, contacto, barra móvil…)
  function where(el) {
    if (el.closest('[data-mobile-cta]')) return 'barra_movil';
    if (el.closest('.site-header')) return 'cabecera';
    if (el.closest('.site-footer')) return 'pie';
    var section = el.closest('section[id], article[id], [aria-labelledby]');
    return section ? (section.id || section.getAttribute('aria-labelledby')) : 'otra';
  }

  // Servicio por el que pregunta un enlace de WhatsApp, deducido del mensaje predefinido
  function service(href) {
    var text = '';
    try { text = decodeURIComponent((href.split('text=')[1] || '')).toLowerCase(); } catch (e) {}
    if (/probar una clase|prueba/.test(text)) return 'primera_clase';
    if (/pilates/.test(text)) return 'pilates';
    if (/masaje|terapia/.test(text)) return 'masajes_terapias';
    if (/entrenamientos? personal/.test(text)) return 'entrenamiento_personal';
    if (/embarazo|posparto/.test(text)) return 'embarazo_posparto';
    return text ? 'general' : 'sin_mensaje';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    var seccion = where(a);

    if (/^https:\/\/wa\.me\//.test(href)) {
      var servicio = service(href);
      track('contacto_whatsapp', { seccion: seccion, servicio: servicio, primera_clase: servicio === 'primera_clase' });
    } else if (/^tel:/.test(href)) {
      track('contacto_telefono', { seccion: seccion });
    } else if (/^mailto:/.test(href)) {
      track('contacto_email', { seccion: seccion });
    } else if (/google\.[^/]+\/maps\/dir/.test(href)) {
      track('como_llegar', { seccion: seccion });
    } else if (/google\.[^/]+\/maps\/search/.test(href)) {
      track('ver_opiniones_google', { seccion: seccion });
    } else if (a.classList.contains('btn') || a.classList.contains('link-arrow') || href === '#empezar') {
      track('cta_interno', { seccion: seccion, destino: href, primera_clase: href === '#empezar' });
    }
  }, true);

  // Lo lanza main.js cuando el formulario se valida y abre WhatsApp con el mensaje
  document.addEventListener('creixensa:formulario-whatsapp', function (e) {
    var d = e.detail || {};
    track('formulario_whatsapp_preparado', {
      primera_clase: !!d.primeraClase,
      ventana_abierta: !!d.ventanaAbierta
    });
  });
})();
