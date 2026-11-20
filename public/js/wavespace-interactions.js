
function onDocReady(fn) {
  if (document.readyState !== 'loading') {
    try { fn(); } catch(e) { console.warn('Init error:', e); }
  } else {
    document.addEventListener('DOMContentLoaded', fn);
  }
}


// --- Lottie Animations Initializer ---
onDocReady(function() {
  function initLotties() {
    var lottieElements = document.querySelectorAll('[data-animation-type="lottie"]');
    if (!lottieElements.length) return;

    function renderLottie() {
      if (typeof lottie === 'undefined' && typeof bodymovin === 'undefined') return;
      var player = typeof lottie !== 'undefined' ? lottie : bodymovin;

      lottieElements.forEach(function(el) {
        if (el.classList.contains('nav_logo')) {
          // Navbar logo has pixel-perfect pre-rendered vector SVG; strictly prune any duplicate
          var svgs = el.querySelectorAll('svg');
          if (svgs.length > 1) {
            for (var i = 1; i < svgs.length; i++) svgs[i].remove();
          }
          return;
        }

        if (el.getAttribute('data-lottie-rendered')) return;
        el.setAttribute('data-lottie-rendered', '1');
        var src = el.getAttribute('data-src');
        if (!src) return;

        var loop = el.getAttribute('data-loop') === '1';
        var autoplay = el.getAttribute('data-autoplay') === '1';

        var anim = player.loadAnimation({
          container: el,
          renderer: 'svg',
          loop: loop,
          autoplay: autoplay,
          path: src
        });

        el.addEventListener('mouseenter', function() {
          anim.play();
        });
      });
    }

    if (typeof lottie === 'undefined' && typeof bodymovin === 'undefined') {
      var s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.12.2/lottie.min.js';
      s.onload = renderLottie;
      document.head.appendChild(s);
    } else {
      renderLottie();
    }
  }

  initLotties();
  setTimeout(initLotties, 500);
  setTimeout(initLotties, 1500);
});


// --- Client Logo Hover State Orchestration ---
onDocReady(function() {
  var cards = document.querySelectorAll('.c-logo-cover-rec');
  cards.forEach(function(card) {
    card.addEventListener('mouseenter', function() {
      var red = card.querySelector('.c-logo-red');
      var blue = card.querySelector('.c-logo-blue');
      var bg = card.querySelector('.logo-bg-req');
      if (red) red.style.opacity = '0';
      if (blue) blue.style.opacity = '1';
      if (bg) bg.style.opacity = '1';
    });
    card.addEventListener('mouseleave', function() {
      var red = card.querySelector('.c-logo-red');
      var blue = card.querySelector('.c-logo-blue');
      var bg = card.querySelector('.logo-bg-req');
      if (red) red.style.opacity = '1';
      if (blue) blue.style.opacity = '0';
      if (bg) bg.style.opacity = '0';
    });
  });
});


// --- Team Marquee Continuous Animation ---
onDocReady(function() {
  var wrap = document.querySelector('.team_marquee-wrap');
  if (!wrap) return;

  // Duplicate cards for seamless infinite loop
  var child = wrap.querySelector('.team_marquee-child');
  if (child && wrap.children.length === 1) {
    var clone = child.cloneNode(true);
    wrap.appendChild(clone);
  }
});

// Wavespace Visual & Interactive Scripts Bundle

// --- Original Script #1 ---
try {
(function () {
  var trigger  = document.getElementById('wsVideoTrigger');
  var modal    = document.getElementById('wsVideoModal');
  var closeBtn = document.getElementById('wsCloseBtn');
  var wrap     = document.getElementById('wsVideoWrap');
  var cursor   = document.getElementById('wsCursor');
  var video    = document.getElementById('wsVideo');

  if (!trigger || !modal || !video || !cursor || !wrap) return;

  // ── Cursor ──
  var isOverTrigger = false;

  function showCursor() { isOverTrigger = true;  cursor.classList.add('is-visible'); }
  function hideCursor()  { isOverTrigger = false; cursor.classList.remove('is-visible'); }

  trigger.addEventListener('mouseenter', showCursor);
  trigger.addEventListener('mouseleave', hideCursor);
  document.addEventListener('mouseleave', hideCursor);

  document.addEventListener('mousemove', function (e) {
    if (!isOverTrigger) { cursor.classList.remove('is-visible'); return; }
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  }, { passive: true });

  // ── Open: move video → modal ──
  function openModal() {
    hideCursor();

    // Switch video to modal mode
    video.pause();
    video.loop     = false;
    video.muted    = false;
    video.controls = true;
    video.style.height = '100%';
    video.currentTime  = 0;
    wrap.appendChild(video);          // move DOM node — no reload

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    wrap.classList.add('is-loading');

    video.play().catch(function () {
      video.muted = true;
      video.play().catch(function () {});
    });

    video.addEventListener('playing', function () {
      wrap.classList.remove('is-loading');
    }, { once: true });
  }

  // ── Close: move video → trigger ──
  function closeModal() {
    video.pause();

    // Switch video back to preview mode
    video.controls = false;
    video.muted    = true;
    video.loop     = true;
    video.style.height = 'auto';
    trigger.appendChild(video);       // move back — no reload

    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    wrap.classList.remove('is-loading');

    video.play().catch(function () {});
  }

  trigger.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });
})();
} catch (e) { console.warn("Script #1 error:", e); }

