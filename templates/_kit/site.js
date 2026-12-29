/* Shared behavior for Demir Sites templates. Each feature only runs if its markup is on the page. */
(function () {
  var S = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var es = function () { return document.documentElement.lang === 'es'; };

  // mobile menu
  var nav = $('.nav'), burger = $('.burger');
  if (burger) burger.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o));
  });
  $$('.nav ul a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); }); });
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // reveal on scroll
  var rv = $$('.rv');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) rv.forEach(function (e) { e.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (es_) { es_.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    rv.forEach(function (e) { io.observe(e); });
  }

  // business hours and the open-now badge, in the business's own time zone
  var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  function local() {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: S.tz || 'America/Los_Angeles', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var g = function (t) { return (p.filter(function (x) { return x.type === t; })[0] || {}).value; };
    return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')), m: (+g('hour') % 24) * 60 + +g('minute') };
  }
  var clock = function (m) { var h = Math.floor(m / 60) % 24, mm = m % 60; return ((h % 12) || 12) + (mm ? ':' + String(mm).padStart(2, '0') : '') + (h < 12 ? ' AM' : ' PM'); };
  function hoursRender() {
    if (!S.hours) return;
    var n = local(), today = S.hours[n.d], isOpen = today && n.m >= today[0] && n.m < today[1], msg;
    if (isOpen) msg = (es() ? 'Abierto ahora · cierra a las ' : 'Open now · closes ') + clock(today[1]);
    else {
      var nd = null;
      for (var i = 0; i < 8; i++) { var d = (n.d + i) % 7, h = S.hours[d]; if (h && (i > 0 || n.m < h[0])) { nd = { i: i, d: d, h: h }; break; } }
      msg = (es() ? 'Cerrado · abre ' : 'Closed · opens ') + (nd ? (nd.i === 0 ? '' : nd.i === 1 ? (es() ? 'mañana ' : 'tomorrow ') : (es() ? dias : days)[nd.d] + ' ') + clock(nd.h[0]) : '');
    }
    $$('[data-open-badge]').forEach(function (b) { b.textContent = msg; b.classList.toggle('is-open', !!isOpen); b.classList.toggle('is-closed', !isOpen); });
    $$('[data-hours]').forEach(function (tb) {
      tb.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
        var h = S.hours[d];
        return '<tr' + (d === n.d ? ' class="today"' : '') + '><td>' + (es() ? dias : days)[d] + '</td><td>' + (h ? clock(h[0]) + ' – ' + clock(h[1]) : (es() ? 'Cerrado' : 'Closed')) + '</td></tr>';
      }).join('');
    });
  }
  hoursRender(); setInterval(hoursRender, 60000);

  // English / Spanish switch: elements carry their Spanish text in data-es
  var lt = $$('[data-lang-toggle]');
  function setLang(l) {
    document.documentElement.lang = l;
    $$('[data-es]').forEach(function (el) {
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.innerHTML);
      el.innerHTML = l === 'es' ? el.getAttribute('data-es') : el.getAttribute('data-en');
    });
    lt.forEach(function (b) { b.textContent = l === 'es' ? 'EN' : 'ES'; b.setAttribute('aria-label', l === 'es' ? 'Switch to English' : 'Cambiar a español'); });
    try { localStorage.setItem('tpl-lang', l); } catch (e) {}
    hoursRender(); document.dispatchEvent(new Event('langchange'));
  }
  if (lt.length) {
    lt.forEach(function (b) { b.addEventListener('click', function () { setLang(es() ? 'en' : 'es'); }); });
    var saved = null; try { saved = localStorage.getItem('tpl-lang'); } catch (e) {}
    if (saved === 'es') setLang('es');
  }

  // demo confirmation instead of really sending anything
  var modal = document.createElement('div');
  modal.className = 'demo-modal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = '<div class="box"><div class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h3></h3><p></p><button type="button">OK</button></div>';
  document.body.appendChild(modal);
  var mb = modal.querySelector('button');
  function demo(title, text) {
    modal.querySelector('h3').textContent = title; modal.querySelector('p').textContent = text;
    modal.classList.add('show'); mb.focus();
  }
  mb.addEventListener('click', function () { modal.classList.remove('show'); });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.classList.remove('show'); });
  window.tplDemo = demo;
  $$('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      demo(es() ? '¡Recibido!' : f.getAttribute('data-title') || 'Request received',
        es() ? 'Esto es una plantilla de muestra. En tu sitio, este formulario te llega directo a tu correo o teléfono.' : 'This is a sample template. On your site, this form goes straight to your email or phone.');
      f.reset(); f.dispatchEvent(new Event('input'));
    });
  });

  // filter chips (menus, galleries)
  $$('[data-filter]').forEach(function (group) {
    var target = $(group.getAttribute('data-filter'));
    $$('button', group).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', group).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var f = b.getAttribute('data-f');
        $$('[data-cat]', target).forEach(function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-cat') === f); });
      });
    });
  });

  // search box that filters a price list
  $$('[data-search]').forEach(function (inp) {
    var rows = $$(inp.getAttribute('data-search')), empty = $(inp.getAttribute('data-empty'));
    inp.addEventListener('input', function () {
      var q = inp.value.trim().toLowerCase(), shown = 0;
      rows.forEach(function (r) { var ok = !q || r.textContent.toLowerCase().indexOf(q) > -1; r.hidden = !ok; if (ok) shown++; });
      $$('[data-group]').forEach(function (g) { g.hidden = !$$('[data-row]:not([hidden])', g).length; });
      if (empty) empty.hidden = shown > 0;
    });
  });

  // before / after sliders
  $$('.ba').forEach(function (ba) {
    var r = $('input', ba);
    r.addEventListener('input', function () { ba.style.setProperty('--pos', r.value + '%'); });
  });

  // pickup order tray (online ordering add-on demo)
  var tray = $('#tray');
  if (tray) {
    var cart = {}, list = $('.tray-list', tray), total = $('.tray-total', tray), count = $$('[data-cart-count]'), bar = $('.tray-bar');
    var money = function (n) { return '$' + n.toFixed(2); };
    function draw() {
      var keys = Object.keys(cart), sum = 0, n = 0;
      list.innerHTML = keys.length ? keys.map(function (k) {
        var it = cart[k]; sum += it.p * it.q; n += it.q;
        return '<li><span><b>' + it.q + '×</b> ' + k.replace(/</g, '&lt;') + '</span><span>' + money(it.p * it.q) +
          ' <button type="button" data-rm="' + k.replace(/"/g, '&quot;') + '" aria-label="Remove one">−</button></span></li>';
      }).join('') : '<li class="empty">' + (es() ? 'Tu pedido está vacío.' : 'Your order is empty. Tap + on anything you like.') + '</li>';
      total.textContent = money(sum);
      count.forEach(function (c) { c.textContent = n; });
      if (bar) bar.classList.toggle('show', n > 0);
    }
    $$('[data-add]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-add'), p = +b.getAttribute('data-price');
        cart[k] = cart[k] || { p: p, q: 0 }; cart[k].q++; draw();
        b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
      });
    });
    list.addEventListener('click', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-rm'); if (!k) return;
      if (--cart[k].q <= 0) delete cart[k]; draw();
    });
    var openTray = function (v) { tray.classList.toggle('open', v); };
    $$('[data-open-tray]').forEach(function (b) { b.addEventListener('click', function () { openTray(true); }); });
    $$('[data-close-tray]').forEach(function (b) { b.addEventListener('click', function () { openTray(false); }); });
    $('.tray-send', tray).addEventListener('click', function () {
      if (!Object.keys(cart).length) return;
      openTray(false);
      demo(es() ? 'Pedido de muestra' : 'Order placed (demo)', es() ? 'En tu sitio real, el pedido llega a tu sistema de cobro y el cliente recibe un aviso cuando está listo.' : 'On a real site, this order goes to the restaurant\'s own register system, with no delivery-app commission, and the customer gets a text when it\'s ready.');
      cart = {}; draw();
    });
    document.addEventListener('langchange', draw);
    draw();
  }

  // instant estimate on the quote form (landscaping template)
  var est = $('#estimate');
  if (est) {
    var qf = est.closest('form');
    var calc = function () {
      var svc = $('input[name=svc]:checked', qf), size = $('input[name=size]:checked', qf), often = $('input[name=often]:checked', qf);
      if (!svc || !size) { est.innerHTML = '<span class="muted">Pick a service and yard size</span>'; return; }
      var base = +svc.getAttribute('data-rate') * +size.getAttribute('data-x') * (often ? +often.getAttribute('data-x') : 1);
      var lo = Math.round(base * 0.85 / 5) * 5, hi = Math.round(base * 1.2 / 5) * 5;
      est.innerHTML = '<b>$' + lo + ' – $' + hi + '</b><span>' + (often && often.value !== 'once' ? ' per visit' : ' one time') + '</span>';
    };
    qf.addEventListener('change', calc); qf.addEventListener('input', calc); calc();
  }

  // footer year
  $$('[data-year]').forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
