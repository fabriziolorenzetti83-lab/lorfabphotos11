/* Lightbox foto — pagine destinazione lorfabphotos.com
   Clic su una foto della galleria (o sulla foto di copertina) la apre
   grande a tutto schermo: frecce, swipe, Esc, clic fuori, contatore. */
(function () {
  'use strict';
  var gallery = document.querySelector('.static-gallery');
  if (!gallery) return;
  var imgs = Array.prototype.slice.call(gallery.querySelectorAll('figure img'));
  if (!imgs.length) return;
  var hero = document.querySelector('.static-hero');

  var box = document.createElement('div');
  box.className = 'photo-lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Foto ingrandita');
  box.hidden = true;
  box.innerHTML =
    '<button class="plb-btn plb-close" type="button" aria-label="Chiudi">&times;</button>' +
    '<button class="plb-btn plb-prev" type="button" aria-label="Foto precedente">&#8249;</button>' +
    '<figure class="plb-figure"><img class="plb-img" alt="">' +
    '<figcaption class="plb-caption"></figcaption></figure>' +
    '<button class="plb-btn plb-next" type="button" aria-label="Foto successiva">&#8250;</button>' +
    '<div class="plb-counter" aria-live="polite"></div>';
  document.body.appendChild(box);
  /* v132-en-labels: etichette lightbox nella lingua della pagina */
  if (document.documentElement.lang === 'en') { box.setAttribute('aria-label', 'Enlarged photograph'); box.querySelector('.plb-close').setAttribute('aria-label', 'Close'); box.querySelector('.plb-prev').setAttribute('aria-label', 'Previous photograph'); box.querySelector('.plb-next').setAttribute('aria-label', 'Next photograph'); }

  var imgEl = box.querySelector('.plb-img');
  var capEl = box.querySelector('.plb-caption');
  var counterEl = box.querySelector('.plb-counter');
  var current = 0;
  var lastFocus = null;

  function captionFor(i) {
    var fig = imgs[i].closest('figure');
    var cap = fig ? fig.querySelector('figcaption') : null;
    var exif = cap ? cap.textContent.trim() : '';
    var alt = imgs[i].alt || '';
    if (alt && exif && alt !== exif) return alt + ' — ' + exif;
    return alt || exif;
  }
  function show(i) {
    current = (i + imgs.length) % imgs.length;
    imgEl.src = imgs[current].dataset.full || imgs[current].src;
    imgEl.alt = imgs[current].alt || '';
    capEl.textContent = captionFor(current);
    capEl.hidden = !capEl.textContent;
    counterEl.textContent = (current + 1) + ' / ' + imgs.length;
    [current - 1, current + 1].forEach(function (j) {
      var n = imgs[(j + imgs.length) % imgs.length];
      if (n) { var pre = new Image(); pre.src = n.dataset.full || n.src; }
    });
  }
  function open(i) {
    lastFocus = document.activeElement;
    box.hidden = false;
    document.body.classList.add('plb-open');
    show(i);
    box.querySelector('.plb-close').focus();
  }
  function close() {
    box.hidden = true;
    document.body.classList.remove('plb-open');
    imgEl.removeAttribute('src');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  imgs.forEach(function (im) {
    var fig = im.closest('figure');
    if (fig && im.alt && !fig.querySelector('.plb-hover-caption')) {
      fig.classList.add('plb-has-hover');
      var hc = document.createElement('span');
      hc.className = 'plb-hover-caption';
      hc.textContent = im.alt;
      fig.appendChild(hc);
    }
  });
  imgs.forEach(function (im, i) {
    im.classList.add('plb-zoomable');
    im.setAttribute('tabindex', '0');
    im.setAttribute('role', 'button');
    im.setAttribute('aria-label', (document.documentElement.lang === 'en' ? 'Enlarge: ' : 'Ingrandisci: ') + (im.alt || (document.documentElement.lang === 'en' ? 'photo' : 'foto')));
    im.addEventListener('click', function () { open(i); });
    im.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(i); }
    });
  });
  if (hero) {
    hero.classList.add('plb-zoomable');
    hero.setAttribute('tabindex', '0');
    hero.setAttribute('role', 'button');
    hero.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Enlarge the cover photograph' : 'Ingrandisci la foto di copertina');
    hero.addEventListener('click', function () { open(0); });
    hero.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(0); }
    });
  }

  box.querySelector('.plb-close').addEventListener('click', close);
  box.querySelector('.plb-prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.plb-next').addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (ev) {
    if (ev.target === box || ev.target.classList.contains('plb-figure')) close();
  });
  document.addEventListener('keydown', function (ev) {
    if (box.hidden) return;
    if (ev.key === 'Escape') close();
    else if (ev.key === 'ArrowLeft') show(current - 1);
    else if (ev.key === 'ArrowRight') show(current + 1);
  });

  var startX = null, startY = null;
  box.addEventListener('touchstart', function (ev) {
    startX = ev.changedTouches[0].clientX;
    startY = ev.changedTouches[0].clientY;
  }, { passive: true });
  box.addEventListener('touchend', function (ev) {
    if (startX === null) return;
    var dx = ev.changedTouches[0].clientX - startX;
    var dy = ev.changedTouches[0].clientY - startY;
    startX = startY = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      show(dx < 0 ? current + 1 : current - 1);
    } else if (dy > 70 && Math.abs(dy) > Math.abs(dx)) {
      close();
    }
  }, { passive: true });
})();
