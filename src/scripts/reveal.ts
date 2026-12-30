// Reveals [data-reveal] elements once as they scroll into view.
// Elements that appear together play in document order, 80ms apart.

const STAGGER_MS = 80;
const MAX_DELAY_MS = 480;

const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (items.length && !reduceMotion && 'IntersectionObserver' in window) {
  let nextStart = 0;

  const show = (el: HTMLElement) => {
    observer.unobserve(el);
    el.removeAttribute('data-reveal-state');
    el.style.removeProperty('--reveal-delay');
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement)
        .sort((a, b) => items.indexOf(a) - items.indexOf(b));

      const now = performance.now();
      for (const el of visible) {
        observer.unobserve(el);
        const start = Math.min(Math.max(now, nextStart), now + MAX_DELAY_MS);
        nextStart = start + STAGGER_MS;

        el.style.setProperty('--reveal-delay', `${Math.round(start - now)}ms`);
        el.setAttribute('data-reveal-state', 'in');
        el.addEventListener('animationend', () => show(el), { once: true });
      }
    },
  );

  for (const el of items) {
    // Leave anything already scrolled past in place.
    if (el.getBoundingClientRect().bottom <= 0) continue;
    el.setAttribute('data-reveal-state', 'pending');
    el.addEventListener('focusin', () => {
      if (el.getAttribute('data-reveal-state') === 'pending') show(el);
    });
    observer.observe(el);
  }
}
