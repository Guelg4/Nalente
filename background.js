/**
 * background.js
 * Three.js particle field — reacts to mouse movement
 */

(function () {
  const canvas = document.getElementById('bg-canvas');

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    2000
  );
  camera.position.z = 600;

  // ── Particle geometry ──────────────────────────────────────────
  const COUNT     = 1200;
  const geometry  = new THREE.BufferGeometry();
  const positions = new Float32Array(COUNT * 3);
  const colors    = new Float32Array(COUNT * 3);

  for (let i = 0; i < COUNT; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 1600;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 1000;
    positions[i * 3 + 2] = (Math.random() - 0.5) *  800;

    const isGold       = Math.random() > 0.7;
    colors[i * 3]      = isGold ? 0.95 : 1;
    colors[i * 3 + 1]  = isGold ? 0.80 : 1;
    colors[i * 3 + 2]  = isGold ? 0.0  : 1;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color',    new THREE.BufferAttribute(colors,    3));

  const material = new THREE.PointsMaterial({
    size: 1.8,
    vertexColors: true,
    transparent: true,
    opacity: 0.55,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // ── Mouse tracking ────────────────────────────────────────────
  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // ── Resize ────────────────────────────────────────────────────
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ── Render loop ───────────────────────────────────────────────
  let frame = 0;

  function animate() {
    requestAnimationFrame(animate);
    frame += 0.0005;

    particles.rotation.y += (mouseX * 0.04 - particles.rotation.y) * 0.02;
    particles.rotation.x += (-mouseY * 0.025 - particles.rotation.x) * 0.02;
    particles.rotation.z  = frame * 0.3;

    renderer.render(scene, camera);
  }

  animate();
})();
