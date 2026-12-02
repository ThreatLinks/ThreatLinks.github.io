import { mountFilter } from './filter-ui';
import { mountCopy } from './copy';
import {
  matchesIntel,
  readIntelState,
  writeIntelState,
  type IntelFilterState,
  type Network,
} from '../lib/intel-filter';

/** Filter and copy behavior for the ransomware and dark web pages. */
export function mountIntelPage() {
  const copied = document.querySelector<HTMLElement>('[data-copied-label]')?.dataset.copiedLabel;
  mountCopy(copied ?? 'OK');
  mountFilter<IntelFilterState>({
    fromForm(form) {
      const d = new FormData(form);
      return {
        onlineOnly: d.get('status') === 'online',
        network: (d.get('rede') as Network) || null,
        query: String(d.get('q') ?? ''),
      };
    },
    toForm(form, s) {
      (form.elements.namedItem('q') as HTMLInputElement).value = s.query;
      (form.elements.namedItem('status') as HTMLInputElement).checked = s.onlineOnly;
      form.querySelector<HTMLInputElement>(`[name=rede][value="${s.network ?? ''}"]`)!.checked =
        true;
    },
    read: readIntelState,
    write: writeIntelState,
    matches(row, s) {
      const d = row.dataset;
      return matchesIntel(
        {
          name: d.name!,
          addresses: d.addresses!,
          online: d.online === 'true',
          networks: d.networks!.split(' ') as Network[],
        },
        s,
      );
    },
  });
}
