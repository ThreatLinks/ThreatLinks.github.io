/**
 * Wires a filter form to server-rendered rows: hides rows that do not match, hides empty
 * sections, updates the side index counts and the total, and keeps the state in the URL.
 * Rows are `[data-row]`, sections `[data-entry]`, index items `[data-index="<section id>"]`.
 */
export interface FilterUi<S> {
  fromForm(form: HTMLFormElement): S;
  toForm(form: HTMLFormElement, s: S): void;
  read(params: URLSearchParams): S;
  write(s: S): string;
  matches(row: HTMLElement, s: S): boolean;
}

export function mountFilter<S>(ui: FilterUi<S>) {
  const form = document.querySelector<HTMLFormElement>('[data-filters]');
  if (!form) return;
  const count = document.querySelector<HTMLElement>('[data-count]')!;
  const empty = document.querySelector<HTMLElement>('[data-empty]')!;
  const rows = [...document.querySelectorAll<HTMLElement>('[data-row]')];
  const sections = [...document.querySelectorAll<HTMLElement>('[data-entry]')];
  const labels = JSON.parse(
    document.querySelector<HTMLElement>('[data-counts]')!.dataset.counts!,
  ) as {
    one: string;
    many: string;
    zero: string;
  };

  function apply(s: S) {
    let shown = 0;
    for (const row of rows) {
      const ok = ui.matches(row, s);
      row.hidden = !ok;
      if (ok) shown++;
    }
    for (const sec of sections) {
      const n = sec.querySelectorAll('[data-row]:not([hidden])').length;
      sec.hidden = n === 0;
      const idx = document.querySelector<HTMLElement>(`[data-index="${sec.id}"]`);
      if (idx) {
        idx.toggleAttribute('data-off', n === 0);
        idx.querySelector('[data-index-count]')!.textContent = String(n);
      }
    }
    count.textContent =
      shown === 1
        ? labels.one
        : shown === 0
          ? labels.zero
          : labels.many.replace('{n}', String(shown));
    empty.hidden = shown > 0;
  }

  function update() {
    const s = ui.fromForm(form!);
    apply(s);
    history.replaceState(null, '', `${location.pathname}${ui.write(s)}${location.hash}`);
  }

  form.addEventListener('input', update);
  // "/" jumps to the text filter unless the reader is already typing somewhere.
  document.addEventListener('keydown', (e) => {
    const target = e.target as HTMLElement;
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (target.closest('input, textarea, select, [contenteditable]')) return;
    e.preventDefault();
    form!.querySelector<HTMLInputElement>('input[type=search]')?.focus();
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  document.querySelector('[data-reset]')?.addEventListener('click', () => {
    form.reset();
    update();
    form.querySelector<HTMLInputElement>('input')?.focus();
  });

  const initial = ui.read(new URLSearchParams(location.search));
  ui.toForm(form, initial);
  apply(initial);
}