// --- Original Script #2 ---
try {
(function() {
  var wrapper = document.getElementById('ws-testimonials');
  if (!wrapper) return;
  var cards = wrapper.querySelectorAll('[data-card]');

  cards.forEach(function(card) {
    var video    = card.querySelector('[data-video]');
    var closeBtn = card.querySelector('[data-close]');

    // Muted autoplay preview
    function preview() {
      video.muted = true;
      var p = video.play();
      if (p) p.catch(()=>{});
      card.classList.add('is-preview');
    }
    card._preview = preview;

    // Initialize preview on load
    preview();

    // Click handler
    card.addEventListener('click', function(e) {
      if (e.target.closest('[data-close]')) return;

      // If already active, just toggle play/pause
      if (card.classList.contains('is-active')) {
        video.paused ? video.play() : video.pause();
        return;
      }

      // Deactivate all other cards
      cards.forEach(function(c) {
        if (c === card) return;

        var v = c.querySelector('[data-video]');
        c.classList.remove('is-active', 'is-playing');
        wrapper.classList.remove('has-active');
        v.muted = true;
        c._preview(); // restart background loop for others
      });

      // Activate clicked card
      card.classList.remove('is-preview');
      card.classList.add('is-active');
      wrapper.classList.add('has-active');

      video.currentTime = 0;
      video.muted = false;
      var p = video.play();
      if (p) {
        p.then(() => { card.classList.add('is-playing'); })
         .catch(() => {
           video.muted = true;
           video.play().catch(()=>{});
         });
      }
    });

    // Close button returns to muted loop
    closeBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      card.classList.remove('is-active', 'is-playing');
      wrapper.classList.remove('has-active');
      video.muted = true;
      card._preview();
    });
  });

  // IntersectionObserver to pause/restart previews when offscreen
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(en) {
        if (en.isIntersecting) {
          cards.forEach(c => {
            if (!c.classList.contains('is-active')) c._preview();
          });
        } else {
          cards.forEach(c => {
            if (!c.classList.contains('is-active')) {
              c.querySelector('[data-video]').pause();
              c.classList.remove('is-preview');
            }
          });
        }
      });
    }, { threshold: 0.1 });
    io.observe(wrapper);
  } else {
    cards.forEach(c => c._preview());
  }
})();
} catch (e) { console.warn("Script #2 error:", e); }

// --- Original Script #3 ---
try {
onDocReady(function () {
  const wrappers = document.querySelectorAll(
    ".submit-button-wrap"
  );

  wrappers.forEach(function (wrapper) {
    const button = wrapper.querySelector(
      ".c_submit_btn"
    );

    if (!button) return;

    const waitText =
      button.getAttribute("data-wait") ||
      "Please wait...";

    function updateArrow() {
      const isWaiting =
        button.value.trim() === waitText.trim();

      wrapper.classList.toggle(
        "is-waiting",
        isWaiting
      );
    }

    /* Check Webflow's changing button text */
    const checking = setInterval(
      updateArrow,
      100
    );

    window.addEventListener("pagehide", function () {
      clearInterval(checking);
    });

    updateArrow();
  });
});
} catch (e) { console.warn("Script #3 error:", e); }

