<p align="center">
  <img src="docs/brand/logo.webp" alt="ThreatLinks" width="560">
</p>

<p align="center">
  Links for threat intelligence and OSINT, by collection discipline.
</p>

---

ThreatLinks is a directory of links for threat intelligence and OSINT, by collection discipline: ransomware trackers and group leak sites, dark web forums and search engines, indicators, malware, exposed infrastructure, vulnerabilities, TTPs, leaks, people, dorks, cryptocurrency and reports.

ThreatLinks follows the same spec as [englishmap](https://github.com/englishmap/englishmap.github.io) and [NewsMapp](https://github.com/newsmapp/newsmapp.github.io): a static, bilingual directory with a validated catalog and no tracking.

The site is available in Brazilian Portuguese (`/`) and English (`/en/`). It is free and non-commercial, with no ads, affiliate links or tracking.

## Features

- 242 hand-picked tools in 19 disciplines, each with its format, the kinds of indicator it accepts and whether it needs an account. Paid tools are tagged.
- Start from what you have: pick IP, domain, URL, hash, file, email, username, phone, wallet or CVE and see only the tools that accept it. Filters by indicator, cost, access and text are kept in the URL, and `/` jumps to the search box.
- Every list can be downloaded: [`/data/catalog.json`](https://threatlinks.github.io/data/catalog.json), [`/data/catalog.csv`](https://threatlinks.github.io/data/catalog.csv), [`/data/ransomware.json`](https://threatlinks.github.io/data/ransomware.json) and [`/data/darkweb.json`](https://threatlinks.github.io/data/darkweb.json).
- Ransomware group sites: leak sites, negotiation portals and file servers for 163 groups, with up or down status, from [ransomware.live](https://www.ransomware.live/).
- Dark web forums and onion search engines: 416 addresses with status, from [deepdarkCTI](https://github.com/fastfire/deepdarkCTI).
- Adversary addresses are never clickable. They are shown defanged (`hxxp://…[.]onion`) with a copy button, and each one has an exposure rating (open, caution, isolate).
- An OPSEC guide for visiting leak sites and forums: authorization, isolated environment, research identities, collection and sharing.
- Light and dark themes, and no third-party requests at runtime.

## How it works

The curated catalog lives in [`data/catalog.json`](data/catalog.json). The ransomware and dark web lists are snapshots in `data/`, written by `tools/sync-*.ts` from their public sources. Everything is validated by [Zod](https://zod.dev/) schemas at build time, so a malformed entry fails the build. [Astro](https://astro.build/) turns it into a fully static site. GitHub Actions checks, builds and publishes it to GitHub Pages on every push to `main`, and once a day with fresh snapshots.

## Getting started

Requirements: Node.js 24 and pnpm 10 (or `mise install`).

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm check        # formatting, types, data schemas and tests
pnpm sync         # refresh data/ransomware.json and data/darkweb.json
pnpm links        # open every catalog link and list the ones that fail
pnpm build        # outputs dist/
```

## Project structure

```
data/catalog.json     Curated tools: categories and resources
data/ransomware.json  Snapshot from ransomware.live (pnpm sync)
data/darkweb.json     Snapshot from deepdarkCTI (pnpm sync)
tools/                Snapshot sync scripts
src/schemas/          Data schemas
src/lib/              Pure logic: catalog, filters, defanging, i18n strings and routes, paths
src/components/       UI components
src/pages/            Routes: / and /en/ (tools), /ransomware/, /dark-web/, /opsec/, 404
docs/                 Design brief, decisions (ADRs) and brand files (docs/brand/README.md)
```

## Adding a tool

Add an object to `data/catalog.json` with `id`, `name`, `url` (https), `category`, `format` (one of the keys in `src/schemas/constants.ts`), `summary` with `pt` and `en` texts (up to 200 characters each), `cost` (`free`, `freemium` or `paid`), `account` (`true` if the useful part needs an account) and `inputs` (the indicator types it accepts, from `src/schemas/constants.ts`), then run `pnpm check`. You can also use the [suggestion form](https://github.com/ThreatLinks/ThreatLinks.github.io/issues/new?template=suggest-link.yml) or [report a broken link](https://github.com/ThreatLinks/ThreatLinks.github.io/issues/new?template=broken-link.yml).

A tool gets listed if it is useful for CTI or OSINT work, it is online, and its cost and access have been checked on its own site. Sponsored entries are not accepted. Leak site and forum addresses are not added by hand; they come from the sync sources.

## Inspirations

Besides englishmap and NewsMapp, ThreatLinks borrows from these projects:

- [OSINT Framework](https://osintframework.com/): starting from the input you have, and marking tools that need registration.
- [OSINT Deck](https://github.com/ShortTimeNoSee/OSINT-Deck): cost per entry, a last-checked date and a suggestion form.
- [Open Source Threat Intel Feeds](https://github.com/Bert-JanP/Open-Source-Threat-Intel-Feeds): feeds grouped by indicator type, and a machine-readable export.
- [Open-source tools for CTI](https://github.com/BushidoUK/Open-source-tools-for-CTI) and [awesome-threat-intelligence](https://github.com/hslatman/awesome-threat-intelligence): coverage of feeds, standards (STIX, TLP) and OPSEC.
- [RansomLook](https://www.ransomlook.io/) and [ransomware.live](https://www.ransomware.live/): open data and per-address status for leak sites.

## Responsible use

ThreatLinks is for research and defense. Listing a site is not an endorsement. Accessing and interacting with criminal forums and leak sites can be illegal and exposes you; follow your organization's policy and your country's law, and read the OPSEC guide first.

## License

- Code: [MIT](LICENSE).
- Content (the curated catalog, the OPSEC guide and the interface copy): [CC BY 4.0](LICENSE-CONTENT).
- The ThreatLinks logo and symbol are the project's marks and are not covered by either license.
- The ransomware and dark web snapshots belong to their sources (ransomware.live and deepdarkCTI), credited on each page. See [LICENSE-CONTENT](LICENSE-CONTENT).
