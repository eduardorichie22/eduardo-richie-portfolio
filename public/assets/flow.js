(() => {
  if (!document.body.classList.contains('home-page')) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const items = [...document.querySelectorAll('[data-reveal]')];
  const reveal = element => element.classList.add('is-revealed');
  // Native scrolling and normal links keep every section reachable.
  const revealTarget = hash => {
    if (!hash || hash === '#') return;
    let target;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return; }
    if (!target) return;
    if (target.matches('[data-reveal]')) reveal(target);
    target.querySelectorAll('[data-reveal]').forEach(reveal);
    const parent = target.closest('[data-reveal]');
    if (parent) reveal(parent);
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -45px 0px' });
    items.forEach(item => {
      const bounds = item.getBoundingClientRect();
      if (bounds.top < innerHeight && bounds.bottom > 0) reveal(item);
      observer.observe(item);
    });
    document.body.classList.add('flow-ready');
    revealTarget(location.hash);
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const url = new URL(link.href, location.href);
    if (url.origin === location.origin && url.pathname === location.pathname) revealTarget(url.hash);
  });
  window.addEventListener('hashchange', () => revealTarget(location.hash));
  document.addEventListener('focusin', event => {
    let parent = event.target.closest('[data-reveal]');
    while (parent) { reveal(parent); parent = parent.parentElement.closest('[data-reveal]'); }
  });
  const title = document.querySelector('.landing-title');
  const hero = document.querySelector('.hero');
  let scheduled = false;
  const paint = () => {
    scheduled = false;
    const progress = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / hero.offsetHeight));
    title.style.setProperty('--landing-shift', reducedMotion.matches ? '0px' : `${progress * 60}px`);
    title.style.setProperty('--landing-opacity', reducedMotion.matches ? '1' : String(1 - progress * .8));
  };
  const update = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(paint); } };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  reducedMotion.addEventListener('change', update);
  update();
})();
