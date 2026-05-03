/**
 * animations.js
 * GSAP + ScrollTrigger — hero entrance, reveals, parallax, counters
 * Depends on: gsap, ScrollTrigger, ScrollToPlugin (loaded via CDN in index.html)
 */

(function () {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // ── Hero entrance ──────────────────────────────────────────────
  gsap.timeline({ delay: 0.2 })
    .to('.hero-eyebrow', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
    .to('.hero-title .line span', {
      y: '0%',
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.12,
    }, '-=0.4')
    .to('.hero-subtitle', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5')
    .to('.hero-actions', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5')
    .to('#scroll-hint', {
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.3')
    .to('#hero-stats', {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5');

  // ── Counters ──────────────────────────────────────────────────
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    gsap.to({ val: 0 }, {
      val: target,
      duration: 2.5,
      ease: 'power2.out',
      delay: 1.2,
      onUpdate: function () {
        el.textContent = Math.round(this.targets()[0].val) + '+';
      },
    });
  });

  // ── Generic scroll reveals ─────────────────────────────────────
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  });

  // ── Service cards stagger ──────────────────────────────────────
  gsap.from('.service-card', {
    opacity: 0,
    y: 60,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.services-grid',
      start: 'top 80%',
    },
  });

  // ── Process steps stagger ─────────────────────────────────────
  gsap.from('.process-step', {
    opacity: 0,
    x: -40,
    duration: 0.7,
    ease: 'power3.out',
    stagger: 0.12,
    scrollTrigger: {
      trigger: '.process-grid',
      start: 'top 80%',
    },
  });

  // ── Hero title parallax on scroll ─────────────────────────────
  gsap.to('.hero-title', {
    y: -120,
    ease: 'none',
    scrollTrigger: {
      trigger: '#home',
      start: 'top top',
      end:   'bottom top',
      scrub: true,
    },
  });

  // ── Smooth nav scroll ─────────────────────────────────────────
 // ── Smooth nav scroll ─────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (id.length > 1) {
        e.preventDefault();
        gsap.to(window, {
          scrollTo: { y: id, offsetY: 120 }, /* <--- ALTERE AQUI PARA 120 */
          duration: 1.1,
          ease: 'power3.inOut',
        });
      }
    });
  })})();