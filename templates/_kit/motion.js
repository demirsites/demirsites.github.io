/* Demir Sites motion layer: the "polish pass" that makes a template feel custom.
   Uses GSAP + ScrollTrigger when they load; without them every page still works as before.
   Everything here is off for visitors who ask for reduced motion. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  if (reduce) return;
  var G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST) G.registerPlugin(ST);

  // 1. Headline that builds word by word on load
  $$('[data-split]').forEach(function (h) {
    if (!G) return;
    var run = function () {
      if (h.getAttribute('data-split-done') === h.innerHTML) return;
      // wrap only text nodes so <em>/<span> styling survives
      var walk = function (node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (w) {
              if (!w) return;
              if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
              var o = document.createElement('span'); o.className = 'w';
              var i = document.createElement('span'); i.className = 'wi'; i.textContent = w;
              o.appendChild(i); frag.appendChild(o);
            });
            n.parentNode.replaceChild(frag, n);
          } else if (n.nodeType === 1 && !n.classList.contains('w')) walk(n);
        });
      };
      walk(h);
      h.setAttribute('data-split-done', h.innerHTML);
      G.fromTo(h.querySelectorAll('.wi'), { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.06, delay: 0.1 });
    };
    run();
    document.addEventListener('langchange', function () { h.removeAttribute('data-split-done'); run(); });
  });

  // 2. Soft parallax on hero art and decorative layers
  if (G && ST) $$('[data-parallax]').forEach(function (el) {
    var s = parseFloat(el.getAttribute('data-parallax')) || 0.15;
    G.to(el, { yPercent: s * 100, ease: 'none', scrollTrigger: { trigger: el.closest('section,header') || el, start: 'top top', end: 'bottom top', scrub: true } });
  });

  // 3. Numbers that count up when they come into view
  $$('[data-count]').forEach(function (el) {
    var end = parseFloat(el.getAttribute('data-count')), dec = (el.getAttribute('data-count').split('.')[1] || '').length;
    var pre = el.getAttribute('data-pre') || '', post = el.getAttribute('data-post') || '';
    var go = function () {
      var o = { v: 0 };
      if (G) G.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: function () { el.textContent = pre + o.v.toFixed(dec) + post; } });
    };
    if (!G) return;
    el.textContent = pre + (0).toFixed(dec) + post;
    if (ST) ST.create({ trigger: el, start: 'top 90%', once: true, onEnter: go }); else go();
  });

  // 4. Section headings slide up with a short mask reveal
  if (G && ST) $$('h2.rv').forEach(function (h) {
    h.classList.remove('rv');
    G.from(h, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
  });

  if (!fine) return; // the rest needs a mouse

  // 5. Magnetic buttons: they lean a little toward the cursor
  $$('.btn').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + 'px)';
    });
    b.addEventListener('pointerleave', function () { b.style.transform = ''; });
  });

  // 6. Cursor light: a soft glow that trails the pointer inside [data-glow] areas
  $$('[data-glow]').forEach(function (el) {
    var layer = document.createElement('span'); layer.className = 'glow-layer'; layer.setAttribute('aria-hidden', 'true'); el.insertBefore(layer, el.firstChild);
    var x = 0, y = 0, tx = 0, ty = 0, on = false;
    el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; if (!on) { on = true; tick(); } });
    function tick() {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      el.style.setProperty('--gx', x.toFixed(0) + 'px'); el.style.setProperty('--gy', y.toFixed(0) + 'px');
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.5) requestAnimationFrame(tick); else on = false;
    }
  });

  // 7. Embers that drift up from the cursor (taqueria hero)
  $$('[data-embers]').forEach(function (host) {
    var c = document.createElement('canvas'); c.className = 'embers'; c.setAttribute('aria-hidden', 'true');
    host.appendChild(c);
    var ctx = c.getContext('2d'), P = [], dpr = Math.min(window.devicePixelRatio || 1, 2), W, H, mx = -99, my = -99, last = 0, running = false;
    var size = function () { W = host.clientWidth; H = host.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    new ResizeObserver(size).observe(host); size();
    host.addEventListener('pointermove', function (e) {
      var r = host.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
      var now = performance.now();
      if (now - last > 28 && P.length < 70) { last = now; P.push({ x: mx, y: my, vx: (Math.random() - .5) * .6, vy: -.6 - Math.random() * 1.2, life: 1, r: 1 + Math.random() * 2.4 }); }
      if (!running) { running = true; requestAnimationFrame(draw); }
    });
    function draw() {
      ctx.clearRect(0, 0, W, H);
      P = P.filter(function (p) { return p.life > 0; });
      P.forEach(function (p) {
        p.x += p.vx + Math.sin(p.y / 18) * .3; p.y += p.vy; p.life -= .012;
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, 'rgba(255,214,120,' + p.life + ')'); g.addColorStop(.4, 'rgba(255,120,40,' + p.life * .6 + ')'); g.addColorStop(1, 'rgba(255,80,20,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 7); ctx.fill();
      });
      if (P.length) requestAnimationFrame(draw); else running = false;
    }
  });
})();
