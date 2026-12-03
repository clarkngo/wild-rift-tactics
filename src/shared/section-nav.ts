/**
 * Long pages (guides, Worlds) render an "On this page" jump nav. On wide screens CSS pins it
 * in the left margin; this marks the link for the section currently in view.
 */
let observer: IntersectionObserver | null = null;

export function installSectionNav(app: HTMLElement) {
  observer?.disconnect();
  observer = null;
  const nav = app.querySelector<HTMLElement>('nav.filters[aria-label="On this page"]');
  if (!nav) return;
  nav.classList.add('on-page');
  const links = new Map<Element, HTMLAnchorElement>();
  for (const a of nav.querySelectorAll<HTMLAnchorElement>('a')) {
    const id = a.getAttribute('href')?.split('/').pop();
    const target = id ? app.querySelector(`#${CSS.escape(id)}`) : null;
    if (target) links.set(target, a);
  }
  observer = new IntersectionObserver(
    () => {
      // Current section = the last heading that has scrolled above the middle of the screen.
      let current: Element | undefined;
      for (const t of links.keys()) if (t.getBoundingClientRect().top < innerHeight / 2) current = t;
      for (const [t, a] of links) {
        if (t === current) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      }
    },
    { rootMargin: '0px 0px -50% 0px', threshold: [0, 1] },
  );
  for (const t of links.keys()) observer.observe(t);
}