// --- Original Script #15 ---
try {
onDocReady(function () {
    // Cursor hover effects
    const cursorCircle = document.querySelector('.cursor_circle');
    const cursorText = document.querySelector('.cursor_text');
    const hoverTargets = document.querySelectorAll('.showreel-lightbox, .tes_right-icon, .case_thumbnail-wrap, .services-right-arrow, .team_right-arrow, .location_work_img');

    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorCircle?.classList.add('is_large'));

      el.addEventListener('mouseleave', () => cursorCircle?.classList.remove('is_large'));
    });

    const textMap = {
      '.showreel-lightbox': 'Play',
      '.case_thumbnail-wrap, .services-right-arrow, .location_work_img': 'See More',
      '.tes_right-icon, .team_right-arrow': 'View Next',
    };

    Object.keys(textMap).forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.addEventListener('mouseenter', () => {
          if (cursorText) {
            cursorText.textContent = textMap[selector];
          }
        });
      });
    });

    // Floating form labels
    document.querySelectorAll('.form-input').forEach((input) => {
      const label = input.closest('.form-field')?.querySelector('.form-label') || input.previousElementSibling;

      if (!label) return;

      const updateLabel = () => {
        input.value.trim() !== '' ? label.classList.add('focus-in') : label.classList.remove('focus-in');
      };

      input.addEventListener('input', updateLabel);

      input.addEventListener('focusin', () => {
        label.style.color = '#2a1ad4';
      });

      input.addEventListener('focusout', () => {
        label.style.color = '#7e7e81';
        updateLabel();
      });

      updateLabel();
    });
  }); /* ✅ Missing bracket fixed here */
} catch (e) { console.warn("Script #15 error:", e); }

// --- Original Script #16 ---
try {
// External links → open in new tab
  function fixLinks() {
    document.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;

      // ignore mailto / tel / anchors
      if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) return;

      // external link detection
      const isExternal = href.startsWith('http') && !href.includes('wavespace.agency');

      if (isExternal) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      } else {
        link.setAttribute('target', '_self');
      }
    });
  }

  // Run AFTER full page load (important for Webflow CMS)
  window.addEventListener('load', function () {
    fixLinks();

    // Run again after Webflow CMS renders (critical fix)
    setTimeout(fixLinks, 1000);
    setTimeout(fixLinks, 2500);
  });
} catch (e) { console.warn("Script #16 error:", e); }

// --- Original Script #19 ---
try {
onDocReady(function () {
    document.querySelectorAll('.copy-wrp').forEach(function (button) {
      if (button.dataset.bound) return;

      button.dataset.bound = '1';

      let scope = button.parentElement;
      let emailElement = null;

      /*
       * Find the nearest email link
       * or element with .mail-text.
       */
      while (scope && !emailElement && scope !== document.body) {
        emailElement = scope.querySelector('a[href^="mailto:"], .mail-text');

        scope = scope.parentElement;
      }

      if (!emailElement) return;

      button.setAttribute('role', 'button');
      button.setAttribute('tabindex', '0');
      button.setAttribute('aria-label', 'Copy email address');

      function getEmail() {
        const href = emailElement.getAttribute('href');

        if (href && href.startsWith('mailto:')) {
          return decodeURIComponent(href.replace('mailto:', '').split('?')[0]).trim();
        }

        return emailElement.textContent.trim();
      }

      function showCopied() {
        button.classList.add('is-copied');

        clearTimeout(button._t);

        button._t = setTimeout(function () {
          button.classList.remove('is-copied');
        }, 1500);
      }

      async function copyEmail() {
        const email = getEmail();

        if (!email) return;

        try {
          await navigator.clipboard.writeText(email);
        } catch (error) {
          const textarea = document.createElement('textarea');

          textarea.value = email;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';

          document.body.appendChild(textarea);

          textarea.select();
          document.execCommand('copy');
          textarea.remove();
        }

        showCopied();
      }

      button.addEventListener('click', function (event) {
        event.preventDefault();
        copyEmail();
      });

      button.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          copyEmail();
        }
      });
    });
  });
} catch (e) { console.warn("Script #19 error:", e); }

// --- Original Script #20 ---
try {
onDocReady(function () {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    document.querySelectorAll('form').forEach(function (form) {
      const emailInput = form.querySelector('input[type="email"]');

      const errorBox = form.querySelector('.error-cover');

      if (!emailInput || !errorBox) {
        return;
      }

      function validateEmail() {
        const isValid = emailRegex.test(emailInput.value.trim());

        errorBox.style.display = isValid ? 'none' : 'flex';

        return isValid;
      }

      emailInput.addEventListener('blur', validateEmail);

      emailInput.addEventListener('input', function () {
        if (errorBox.style.display === 'flex') {
          validateEmail();
        }
      });

      emailInput.addEventListener('invalid', function (event) {
        event.preventDefault();
        validateEmail();
      });

      form.addEventListener(
        'submit',
        function (event) {
          if (!validateEmail()) {
            event.preventDefault();
            event.stopImmediatePropagation();
            emailInput.focus();
          }
        },
        true,
      );
    });
  });
} catch (e) { console.warn("Script #20 error:", e); }

