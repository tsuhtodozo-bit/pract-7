/* =========================================
   PORTFOLIO SCRIPT — script.js
   ========================================= */

// ── Grid Canvas Background ──────────────────
(function initGrid() {
  const canvas = document.getElementById('grid-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const step = 60;

    // Vertical lines
    ctx.strokeStyle = 'rgba(0, 170, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    // Horizontal lines
    for (let y = 0; y <= H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    // Intersection dots
    ctx.fillStyle = 'rgba(0, 245, 196, 0.18)';
    for (let x = 0; x <= W; x += step) {
      for (let y = 0; y <= H; y += step) {
        ctx.beginPath();
        ctx.arc(x, y, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  resize();
  draw();
  window.addEventListener('resize', () => { resize(); draw(); });
})();

// ── Typed Role Effect ───────────────────────
(function typedRole() {
  const el = document.getElementById('typed-role');
  if (!el) return;

  const roles = [
    'Web Developer',
    'Full-Stack Engineer',
    'UI/UX Craftsman',
    'Open Source Builder',
    'API Architect'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 80);
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, 40);
    }
  }

  setTimeout(tick, 800);
})();

// ── Animated Counters ──────────────────────
(function animateCounters() {
  const nums = document.querySelectorAll('.stat-num');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let current = 0;
      const step = Math.ceil(target / 60);

      const interval = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current;
        if (current >= target) clearInterval(interval);
      }, 25);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  nums.forEach(n => observer.observe(n));
})();

// ── Skill Bars ────────────────────────────
(function animateSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const width = el.dataset.width;
      el.style.width = width + '%';
      observer.unobserve(el);
    });
  }, { threshold: 0.2 });

  fills.forEach(f => observer.observe(f));
})();

// ── Scroll-based Reveal ──────────────────
(function scrollReveal() {
  const els = document.querySelectorAll(
    '.project-card, .skill-category, .about-text, .about-code, .code-card, .contact-info, .contact-form'
  );

  const style = document.createElement('style');
  style.textContent = `
    .reveal-target {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .reveal-target.revealed {
      opacity: 1;
      transform: none;
    }
  `;
  document.head.appendChild(style);

  els.forEach((el, i) => {
    el.classList.add('reveal-target');
    el.style.transitionDelay = ((i % 4) * 0.1) + 's';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
})();

// ── Navbar Scroll Effect ─────────────────
(function navScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.style.background = 'rgba(5,10,14,0.97)';
      nav.style.borderBottomColor = 'rgba(0,245,196,0.25)';
    } else {
      nav.style.background = 'rgba(5,10,14,0.85)';
      nav.style.borderBottomColor = 'rgba(0,245,196,0.15)';
    }
  });
})();

// ── Active Nav Link ──────────────────────
(function activeNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      links.forEach(link => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.style.color = isActive ? 'var(--accent)' : '';
      });
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();

// ── Contact Form ──────────────────────────
(function contactForm() {
  const form   = document.getElementById('contact-form');
  const btn    = document.getElementById('submit-btn');
  const status = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    btn.textContent = 'SENDING...';
    btn.disabled = true;

    const steps = [
      '> Establishing secure connection...',
      '> Encrypting payload...',
      '> Transmitting message...',
      '> Message delivered ✓'
    ];

    let i = 0;
    status.style.color = 'var(--accent2)';

    const interval = setInterval(() => {
      status.textContent = steps[i];
      i++;
      if (i >= steps.length) {
        clearInterval(interval);
        status.style.color = 'var(--accent)';
        btn.textContent = 'SEND_MESSAGE.exe';
        btn.disabled = false;
        form.reset();
        setTimeout(() => { status.textContent = ''; }, 3000);
      }
    }, 600);
  });
})();

// ── Cursor Glow Trailer ──────────────────
(function cursorGlow() {
  const trailer = document.createElement('div');
  Object.assign(trailer.style, {
    position: 'fixed',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(0,245,196,0.04) 0%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: '0',
    transform: 'translate(-50%, -50%)',
    transition: 'left 0.15s ease, top 0.15s ease',
    left: '-300px',
    top: '-300px'
  });
  document.body.appendChild(trailer);

  window.addEventListener('mousemove', (e) => {
    trailer.style.left = e.clientX + 'px';
    trailer.style.top  = e.clientY + 'px';
  });
})();

// ── Glitch on Name Hover ─────────────────
(function glitchHero() {
  const name = document.getElementById('hero-name');
  if (!name) return;

  const original = name.textContent;
  const chars    = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';

  name.addEventListener('mouseenter', () => {
    let iter = 0;
    const total = 12;
    const interval = setInterval(() => {
      name.textContent = original
        .split('')
        .map((c, i) => {
          if (i < iter) return original[i];
          if (c === ' ') return ' ';
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');

      iter += 0.4;
      if (iter >= original.length) {
        name.textContent = original;
        clearInterval(interval);
      }
    }, 40);
  });
})();

// ── Project Card Corner Decoration ──────
(function projectHover() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    const corner = document.createElement('div');
    Object.assign(corner.style, {
      position: 'absolute',
      bottom: '0',
      right: '0',
      width: '0',
      height: '0',
      borderBottom: '16px solid transparent',
      borderRight: '16px solid var(--accent)',
      opacity: '0',
      transition: 'opacity 0.3s'
    });
    card.appendChild(corner);

    card.addEventListener('mouseenter', () => { corner.style.opacity = '1'; });
    card.addEventListener('mouseleave', () => { corner.style.opacity = '0'; });
  });
})();

// ── Tech Tags Random Float ───────────────
(function floatTags() {
  const tags = document.querySelectorAll('.tech-tag');
  tags.forEach((tag, i) => {
    const delay = (i * 0.12).toFixed(2);
    tag.style.animationDelay = delay + 's';
    tag.style.animation = `tagFloat 3s ease-in-out ${delay}s infinite alternate`;
  });

  const style = document.createElement('style');
  style.textContent = `
    @keyframes tagFloat {
      from { transform: translateY(0); }
      to   { transform: translateY(-4px); }
    }
  `;
  document.head.appendChild(style);
})();

// ── Console Easter Egg ───────────────────
console.log(
  '%c[ PORTFOLIO LOADED ]',
  'color: #00f5c4; font-family: monospace; font-size: 14px; text-shadow: 0 0 10px #00f5c4'
);
console.log(
  '%c> Hello, fellow developer 👾',
  'color: #0af; font-family: monospace; font-size: 12px'
);
console.log(
  '%c> Source code available on request.',
  'color: #5a7a8a; font-family: monospace; font-size: 11px'
);