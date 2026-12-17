/* Kaaram v2 · interactions: the six jar puppets, the order slip, the katha reel and the panorama */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };
  var rupees = function (n) { return '\u20B9' + n.toLocaleString('en-IN'); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  var desktopReel = window.matchMedia('(min-width: 960px)');

  var lib = window.KaaramJars || { list: [], svg: function () { return ''; } };
  var jars = lib.list;
  var MAX_QTY = 12;
  function jarById(id) {
    for (var i = 0; i < jars.length; i++) if (jars[i].id === id) return jars[i];
    return jars[0];
  }

  /* ---------- icons ---------- */
  var ICON_PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5 V19 M5 12 H19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  var ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 L10 18.5 L20 6" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_ARROW = '<svg class="pick__arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 H19 M13 6 L19 12 L13 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_CHILLI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 4.5 Q21 6 19.5 11 Q18 17 11 20 Q5 22 2.5 19 Q6 18 8 15 Q10.5 11 12.5 8.5 Q14 6.5 16.5 4.5 Z" fill="#d92d27" stroke="#2a170c" stroke-width="2.4" stroke-linejoin="round"/><path d="M16.5 4.5 Q16 2 18.5 1.5" fill="none" stroke="#2a170c" stroke-width="2.4" stroke-linecap="round"/></svg>';

  /* ---------- build the cast ---------- */
  function heatHtml(heat) {
    var out = '';
    for (var i = 0; i < 3; i++) out += '<span class="' + (i < heat ? '' : 'is-off') + '">' + ICON_CHILLI + '</span>';
    return '<span class="heat"><span class="heat__label">Heat</span><span class="heat__icons" role="img" aria-label="Heat ' + heat + ' out of 3">' + out + '</span></span>';
  }

  function cardHtml(jar, index) {
    var c = jar.card;
    var style = '--bg:' + c.bg + ';--fg:' + c.fg + ';--soft:' + c.soft + ';--line:' + c.line + ';--art:' + c.art +
      ';--sway-d:' + (-0.7 * index).toFixed(1) + 's;--d:' + ((index % 3) * 80) + 'ms';
    return '<article class="jar-card" data-jar="' + jar.id + '" data-reveal style="' + style + '">' +
      '<div class="jar-card__art">' +
        '<span class="jar-card__num" aria-hidden="true">0' + (index + 1) + '</span>' +
        '<span class="jar-card__role">' + jar.role + '</span>' +
        '<div class="jar-tilt">' + lib.svg(jar, true, '-c') + '</div>' +
      '</div>' +
      '<div class="jar-card__body">' +
        '<div class="jar-card__name"><h3>' + jar.en + '</h3><span class="jar-card__te" lang="te">' + jar.te + '</span></div>' +
        '<p class="jar-card__ing">' + jar.ing + '</p>' +
        '<p class="jar-card__note">' + jar.note + '</p>' +
        '<div class="jar-card__meta">' + heatHtml(jar.heat) +
          '<div class="jar-card__price">' +
            '<span class="price"><small>250 g</small><b>' + rupees(jar.p250) + '</b></span>' +
            '<span class="price"><small>500 g</small><b>' + rupees(jar.p500) + '</b></span>' +
          '</div>' +
        '</div>' +
        '<button class="pick" type="button" data-pick="' + jar.id + '" aria-pressed="false">' +
          '<span class="pick__icon">' + ICON_PLUS + '</span>' +
          '<span class="pick__label">Pick this jar</span>' + ICON_ARROW +
        '</button>' +
      '</div>' +
    '</article>';
  }

  function chipHtml(jar, index) {
    return '<label class="chip">' +
      '<input type="radio" name="jar" value="' + jar.id + '"' + (index === 0 ? ' checked' : '') + '>' +
      '<span class="chip__box" style="--dot:' + jar.jar.content + '">' +
        '<span class="chip__dot" aria-hidden="true"></span>' +
        '<span class="chip__text"><b>' + jar.en + '</b><span class="chip__te" lang="te">' + jar.te + '</span></span>' +
      '</span>' +
    '</label>';
  }

  function build() {
    var grid = document.getElementById('jar-grid');
    if (grid) grid.innerHTML = jars.map(cardHtml).join('');
    var chips = document.getElementById('jar-chips');
    if (chips) chips.innerHTML = jars.map(chipHtml).join('');

    var peek = document.getElementById('order-peek');
    if (peek) {
      peek.innerHTML = ['avakaya', 'gongura', 'pandumirchi'].map(function (id) {
        return lib.svg(jarById(id), true, '-p');
      }).join('');
    }
    var foot = document.getElementById('footer-jars');
    if (foot) {
      foot.innerHTML = ['usirikaya', 'kakarakaya', 'nimma'].map(function (id) {
        return lib.svg(jarById(id), true, '-f');
      }).join('');
    }
  }

  /* ---------- order slip ---------- */
  var slip = { jar: jars.length ? jars[0].id : '', size: 250, qty: 1 };

  function syncSlip() {
    var jar = jarById(slip.jar);
    if (!jar) return;
    var unit = slip.size === 500 ? jar.p500 : jar.p250;
    var total = unit * slip.qty;

    $$('.size__price').forEach(function (el) {
      el.textContent = rupees(parseInt(el.getAttribute('data-size'), 10) === 500 ? jar.p500 : jar.p250);
    });
    var qtyEl = document.getElementById('qty');
    if (qtyEl) qtyEl.textContent = String(slip.qty);
    var totalEl = document.getElementById('total');
    if (totalEl) totalEl.textContent = rupees(total);
    var sumEl = document.getElementById('slip-summary');
    if (sumEl) sumEl.textContent = slip.qty + ' \u00D7 ' + jar.en + ' \u00B7 ' + slip.size + ' g';
    var minus = document.getElementById('qty-minus');
    var plus = document.getElementById('qty-plus');
    if (minus) minus.disabled = slip.qty <= 1;
    if (plus) plus.disabled = slip.qty >= MAX_QTY;

    var subject = 'Order slip: ' + slip.qty + ' \u00D7 ' + jar.en + ' (' + slip.size + ' g)';
    var lines = [
      'Namaste Kaaram,',
      '',
      'I would like to order:',
      '- ' + slip.qty + ' \u00D7 ' + jar.en + ' (' + jar.te + '), ' + slip.size + ' g jar',
      '- Price: ' + rupees(unit) + ' each, total ' + rupees(total),
      '',
      'Name:',
      'Delivery address:',
      'Pincode:',
      'Phone:',
      '',
      'Thank you!'
    ];
    var send = document.getElementById('send');
    if (send) send.href = 'mailto:orders@kaaram.in?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));

    $$('.jar-card').forEach(function (card) {
      var on = card.getAttribute('data-jar') === jar.id;
      card.classList.toggle('is-picked', on);
      var btn = card.querySelector('.pick');
      if (!btn) return;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var lbl = btn.querySelector('.pick__label');
      if (lbl) lbl.textContent = on ? 'In your slip' : 'Pick this jar';
      var ic = btn.querySelector('.pick__icon');
      if (ic) ic.innerHTML = on ? ICON_CHECK : ICON_PLUS;
    });
  }

  function bindSlip() {
    var form = document.getElementById('slip');
    if (form) {
      form.addEventListener('change', function (e) {
        var t = e.target;
        if (!t || !t.name) return;
        if (t.name === 'jar') slip.jar = t.value;
        if (t.name === 'size') slip.size = parseInt(t.value, 10) === 500 ? 500 : 250;
        syncSlip();
      });
    }
    var minus = document.getElementById('qty-minus');
    var plus = document.getElementById('qty-plus');
    if (minus) minus.addEventListener('click', function () { slip.qty = clamp(slip.qty - 1, 1, MAX_QTY); syncSlip(); });
    if (plus) plus.addEventListener('click', function () { slip.qty = clamp(slip.qty + 1, 1, MAX_QTY); syncSlip(); });

    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.pick') : null;
      if (!btn) return;
      var id = btn.getAttribute('data-pick');
      if (btn.getAttribute('aria-pressed') === 'true') {
        var order = document.getElementById('order');
        if (order) order.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      slip.jar = id;
      $$('input[name="jar"]').forEach(function (r) { r.checked = r.value === id; });
      syncSlip();
    });
  }

  /* ---------- scroll progress + panorama parallax ---------- */
  var progressBar = document.getElementById('progress-bar');
  var pano = document.getElementById('pano');
  var panoLayers = pano ? $$('[data-depth]', pano) : [];

  function updateProgress() {
    if (!progressBar) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    progressBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
  }

  function updatePano() {
    if (!pano || !panoLayers.length || reduceMotion.matches) return;
    var r = pano.getBoundingClientRect();
    if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
    var vh = window.innerHeight;
    var p = clamp((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2), -1, 1);
    for (var i = 0; i < panoLayers.length; i++) {
      var el = panoLayers[i];
      var depth = parseFloat(el.getAttribute('data-depth')) || 0;
      el.style.transform = 'translate3d(' + (-p * 34 * depth).toFixed(1) + 'px,0,0)';
    }
  }

  /* ---------- the katha reel ---------- */
  function initReel() {
    var section = document.getElementById('katha');
    var sticky = document.getElementById('katha-sticky');
    var win = document.getElementById('katha-window');
    var track = document.getElementById('katha-track');
    if (!section || !sticky || !win || !track) return null;
    var cards = $$('.beat', track);
    var dots = $$('#katha-dots li');
    var hint = document.getElementById('katha-hint');
    var active = false;
    var maxShift = 0;
    var pinTop = 0;
    var resizeTimer = 0;

    function enabled() { return desktopReel.matches && !reduceMotion.matches; }

    function reset() {
      active = false;
      section.style.height = '';
      track.style.transform = '';
      win.style.removeProperty('--fade');
      cards.forEach(function (c) { c.style.transform = ''; });
      dots.forEach(function (d, i) { d.classList.toggle('is-on', i === 0); });
    }

    function measure() {
      if (!enabled()) { reset(); return; }
      active = true;
      track.style.transform = '';
      cards.forEach(function (c) { c.style.transform = ''; });
      var cs = window.getComputedStyle(sticky);
      pinTop = parseFloat(cs.top) || 0;
      maxShift = Math.max(0, track.scrollWidth - win.clientWidth);
      var dwell = Math.min(260, maxShift * 0.22);
      section.style.height = (sticky.offsetHeight + maxShift + dwell) + 'px';
      update();
    }

    function update() {
      if (!active) return;
      var rect = section.getBoundingClientRect();
      var range = Math.max(1, section.offsetHeight - sticky.offsetHeight);
      var p = clamp((pinTop - rect.top) / range, 0, 1);
      var shift = maxShift * p;
      track.style.transform = 'translate3d(' + (-shift).toFixed(1) + 'px,0,0)';
      win.style.setProperty('--fade', p > 0.01 ? '38px' : '0px');

      var wr = win.getBoundingClientRect();
      var center = wr.left + wr.width * 0.5;
      var half = Math.max(1, wr.width * 0.5);
      var nearest = 0;
      var best = Infinity;
      cards.forEach(function (c, i) {
        var r = c.getBoundingClientRect();
        var cx = r.left + r.width * 0.5;
        var n = clamp((cx - center) / half, -1.5, 1.5);
        var rotY = clamp(n * 14, -17, 17);
        var tz = -Math.abs(n) * 64;
        c.style.transform = 'rotateY(' + rotY.toFixed(2) + 'deg) translateZ(' + tz.toFixed(1) + 'px)';
        if (Math.abs(cx - center) < best) { best = Math.abs(cx - center); nearest = i; }
      });
      dots.forEach(function (d, i) { d.classList.toggle('is-on', i === nearest); });
      if (hint) hint.style.opacity = p > 0.95 ? '0' : '';
    }

    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(measure, 140);
    }
    window.addEventListener('resize', onResize);
    if (desktopReel.addEventListener) desktopReel.addEventListener('change', measure);
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', measure);

    return { measure: measure, update: update };
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var els = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- pointer tilt: hero stage + jar puppets ---------- */
  function initTilt() {
    var stage = document.getElementById('stage-tilt');
    var hero = $('.hero');
    if (stage && hero && finePointer.matches && !reduceMotion.matches) {
      hero.addEventListener('pointermove', function (e) {
        var nx = clamp(e.clientX / window.innerWidth - 0.5, -0.5, 0.5) * 2;
        var ny = clamp(e.clientY / window.innerHeight - 0.5, -0.5, 0.5) * 2;
        stage.style.transform = 'rotateY(' + (nx * 5).toFixed(2) + 'deg) rotateX(' + (-ny * 4).toFixed(2) + 'deg)';
      });
      hero.addEventListener('pointerleave', function () { stage.style.transform = ''; });
    }
    if (!finePointer.matches || reduceMotion.matches) return;
    $$('.jar-card').forEach(function (card) {
      var art = card.querySelector('.jar-card__art');
      var tilt = card.querySelector('.jar-tilt');
      if (!art || !tilt) return;
      art.addEventListener('pointermove', function (e) {
        var r = art.getBoundingClientRect();
        var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        tilt.style.transform = 'rotateY(' + (nx * 9).toFixed(2) + 'deg) rotateX(' + (-ny * 7).toFixed(2) + 'deg) translateZ(10px)';
      });
      art.addEventListener('pointerleave', function () { tilt.style.transform = ''; });
    });
  }

  /* ---------- boot ---------- */
  var reel = null;
  var frameQueued = false;

  function onScroll() {
    if (frameQueued) return;
    frameQueued = true;
    requestAnimationFrame(function () {
      frameQueued = false;
      updateProgress();
      if (reel) reel.update();
      updatePano();
    });
  }

  function onResize() {
    updateProgress();
    updatePano();
  }

  function init() {
    build();
    bindSlip();
    syncSlip();
    initReveal();
    initTilt();
    reel = initReel();
    if (reel) reel.measure();
    updateProgress();
    updatePano();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { if (reel) reel.measure(); });
    }
    window.addEventListener('load', function () { if (reel) reel.measure(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
