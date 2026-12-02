import type { Cost, Format, Input, Lang } from '../schemas/catalog';
import type { DarkwebKind, LocationType } from '../schemas/intel';
import type { Exposure, Network } from './intel-filter';

export const DEFAULT_LANG: Lang = 'pt';

export const REPO_URL = 'https://github.com/ThreatLinks/ThreatLinks.github.io';

export const HTML_LANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en-US' };
export const OG_LOCALE: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US' };
/** The name of each language in that language, for the switcher. */
export const LANG_NAME: Record<Lang, string> = { pt: 'Português', en: 'English' };

/** Route of each page per language. Paths are relative to the site base. */
export const ROUTES = {
  home: { pt: '/', en: '/en/' },
  ransomware: { pt: '/ransomware/', en: '/en/ransomware/' },
  darkweb: { pt: '/dark-web/', en: '/en/dark-web/' },
  opsec: { pt: '/opsec/', en: '/en/opsec/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof ROUTES;

export const COST_LABEL: Record<Lang, Record<Cost, string>> = {
  pt: { free: 'Grátis', freemium: 'Freemium', paid: 'Pago' },
  en: { free: 'Free', freemium: 'Freemium', paid: 'Paid' },
};

export const COST_TITLE: Record<Lang, Record<Cost, string>> = {
  pt: { free: 'Grátis', freemium: 'Grátis com plano pago', paid: 'Pago' },
  en: { free: 'Free', freemium: 'Free with a paid plan', paid: 'Paid' },
};

export const FORMAT_LABEL: Record<Lang, Record<Format, string>> = {
  pt: {
    tracker: 'Rastreador',
    database: 'Base de dados',
    search: 'Buscador',
    scanner: 'Varredura',
    sandbox: 'Sandbox',
    lookup: 'Consulta',
    explorer: 'Explorador',
    framework: 'Framework',
    platform: 'Plataforma',
    tool: 'Ferramenta',
    feed: 'Feed',
    blog: 'Blog',
    library: 'Coleção',
    guide: 'Guia',
  },
  en: {
    tracker: 'Tracker',
    database: 'Database',
    search: 'Search engine',
    scanner: 'Scanner',
    sandbox: 'Sandbox',
    lookup: 'Lookup',
    explorer: 'Explorer',
    framework: 'Framework',
    platform: 'Platform',
    tool: 'Tool',
    feed: 'Feed',
    blog: 'Blog',
    library: 'Collection',
    guide: 'Guide',
  },
};

export const INPUT_LABEL: Record<Lang, Record<Input, string>> = {
  pt: {
    ip: 'IP',
    domain: 'Domínio',
    url: 'URL',
    hash: 'Hash',
    file: 'Arquivo',
    email: 'E-mail',
    username: 'Usuário',
    phone: 'Telefone',
    wallet: 'Carteira',
    cve: 'CVE',
  },
  en: {
    ip: 'IP',
    domain: 'Domain',
    url: 'URL',
    hash: 'Hash',
    file: 'File',
    email: 'Email',
    username: 'Username',
    phone: 'Phone',
    wallet: 'Wallet',
    cve: 'CVE',
  },
};

export const LOCATION_LABEL: Record<Lang, Record<LocationType, string>> = {
  pt: { DLS: 'Vazamento', Chat: 'Negociação', Files: 'Arquivos' },
  en: { DLS: 'Leak site', Chat: 'Negotiation', Files: 'Files' },
};

export const NETWORK_LABEL: Record<Lang, Record<Network, string>> = {
  pt: { onion: 'Onion', clearnet: 'Web comum' },
  en: { onion: 'Onion', clearnet: 'Clear web' },
};

export const KIND_TITLE: Record<Lang, Record<DarkwebKind, string>> = {
  pt: { forum: 'Fóruns', search: 'Buscadores onion' },
  en: { forum: 'Forums', search: 'Onion search engines' },
};

export const KIND_SUMMARY: Record<Lang, Record<DarkwebKind, string>> = {
  pt: {
    forum:
      'Fóruns de hacking, venda de acessos, vazamentos e fraude, na web comum e em serviços onion. Muitos pedem cadastro, convite ou pagamento.',
    search:
      'Buscadores que só funcionam dentro do Tor. Os resultados mudam muito de um para outro, então vale consultar mais de um.',
  },
  en: {
    forum:
      'Forums for hacking, access sales, leaks and fraud, on the clear web and as onion services. Many require registration, an invite or payment.',
    search:
      'Search engines that only work inside Tor. Results vary a lot between them, so it is worth checking more than one.',
  },
};

export const EXPOSURE_LABEL: Record<Lang, Record<Exposure, string>> = {
  pt: { 1: 'Aberto', 2: 'Cautela', 3: 'Isolar' },
  en: { 1: 'Open', 2: 'Caution', 3: 'Isolate' },
};

export const EXPOSURE_TITLE: Record<Lang, Record<Exposure, string>> = {
  pt: {
    1: 'Site público de pesquisa ou busca',
    2: 'Site de criminosos na web comum: navegador isolado e conta descartável',
    3: 'Serviço onion: Tor dentro de uma máquina virtual descartável',
  },
  en: {
    1: 'Public research or search site',
    2: 'Criminal site on the clear web: isolated browser and throwaway account',
    3: 'Onion service: Tor inside a disposable virtual machine',
  },
};

export const UI = {
  pt: {
    skip: 'Pular para o conteúdo',
    navLabel: 'Principal',
    navTools: 'Ferramentas',
    navRansomware: 'Ransomware',
    navDarkweb: 'Dark web',
    navOpsec: 'OPSEC',
    theme: 'Alternar tema claro e escuro',
    langSwitch: 'Idioma',
    homeTitle: 'ThreatLinks: links para inteligência de ameaças e OSINT',
    homeDescription: (n: number) =>
      `${n} ferramentas de CTI e OSINT por disciplina: ransomware, dark web, IOCs, malware, vazamentos, criptomoedas e mais, com custo e se pedem cadastro.`,
    h1: 'Links para inteligência de ameaças e OSINT',
    intro: (n: number) =>
      `${n} ferramentas que um analista de CTI abre toda semana, separadas pela disciplina de coleta. Endereços de sites de vazamento de ransomware e de fóruns ficam nas páginas próprias, desarmados e com a data em que foram conferidos.`,
    introLink: 'Antes de visitar, leia o guia de OPSEC',
    filtersLabel: 'Filtrar ferramentas',
    input: 'Tenho um',
    inputs: 'Aceita',
    cost: 'Custo',
    access: 'Acesso',
    noAccount: 'Sem cadastro',
    account: 'Pede conta',
    format: 'Formato',
    all: 'Todos',
    query: 'Filtrar por nome ou descrição (atalho /)',
    count: (n: number) => (n === 1 ? '1 ferramenta' : `${n} ferramentas`),
    categories: 'Disciplinas',
    empty: 'Nenhuma ferramenta com esses filtros.',
    emptyIntel: 'Nenhum endereço com esses filtros.',
    toolsChecked: (d: string) => `Links abertos e conferidos em ${d}.`,
    export: 'Baixar a lista',
    footerReport: 'Reportar link quebrado',
    reset: 'Limpar filtros',
    status: 'Status',
    onlineOnly: 'Só no ar',
    network: 'Rede',
    queryIntel: 'Filtrar por nome ou endereço (atalho /)',
    online: 'No ar',
    offline: 'Fora do ar',
    exposure: 'Exposição',
    copy: 'Copiar',
    copied: 'Copiado',
    copyLabel: (name: string) => `Copiar endereço de ${name}`,
    profile: 'Perfil',
    addresses: 'Endereços',
    checked: (d: string, src: string) => `Conferido em ${d} por ${src}.`,
    warn: 'Os endereços estão desarmados (hxxp, [.]) para não abrir por engano. O botão copia o endereço real. Visite só de uma máquina virtual descartável, pelo Tor, sem baixar nada.',
    ransomwareTitle: 'Sites de grupos de ransomware | ThreatLinks',
    ransomwareDescription: (n: number) =>
      `Endereços onion de ${n} grupos de ransomware: sites de vazamento, negociação e arquivos, com status, a partir do ransomware.live.`,
    ransomwareH1: 'Sites de grupos de ransomware',
    ransomwareIntro:
      'Sites de vazamento (DLS), portais de negociação e servidores de arquivos de cada grupo. O nome leva ao perfil no ransomware.live, com vítimas, TTPs e histórico.',
    groupCount: (n: number) => (n === 1 ? '1 grupo' : `${n} grupos`),
    groups: 'Grupos',
    darkwebTitle: 'Fóruns e buscadores da dark web | ThreatLinks',
    darkwebDescription: (n: number) =>
      `${n} fóruns de cibercrime e buscadores onion com status, a partir da lista deepdarkCTI.`,
    darkwebH1: 'Fóruns e buscadores da dark web',
    darkwebIntro:
      'Onde vazamentos, acessos e ferramentas são anunciados antes de aparecer em qualquer relatório. Muitos fóruns trocam de domínio depois de apreensões; confira o status antes de ir.',
    siteCount: (n: number) => (n === 1 ? '1 endereço' : `${n} endereços`),
    sections: 'Seções',
    footerAbout: 'Links para inteligência de ameaças e OSINT, por disciplina de coleta.',
    footerSite: 'Site',
    footerProject: 'Projeto',
    footerCode: 'Código no GitHub',
    footerSuggest: 'Sugerir um link',
    footerNote:
      'Seleção feita à mão para pesquisa e defesa, sem links patrocinados, sem cookies e sem rastreamento. Listar um site não é endosso. Acessar e interagir com fóruns e sites criminosos pode ser crime e expõe você; siga a política da sua organização e a lei do seu país.',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main',
    navTools: 'Tools',
    navRansomware: 'Ransomware',
    navDarkweb: 'Dark web',
    navOpsec: 'OPSEC',
    theme: 'Switch between light and dark theme',
    langSwitch: 'Language',
    homeTitle: 'ThreatLinks: links for threat intelligence and OSINT',
    homeDescription: (n: number) =>
      `${n} CTI and OSINT tools by discipline: ransomware, dark web, IOCs, malware, leaks, cryptocurrency and more, with cost and whether they need an account.`,
    h1: 'Links for threat intelligence and OSINT',
    intro: (n: number) =>
      `${n} tools a CTI analyst opens every week, grouped by collection discipline. Addresses of ransomware leak sites and forums have their own pages, defanged and dated with when they were checked.`,
    introLink: 'Before visiting, read the OPSEC guide',
    filtersLabel: 'Filter tools',
    input: 'I have a',
    inputs: 'Accepts',
    cost: 'Cost',
    access: 'Access',
    noAccount: 'No account',
    account: 'Needs account',
    format: 'Format',
    all: 'All',
    query: 'Filter by name or description (shortcut /)',
    count: (n: number) => (n === 1 ? '1 tool' : `${n} tools`),
    categories: 'Disciplines',
    empty: 'No tools match these filters.',
    emptyIntel: 'No addresses match these filters.',
    toolsChecked: (d: string) => `Links opened and checked on ${d}.`,
    export: 'Download the list',
    footerReport: 'Report a broken link',
    reset: 'Clear filters',
    status: 'Status',
    onlineOnly: 'Up only',
    network: 'Network',
    queryIntel: 'Filter by name or address (shortcut /)',
    online: 'Up',
    offline: 'Down',
    exposure: 'Exposure',
    copy: 'Copy',
    copied: 'Copied',
    copyLabel: (name: string) => `Copy address of ${name}`,
    profile: 'Profile',
    addresses: 'Addresses',
    checked: (d: string, src: string) => `Checked on ${d} by ${src}.`,
    warn: 'Addresses are defanged (hxxp, [.]) so they cannot be opened by accident. The button copies the real address. Visit only from a disposable virtual machine, over Tor, without downloading anything.',
    ransomwareTitle: 'Ransomware group sites | ThreatLinks',
    ransomwareDescription: (n: number) =>
      `Onion addresses for ${n} ransomware groups: leak sites, negotiation portals and file servers, with status, from ransomware.live.`,
    ransomwareH1: 'Ransomware group sites',
    ransomwareIntro:
      'Each group’s data leak sites (DLS), negotiation portals and file servers. The name links to its ransomware.live profile, with victims, TTPs and history.',
    groupCount: (n: number) => (n === 1 ? '1 group' : `${n} groups`),
    groups: 'Groups',
    darkwebTitle: 'Dark web forums and search engines | ThreatLinks',
    darkwebDescription: (n: number) =>
      `${n} cybercrime forums and onion search engines with status, from the deepdarkCTI list.`,
    darkwebH1: 'Dark web forums and search engines',
    darkwebIntro:
      'Where leaks, access and tools are advertised before they show up in any report. Many forums change domains after seizures; check the status before you go.',
    siteCount: (n: number) => (n === 1 ? '1 address' : `${n} addresses`),
    sections: 'Sections',
    footerAbout: 'Links for threat intelligence and OSINT, by collection discipline.',
    footerSite: 'Site',
    footerProject: 'Project',
    footerCode: 'Code on GitHub',
    footerSuggest: 'Suggest a link',
    footerNote:
      'Picked by hand for research and defense, with no sponsored links, no cookies and no tracking. Listing a site is not an endorsement. Accessing and interacting with criminal forums and sites can be a crime and exposes you; follow your organization’s policy and your country’s law.',
  },
} satisfies Record<Lang, Record<string, unknown>>;
