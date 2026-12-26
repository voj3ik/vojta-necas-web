/* Společné chování všech stránek. Bez JavaScriptu zůstane web čitelný, jen bez menu a animací. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- hamburger menu ---- */
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  var behind = document.querySelectorAll('main, footer, .brand');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    menu.inert = !open;
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu');
    behind.forEach(function (el) { el.inert = open; });
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a') || e.target.classList.contains('menu-shade')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); }
  });
  // po návratu tlačítkem Zpět ať menu nezůstane otevřené
  window.addEventListener('pageshow', function () { setMenu(false); });

  /* ---- proužky nahoře: jeden za každou sekci stránky ---- */
  var sections = Array.from(document.querySelectorAll('main > section'));
  var progress = document.querySelector('.progress');
  var bars = sections.map(function () { return progress.appendChild(document.createElement('i')); });
  var shown = bars.map(function () { return 0; });
  var frame = null, last = 0;

  function targets() {
    var vh = window.innerHeight, pageH = document.documentElement.scrollHeight;
    var max = pageH - vh;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / (max - 2))) : 1;
    var pos = ratio === 1 ? pageH : window.scrollY + vh * ratio;
    return sections.map(function (s, i) {
      var start = i ? s.offsetTop : 0;
      var end = sections[i + 1] ? sections[i + 1].offsetTop : pageH;
      return Math.min(1, Math.max(0, (pos - start) / (end - start)));
    });
  }
  function draw(now) {
    var k = reduce.matches ? 1 : 1 - Math.exp(-(last ? Math.min(64, now - last) : 16) / 90);
    var moving = false;
    last = now;
    targets().forEach(function (t, i) {
      shown[i] += (t - shown[i]) * k;
      if (Math.abs(t - shown[i]) < 0.002) shown[i] = t; else moving = true;
      bars[i].style.setProperty('--p', shown[i]);
    });
    if (moving) frame = requestAnimationFrame(draw); else { frame = null; last = 0; }
  }
  function update() { if (frame === null) frame = requestAnimationFrame(draw); }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  update();

  /* ---- jemné objevení obsahu ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('seen'); });
  }

  /* ---- telefon na úvodní stránce ---- */
  var phone = document.querySelector('.phone');
  if (phone) {
    var imgs = phone.querySelectorAll('.story-slides img');
    var segs = phone.querySelector('.story-bars');
    var play = phone.querySelector('[data-play]');
    var at = 0;
    imgs.forEach(function () { segs.appendChild(document.createElement('i')); });

    var show = function (n) {
      at = (n + imgs.length) % imgs.length;
      imgs.forEach(function (im, i) {
        im.classList.toggle('now', i === at);
        im.setAttribute('aria-hidden', i !== at);
      });
      Array.from(segs.children).forEach(function (s, i) { s.className = i < at ? 'done' : ''; });
      void segs.offsetWidth; // znovu spustí animaci proužku
      segs.children[at].className = 'now';
      if (reduce.matches) segs.children[at].className = 'done';
    };
    var setPaused = function (p) {
      phone.classList.toggle('paused', p);
      play.setAttribute('aria-label', p ? 'Spustit přehrávání' : 'Pozastavit přehrávání');
      play.querySelector('path').setAttribute('d', p ? 'M8 5l11 7-11 7z' : 'M8 5v14M16 5v14');
    };
    segs.addEventListener('animationend', function () { show(at + 1); });
    play.addEventListener('click', function () { setPaused(!phone.classList.contains('paused')); });
    phone.querySelector('[data-prev]').addEventListener('click', function () { show(at - 1); });
    phone.querySelector('[data-next]').addEventListener('click', function () { show(at + 1); });
    if (reduce.matches) play.hidden = true;
    show(0);
  }

  /* ---- portfolio: zvětšení slajdů. Funguje samo pro každý blok s třídou "strip". ---- */
  var viewer = document.querySelector('.viewer');
  if (viewer) {
    var big = viewer.querySelector('img');
    var count = viewer.querySelector('[data-count]');
    var list = [], pos = 0;
    var open = function (n) {
      pos = (n + list.length) % list.length;
      big.src = list[pos].src;
      big.alt = list[pos].alt;
      count.textContent = (pos + 1) + ' z ' + list.length;
    };
    document.querySelectorAll('.strip').forEach(function (strip) {
      var items = Array.from(strip.querySelectorAll('button'));
      items.forEach(function (b, i) {
        b.addEventListener('click', function () {
          list = items.map(function (x) { return x.querySelector('img'); });
          open(i);
          viewer.showModal();
        });
      });
    });
    viewer.querySelector('[data-prev]').addEventListener('click', function () { open(pos - 1); });
    viewer.querySelector('[data-next]').addEventListener('click', function () { open(pos + 1); });
    viewer.querySelector('[data-close]').addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') open(pos - 1);
      if (e.key === 'ArrowRight') open(pos + 1);
    });
  }
})();
