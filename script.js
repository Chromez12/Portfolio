/* ===================================================
   3D IMMERSIVE PORTFOLIO — SCRIPT
   Three.js scene · Particles · Scroll animations
   =================================================== */

// ─── THREE.JS SCENE ───────────────────────────────
let scene, camera, renderer, particles, heroGeometry, heroMesh;
let mouseX = 0, mouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;
let clock;

function initThreeScene() {
  const container = document.getElementById('scene-container');

  // Scene
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050510, 0.0008);

  // Camera
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 5000);
  camera.position.z = 1000;

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  clock = new THREE.Clock();

  // ── Particles ──
  createParticles();

  // ── Hero geometry ──
  createHeroGeometry();

  // ── Floating small geometries ──
  createFloatingGeometries();

  // Events
  document.addEventListener('mousemove', onMouseMove);
  window.addEventListener('resize', onWindowResize);

  animate();
}

function createParticles() {
  const count = 1800;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const palette = [
    new THREE.Color(0x00e5ff),
    new THREE.Color(0xa855f7),
    new THREE.Color(0xec4899),
    new THREE.Color(0x3b82f6),
  ];

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3]     = (Math.random() - 0.5) * 4000;
    positions[i3 + 1] = (Math.random() - 0.5) * 4000;
    positions[i3 + 2] = (Math.random() - 0.5) * 4000;

    const color = palette[Math.floor(Math.random() * palette.length)];
    colors[i3]     = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 2.5,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  particles = new THREE.Points(geometry, material);
  scene.add(particles);
}

function createHeroGeometry() {
  // Wireframe icosahedron
  const geo = new THREE.IcosahedronGeometry(180, 1);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x00e5ff,
    wireframe: true,
    transparent: true,
    opacity: 0.15,
  });
  heroMesh = new THREE.Mesh(geo, mat);
  scene.add(heroMesh);

  // Inner glowing sphere
  const innerGeo = new THREE.IcosahedronGeometry(120, 2);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    wireframe: true,
    transparent: true,
    opacity: 0.08,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  heroMesh.add(innerMesh);
}

function createFloatingGeometries() {
  const geometries = [
    new THREE.OctahedronGeometry(25, 0),
    new THREE.TetrahedronGeometry(20, 0),
    new THREE.BoxGeometry(20, 20, 20),
    new THREE.TorusGeometry(15, 5, 8, 20),
  ];

  const colors = [0x00e5ff, 0xa855f7, 0xec4899, 0x3b82f6];

  for (let i = 0; i < 12; i++) {
    const geo = geometries[i % geometries.length];
    const mat = new THREE.MeshBasicMaterial({
      color: colors[i % colors.length],
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 2500,
      (Math.random() - 0.5) * 2500,
      (Math.random() - 0.5) * 2000
    );
    mesh.userData = {
      rotSpeed: 0.002 + Math.random() * 0.005,
      floatSpeed: 0.0003 + Math.random() * 0.0005,
      floatAmp: 30 + Math.random() * 50,
      startY: mesh.position.y,
    };
    scene.add(mesh);
  }
}

function onMouseMove(e) {
  mouseX = (e.clientX - windowHalfX) * 0.5;
  mouseY = (e.clientY - windowHalfY) * 0.5;
}

function onWindowResize() {
  windowHalfX = window.innerWidth / 2;
  windowHalfY = window.innerHeight / 2;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
  requestAnimationFrame(animate);

  const elapsed = clock.getElapsedTime();

  // Camera follows mouse smoothly
  camera.position.x += (mouseX * 0.8 - camera.position.x) * 0.02;
  camera.position.y += (-mouseY * 0.8 - camera.position.y) * 0.02;
  camera.lookAt(scene.position);

  // Rotate particles slowly
  if (particles) {
    particles.rotation.y += 0.0002;
    particles.rotation.x += 0.0001;
  }

  // Rotate hero mesh
  if (heroMesh) {
    heroMesh.rotation.x += 0.003;
    heroMesh.rotation.y += 0.005;

    // Gentle pulse
    const scale = 1 + Math.sin(elapsed * 0.8) * 0.05;
    heroMesh.scale.set(scale, scale, scale);
  }

  // Animate floating geometries
  scene.children.forEach(child => {
    if (child.userData && child.userData.rotSpeed) {
      child.rotation.x += child.userData.rotSpeed;
      child.rotation.y += child.userData.rotSpeed * 1.3;
      child.position.y = child.userData.startY +
        Math.sin(elapsed * child.userData.floatSpeed * 1000) * child.userData.floatAmp;
    }
  });

  renderer.render(scene, camera);
}


// ─── TYPING EFFECT ────────────────────────────────
function typeEffect() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  const phrases = [
    'Full-Stack Developer',
    'Problem Solver',
    'LeetCode Enthusiast',
    'Creative Coder',
    'Web Developer',
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let delay = 120;

  function tick() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      delay = 80 + Math.random() * 50;

      if (charIdx === current.length) {
        deleting = true;
        delay = 2000; // Pause before deleting
      }
    } else {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      delay = 40;

      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        delay = 500;
      }
    }

    setTimeout(tick, delay);
  }

  tick();
}


