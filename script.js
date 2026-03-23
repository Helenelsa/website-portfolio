/* ============================================================
   HELEN ELSA — PORTFOLIO  |  script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. PAGE LOADER
  ---------------------------------------------------------- */
  const loader     = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');

  // Animate fill bar then hide loader
  setTimeout(() => { loaderFill.style.width = '100%'; }, 100);
  setTimeout(() => { loader.classList.add('hidden'); }, 1700);


  /* ----------------------------------------------------------
     2. CUSTOM CURSOR
  ---------------------------------------------------------- */
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  // Only run on non-touch devices
  if (window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    // Smooth follower with rAF
    function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Expand on hover
    document.querySelectorAll('a, button, .port-card, .svc-row, .exp-card').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  } else {
    // Hide cursors on touch
    if (cursor)   cursor.style.display   = 'none';
    if (follower) follower.style.display = 'none';
  }


  /* ----------------------------------------------------------
     3. NAVBAR — scroll state + active section highlight
  ---------------------------------------------------------- */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-a');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Scrolled class
    navbar.classList.toggle('scrolled', window.scrollY > 80);

    // Active link
    const scrollY = window.scrollY + 140;
    sections.forEach(sec => {
      const top  = sec.offsetTop;
      const bot  = top + sec.offsetHeight;
      const link = document.querySelector(`.nav-a[href="#${sec.id}"]`);
      if (link) link.classList.toggle('active-link', scrollY >= top && scrollY < bot);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ----------------------------------------------------------
     4. HAMBURGER MENU
  ---------------------------------------------------------- */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    const [s0, s1] = hamburger.querySelectorAll('span');
    if (open) {
      s0.style.transform = 'rotate(45deg) translate(5.5px, 5.5px)';
      s1.style.transform = 'rotate(-45deg) translate(5.5px, -5.5px)';
    } else {
      s0.style.transform = '';
      s1.style.transform = '';
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      const [s0, s1] = hamburger.querySelectorAll('span');
      s0.style.transform = '';
      s1.style.transform = '';
    });
  });


  /* ----------------------------------------------------------
     5. REVEAL ON SCROLL
  ---------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      // Stagger siblings for cascade
      const siblings = [...(entry.target.parentElement?.querySelectorAll('.reveal') || [])];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), idx * 90);
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  reveals.forEach(el => revealObs.observe(el));


  /* ----------------------------------------------------------
     6. SKILL BAR ANIMATION
  ---------------------------------------------------------- */
  const skillFills = document.querySelectorAll('.skb-fill');

  const skillObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const w = entry.target.getAttribute('data-w');
      if (w) setTimeout(() => { entry.target.style.width = w + '%'; }, 300);
      skillObs.unobserve(entry.target);
    });
  }, { threshold: 0.25 });

  skillFills.forEach(b => skillObs.observe(b));


  /* ----------------------------------------------------------
     7. PORTFOLIO FILTER
  ---------------------------------------------------------- */
  const pfBtns  = document.querySelectorAll('.pf-btn');
  const pCards  = document.querySelectorAll('.port-card');

  pfBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pfBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const f = btn.getAttribute('data-f');

      pCards.forEach(card => {
        const cats = (card.getAttribute('data-cat') || '').split(' ');
        const show = f === 'all' || cats.includes(f);

        if (show) {
          card.style.display = '';
          // Force reflow then fade in
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
              card.style.opacity    = '1';
              card.style.transform  = '';
            });
          });
        } else {
          card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
          card.style.opacity    = '0';
          card.style.transform  = 'scale(0.94) translateY(10px)';
          setTimeout(() => { if (!show) card.style.display = 'none'; }, 270);
        }
      });
    });
  });


  /* ----------------------------------------------------------
     8. CONTACT FORM — floating labels fix for select + submit
  ---------------------------------------------------------- */
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('formSubmit');
  const formSuccess = document.getElementById('formSuccess');

  // Mark select as filled when a value is chosen
  const selectEl = document.getElementById('service');
  if (selectEl) {
    selectEl.addEventListener('change', () => {
      selectEl.classList.toggle('has-value', selectEl.value !== '');
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const fields = form.querySelectorAll('input[required], textarea[required]');
      let valid = true;
      fields.forEach(f => {
        if (!f.value.trim()) {
          valid = false;
          f.style.borderColor = '#ff4d6d';
          setTimeout(() => { f.style.borderColor = ''; }, 2200);
        }
      });
      if (!valid) return;

      // Loading state
      submitBtn.querySelector('span').textContent = 'Sending…';
      submitBtn.querySelector('i').className = 'fas fa-spinner fa-spin';
      submitBtn.disabled = true;

      // Simulate async
      setTimeout(() => {
        submitBtn.querySelector('span').textContent = 'Sent!';
        submitBtn.querySelector('i').className = 'fas fa-check';
        formSuccess.style.display = 'block';

        // Reset
        setTimeout(() => {
          submitBtn.querySelector('span').textContent = 'Send Message';
          submitBtn.querySelector('i').className = 'fas fa-paper-plane';
          submitBtn.disabled = false;
          formSuccess.style.display = 'none';
          form.reset();
          if (selectEl) selectEl.classList.remove('has-value');
        }, 5000);
      }, 1800);
    });
  }


  /* ----------------------------------------------------------
     9. CV DOWNLOAD BUTTON
  ---------------------------------------------------------- */
  const cvBtn = document.getElementById('cvDlBtn');
  if (cvBtn) {
    cvBtn.addEventListener('click', () => {
      // Replace with: window.open('helen-elsa-cv.pdf', '_blank');
      alert('📄 CV Download\n\nReplace this with:\nwindow.open("helen-elsa-cv.pdf", "_blank")');
    });
  }


  /* ----------------------------------------------------------
    10. SMOOTH SCROLL
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72);
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });


  /* ----------------------------------------------------------
    11. HERO COUNT-UP ANIMATION
  ---------------------------------------------------------- */
  function countUp(el, target, suffix, duration) {
    let current = 0;
    const step  = target / (duration / 16);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + suffix;
      }
    }, 16);
  }

  const statsConfig = [
    { sel: '.hero-side-stats .side-stat:nth-child(1) .s-num', val: 4,  suffix: '+' },
    { sel: '.hero-side-stats .side-stat:nth-child(2) .s-num', val: 25, suffix: '+' },
    { sel: '.hero-side-stats .side-stat:nth-child(3) .s-num', val: 18, suffix: '+' },
  ];

  let statsFired = false;
  const heroObs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !statsFired) {
      statsFired = true;
      statsConfig.forEach(({ sel, val, suffix }) => {
        const el = document.querySelector(sel);
        if (el) setTimeout(() => countUp(el, val, suffix, 1400), 1800); // after loader
      });
      heroObs.disconnect();
    }
  }, { threshold: 0.3 });

  const heroSec = document.getElementById('home');
  if (heroSec) heroObs.observe(heroSec);


  /* ----------------------------------------------------------
    12. SERVICE ROW — cursor pointer fix
  ---------------------------------------------------------- */
  document.querySelectorAll('.svc-row').forEach(row => {
    row.style.cursor = 'default';
  });

}); // end DOMContentLoaded