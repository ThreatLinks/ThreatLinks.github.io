/**
 * Lights the chain link of the section being read: the side index item whose
 * `data-index` matches the section in the upper part of the viewport.
 */
export function mountChain() {
  const sections = [...document.querySelectorAll<HTMLElement>('[data-entry]')];
  const items = new Map(
    [...document.querySelectorAll<HTMLElement>('[data-index]')].map((li) => [
      li.dataset.index!,
      li,
    ]),
  );
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const set = (id: string) => {
    for (const [key, li] of items) {
      const on = key === id;
      li.toggleAttribute('data-current', on);
      const a = li.querySelector('a');
      if (on) a?.setAttribute('aria-current', 'location');
      else a?.removeAttribute('aria-current');
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      const hit = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit) set(hit.target.id);
    },
    { rootMargin: '-15% 0px -75% 0px' },
  );
  for (const s of sections) io.observe(s);
}