// ─── SCROLL REVEAL ────────────────────────────────
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px',
  });

  reveals.forEach(el => observer.observe(el));
}


// ─── NAVBAR SCROLL STATE ──────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });

    // Close on link click
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }
}


// ─── COUNTER ANIMATION ───────────────────────────
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const target = parseInt(entry.target.dataset.count);
        const duration = 2000;
        const start = performance.now();

        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          entry.target.textContent = current.toLocaleString();

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            entry.target.textContent = target.toLocaleString();
            // Add + suffix if needed
            if (entry.target.dataset.suffix) {
              entry.target.textContent += entry.target.dataset.suffix;
            }
          }
        }

        requestAnimationFrame(update);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}


// ─── SKILL BARS ───────────────────────────────────
function animateSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.dataset.width;
        entry.target.style.width = width + '%';
        entry.target.classList.add('animated');
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}


// ─── LEETCODE DONUT CHART ─────────────────────────
function animateDonut() {
  const segments = document.querySelectorAll('.donut-segment');
  const circumference = 2 * Math.PI * 90; // r=90

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.closest('.donut-container').dataset.animated) {
        entry.target.closest('.donut-container').dataset.animated = 'true';

        segments.forEach(seg => {
          const pct = parseFloat(seg.dataset.percent);
          const length = (pct / 100) * circumference;
          // Slight gap between segments
          seg.style.strokeDasharray = `${length - 4} ${circumference}`;
        });
      }
    });
  }, { threshold: 0.5 });

  segments.forEach(seg => observer.observe(seg));
}


// ─── PROJECT CARD TILT ────────────────────────────
function initProjectTilt() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });
}


// ─── SKILL ORB POSITIONING (3D circle) ────────────
function positionSkillOrbs() {
  const orbs = document.querySelectorAll('.skill-orb');
  const count = orbs.length;
  const container = document.querySelector('.skill-orbit-container');
  if (!container) return;

  const radius = container.offsetWidth / 2 - 50;

  orbs.forEach((orb, i) => {
    const angle = (i / count) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    // Map z to translateZ and adjust top/left
    const centerX = container.offsetWidth / 2 - orb.offsetWidth / 2;
    const centerY = container.offsetHeight / 2 - orb.offsetHeight / 2;

    orb.style.left = `${centerX + x}px`;
    orb.style.top = `${centerY + z * 0.4}px`;
    orb.style.transform = `translateZ(${z}px)`;
  });
}


// ─── SMOOTH SCROLL NAV ────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}


// ─── INIT ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initThreeScene();
  typeEffect();
  initScrollReveal();
  initNavbar();
  animateCounters();
  animateSkillBars();
  animateDonut();
  initProjectTilt();
  positionSkillOrbs();
  initSmoothScroll();

  // Reposition orbs on resize
  window.addEventListener('resize', positionSkillOrbs);
});
