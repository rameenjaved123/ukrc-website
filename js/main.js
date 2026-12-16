(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ---- Split hero heading into words for the staggered entrance ----
  document.querySelectorAll('.split').forEach((el) => {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    let i = 0;
    const wrap = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w';
            const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) {
          // keep styled spans (e.g. .hl) as a single word
          const w = document.createElement('span'); w.className = 'w';
          const inner = n.cloneNode(true); inner.style.setProperty('--i', i++);
          w.appendChild(inner); node.replaceChild(w, n);
        }
      });
    };
    wrap(el);
  });

  // ---- Preloader / entrance ----
  const done = () => document.body.classList.add('loaded');
  // reveal once DOM + fonts are ready (don't wait on every image)
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(done, 250));
  setTimeout(done, 1800); // safety net

  // ---- Scroll: header, progress bar, parallax, journey line ----
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const intl = document.querySelector('.intl');
  const journey = document.querySelector('.journey');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    const max = root.scrollHeight - innerHeight;
    root.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (!reduce) {
      hero.style.setProperty('--sy', y);
      if (intl) intl.style.setProperty('--sy2', intl.getBoundingClientRect().top * -1);
    }
    if (journey) {
      const r = journey.getBoundingClientRect();
      const f = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height));
      journey.style.setProperty('--fill', f.toFixed(3));
    }
    ticking = false;
  };
  onScroll();
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  // ---- Mobile menu ----
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // ---- Reveal on scroll (staggered) ----
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add('in');
        // drop the stagger delay once revealed so hovers feel instant
        setTimeout(() => { el.style.transitionDelay = ''; }, 1200);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    items.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      el.style.transitionDelay = `${sibs.indexOf(el) * 110}ms`;
      io.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // ---- 3D tilt + cursor glow ----
  if (finePointer && !reduce) {
    document.querySelectorAll('.tilt, .glow').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
        if (el.classList.contains('tilt')) {
          el.style.setProperty('--ry', `${(px - 0.5) * 10}deg`);
          el.style.setProperty('--rx', `${(0.5 - py) * 10}deg`);
        }
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });

    // Magnetic buttons
    document.querySelectorAll('.magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        b.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  // ---- Contact form -> WhatsApp ----
  const WA_NUMBER = '447865679277';
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    ['name', 'email', 'message'].forEach((id) => {
      const el = form.elements[id];
      const valid = el.value.trim() !== '' && (id !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value));
      el.classList.toggle('invalid', !valid);
      if (!valid) ok = false;
    });
    const note = document.getElementById('form-note');
    if (!ok) { note.textContent = 'Please fill in your name, a valid email and a message.'; return; }
    const d = Object.fromEntries(new FormData(form));
    const text = `Hello UKRC,%0A%0AName: ${encodeURIComponent(d.name)}%0AEmail: ${encodeURIComponent(d.email)}%0AInterested in: ${encodeURIComponent(d.interest)}%0A%0A${encodeURIComponent(d.message)}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, '_blank', 'noopener');
    note.textContent = 'Thanks! WhatsApp has opened with your message ready to send.';
    form.reset();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
