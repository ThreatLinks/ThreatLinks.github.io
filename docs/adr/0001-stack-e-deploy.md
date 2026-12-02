# 0001 — Astro estático no GitHub Pages, com snapshots diários

## Contexto

O site é um catálogo que muda por commit, sem login nem dados de usuário. Duas listas (sites de ransomware e fóruns da dark web) mudam todo dia e já são mantidas por rastreadores públicos.

## Decisão

A mesma pilha do englishmap: Astro com saída estática, dados em JSON validados por Zod no build, filtros em TypeScript puro no cliente, deploy no GitHub Pages via Actions.

As listas voláteis não são editadas à mão. `tools/sync-ransomware.ts` (API do ransomware.live) e `tools/sync-darkweb.ts` (listas do deepdarkCTI) geram snapshots validados. O workflow roda todo dia, atualiza os snapshots e publica; se uma fonte cair, o snapshot do repositório continua valendo.

## Alternativas rejeitadas

- **Buscar as listas no navegador:** expõe o visitante a terceiros e quebra a regra de nenhuma requisição externa em tempo de execução.
- **Manter endereços onion à mão:** fica desatualizado em dias e abre espaço para endereço errado ou clone de phishing.
- **Links clicáveis para infraestrutura adversária:** um clique por engano fora do Tor vaza o IP do analista. Os endereços ficam desarmados, com botão de copiar.

## Consequências

Adicionar uma ferramenta é editar `data/catalog.json` e abrir um PR. Adicionar uma fonte de endereços é escrever um `tools/sync-*.ts` e um schema. O status na página tem até um dia de atraso, e a data da coleta aparece ao lado.
