/* AZIME Costruzioni: hero F (frame draws, photo opens inside it), line reveal, header, menu, phone bar, anchors, reveals,
   gallery swap, process line, magnetic buttons, form validation, and the GSAP signature scene: a floor plan where the
   screed is milled, the heating pipe is laid in a spiral, skimmed, then the new floor slides over it. */
(function () {
  'use strict';
  var d = document, html = d.documentElement, body = d.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  html.classList.remove('no-js');
  html.classList.add('js');
  if (reduce) html.classList.add('rm', 'is-ready');
  else if (html.classList.contains('wiping')) {
    /* arriving from another page: lift the yellow panel, then play the entrance */
    requestAnimationFrame(function () { requestAnimationFrame(function () { html.classList.add('wipe-out'); }); });
    setTimeout(function () { html.classList.add('is-ready'); }, 260);
    setTimeout(function () { html.classList.remove('wiping', 'wipe-out'); }, 900);
  }
  else requestAnimationFrame(function () { requestAnimationFrame(function () { html.classList.add('is-ready'); }); });
  try { sessionStorage.removeItem('azw'); } catch (e) {}
  if (reduce) html.classList.remove('wiping');

  /* page-to-page wipe on internal links */
  if (!reduce) {
    var wipe = d.createElement('div'); wipe.className = 'wipe'; wipe.setAttribute('aria-hidden', 'true'); body.appendChild(wipe);
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      var h = a.getAttribute('href');
      if (!/^\.\/[\w-]*(\.html)?(#[\w-]+)?$/.test(h)) return;
      if (a.pathname === location.pathname && a.hash) return;
      e.preventDefault();
      try { sessionStorage.setItem('azw', '1'); } catch (er) {}
      wipe.classList.add('is-on');
      setTimeout(function () { location.href = a.href; }, 430);
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) { wipe.classList.remove('is-on'); html.classList.remove('wiping', 'wipe-out'); } });
  }

  var header = d.querySelector('.header'), mbar = d.querySelector('.mbar'), hero = d.querySelector('.hero');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-small', y > 40);
    if (mbar) mbar.classList.toggle('is-on', y > hero.offsetHeight - 80);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = d.querySelector('.burger'), menu = d.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  window.addEventListener('resize', function () { if (window.innerWidth > 1080 && menu.classList.contains('is-open')) setMenu(false); });

  d.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) { e.preventDefault(); return; }
      var t = d.querySelector(id);
      if (!t) return;
      e.preventDefault();
      var top = id === '#top' ? 0 : t.getBoundingClientRect().top + window.scrollY - (t.hasAttribute('data-scene') ? 0 : 60);
      window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  function reveal(els, cb) {
    els = Array.prototype.slice.call(els);
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(cb); return; }
    var io = new IntersectionObserver(function (entries) {
      var k = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        setTimeout(function () { cb(el); }, (k++) * 80);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight) cb(el); else io.observe(el); });
  }
  /* headings rise word by word behind a mask (words are inline-block, so wrapping stays natural) */
  if (!reduce) d.querySelectorAll('h2.r').forEach(function (h) {
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.textContent = '';
    words.forEach(function (w, i) {
      var o = d.createElement('span'), s = d.createElement('span');
      o.className = 'w'; o.setAttribute('aria-hidden', 'true'); s.textContent = w; s.style.transitionDelay = (i * 70) + 'ms';
      o.appendChild(s); h.appendChild(o);
      if (i < words.length - 1) h.appendChild(d.createTextNode(' '));
    });
    h.classList.add('split');
  });
  reveal(d.querySelectorAll('.r, .rc, .sv'), function (el) { el.classList.add('is-in'); });

  /* services: the side photo follows the row under the pointer */
  var pics = d.querySelectorAll('.svc__pic img'), picN = d.querySelector('.svc__pic span');
  if (pics.length) d.querySelectorAll('.sv').forEach(function (li, i) {
    function on() {
      if (pics[i].classList.contains('is-on')) return;
      pics.forEach(function (im) { im.classList.remove('was'); if (im.classList.contains('is-on')) { im.classList.remove('is-on'); im.classList.add('was'); } });
      pics[i].classList.add('is-on');
      if (picN) picN.textContent = '0' + (i + 1);
    }
    li.addEventListener('mouseenter', on); li.addEventListener('focusin', on);
  });

  function onFrameScroll(fn) {
    var t = false;
    window.addEventListener('scroll', function () { if (t) return; t = true; requestAnimationFrame(function () { t = false; fn(); }); }, { passive: true });
    fn();
  }

  /* gallery: thumbs swap the big photo */
  var gMain = d.querySelector('[data-gal-main]'), gCap = d.querySelector('[data-gal-cap]');
  if (gMain) d.querySelectorAll('.gal__thumbs button').forEach(function (b, i, all) {
    b.addEventListener('click', function () {
      all.forEach(function (x) { x.classList.toggle('is-on', x === b); });
      gMain.style.opacity = 0;
      setTimeout(function () {
        gMain.src = b.getAttribute('data-src'); gMain.alt = b.getAttribute('data-alt');
        gCap.textContent = b.getAttribute('data-cap');
        gMain.style.opacity = 1;
      }, reduce ? 0 : 250);
    });
  });

  /* process line */
  d.querySelectorAll('[data-steps]').forEach(function (l) {
    var st = l.querySelectorAll('.step');
    function draw() {
      var r = l.getBoundingClientRect(), vh = window.innerHeight;
      var p = reduce ? 1 : Math.max(0, Math.min(1, (vh * 0.8 - r.top) / (r.height + vh * 0.1)));
      l.style.setProperty('--p', p.toFixed(3));
      st.forEach(function (it, i) { it.classList.toggle('is-lit', p >= i / st.length + 0.02 || p === 1); });
    }
    onFrameScroll(draw);
    window.addEventListener('resize', draw);
  });

  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    d.querySelectorAll('.magnet').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1) + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }

  var form = d.querySelector('form[data-netlify]');
  if (form) {
    var msgs = { name: 'Scrivete nome e cognome.', phone: 'Serve un numero per richiamarvi.', email: 'Controllate l\'indirizzo email.', message: 'Scrivete due righe sul lavoro.' };
    var req = form.querySelectorAll('[required]');
    var check = function (f) {
      var w = f.closest('.field'), err = w.querySelector('.err');
      var ok = f.value.trim() !== '';
      if (ok && f.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim());
      if (ok && f.type === 'tel') ok = f.value.replace(/\D/g, '').length >= 8;
      w.classList.toggle('has-err', !ok);
      err.textContent = ok ? '' : (msgs[f.name] || 'Campo obbligatorio.');
      f.setAttribute('aria-invalid', ok ? 'false' : 'true');
      return ok;
    };
    req.forEach(function (f) { f.addEventListener('blur', function () { if (f.value) check(f); }); });
    form.addEventListener('submit', function (e) {
      var first = null;
      req.forEach(function (f) { if (!check(f) && !first) first = f; });
      e.preventDefault(); /* static hosting: no POST, go to the thank-you page */
      if (first) { first.focus(); return; }
      location.href = form.getAttribute('action');
    });
  }
  d.querySelectorAll('[data-year]').forEach(function (y) { y.textContent = new Date().getFullYear(); });

  /* ---------- signature scene: the floor, layer by layer ---------- */
  var scene = d.querySelector('[data-scene]');
  if (!scene || reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  var q = function (s) { return scene.querySelectorAll(s); };
  var items = q('.floor__steps li'), cur = scene.querySelector('.plan__cur'), bar = scene.querySelector('.floor__bar');
  var groove = scene.querySelector('.plan__groove'), pipe = scene.querySelector('.plan__pipe');
  var last = -1;
  function setI(i) {
    if (i === last) return; last = i;
    items.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
    cur.textContent = '0' + (i + 1);
  }
  /* step boundaries in timeline time */
  var marks = [0, .5, 1.9, 3.3, 4.1];
  function build() {
    var phone = window.innerWidth <= 700;
    var gl = groove.getTotalLength(), pl = pipe.getTotalLength();
    gsap.set(groove, { strokeDasharray: gl, strokeDashoffset: gl });
    gsap.set(pipe, { strokeDasharray: pl, strokeDashoffset: pl });
    gsap.set(q('.plan__skim'), { opacity: 0 });
    gsap.set(q('.plan__floor'), { clipPath: 'inset(0% 0% 0% 100%)' });
    /* the scene arrives on its own as the section comes up; the scroll only drives the layers once the whole plan is pinned on screen */
    gsap.from(q('.floor__head, .floor__plan, .floor__steps, .floor__bar'), { opacity: 0, y: 36, duration: .8, stagger: .1, ease: 'power2.out',
      scrollTrigger: { trigger: scene, start: 'top 65%', once: true } });
    var tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: scene, start: 'top top', end: phone ? '+=230%' : '+=300%', pin: scene.querySelector('.floor__pin'), scrub: .5, anticipatePin: 1,
        onUpdate: function (st) {
          var t = st.progress * tl.duration(), i = 0;
          marks.forEach(function (m, k) { if (t >= m) i = k; });
          setI(i);
          bar.style.setProperty('--p', Math.max(0.02, Math.min(1, t / 5.1)).toFixed(3));
        },
        onToggle: function (st) { body.classList.toggle('in-scene', st.isActive); }
      }
    });
    tl.to(groove, { strokeDashoffset: 0, duration: 1.2 }, .5)
      .to(pipe, { strokeDashoffset: 0, duration: 1.2 }, 1.9)
      .to(q('.plan__skim'), { opacity: .35, duration: .6 }, 3.3)
      .to(q('.plan__floor'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power1.inOut' }, 4.1)
      .to({}, { duration: 1.2 }); /* hold: the finished floor stays fully on screen before the page moves on */
  }
  var started = false;
  function start() { if (started) return; started = true; build(); ScrollTrigger.refresh(); }
  (d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve()).then(start);
  setTimeout(start, 1500);
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
