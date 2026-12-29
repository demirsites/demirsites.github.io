/* Demir Sites polish layer for the demo sites (Dec 2026). See polish.css.
   Waits until the page's React app has taken over the HTML, then only adds things:
   it never rewrites names, menus, prices or contact details. */
(function () {
  if (!window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var fine = window.matchMedia('(pointer: fine)').matches && window.matchMedia('(hover: hover)').matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var hydrated = function (el) { return el && Object.keys(el).some(function (k) { return k.indexOf('__reactFiber$') === 0; }); };

  function ready(f) {
    var n = 0;
    (function t() {
      var h = document.querySelector('section.hero-bg');
      if (hydrated(h) || n++ > 80) f(h); else setTimeout(t, 50);
    })();
  }

  ready(function (hero) {
    var kind = '';
    try { kind = (JSON.parse(document.getElementById('site-data').textContent).kind || ''); } catch (e) {}
    var food = /donut|taco|taquer|food|panader|bakery|mariscos|caf[eé]|coffee|pizza|restaurant|kitchen|grill|bbq|burger/i.test(kind);

    // 1. Headings slide up as they scroll into view (only ones below the fold, no class changes)
    if ('IntersectionObserver' in window && Element.prototype.animate) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          e.target.animate([{ opacity: 0, transform: 'translateY(36px)' }, { opacity: 1, transform: 'none' }],
            { duration: 900, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
        });
      }, { rootMargin: '0px 0px -10% 0px' });
      var vh = window.innerHeight;
      $$('main h2').forEach(function (h) { if (h.getBoundingClientRect().top > vh) io.observe(h); });
    }

    // 2. Slow parallax on the hero card (wide screens only)
    var card = hero && hero.querySelector('.mx-auto > div:nth-child(2)');
    if (card && window.matchMedia('(min-width: 1024px)').matches) {
      var ticking = false;
      var move = function () {
        ticking = false;
        var y = window.scrollY;
        if (y > hero.offsetHeight + 200) return;
        card.style.transform = 'translate3d(0,' + (y * -0.08).toFixed(1) + 'px,0)';
      };
      window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
    }

    if (!fine || !hero) return; // the rest needs a mouse

    // 3. Magnetic buttons: the main call buttons lean a little toward the cursor
    $$('a[class*="rounded-full"][class*="min-h-1"]').forEach(function (b) {
      b.classList.add('ds-mag');
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });

    // 4a. Food spots: warm embers drift up from the cursor in the hero
    if (food) {
      var c = document.createElement('canvas'); c.className = 'ds-embers'; c.setAttribute('aria-hidden', 'true');
      hero.appendChild(c);
      var ctx = c.getContext('2d'), P = [], dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0, last = 0, running = false;
      var size = function () { W = hero.clientWidth; H = hero.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
      if ('ResizeObserver' in window) new ResizeObserver(size).observe(hero); size();
      var draw = function () {
        ctx.clearRect(0, 0, W, H);
        P = P.filter(function (p) { return p.life > 0; });
        P.forEach(function (p) {
          p.x += p.vx + Math.sin(p.y / 18) * .3; p.y += p.vy; p.life -= .012;
          var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
          g.addColorStop(0, 'rgba(255,214,120,' + p.life + ')'); g.addColorStop(.4, 'rgba(255,120,40,' + p.life * .6 + ')'); g.addColorStop(1, 'rgba(255,80,20,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 7); ctx.fill();
        });
        if (P.length) requestAnimationFrame(draw); else running = false;
      };
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect(), now = performance.now();
        if (now - last > 28 && P.length < 70) { last = now; P.push({ x: e.clientX - r.left, y: e.clientY - r.top, vx: (Math.random() - .5) * .6, vy: -.6 - Math.random() * 1.2, life: 1, r: 1 + Math.random() * 2.4 }); }
        if (!running) { running = true; requestAnimationFrame(draw); }
      });
      return;
    }

    // 4b. Everyone else: a soft light in the site's accent color follows the cursor in the hero
    var glow = document.createElement('span'); glow.className = 'ds-glow'; glow.setAttribute('aria-hidden', 'true');
    hero.appendChild(glow);
    var x = 0, y = 0, tx = 0, ty = 0, on = false;
    var tick = function () {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      glow.style.setProperty('--gx', x.toFixed(0) + 'px'); glow.style.setProperty('--gy', y.toFixed(0) + 'px');
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.5) requestAnimationFrame(tick); else on = false;
    };
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top;
      if (!on) { on = true; tick(); }
    });
  });
})();
