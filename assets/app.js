/* ==========================================================
   ROSSE CAB'S — funciones de la página
   (No necesitas tocar este archivo. Tus datos están en config.js)
   ========================================================== */
(function () {
  'use strict';

  var C = window.ROSSE || {};
  var numero = String(C.whatsapp || '593963923399').replace(/\D/g, '');
  var reduceMov = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function wa(mensaje) {
    return 'https://wa.me/' + numero + (mensaje ? '?text=' + encodeURIComponent(mensaje) : '');
  }

  /* ---------- Enlaces de WhatsApp, redes y otros ---------- */
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = wa(a.getAttribute('data-wa') || "Hola ROSSE CAB'S, quiero información sobre sus rosas.");
    a.target = '_blank';
    a.rel = 'noopener';
  });

  var redes = C.redes || {};
  document.querySelectorAll('[data-red]').forEach(function (a) {
    var url = redes[a.getAttribute('data-red')];
    if (url) {
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      var li = a.closest('li');
      (li || a).hidden = true;
    }
  });

  document.querySelectorAll('[data-link]').forEach(function (a) {
    var url = C[a.getAttribute('data-link')];
    if (url) a.href = url;
  });

  if (C.whatsappVisible) {
    document.querySelectorAll('[data-numero]').forEach(function (el) { el.textContent = C.whatsappVisible; });
  }

  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();

  /* ---------- Menú ---------- */
  var boton = document.querySelector('.nav__boton');
  var menu = document.getElementById('menu');
  function cerrarMenu() {
    boton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-abierto');
  }
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abrir = boton.getAttribute('aria-expanded') !== 'true';
      boton.setAttribute('aria-expanded', String(abrir));
      document.body.classList.toggle('menu-abierto', abrir);
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) cerrarMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarMenu(); });
  }

  var barra = document.getElementById('barra');
  var cineSec = document.querySelector('.cine');
  function alBajar() {
    var limite = cineSec ? cineSec.offsetTop + cineSec.offsetHeight - 90 : 40;
    barra.classList.toggle('barra--fija', window.scrollY > limite);
  }
  window.addEventListener('scroll', alBajar, { passive: true });
  alBajar();

  /* ---------- Mapa ---------- */
  var mapa = document.querySelector('[data-mapa]');
  if (mapa && C.mapa) {
    mapa.src = 'https://maps.google.com/maps?q=' + C.mapa.lat + ',' + C.mapa.lng + '&z=15&output=embed';
  }

  /* ---------- Video de la finca (si existe videos/finca.mp4) ---------- */
  document.querySelectorAll('img[data-video]').forEach(function (img) {
    var v = document.createElement('video');
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.preload = 'metadata';
    v.poster = img.currentSrc || img.src;
    v.setAttribute('aria-label', img.alt);
    if (reduceMov) { v.controls = true; } else { v.autoplay = true; }
    v.addEventListener('loadeddata', function () {
      img.replaceWith(v);
      if (!reduceMov) v.play().catch(function () {});
    }, { once: true });
    v.src = img.getAttribute('data-video');
  });


  /* ---------- Presentación cinematográfica ---------- */
  (function () {
    var cine = document.querySelector('.cine');
    if (!cine) return;

    // Foto del Cayambe (config.js). Si no carga, se queda el paisaje dibujado.
    var paisaje = cine.querySelector('.paisaje');
    var foto = cine.querySelector('[data-foto-inicio]');
    var urlFoto = String(C.fotoInicio || '').trim();
    var credito = document.querySelector('[data-credito-foto]');
    if (credito && !/unsplash\.com/.test(urlFoto)) credito.hidden = true;
    if (foto && urlFoto) {
      if (/images\.unsplash\.com/.test(urlFoto)) {
        var base = urlFoto.split('?')[0] + '?auto=format&fit=crop&q=80&w=';
        foto.srcset = base + '1000 1000w, ' + base + '1600 1600w, ' + base + '2400 2400w';
        foto.sizes = '100vw';
        foto.src = base + '1600';
      } else {
        foto.src = urlFoto;
      }
      foto.addEventListener('load', function () { paisaje.classList.add('con-foto'); });
      foto.addEventListener('error', function () { foto.remove(); });
    } else if (foto) {
      foto.remove();
    }

    // Letras de las palabras grandes
    cine.querySelectorAll('.palabra .letras').forEach(function (el) {
      var texto = el.textContent;
      el.textContent = '';
      var sr = document.createElement('span');
      sr.className = 'sr';
      sr.textContent = texto;
      var vis = document.createElement('span');
      vis.setAttribute('aria-hidden', 'true');
      Array.prototype.forEach.call(texto, function (ch, i) {
        var l = document.createElement('span');
        l.className = 'l';
        l.style.setProperty('--i', i);
        l.textContent = ch === ' ' ? ' ' : ch;
        vis.appendChild(l);
      });
      el.appendChild(sr);
      el.appendChild(vis);
    });

    var textos = Array.prototype.slice.call(cine.querySelectorAll('.texto'));
    var N = textos.length;
    function porIndice(sel) {
      var m = [];
      cine.querySelectorAll(sel).forEach(function (el) { m[+el.getAttribute('data-i')] = el; });
      return m;
    }
    var fondos = porIndice('.fondo');
    var medias = porIndice('.ventana__media');
    var ventana = cine.querySelector('.cine__ventana');
    var guia = cine.querySelectorAll('.cine__guia li');
    var barraProg = cine.querySelector('.cine__progreso span');
    var pista = cine.querySelector('.cine__pista');
    var capas = cine.querySelectorAll('.paisaje__capa');
    var estrellas = cine.querySelector('.paisaje__estrellas');
    var albaScroll = cine.querySelector('.paisaje__alba--scroll');

    // En celular, el dibujo se centra en el Cayambe
    var svgPaisaje = cine.querySelector('.paisaje__svg');
    function encuadre() {
      if (!svgPaisaje) return;
      var vertical = window.innerWidth / window.innerHeight < 0.9;
      svgPaisaje.setAttribute('viewBox', vertical ? '620 0 800 900' : '0 0 1600 900');
    }
    encuadre();
    window.addEventListener('resize', encuadre);

    cine.style.setProperty('--escenas', N);
    cine.classList.add('cine--vivo');

    function limitar(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function peso(f) {
      var a = Math.abs(f);
      if (a <= 0.3) return 1;
      if (a >= 0.7) return 0;
      return 1 - (a - 0.3) / 0.4;
    }
    function cargarVideo(m) {
      var v = m && m.querySelector('video[data-src]');
      if (v) { v.src = v.getAttribute('data-src'); v.removeAttribute('data-src'); v.load(); }
    }

    var actual = -1;
    var pendiente = false;

    function pintar() {
      pendiente = false;
      var r = cine.getBoundingClientRect();
      var recorrido = r.height - window.innerHeight;
      var prog = recorrido > 0 ? limitar(-r.top / recorrido, 0, 1) : 0;
      var p = prog * (N - 1);

      for (var i = 0; i < N; i++) {
        var f = p - i;
        var w = peso(f);
        var avance = limitar((f + 0.7) / 1.4, 0, 1);
        if (fondos[i]) {
          fondos[i].style.opacity = w;
        }
        if (medias[i]) {
          medias[i].style.opacity = w;
          var el = medias[i].firstElementChild;
          if (el && !reduceMov) el.style.transform = 'scale(' + (1.1 - 0.08 * avance).toFixed(4) + ')';
          if (Math.abs(f) < 1.6) cargarVideo(medias[i]);
        }
        textos[i].style.opacity = w;
        textos[i].classList.toggle('activa', w > 0.5);
      }
      if (ventana) ventana.style.opacity = 1 - peso(p);

      // Paisaje: el sol sube, las capas se mueven y la cámara avanza
      var t0 = limitar(p, 0, 1);
      if (!reduceMov) {
        capas.forEach(function (g) {
          var k = parseFloat(g.getAttribute('data-k')) || 0;
          g.style.transform = 'translateY(' + (t0 * k * 140).toFixed(1) + 'px)';
        });
        if (paisaje) paisaje.style.transform = 'scale(' + (1 + 0.12 * t0).toFixed(4) + ')';
      }
      if (estrellas) estrellas.style.opacity = Math.max(0, 1 - t0 * 1.6);
      if (albaScroll) albaScroll.style.opacity = (t0 * 0.6).toFixed(3);

      if (barraProg) barraProg.style.transform = 'scaleX(' + prog.toFixed(4) + ')';
      if (pista) pista.classList.toggle('oculta', prog > 0.02);

      var ahora = Math.round(p);
      if (ahora !== actual) {
        actual = ahora;
        guia.forEach(function (li, k) { li.classList.toggle('activo', k === ahora); });
        medias.forEach(function (m, k) {
          var v = m && m.querySelector('video');
          if (!v) return;
          if (k === ahora && !reduceMov) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
          else v.pause();
        });
      }
    }

    function pedir() { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } }
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    pintar();
  })();

  /* ---------- Carrusel de variedades ---------- */
  (function () {
    var car = document.getElementById('carrusel');
    if (!car) return;
    var botones = document.querySelectorAll('.carrusel__boton');
    function paso() {
      var t = car.querySelector('.tarjeta');
      return t ? t.getBoundingClientRect().width + 24 : 300;
    }
    function estado() {
      var max = car.scrollWidth - car.clientWidth - 4;
      botones.forEach(function (b) {
        var dir = +b.getAttribute('data-dir');
        b.disabled = dir < 0 ? car.scrollLeft <= 4 : car.scrollLeft >= max;
      });
    }
    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        car.scrollBy({ left: paso() * +b.getAttribute('data-dir'), behavior: reduceMov ? 'auto' : 'smooth' });
      });
    });
    car.addEventListener('scroll', estado, { passive: true });
    window.addEventListener('resize', estado);
    estado();
  })();

  /* ---------- Galería automática ---------- */
  var EXT_IMG = /\.(jpe?g|png|webp|gif|avif)$/i;
  var EXT_VID = /\.(mp4|webm|mov|m4v)$/i;
  var titulos = C.galeria || {};
  var grid = document.getElementById('galeria-grid');
  var items = [];

  function tituloDe(nombre) {
    if (titulos[nombre]) return titulos[nombre];
    var t = nombre.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ').trim();
    return t ? t.charAt(0).toUpperCase() + t.slice(1) : "ROSSE CAB'S";
  }

  // Averigua el usuario y repositorio de GitHub a partir del link de la página
  function repo() {
    var g = C.github || {};
    if (g.usuario && g.repo) return g;
    var host = location.hostname;
    if (/\.github\.io$/i.test(host)) {
      var usuario = host.split('.')[0];
      var primero = location.pathname.split('/').filter(Boolean)[0];
      var nombre = primero && primero.indexOf('.') === -1 ? primero : host;
      return { usuario: usuario, repo: nombre };
    }
    return null;
  }

  function listaDeRespaldo() {
    return Object.keys(titulos).map(function (n) { return { nombre: n }; });
  }

  function listar() {
    var r = repo();
    if (!r || !window.fetch) return Promise.resolve(listaDeRespaldo());
    var clave = 'rc-galeria-' + r.usuario + '/' + r.repo;
    try {
      var guardado = JSON.parse(sessionStorage.getItem(clave) || 'null');
      if (guardado && Date.now() - guardado.t < 10 * 60 * 1000) return Promise.resolve(guardado.lista);
    } catch (e) {}
    return fetch('https://api.github.com/repos/' + r.usuario + '/' + r.repo + '/contents/galeria', {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); })
      .then(function (datos) {
        var lista = (Array.isArray(datos) ? datos : [])
          .filter(function (f) { return f.type === 'file' && (EXT_IMG.test(f.name) || EXT_VID.test(f.name)); })
          .map(function (f) { return { nombre: f.name, respaldo: f.download_url }; });
        if (!lista.length) return listaDeRespaldo();
        try { sessionStorage.setItem(clave, JSON.stringify({ t: Date.now(), lista: lista })); } catch (e) {}
        return lista;
      })
      .catch(function () { return listaDeRespaldo(); });
  }

  function conRespaldo(el, item, alFallar) {
    el.addEventListener('error', function () {
      if (item.respaldo && !el.dataset.respaldo) {
        el.dataset.respaldo = '1';
        el.src = item.respaldo;
      } else if (alFallar) {
        alFallar();
      }
    });
  }

  function pintarGaleria(lista) {
    lista.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es', { numeric: true }); });
    items = lista.map(function (f) {
      return {
        src: 'galeria/' + encodeURIComponent(f.nombre),
        respaldo: f.respaldo,
        video: EXT_VID.test(f.nombre),
        titulo: tituloDe(f.nombre)
      };
    });
    grid.innerHTML = '';
    if (!items.length) {
      grid.innerHTML = '<p class="galeria__aviso">Muy pronto subiremos fotos de la cosecha.</p>';
      return;
    }
    items.forEach(function (it, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'galeria__item' + (it.video ? ' galeria__item--video' : '');
      b.setAttribute('aria-label', (it.video ? 'Ver video: ' : 'Ver foto: ') + it.titulo);
      var media;
      if (it.video) {
        media = document.createElement('video');
        media.muted = true;
        media.playsInline = true;
        media.setAttribute('playsinline', '');
        media.preload = 'metadata';
        media.src = it.src + '#t=0.5';
      } else {
        media = document.createElement('img');
        media.loading = 'lazy';
        media.decoding = 'async';
        media.alt = it.titulo;
        media.src = it.src;
      }
      conRespaldo(media, it, function () { it.roto = true; b.remove(); });
      var cap = document.createElement('span');
      cap.className = 'galeria__titulo';
      cap.textContent = it.titulo;
      b.appendChild(media);
      b.appendChild(cap);
      b.addEventListener('click', function () { abrirVisor(i); });
      grid.appendChild(b);
    });
  }

  if (grid) listar().then(pintarGaleria);

  /* ---------- Visor de fotos ---------- */
  var visor = document.getElementById('visor');
  var vMedia = visor && visor.querySelector('.visor__media');
  var actual = 0;

  function mostrar(i, paso) {
    var n = items.length;
    if (!n || items.every(function (x) { return x.roto; })) return;
    paso = paso || 1;
    actual = ((i % n) + n) % n;
    while (items[actual].roto) { actual = ((actual + paso) % n + n) % n; }
    var it = items[actual];
    vMedia.innerHTML = '';
    var m;
    if (it.video) {
      m = document.createElement('video');
      m.controls = true;
      m.autoplay = true;
      m.playsInline = true;
      m.setAttribute('playsinline', '');
    } else {
      m = document.createElement('img');
      m.alt = it.titulo;
    }
    conRespaldo(m, it);
    m.src = it.src;
    var cap = document.createElement('figcaption');
    cap.textContent = it.titulo;
    vMedia.appendChild(m);
    vMedia.appendChild(cap);
  }

  function abrirVisor(i) {
    mostrar(i);
    if (typeof visor.showModal === 'function') visor.showModal();
    else visor.setAttribute('open', '');
  }
  function cerrarVisor() {
    if (typeof visor.close === 'function') visor.close();
    else visor.removeAttribute('open');
    vMedia.innerHTML = '';
  }

  if (visor) {
    visor.querySelector('.visor__cerrar').addEventListener('click', cerrarVisor);
    visor.querySelector('.visor__flecha--ant').addEventListener('click', function () { mostrar(actual - 1, -1); });
    visor.querySelector('.visor__flecha--sig').addEventListener('click', function () { mostrar(actual + 1); });
    visor.addEventListener('click', function (e) { if (e.target === visor) cerrarVisor(); });
    visor.addEventListener('close', function () { vMedia.innerHTML = ''; });
    document.addEventListener('keydown', function (e) {
      if (!visor.open) return;
      if (e.key === 'ArrowRight') mostrar(actual + 1);
      if (e.key === 'ArrowLeft') mostrar(actual - 1, -1);
    });
    var x0 = null;
    visor.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    visor.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      x0 = null;
    });
  }

  /* ---------- Formulario: pedido a WhatsApp ---------- */
  var form = document.getElementById('form-pedido');
  if (form) {
    var error = document.getElementById('form-error');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var nombre = String(d.get('nombre') || '').trim();
      var ciudad = String(d.get('ciudad') || '').trim();
      form.nombre.setAttribute('aria-invalid', String(!nombre));
      form.ciudad.setAttribute('aria-invalid', String(!ciudad));
      if (!nombre || !ciudad) {
        error.textContent = 'Escribe tu nombre y tu ciudad para poder enviarte la cotización.';
        error.hidden = false;
        (nombre ? form.ciudad : form.nombre).focus();
        return;
      }
      error.hidden = true;

      var fecha = String(d.get('fecha') || '');
      if (fecha) { var p = fecha.split('-'); fecha = p[2] + '/' + p[1] + '/' + p[0]; }
      var variedades = d.getAll('variedad');

      var lineas = [
        "Hola ROSSE CAB'S 🌹 Quiero hacer un pedido:",
        '',
        '• Nombre: ' + nombre,
        '• Ciudad y país: ' + ciudad
      ];
      function agregar(etiqueta, valor) { if (valor) lineas.push('• ' + etiqueta + ': ' + valor); }
      agregar('Compro como', d.get('cliente'));
      agregar('Me interesa', d.get('producto'));
      agregar('Variedades', variedades.join(', '));
      agregar('Cantidad', d.get('cantidad') ? d.get('cantidad') + ' bonches' : '');
      agregar('Para la fecha', fecha);
      agregar('Entrega', d.get('envio'));
      agregar('Pago', d.get('pago'));
      agregar('Detalles', String(d.get('mensaje') || '').trim());

      var url = wa(lineas.join('\n'));
      var ventana = window.open(url, '_blank');
      if (ventana) { try { ventana.opener = null; } catch (err) {} }
      else { window.location.href = url; }
    });
  }
})();
