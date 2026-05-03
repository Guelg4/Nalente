/**
 * ui.js
 * UI interactions:
 *  - Sticky header with scroll class
 *  - Scroll progress bar
 *  - Video overlay play/pause
 *  - Active nav link highlight via IntersectionObserver
 */

(function () {
  // ── Scroll progress bar ───────────────────────────────────────
  const progressBar = document.getElementById('progress-bar');

  window.addEventListener('scroll', () => {
    const scrollTop    = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrollTop / scrollHeight * 100) + '%';
  });

  // ── Sticky header ─────────────────────────────────────────────
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── Video play overlay ────────────────────────────────────────
  // ── Video play overlay ────────────────────────────────────────
 // ── Video play overlay ────────────────────────────────────────
  // ── Video play overlay ────────────────────────────────────────
  const overlay = document.getElementById('video-overlay');
  const video   = document.getElementById('main-video');

  if (overlay && video) {
    // 1. Quando clica no botão de play (capa escura)
    overlay.addEventListener('click', () => {
      video.play();
      overlay.classList.add('hidden');
      video.muted = false; // Garante que o som toque
    });

    // 2. NOVIDADE: Quando clica no próprio vídeo enquanto ele toca
    video.addEventListener('click', () => {
      if (!video.paused) {
        video.pause(); // Pausa o vídeo
      }
    });

    // 3. Quando o vídeo é pausado (traz a capa escura e o play de volta)
    video.addEventListener('pause', () => {
      overlay.classList.remove('hidden');
    });

    // 4. Quando o vídeo acaba (traz a capa escura de volta)
    video.addEventListener('ended', () => {
      overlay.classList.remove('hidden');
    });
  }
  // ── Active nav link via IntersectionObserver ─────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.style.color = '';
          if (a.getAttribute('href') === '#' + entry.target.id) {
            a.style.color = 'var(--gold)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();
