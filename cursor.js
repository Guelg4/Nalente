/**
 * cursor.js
 * Custom magnetic cursor with lagging ring
 */

(function () {
  const dot  = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');

  // Current real mouse position
  let cx = 0, cy = 0;
  // Lagging ring position
  let rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    cx = e.clientX;
    cy = e.clientY;
  });

  function loop() {
    // Dot follows exactly
    dot.style.left = cx + 'px';
    dot.style.top  = cy + 'px';

    // Ring lags behind
    rx += (cx - rx) * 0.12;
    ry += (cy - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';

    requestAnimationFrame(loop);
  }

  loop();
})();
