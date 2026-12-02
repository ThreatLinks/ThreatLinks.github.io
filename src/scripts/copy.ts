/** Copy buttons: `[data-copy]` holds the real (fanged) address shown defanged next to it. */
export function mountCopy(copied: string) {
  for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
    const label = btn.textContent;
    let timer: number | undefined;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy!);
      } catch {
        return; // no clipboard permission: the defanged text stays selectable
      }
      btn.textContent = copied;
      btn.dataset.done = '';
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.textContent = label;
        delete btn.dataset.done;
      }, 1600);
    });
  }
}
