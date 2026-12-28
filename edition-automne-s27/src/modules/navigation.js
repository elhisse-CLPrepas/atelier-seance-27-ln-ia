export function initNavigation(ids) {
  const links = [...document.querySelectorAll('[data-rubric-link]')];
  const sections = ids.map(id => document.getElementById(id));
  const setActive = id => links.forEach(a => {
    if (a.dataset.rubricLink === id) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  let scheduled = false;
  const update = () => {
    scheduled = false;
    const boundary = 160;
    const visible = sections.filter(s => s.getBoundingClientRect().top <= boundary);
    setActive((visible.at(-1) || sections[0]).id);
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('hashchange', update);
  update();
}