// --- Original Script #21 ---
try {
(function () {
  function init() {
    var root = document.querySelector('.ts-slider');
    if (!root || root.getAttribute('data-ready')) return;
    root.setAttribute('data-ready', '1');

    var viewport = root.querySelector('.ts-viewport');
    var track    = root.querySelector('.ts-track');
    var dotsEl   = root.querySelector('.ts-dots');
    var prevBtn  = root.querySelector('[data-prev]');
    var nextBtn  = root.querySelector('[data-next]');
    var slides   = Array.prototype.slice.call(root.querySelectorAll('.ts-slide'));
    var N = slides.length;
    if (N < 2) return;

    var x = 0, idx = 0, raf = null;
    var step = 0, maxPx = 0, stops = [0], dots = [];

    function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

    function build() {
      var count = 1;
      if (maxPx > 1) count = Math.ceil(maxPx / step - 0.01) + 1;
      stops = [];
      for (var i = 0; i < count; i++) stops.push(i === count - 1 ? maxPx : i * step);
      if (maxPx <= 1) stops = [0];

      dotsEl.innerHTML = '';
      dots = stops.map(function (_, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'ts-dot';
        b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        b.addEventListener('click', function () { goTo(i); });
        dotsEl.appendChild(b);
        return b;
      });
      dotsEl.style.display = stops.length < 2 ? 'none' : '';
    }

    function measure() {
      root.style.setProperty('--pad-left', Math.max(0, root.getBoundingClientRect().left) + 'px');
      step = slides[0].getBoundingClientRect().width;
      // last card ends at the container's right edge
      maxPx = Math.max(0, N * step - root.getBoundingClientRect().width);
      build();
      idx = clamp(idx, 0, stops.length - 1);
      x = stops[idx];
    }

    function nearest(px) {
      var best = 0, bd = Infinity;
      for (var i = 0; i < stops.length; i++) {
        var d = Math.abs(stops[i] - px);
        if (d < bd) { bd = d; best = i; }
      }
      return best;
    }

    function render() {
      track.style.transform = 'translate3d(' + (-x) + 'px,0,0)';
      var cur = nearest(x);
      for (var d = 0; d < dots.length; d++) dots[d].classList.toggle('is-active', d === cur);
      if (prevBtn) prevBtn.classList.toggle('is-disabled', cur === 0);
      if (nextBtn) nextBtn.classList.toggle('is-disabled', cur === stops.length - 1);
    }

    function goTo(i) {
      idx = clamp(i, 0, stops.length - 1);
      var from = x, to = stops[idx], start = performance.now();
      var dur = Math.min(900, 450 + Math.abs(to - from) / step * 60);
      if (raf) cancelAnimationFrame(raf);
      function tick(now) {
        var p = Math.min(1, (now - start) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        x = from + (to - from) * e;
        render();
        if (p < 1) raf = requestAnimationFrame(tick); else raf = null;
      }
      raf = requestAnimationFrame(tick);
    }

    function bind(el, fn) {
      if (!el) return;
      el.addEventListener('click', function (e) { e.preventDefault(); fn(); });
    }
    bind(nextBtn, function () { goTo(nearest(x) + 1); });
    bind(prevBtn, function () { goTo(nearest(x) - 1); });

    // drag / swipe
    var dragging = false, moved = false, suppress = false;
    var startX = 0, startPos = 0, lastX = 0, lastT = 0, vel = 0;

    viewport.addEventListener('dragstart', function (e) { e.preventDefault(); });
    viewport.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true; moved = false; vel = 0;
      startX = lastX = e.clientX; lastT = performance.now();
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      startPos = x;
    });
    viewport.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        viewport.classList.add('is-dragging');
        try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
      }
      if (!moved) return;
      var now = performance.now();
      var dt = Math.max(now - lastT, 1);
      vel = 0.7 * vel + 0.3 * ((e.clientX - lastX) / dt);
      lastX = e.clientX; lastT = now;
      var raw = startPos - dx;
      // soft resistance past the first and last card
      if (raw < 0) raw = raw * 0.3;
      else if (raw > maxPx) raw = maxPx + (raw - maxPx) * 0.3;
      x = raw;
      render();
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove('is-dragging');
      if (!moved) return;
      suppress = true;
      setTimeout(function () { suppress = false; }, 0);
      goTo(nearest(clamp(x - vel * 250, 0, maxPx)));
    }
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);
    viewport.addEventListener('click', function (e) {
      if (suppress) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    function refresh() { measure(); render(); }
    window.addEventListener('resize', refresh);
    window.addEventListener('load', refresh);
    if (window.ResizeObserver) new ResizeObserver(refresh).observe(root);
    refresh();
  }

  if (document.readyState === 'loading') onDocReady(init);
  else init();
})();
} catch (e) { console.warn("Script #21 error:", e); }

