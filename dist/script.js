const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-header nav');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
  nav.classList.remove('is-open');
}));
document.getElementById('year').textContent = new Date().getFullYear();

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');
  const revealItems = document.querySelectorAll('.section-label, .section h2, .about-content, .project-card, .timeline-item, .contact-actions');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealItems.forEach((item, index) => {
    item.classList.add('reveal');
    item.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 90}ms`);
    observer.observe(item);
  });
}

const motionEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (motionEnabled) {
  const root = document.documentElement;
  if (root.classList.contains('show-intro')) {
    const count = document.getElementById('intro-count');
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / 1000);
      count.textContent = String(Math.floor(progress * 100)).padStart(3, '0');
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    try { sessionStorage.setItem('vd-intro-seen', '1'); } catch (e) {}
    window.setTimeout(() => root.classList.remove('show-intro'), 1800);
  }

  const progressBar = document.getElementById('scroll-progress');
  const portrait = document.querySelector('.portrait-wrap img');
  const hero = document.querySelector('.hero');
  let scrollFrame = 0;
  const updateScroll = () => {
    scrollFrame = 0;
    const pageRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.transform = `scaleX(${Math.min(1, window.scrollY / pageRange)})`;
    const heroProgress = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
    portrait.style.setProperty('--portrait-y', `${Math.round(heroProgress * 90)}px`);
  };
  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }, { passive: true });
  window.addEventListener('resize', updateScroll);
  updateScroll();

  if (window.matchMedia('(pointer: fine)').matches) {
    const ring = document.getElementById('cursor-ring');
    let targetX = -100, targetY = -100, currentX = -100, currentY = -100, cursorFrame = 0;
    const drawCursor = () => {
      cursorFrame = 0;
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      ring.style.left = `${currentX}px`;
      ring.style.top = `${currentY}px`;
      if (Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.6) cursorFrame = requestAnimationFrame(drawCursor);
    };
    document.addEventListener('pointermove', (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      ring.classList.add('is-active');
      if (!cursorFrame) cursorFrame = requestAnimationFrame(drawCursor);
    }, { passive: true });
    document.addEventListener('pointerover', (event) => {
      ring.classList.toggle('is-hover', Boolean(event.target.closest('a,button')));
    });
    document.addEventListener('pointerleave', () => ring.classList.remove('is-active'));
  }
}
