(() => {

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const items = [...document.querySelectorAll('[data-reveal]')];
  // Measure layout positions, not transformed rectangles: scrolling is the timeline.
  const layoutTop = element => {
    let top = 0;
    for (let node = element; node; node = node.offsetParent) top += node.offsetTop;
    return top;
  };
  document.body.classList.add('flow-ready', 'scroll-reveal-ready');
  document.addEventListener('focusin', () => update());
  document.addEventListener('focusout', () => update());
  const title = document.querySelector('.landing-title');
  const hero = document.querySelector('.hero');
  const covers = [...document.querySelectorAll('.project-cover')];
  const sections = [...document.querySelectorAll('.case-section[id]')];
  const sectionLinks = [...document.querySelectorAll('.case-layout aside a')];
  const progressBar = sections.length ? document.createElement('div') : null;
  if (progressBar) {
    progressBar.className = 'reading-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.append(progressBar);
  }
  let scheduled = false;
  const paint = () => {
    scheduled = false;
    const viewport = innerHeight;
    const mobile = innerWidth <= 650;
    const revealSpan = mobile ? .16 : .32;
    const rise = mobile ? 18 : 36;
    const positions = items.map(layoutTop);
    items.forEach((item, index) => {
      const top = positions[index] - scrollY;
      const raw = Math.max(0, Math.min(1, (viewport * .96 - top) / (viewport * revealSpan)));
      const progress = reducedMotion.matches || item.contains(document.activeElement) ? 1 : raw * raw * (3 - 2 * raw);
      item.style.setProperty('--scroll-reveal', String(progress));
      item.style.setProperty('--scroll-rise', `${(1 - progress) * rise}px`);
      item.classList.toggle('is-revealed', progress >= .999);
    });
    if (hero && title) {
      const progress = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / hero.offsetHeight));
      title.style.setProperty('--landing-shift', reducedMotion.matches ? '0px' : `${progress * 60}px`);
      title.style.setProperty('--landing-opacity', reducedMotion.matches ? '1' : String(1 - progress * .8));
    }
    covers.forEach(cover => {
      const rect = cover.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const travel = (innerHeight / 2 - rect.top - rect.height / 2) / innerHeight;
      cover.style.setProperty('--cover-drift', reducedMotion.matches ? '0px' : `${Math.max(-12, Math.min(12, travel * 24))}px`);
    });
    if (progressBar) {
      const length = document.documentElement.scrollHeight - innerHeight;
      progressBar.style.transform = `scaleX(${length > 0 ? Math.min(1, Math.max(0, scrollY / length)) : 1})`;
      let current = null;
      sections.forEach(section => { if (section.getBoundingClientRect().top < innerHeight * .4) current = section.id; });
      sectionLinks.forEach(link => {
        if (link.hash === `#${current}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  };
  const update = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(paint); } };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  reducedMotion.addEventListener('change', update);
  window.addEventListener('load', update);
  window.addEventListener('hashchange', update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(document.querySelector('main'));
  update();
})();
