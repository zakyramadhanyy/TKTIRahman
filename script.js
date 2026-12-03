// TKIT Ar-Rahman Saharjo: page behaviour.
// GSAP + ScrollTrigger and Lenis load from jsDelivr (pinned, integrity-checked). Every effect below
// degrades: no library, no motion preference or no script all leave a complete, readable page.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hasGsap = Boolean(window.gsap && window.ScrollTrigger);
  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
    root.classList.add('has-gsap');
  }
  const nav = document.querySelector('.nav');
  const navOffset = () => (nav ? nav.offsetHeight : 0) + 20;

  /* ---------- Lenis: smooth wheel scrolling ----------
     Purpose: softer, steadier scrolling so the illustrations and reveals read calmly.
     Off under reduced motion; keyboard, touch and the scrollbar stay native. */
  let lenis = null;
  const lenisTick = (time) => { if (lenis) lenis.raf(time * 1000); };
  const startLenis = () => {
    if (lenis || !window.Lenis || reduce.matches) return;
    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      allowNestedScroll: true,
      autoRaf: !hasGsap,
    });
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(lenisTick);
      gsap.ticker.lagSmoothing(0);
    }
  };
  const stopLenis = () => {
    if (!lenis) return;
    if (hasGsap) gsap.ticker.remove(lenisTick);
    lenis.destroy();
    lenis = null;
  };
  startLenis();
  reduce.addEventListener('change', () => (reduce.matches ? stopLenis() : startLenis()));

  /* ---------- In-page links: scroll, then move focus to the target (WCAG 2.4.3) ---------- */
  const focusTarget = (el) => {
    if (!el.matches('a[href], button, input, select, textarea, [tabindex]')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = a.getAttribute('href').slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    history.pushState(null, '', '#' + id);
    if (lenis) {
      // Lenis already subtracts html's scroll-padding-top (clears the sticky nav), so no extra offset here.
      lenis.scrollTo(target, { onComplete: () => focusTarget(target) });
    } else {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navOffset(), behavior: 'auto' });
      focusTarget(target);
    }
  });

  /* ---------- Mobile menu: a disclosure, closes with Escape and after a link is chosen ---------- */
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('menu');
  if (toggle && menu) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Tutup' : 'Menu';
      menu.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
  }

  /* ---------- Tappable characters (SVG with role="button"): Enter and Space as well as a tap ---------- */
  const asButton = (el, fn) => {
    el.addEventListener('click', fn);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); }
    });
  };

  // The sun says hello. Each tap gives the next greeting.
  const sun = document.getElementById('sun');
  const sunBubble = document.getElementById('sun-bubble');
  const sunText = document.getElementById('sun-text');
  const live = document.getElementById('sun-say');
  const greetings = ["Assalamu'alaikum!", 'Sudah sarapan?', 'Main yuk!'];
  let g = 0;
  let sunTimer;
  // The bubble grows to fit its line, keeping its right edge beside the sun.
  const sunBox = sunBubble && sunBubble.querySelector('rect.bubble__box');
  const fitBubble = () => {
    if (!sunBox || !sunText.getComputedTextLength) return;
    const right = 1174;
    const w = Math.max(160, Math.ceil(sunText.getComputedTextLength()) + 56);
    sunBox.setAttribute('x', String(right - w));
    sunBox.setAttribute('width', String(w));
    sunText.setAttribute('x', String(right - w / 2));
  };
  if (sun && sunBubble && sunText) {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitBubble);
    fitBubble();
    asButton(sun, () => {
      const line = greetings[g % greetings.length];
      g += 1;
      sunText.textContent = line;
      fitBubble();
      if (live) live.textContent = 'Matahari berkata: ' + line;
      sunBubble.classList.add('is-on');
      sun.classList.add('is-wink');
      clearTimeout(sunTimer);
      sunTimer = setTimeout(() => sun.classList.remove('is-wink'), 380);
    });
  }

  // The children jump and cheer.
  document.querySelectorAll('.tap--kid').forEach((kid) => {
    const bubble = kid.querySelector('.bubble');
    let t;
    asButton(kid, () => {
      kid.classList.remove('is-jump');
      void kid.getBoundingClientRect();
      kid.classList.add('is-jump');
      if (bubble) bubble.classList.add('is-on');
      if (live) live.textContent = kid.dataset.say || '';
      clearTimeout(t);
      t = setTimeout(() => { kid.classList.remove('is-jump'); if (bubble) bubble.classList.remove('is-on'); }, 1400);
    });
  });

  /* ---------- Ambient loops: on screen only, off under reduced motion, pausable (WCAG 2.2.2) ---------- */
  document.querySelectorAll('[data-loop]').forEach((el) => {
    const btn = el.querySelector('[data-loop-toggle]');
    const s = { seen: false, held: reduce.matches };
    const sync = () => {
      el.classList.toggle('is-running', s.seen && !s.held);
      if (btn) btn.textContent = s.held ? 'Putar animasi' : 'Jeda animasi';
    };
    if (btn) btn.addEventListener('click', () => { s.held = !s.held; sync(); });
    reduce.addEventListener('change', () => { s.held = reduce.matches; sync(); });
    new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; sync(); }).observe(el);
    sync();
  });

  /* ---------- Program switcher: tabs with arrow keys; without script every panel shows ---------- */
  const motionOn = () => hasGsap && !reduce.matches;
  document.querySelectorAll('[data-switch]').forEach((switcher) => {
    const tabs = [...switcher.querySelectorAll('[role="tab"]')];
    const select = (tab, focus, animate) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
      // Purpose: show that the picture and words changed with the chosen class.
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (animate && panel && motionOn()) {
        gsap.fromTo(panel.querySelector('.panel__art svg'), { scale: 0.9, rotation: -3, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.7)', transformOrigin: '50% 80%', overwrite: 'auto' });
        gsap.fromTo(panel.querySelectorAll('.panel__text > *'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power3.out', overwrite: 'auto' });
      }
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab, false, true));
      tab.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (step) { e.preventDefault(); select(tabs[(i + step + tabs.length) % tabs.length], true, true); }
        if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true, true); }
        if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true, true); }
      });
    });
    const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
    if (current) select(current, false, false);
  });

  /* ---------- Activity rail: buttons as a single-pointer alternative to swiping (WCAG 2.5.7) ---------- */
  const rail = document.getElementById('rail-kegiatan');
  const railBtns = [...document.querySelectorAll('[data-rail]')];
  if (rail && railBtns.length) {
    const step = () => {
      const li = rail.querySelector('li');
      const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
      return li ? li.getBoundingClientRect().width + gap : rail.clientWidth * 0.8;
    };
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth - 2;
      railBtns.forEach((b) => {
        const atEnd = b.dataset.rail === '-1' ? rail.scrollLeft <= 2 : rail.scrollLeft >= max;
        b.setAttribute('aria-disabled', String(atEnd));
      });
    };
    railBtns.forEach((b) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      rail.scrollBy({ left: step() * Number(b.dataset.rail), behavior: reduce.matches ? 'auto' : 'smooth' });
    }));
    rail.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  }

  if (!hasGsap) { root.classList.remove('anim-pending'); return; }

  /* ---------- GSAP + ScrollTrigger ---------- */
  const mm = gsap.matchMedia();

  mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 60.0625rem)' }, (ctx) => {
    const { motion, desktop } = ctx.conditions;
    if (!motion) { root.classList.remove('anim-pending'); return; }
    const clean = { clearProps: 'transform,opacity' };

    // Hero intro. Purpose: the headline arrives first, then the school, then the sun and kids say hello.
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.hero .h-line', { yPercent: 60, opacity: 0, duration: 0.8, stagger: 0.12, ...clean })
      .from('.hero .lead', { y: 20, opacity: 0, duration: 0.6, ...clean }, '-=0.45')
      .from('.hero__actions .btn', { y: 16, opacity: 0, duration: 0.5, stagger: 0.08, ...clean }, '-=0.35')
      .from('.hero .layer-mid', { y: 60, opacity: 0, duration: 0.9, ...clean }, 0.15)
      .from('.hero .tap--sun', { scale: 0.3, rotation: -40, opacity: 0, transformOrigin: '50% 50%', duration: 0.9, ease: 'back.out(1.8)', ...clean }, 0.35)
      .from('.hero .tap--kid', { y: 80, scale: 0.6, opacity: 0, transformOrigin: '50% 100%', duration: 0.7, stagger: 0.12, ease: 'back.out(2)', ...clean }, 0.55)
      .from('#sun-bubble', { scale: 0.5, opacity: 0, transformOrigin: '100% 100%', duration: 0.5, ease: 'back.out(2)', ...clean }, 1.0);
    root.classList.remove('anim-pending');

    // Parallax on the sky only. Purpose: depth in the drawn world; the text and buttons stay still.
    if (desktop) {
      gsap.to('.hero .layer-sky', { y: 140, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    const enter = (targets, vars = {}, trigger, start = 'top 85%') => gsap.from(targets, {
      y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', ...vars,
      scrollTrigger: { trigger: trigger || targets, start, once: true },
    });

    // About. Purpose: the school's own sentence lands, then its three facts follow in reading order.
    enter('.about__statement', { y: 50 });
    enter('.facts > div', { y: 30, stagger: 0.12 }, '.facts', 'top 90%');
    if (desktop) {
      // The paper plane from the school's posters flies in as the reader arrives.
      gsap.fromTo('.about__plane', { x: -420, y: 160, rotation: -25, opacity: 0 }, {
        x: 0, y: 0, rotation: 0, opacity: 1, ease: 'power2.out',
        scrollTrigger: { trigger: '.about', start: 'top 80%', end: 'top 25%', scrub: 1 },
      });
    }

    // Program. Purpose: lead the eye from the question to the tabs to the first class.
    enter('.program__head > *', { stagger: 0.1 }, '.program__head');
    enter('.program .tabs', { y: 20 }, '.program .tabs', 'top 90%');
    gsap.from('.program .panel:not([hidden]) .panel__art svg', {
      scale: 0.85, rotation: -4, opacity: 0, transformOrigin: '50% 80%', duration: 0.9, ease: 'back.out(1.6)',
      scrollTrigger: { trigger: '.program .tabs', start: 'top 80%', once: true },
    });

    // Activities. Purpose: the cards slide in from the side the rail scrolls toward.
    enter('.acts__head > *:not([hidden])', { stagger: 0.1 }, '.acts__head');
    gsap.set('.act', { opacity: 0, x: 60 });
    ScrollTrigger.batch('.act', {
      start: 'top 90%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, x: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', overwrite: 'auto' }),
    });

    // Parents' voices. Purpose: each quote opens with its mark, so the eye starts at the words.
    enter('.voices__head > *:not([hidden])', {}, '.voices__head');
    enter('.quote', { y: 50, stagger: 0.12 }, '.voices__grid');
    gsap.from('.quote__mark', {
      scale: 0, rotation: -30, duration: 0.6, stagger: 0.12, ease: 'back.out(2.2)', delay: 0.25,
      scrollTrigger: { trigger: '.voices__grid', start: 'top 85%', once: true },
    });

    // Visit. Purpose: the invitation first, then the contact card, then the sun pops up to wave.
    enter('.visit__copy > *', { x: -40, y: 0, stagger: 0.1 }, '.visit__copy');
    enter('.visit__card', { y: 50 }, '.visit__card');
    gsap.from('.visit__sun', {
      y: 80, scale: 0.5, rotation: -90, opacity: 0, duration: 0.9, ease: 'back.out(1.8)', delay: 0.3,
      scrollTrigger: { trigger: '.visit__card', start: 'top 85%', once: true },
    });

    // Footer goodbye.
    enter('.footer__say', { y: 40 }, '.footer', 'top 90%');
  });

  /* ---------- Card hover in and out ----------
     Purpose: the card the pointer rests on comes forward and its drawing reacts, so a child can see
     which one they are looking at. Entering eases out over ~0.45s; leaving settles faster (~0.3s).
     Pointer devices only; nothing here under reduced motion. */
  mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const offs = [];
    const bind = (el, onEnter, onLeave) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
      offs.push(() => { el.removeEventListener('mouseenter', onEnter); el.removeEventListener('mouseleave', onLeave); });
    };

    document.querySelectorAll('.act').forEach((card) => {
      const art = card.querySelector('.act__pic svg');
      const pop = card.querySelector('.pop');
      bind(card, () => {
        gsap.to(card, { y: -10, '--lift': 1, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
        if (art) gsap.to(art, { scale: 1.06, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
        if (pop) gsap.fromTo(pop, { y: 0, rotation: 0 }, { y: -12, rotation: 8, duration: 0.28, ease: 'power2.out', yoyo: true, repeat: 1, transformOrigin: '50% 100%', overwrite: 'auto' });
      }, () => {
        gsap.to(card, { y: 0, '--lift': 0, duration: 0.3, ease: 'power2.inOut', overwrite: 'auto' });
        if (art) gsap.to(art, { scale: 1, duration: 0.35, ease: 'power2.inOut', overwrite: 'auto' });
        if (pop) gsap.to(pop, { y: 0, rotation: 0, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
      });
    });

    document.querySelectorAll('.quote').forEach((card) => {
      const mark = card.querySelector('.quote__mark');
      bind(card, () => {
        gsap.to(card, { y: -8, '--lift': 1, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
        if (mark) gsap.to(mark, { rotation: -12, scale: 1.15, duration: 0.5, ease: 'back.out(2.5)', overwrite: 'auto' });
      }, () => {
        gsap.to(card, { y: 0, '--lift': 0, duration: 0.3, ease: 'power2.inOut', overwrite: 'auto' });
        if (mark) gsap.to(mark, { rotation: 0, scale: 1, duration: 0.3, ease: 'power2.inOut', overwrite: 'auto' });
      });
    });

    const visitCard = document.querySelector('.visit__card');
    const visitSun = document.querySelector('.visit__sun');
    if (visitCard && visitSun) {
      bind(visitCard, () => {
        gsap.to(visitCard, { y: -6, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
        gsap.to(visitSun, { rotation: 25, scale: 1.1, y: -8, duration: 0.6, ease: 'back.out(2)', overwrite: 'auto' });
      }, () => {
        gsap.to(visitCard, { y: 0, duration: 0.3, ease: 'power2.inOut', overwrite: 'auto' });
        gsap.to(visitSun, { rotation: 0, scale: 1, y: 0, duration: 0.35, ease: 'power2.inOut', overwrite: 'auto' });
      });
    }

    return () => offs.forEach((off) => off());
  });

  // Fonts change line heights; measure again once they land.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
