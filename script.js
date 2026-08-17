document.addEventListener('DOMContentLoaded', () => {

  // LOADER
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 2400);

  // NAV SCROLL
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  // MOBILE NAV
  const toggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const overlay = document.getElementById('mobileOverlay');
  const closeBtn = document.getElementById('mobileClose');

  function openMobile() { mobileNav.classList.add('open'); overlay.classList.add('open'); toggle.classList.add('active'); document.body.style.overflow = 'hidden'; }
  function closeMobile() { mobileNav.classList.remove('open'); overlay.classList.remove('open'); toggle.classList.remove('active'); document.body.style.overflow = ''; }

  toggle.addEventListener('click', () => mobileNav.classList.contains('open') ? closeMobile() : openMobile());
  closeBtn.addEventListener('click', closeMobile);
  overlay.addEventListener('click', closeMobile);
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobile));

  // SCROLL REVEAL — add .visible when element enters viewport
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 0px 0px' });
  revealEls.forEach(el => revealObs.observe(el));

  // Fallback: force visible any elements already in viewport after loader
  setTimeout(() => {
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
        revealObs.unobserve(el);
      }
    });
  }, 2500);

  // SECTION TITLE LINE DRAW
  const secTitles = document.querySelectorAll('.sec-title');
  const titleObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('line-drawn');
        titleObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  secTitles.forEach(el => titleObs.observe(el));

  // COUNTERS — with easing
  const statNums = document.querySelectorAll('.hs-num');
  let countersStarted = false;

  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    statNums.forEach(num => {
      num.classList.add('counting');
      const target = parseInt(num.getAttribute('data-count'));
      const dur = 2000;
      const startTime = performance.now();
      function easeOutExpo(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
      function animate(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / dur, 1);
        const easedProgress = easeOutExpo(progress);
        num.textContent = Math.floor(easedProgress * target);
        if (progress < 1) requestAnimationFrame(animate);
        else { num.textContent = target; num.classList.remove('counting'); }
      }
      requestAnimationFrame(animate);
    });
  }

  const statsBar = document.querySelector('.hero-stats');
  if (statsBar) {
    const counterObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startCounters();
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    counterObs.observe(statsBar);

    // Fallback: if stats bar is already visible on load, start after loader
    const rect = statsBar.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setTimeout(startCounters, 2600);
    }
  }

  // ACTIVE NAV
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 160) cur = s.id; });
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
  });

  // BACK TO TOP
  const btt = document.getElementById('btt');
  window.addEventListener('scroll', () => btt.classList.toggle('show', window.scrollY > 500));
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // PARALLAX — subtle scroll-driven image shift
  const parallaxItems = document.querySelectorAll('.parallax-wrap');
  function updateParallax() {
    parallaxItems.forEach(wrap => {
      const speed = parseFloat(wrap.getAttribute('data-speed')) || 0.03;
      const rect = wrap.getBoundingClientRect();
      const img = wrap.querySelector('.parallax-img');
      if (!img) return;
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        const offset = (rect.top - window.innerHeight / 2) * speed;
        img.style.transform = 'translateY(' + offset + 'px) scale(1.08)';
      }
    });
  }
  window.addEventListener('scroll', () => requestAnimationFrame(updateParallax));
  updateParallax();

  // TILT CARDS — 3D mouse follow on cards
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;
      card.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // MAGNETIC BUTTONS
  const magneticBtns = document.querySelectorAll('.btn-magnetic');
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = 'translate(' + (x * 0.2) + 'px,' + (y * 0.2) + 'px)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

});
