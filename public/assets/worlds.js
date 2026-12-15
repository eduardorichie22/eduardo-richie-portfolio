(() => {
  const atlas = document.querySelector('.worlds');
  if (!atlas) return;
  const data = {
    pinpawint: { name: 'PinPawint', category: 'Community technology · Bali', description: 'Connecting people who spot a dog needing help with community members willing to respond.', contribution: 'Research, reporting rules, response-priority requirements, and coordination across a five-person team.', status: 'TestFlight demo · Not used in live rescue operations', link: 'pinpawint.html', cta: 'Read PinPawint’s case study' },
    again: { name: '…again…again…again', category: 'Narrative game · iOS', description: 'Anin is trapped in a repeating school day. A psychological adventure set in an Indonesian high school.', contribution: 'Scope and delivery for a six-person team over nine weeks, screenplay redevelopment with the Game Design Lead, and original sound effects.', status: 'Playable TestFlight release · Nine-week team project', link: 'again.html', cta: 'Read the game’s case study' },
    nomi: { name: 'Nomi', category: 'Education · Body safety', description: 'Illustrated stories and activities that introduce children to body safety and personal boundaries.', contribution: 'User and expert interviews, scope discussions, documentation, and coordination across a five-person team.', status: 'Available on the App Store · Learning outcomes not measured', link: 'nomi.html', cta: 'Read Nomi’s case study' }
  };
  // Without JavaScript the islands remain direct case-study links.
  const islands = [...atlas.querySelectorAll('[data-world]')].map(link => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.dataset.world = link.dataset.world;
    button.innerHTML = link.innerHTML;
    button.setAttribute('aria-controls', 'world-detail');
    button.setAttribute('aria-pressed', String(link.dataset.world === 'pinpawint'));
    link.replaceWith(button);
    return button;
  });
  const panel = document.getElementById('world-detail');
  islands.forEach(button => button.addEventListener('click', () => {
    const project = data[button.dataset.world];
    islands.forEach(island => island.setAttribute('aria-pressed', String(island === button)));
    ['name','category','description','contribution','status'].forEach(field => {
      document.getElementById(`world-${field}`).textContent = project[field];
    });
    const link = document.getElementById('world-case-link');
    link.href = project.link;
    link.textContent = project.cta;
    panel.classList.remove('is-changing');
    requestAnimationFrame(() => panel.classList.add('is-changing'));
    document.getElementById('world-announcement').textContent = `${project.name} selected. Project summary updated below the map.`;
  }));
  const motion = atlas.querySelector('.world-motion');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionPaused = false;
  let inView = false;
  const syncMotion = () => {
    atlas.classList.toggle('motion-running', !motionPaused && !preference.matches && inView && !document.hidden);
    motion.hidden = preference.matches;
    motion.setAttribute('aria-pressed', String(motionPaused));
    motion.textContent = motionPaused ? 'Resume motion' : 'Pause motion';
  };
  motion.addEventListener('click', () => { motionPaused = !motionPaused; syncMotion(); });
  preference.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  const observer = new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    syncMotion();
  }, { threshold: 0 });
  observer.observe(atlas.querySelector('.world-map'));
  syncMotion();
  const time = atlas.querySelector('.world-time');
  time.hidden = false;
  time.addEventListener('click', () => {
    const night = atlas.classList.toggle('is-night');
    time.setAttribute('aria-pressed', String(night));
    time.textContent = night ? 'Day view' : 'Night view';
  });
})();
