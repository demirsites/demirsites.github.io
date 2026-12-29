/* Demir Sites chat assistant, demo build.
   This preview answers from the business facts in window.AGENT, right in the browser.
   The paid add-on swaps the matcher below for a real AI model behind a small server,
   fed with the same owner-approved facts. */
(function () {
  var A = window.AGENT;
  if (!A) return;
  var es = function () { return (document.documentElement.lang || 'en').slice(0, 2) === 'es'; };
  var t = function (o, k) { return (es() && o[k + '_es']) || o[k]; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  // answers may hold [label](href) links written by the site owner
  var fmt = function (s) { return esc(s).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>'); };

  var btn = document.createElement('button');
  btn.className = 'ag-btn'; btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'ag-panel');
  btn.innerHTML = '<span class="ag-dot" aria-hidden="true"></span><span class="ag-lbl"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  var panel = document.createElement('section');
  panel.className = 'ag-panel'; panel.id = 'ag-panel'; panel.setAttribute('aria-label', 'Chat');
  panel.innerHTML =
    '<div class="ag-head"><div class="ag-av" aria-hidden="true"></div><div><b></b><small></small></div><button class="ag-x" type="button" aria-label="Close chat">&times;</button></div>' +
    '<div class="ag-log" role="log" aria-live="polite"></div><div class="ag-chips"></div>' +
    '<form class="ag-form"><input type="text" autocomplete="off" aria-label="Your question"><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
    '<div class="ag-note"></div>';
  document.body.appendChild(btn); document.body.appendChild(panel);
  var log = panel.querySelector('.ag-log'), chips = panel.querySelector('.ag-chips'), form = panel.querySelector('.ag-form'), input = form.querySelector('input');

  function label() {
    btn.querySelector('.ag-lbl').textContent = t(A, 'button');
    panel.querySelector('.ag-av').textContent = A.initial || A.name.charAt(0);
    panel.querySelector('.ag-head b').textContent = A.name;
    panel.querySelector('.ag-head small').textContent = es() ? 'Responde al instante' : 'Replies instantly';
    input.placeholder = es() ? 'Escribe tu pregunta…' : 'Type your question…';
    panel.querySelector('.ag-note').textContent = es() ? 'Asistente automático (demo de plantilla)' : 'Automated assistant · template demo';
    chips.innerHTML = '';
    (t(A, 'chips') || []).forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = c;
      b.addEventListener('click', function () { ask(c); }); chips.appendChild(b);
    });
  }

  function add(html, who) {
    var d = document.createElement('div'); d.className = 'ag-m ' + who; d.innerHTML = html;
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }

  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9$ ]/g, ' '); };
  function answer(q) {
    var words = norm(q).split(/\s+/).filter(Boolean), best = null, top = 0;
    A.kb.forEach(function (e) {
      var s = 0;
      e.k.forEach(function (k) {
        var kk = norm(k);
        if (kk.indexOf(' ') > -1 ? norm(q).indexOf(kk) > -1 : words.some(function (w) { return w === kk || (kk.length > 3 && w.indexOf(kk) === 0); })) s += kk.length > 3 ? 2 : 1;
      });
      if (s > top) { top = s; best = e; }
    });
    return best ? t(best, 'a') : t(A, 'fallback');
  }

  function ask(q) {
    q = q.trim(); if (!q) return;
    add(esc(q), 'me'); input.value = '';
    var typing = add('<span class="ag-typing" aria-label="Typing"><i></i><i></i><i></i></span>', 'bot');
    typing.style.padding = '0';
    setTimeout(function () { typing.remove(); add(fmt(answer(q)), 'bot'); }, 550 + Math.min(q.length * 12, 600));
  }

  var greeted = false;
  function open(v) {
    panel.classList.toggle('open', v); btn.setAttribute('aria-expanded', String(v));
    if (v) {
      if (!greeted) { greeted = true; add(fmt(t(A, 'greeting')), 'bot'); }
      setTimeout(function () { input.focus(); }, 250);
    } else btn.focus();
  }
  btn.addEventListener('click', function () { open(true); });
  panel.querySelector('.ag-x').addEventListener('click', function () { open(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) open(false); });
  form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
  document.querySelectorAll('[data-open-chat]').forEach(function (el) { el.addEventListener('click', function (e) { e.preventDefault(); open(true); }); });
  document.addEventListener('langchange', label);
  label();
})();
