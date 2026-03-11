/* ============================================================
   MAIN.JS — Caleb Ogundiran Portfolio
   ============================================================ */

// ──────────────────────────────────────────────
// 1. PARTICLE CANVAS
// ──────────────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COUNT = 80;
  const ACCENT = '0, 212, 255';

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.vy = -(Math.random() * 0.4 + 0.15);
      this.vx = (Math.random() - 0.5) * 0.2;
      this.r = Math.random() * 1.5 + 0.3;
      this.a = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.y < -5) this.reset(false);
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACCENT}, ${this.a})`;
      ctx.fill();
    }
  }

  // Connection lines
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${ACCENT}, ${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(loop);
  }
  loop();
})();


// ──────────────────────────────────────────────
// 2. TERMINAL BOOT ANIMATION (SPLASH SCREEN)
// ──────────────────────────────────────────────
(function initTerminal() {
  const output = document.getElementById('splash-terminal-body');
  const splashFooter = document.getElementById('splash-footer');
  const enterBtn = document.getElementById('enter-btn');
  const splashScreen = document.getElementById('splash-screen');
  const mainContent = document.getElementById('main-content');

  const lines = [
    { text: '> Initializing secure connection...', delay: 500, type: 'accent' },
    { text: '> Loading security protocols...', delay: 1100, type: 'accent' },
    { text: '> Verifying credentials...', delay: 1800, type: 'accent' },
    { text: '> Connecting to backend systems...', delay: 2400, type: 'accent' },
    { text: '> Access granted. Welcome.', delay: 3000, type: 'success' },
  ];

  let cursor;
  function addCursor() {
    cursor = document.createElement('span');
    cursor.className = 't-cursor';
    output.appendChild(cursor);
  }
  function removeCursor() {
    if (cursor && cursor.parentNode) cursor.parentNode.removeChild(cursor);
  }

  addCursor();

  lines.forEach((line, i) => {
    setTimeout(() => {
      removeCursor();
      const el = document.createElement('div');
      el.className = `t-line${line.type === 'success' ? ' success' : ''}`;
      el.textContent = line.text;
      output.appendChild(el);

      if (i < lines.length - 1) {
        addCursor();
      } else {
        // Show enter button after last line
        setTimeout(() => {
          splashFooter.style.display = 'flex';
        }, 500);
      }
    }, line.delay);
  });

  enterBtn.addEventListener('click', () => {
    splashScreen.classList.add('fade-out');

    setTimeout(() => {
      mainContent.style.opacity = '1';
      mainContent.style.pointerEvents = 'all';
      // Trigger animations
      document.dispatchEvent(new Event('portfolioEntered'));
    }, 600);
  });
})();


// ──────────────────────────────────────────────
// 3. STICKY NAVBAR + ACTIVE LINK
// ──────────────────────────────────────────────
(function initNav() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Scrolled class
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    // Active link highlighting
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 90;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click (mobile)
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
})();


// ──────────────────────────────────────────────
// 4. SCROLL REVEAL
// ──────────────────────────────────────────────
(function initReveal() {
  const targets = [
    '.about-grid', '.wid-card', '.skills-col',
    '.project-card', '.timeline-item', '.edu-card',
    '.contact-info', '.contact-form', '.section-title'
  ];

  const revealEls = [];
  targets.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.classList.add('reveal');
      revealEls.push(el);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.addEventListener('portfolioEntered', () => {
    revealEls.forEach(el => observer.observe(el));
  });
})();


// ──────────────────────────────────────────────
// 5. STAGGER ANIMATION FOR CARDS
// ──────────────────────────────────────────────
(function staggerCards() {
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const parent = entry.target;
        const children = parent.querySelectorAll('.wid-card, .skill-tag, .p-tag');
        children.forEach((child, i) => {
          setTimeout(() => child.classList.add('visible'), i * 60);
        });
        cardObserver.unobserve(parent);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.wid-grid, .skill-tags, .project-tags').forEach(el => {
    cardObserver.observe(el);
  });
})();


// ──────────────────────────────────────────────
// 6. CONTACT FORM
// ──────────────────────────────────────────────
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('send-btn');
  const feedback = document.getElementById('form-feedback');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      feedback.classList.add('error');
      feedback.textContent = '> Please fill in all required fields.';
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      feedback.classList.add('error');
      feedback.textContent = '> Please enter a valid email address.';
      return;
    }

    // AJAX Submission to Formspree
    btn.textContent = 'Sending...';
    btn.disabled = true;

    const data = new FormData(form);

    fetch(form.action, {
      method: form.method,
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    }).then(response => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      if (response.ok) {
        form.reset();
        feedback.classList.add('success');
        feedback.textContent = '> Message sent successfully! I\'ll be in touch soon.';
        setTimeout(() => { feedback.textContent = ''; feedback.className = 'form-feedback'; }, 6000);
      } else {
        response.json().then(data => {
          if (Object.hasOwn(data, 'errors')) {
            feedback.textContent = data["errors"].map(error => error["message"]).join(", ");
          } else {
            feedback.textContent = "> Oops! There was a problem submitting your form.";
          }
        });
        feedback.classList.add('error');
      }
    }).catch(error => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      feedback.classList.add('error');
      feedback.textContent = '> Oops! Network error. Please try again.';
    });
  });
})();


// ──────────────────────────────────────────────
// 7. DOWNLOAD CV (Native link handled in HTML)
// ──────────────────────────────────────────────
// No JS needed for download-cv as we use [download] attribute in HTML


// ──────────────────────────────────────────────
// 8. TYPING EFFECT — HERO TITLE (subtle pulse)
// ──────────────────────────────────────────────
(function heroTitlePulse() {
  const name = document.querySelector('.hero-name');
  if (!name) return;
  // Subtle glow pulse on hero name
  let up = true;
  let v = 0;
  function pulse() {
    v += up ? 1 : -1;
    if (v >= 20) up = false;
    if (v <= 0) up = true;
    name.style.textShadow = `0 0 ${v}px rgba(0,212,255,${v / 60})`;
    requestAnimationFrame(pulse);
  }
  pulse();
})();
