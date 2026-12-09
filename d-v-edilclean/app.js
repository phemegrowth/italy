/* D&V Edilclean: header, full-screen menu, anchors, reveals, drag gallery, phone contact bar, form validation,
   fanned card hero (CSS) and the GSAP signature scene (catalogue 5, layered wall section). */
(function () {
  'use strict';
  var d = document, html = d.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  html.classList.remove('no-js');
  html.classList.add('js');
  if (reduce) html.classList.add('is-ready');
  else requestAnimationFrame(function () { requestAnimationFrame(function () { html.classList.add('is-ready'); }); });

  var header = d.querySelector('.header');
  function onScroll() { header.classList.toggle('is-small', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* menu */
  var burger = d.querySelector('.burger'), menu = d.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    d.body.classList.toggle('menu-open', open);
    d.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); burger.focus(); } });

  /* anchors with header offset */
  d.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (a.getAttribute('aria-disabled') === 'true' || id.length < 2) { e.preventDefault(); return; }
      var t = d.querySelector(id);
      if (!t) return;
      e.preventDefault();
      var y = id === '#top' ? 0 : t.getBoundingClientRect().top + window.scrollY - (header.offsetHeight - 1);
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* reveals */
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
  reveal(d.querySelectorAll('.r'), function (el) { el.classList.add('is-in'); });
  reveal(d.querySelectorAll('.steps'), function (el) { el.classList.add('is-drawn'); });

  /* gallery: drag to scroll with the mouse (touch scrolls natively) */
  var drag = d.querySelector('.drag');
  if (drag) {
    var down = false, sx = 0, sl = 0;
    drag.addEventListener('mousedown', function (e) { down = true; sx = e.pageX; sl = drag.scrollLeft; drag.classList.add('is-drag'); e.preventDefault(); });
    window.addEventListener('mouseup', function () { down = false; drag.classList.remove('is-drag'); });
    window.addEventListener('mousemove', function (e) { if (down) drag.scrollLeft = sl - (e.pageX - sx) * 1.2; });
    drag.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') drag.scrollBy({ left: 300, behavior: 'smooth' }); if (e.key === 'ArrowLeft') drag.scrollBy({ left: -300, behavior: 'smooth' }); });
  }

  /* phone contact bar: after the hero, hidden in the contact section and while the scene is pinned */
  var pbar = d.querySelector('.pbar'), hero = d.querySelector('.hero'), contact = d.getElementById('contatti'), scenePinned = false;
  function pb() {
    if (!pbar || !hero || !contact) return;
    var past = hero.getBoundingClientRect().bottom < 0;
    var cr = contact.getBoundingClientRect(), inContact = cr.top < window.innerHeight * 0.6 && cr.bottom > 0;
    pbar.classList.toggle('is-on', past && !scenePinned && !inContact);
  }
  window.addEventListener('scroll', pb, { passive: true });
  pb();

  /* form validation */
  var form = d.querySelector('form[data-netlify]');
  if (form) {
    var msgs = { name: 'Scrivete nome e cognome.', phone: 'Serve un numero per richiamarvi.', email: 'Indirizzo email non valido.', message: 'Due righe sul lavoro da fare.' };
    var fields = form.querySelectorAll('input[name="name"], input[name="phone"], input[name="email"], textarea');
    var check = function (f) {
      var w = f.closest('.field'), err = w.querySelector('.err');
      var v = f.value.trim(), ok = f.required ? v !== '' : true;
      if (ok && v && f.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      if (ok && v && f.type === 'tel') ok = v.replace(/\D/g, '').length >= 9;
      w.classList.toggle('has-err', !ok);
      err.textContent = ok ? '' : (msgs[f.name] || 'Campo obbligatorio.');
      f.setAttribute('aria-invalid', ok ? 'false' : 'true');
      return ok;
    };
    fields.forEach(function (f) { f.addEventListener('blur', function () { if (f.value) check(f); }); });
    var consent = form.querySelector('input[name="privacy"]'), cErr = form.querySelector('.err--consent');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      fields.forEach(function (f) { if (!check(f) && !first) first = f; });
      if (consent && !consent.checked) { if (cErr) cErr.textContent = 'Serve la presa visione della privacy.'; if (!first) first = consent; }
      else if (cErr) cErr.textContent = '';
      if (first) { first.focus(); return; }
      /* no form backend on this host: the request is handed to the thanks page, which sends it by WhatsApp or email */
      var v = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
      var txt = 'Richiesta dal sito D&V Edilclean\nLavoro: ' + v('type') + '\nNome: ' + v('name') + '\nTelefono: ' + v('phone') + '\nEmail: ' + v('email') + '\n\n' + v('message');
      try { sessionStorage.setItem('dv-req', txt); } catch (err) {}
      window.location.href = './thanks.html';
    });
  }
  var req = null; try { req = sessionStorage.getItem('dv-req'); } catch (err) {}
  var thReq = d.querySelector('[data-th-req]');
  if (thReq && req) {
    d.querySelector('[data-th-h]').textContent = 'Richiesta pronta.';
    d.querySelector('[data-th-p]').textContent = 'Ultimo passo: inviatela con un tocco, su WhatsApp o per email.';
    thReq.textContent = req; thReq.hidden = false;
    d.querySelector('[data-th-wa]').href = 'https://wa.me/393518231763?text=' + encodeURIComponent(req);
    d.querySelector('[data-th-mail]').href = 'mailto:venicegiuseppe15@gmail.com?subject=' + encodeURIComponent('Richiesta sopralluogo') + '&body=' + encodeURIComponent(req);
  }
    d.querySelectorAll('[data-year]').forEach(function (y) { y.textContent = new Date().getFullYear(); });

  /* GSAP signature scene (catalogue 5, layered wall section): pinned; scroll builds a partition wall
     layer by layer (brick, metal studs, plasterboard, skim and paint), each layer stopping short of the last
     so the finished wall reads as a cutaway. */
  function start() {
    if (reduce || !window.gsap || !d.querySelector('.scene') || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    html.classList.add('st-on');
    var mm = gsap.matchMedia();
    mm.add('(min-width: 761px)', function () { return scene(false); });
    mm.add('(max-width: 760px)', function () { return scene(true); });
    var rf = function () { ScrollTrigger.refresh(); };
    window.addEventListener('load', rf);
    setTimeout(rf, 1200);
  }
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(start); else window.addEventListener('load', start);

  function scene(small) {
    var sec = d.querySelector('.scene'), stage = sec.querySelector('.scene__stage');
    var L = [sec.querySelector('.wl--1'), sec.querySelector('.wl--2'), sec.querySelector('.wl--3'), sec.querySelector('.wl--4')];
    var tags = sec.querySelectorAll('.scene__tags li'), num = sec.querySelector('[data-n]'), lab = sec.querySelector('[data-l]');
    var txt = sec.querySelectorAll('.scene__text .eyebrow, .scene__text h2'), cur = -1;
    var stops = [0, 90, 180, 270];
    function setStep(k) {
      if (k === cur) return; cur = k;
      tags.forEach(function (li, j) { li.classList.toggle('is-on', j === k); });
      num.textContent = '0' + (k + 1);
      lab.textContent = tags[k].textContent.replace(/^\s*0\d\s*/, '');
    }
    gsap.set(L[0], { x: 0, y: 480 });
    gsap.set([L[1], L[2], L[3]], { x: 420, y: 0 });
    gsap.set(txt, { opacity: 0, y: 24 });
    setStep(0);
    var tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: {
        trigger: sec, start: 'top top', end: small ? '+=150%' : '+=260%', pin: stage, scrub: 0.6,
        onUpdate: function (s) { var p = s.progress; setStep(p < 0.3 ? 0 : p < 0.52 ? 1 : p < 0.74 ? 2 : 3); },
        onToggle: function (s) { scenePinned = s.isActive; pb(); }
      }
    });
    tl.to(txt, { opacity: 1, y: 0, duration: 0.08, stagger: 0.02 }, 0)
      .to(L[0], { y: 0, duration: 0.2, ease: 'steps(8)' }, 0.06)
      .to(L[1], { x: stops[1], duration: 0.18 }, 0.32)
      .to(L[2], { x: stops[2], duration: 0.18 }, 0.54)
      .to(L[3], { x: stops[3], duration: 0.18 }, 0.76)
      .to({}, { duration: 0.08 });
    return function () { tl.scrollTrigger && tl.scrollTrigger.kill(); tl.kill(); gsap.set(L.concat([].slice.call(txt)), { clearProps: 'all' }); setStep(3); };
  }
})();
