// Cy Samonte — portfolio interactions
(function () {
  // ---------- Email library ----------
  var EMAILS = [
    ['By Terry', 'email-by-terry.jpg'],
    ["Etat Libre d'Orange", 'email-etat-libre-d-orange.jpg'],
    ['Livy', 'email-livy.jpg'],
    ['Gourmandiz', 'email-gourmandiz.jpg'],
    ['Motus', 'email-motus.jpg'],
    ['Arkose', 'email-arkose.jpg'],
    ['Carré Blanc', 'email-carre-blanc.jpg'],
    ['Gris', 'email-gris.jpg'],
    ['Human With Attitude', 'email-human-with-attitude.jpg'],
    ['Mariage Frères', 'email-mariage-freres.jpg'],
    ['No Name', 'email-no-name.jpg'],
    ['Pétrone', 'email-petrone.jpg'],
    ['Reflet', 'email-reflet.jpg']
  ];
  var PX_PER_SEC = 412; // same scroll speed as the Figma prototype

  var strip = document.querySelector('[data-emails]');
  if (strip) {
    EMAILS.forEach(function (e) {
      var item = document.createElement('div');
      item.className = 'email';
      item.innerHTML =
        '<button class="email-card" type="button" aria-pressed="false" aria-label="Scroll through the ' + e[0] + ' email">' +
        '<img src="assets/img/' + e[1] + '" alt="' + e[0] + ' email design" loading="lazy"></button>' +
        '<span class="email-name">' + e[0] + '</span>';
      strip.appendChild(item);
    });
  }

  function setDuration(card) {
    var img = card.querySelector('img');
    if (!img || !img.complete || !img.naturalWidth) return;
    var shown = img.getBoundingClientRect().height;
    var distance = Math.max(0, shown - card.clientHeight);
    var secs = Math.min(5, Math.max(1.5, distance / PX_PER_SEC));
    card.style.setProperty('--shift', (-distance) + 'px');
    card.style.setProperty('--dur', secs.toFixed(2) + 's');
  }

  document.querySelectorAll('.email-card').forEach(function (card) {
    var img = card.querySelector('img');
    if (img.complete) setDuration(card); else img.addEventListener('load', function () { setDuration(card); });
    // Tap to scroll on touch screens; hover handles it on desktop (CSS).
    card.addEventListener('mouseenter', function () { setDuration(card); });
    card.addEventListener('click', function () {
      setDuration(card);
      if (window.matchMedia('(hover: hover)').matches) return;
      var on = card.classList.toggle('is-scrolled');
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });

  // ---------- Mobile menu ----------
  var menu = document.getElementById('menu');
  var openBtn = document.querySelector('.menu-btn');
  var closeBtn = document.querySelector('.menu-close');
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && closeBtn) closeBtn.focus();
    if (!open && openBtn) openBtn.focus();
  }
  if (openBtn) openBtn.addEventListener('click', function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu && menu.classList.contains('is-open')) setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 900 && menu && menu.classList.contains('is-open')) setMenu(false); });
})();

// Work page filters
(function () {
  var buttons = document.querySelectorAll('[data-filter]');
  if (!buttons.length) return;
  function apply(f) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === f ? 'true' : 'false'); });
    document.querySelectorAll('[data-cat]').forEach(function (el) { el.hidden = f !== 'all' && el.dataset.cat !== f; });
    document.querySelectorAll('[data-group], .archive-row').forEach(function (g) { g.hidden = !g.querySelector('[data-cat]:not([hidden])'); });
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.filter); }); });
})();

// About page: expand the story
(function () {
  var t = document.querySelector('.toggle[aria-controls="story-more"]');
  if (!t) return;
  t.addEventListener('click', function () {
    var open = t.getAttribute('aria-expanded') !== 'true';
    t.setAttribute('aria-expanded', open);
    document.getElementById('story-more').hidden = !open;
    t.children[0].textContent = open ? 'Show less' : 'Read the full story';
    t.children[1].textContent = open ? '–' : '+';
  });
})();

// Video ads: press play for sound, one at a time
(function () {
  var all = document.querySelectorAll('.vad');
  all.forEach(function (card) {
    var v = card.querySelector('video');
    card.querySelector('.vad-play').addEventListener('click', function () { v.controls = true; card.classList.add('is-on'); v.play(); v.focus(); });
    v.addEventListener('play', function () { all.forEach(function (c) { if (c !== card) c.querySelector('video').pause(); }); });
    v.addEventListener('ended', function () { v.controls = false; card.classList.remove('is-on'); v.load(); });
  });
  // Stop a video that a filter has just hidden
  document.querySelectorAll('[data-filter]').forEach(function (b) { b.addEventListener('click', function () { all.forEach(function (c) { if (!c.offsetParent) c.querySelector('video').pause(); }); }); });
})();

// Fixed Contact me: hide it while another Contact me (or the page end) is on screen
(function () {
  var bar = document.querySelector('.fixed-cta');
  if (!bar || !window.IntersectionObserver) return;
  var seen = new Set();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
    bar.classList.toggle('is-hidden', seen.size > 0);
  }, { rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('main .btn[href="contact.html"], .cta-block, .footer').forEach(function (el) { io.observe(el); });
})();
