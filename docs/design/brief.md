# Brief e plano de design

## Brief

1. **Quem e qual tarefa.** Um analista de CTI ou OSINT no meio de uma investigação, que precisa achar rápido a ferramenta certa ou o endereço atual do site de vazamento de um grupo.
2. **Conteúdo real.** 136 ferramentas em 14 disciplinas (6 a 17 por disciplina), cada uma marcada com os tipos de indicador que aceita; 163 grupos de ransomware com 1 a 10 endereços cada; 416 fóruns e buscadores. Endereços onion v3 têm 56 caracteres antes de `.onion`.
3. **Elemento principal.** A linha: nome, o que é e como acessar com segurança.
4. **Mundo do assunto.** O relatório de inteligência: marcações de seção como `(U//FOUO)` e indicadores desarmados (`hxxp`, `[.]`). A marca é Anúbis acorrentado, o guardião que pesa o que passa: traço fino em teal e verde sobre quase preto (`docs/brand/`).
5. **Densidade e cena.** Consulta rápida, quase sempre no desktop, às vezes à noite. O tema segue o sistema, com alternância persistida.

Modos: **Operate** nas três listas, **Read** no guia de OPSEC. Nada vende.

## Plano

Referências estudadas (prints em 2 de dezembro de 2026): farol.build (um conceito, uma cor tirada dele, título leve e grande), rauno.me (um único objeto como assinatura), thedfirreport.com (título leve, linha de conexão) e streia.com.br (compromisso total com o conceito). Ficou o método, não a aparência.

Conceito: **Anúbis acorrentado**, da logo. O guardião da passagem para o submundo, que é a dark web; a corrente é o "Links" do nome. Tudo o que se escolhe na interface é um elo.

Cores (OKLCH), tiradas da logo: o escuro é o padrão e usa o quase preto dela (`#121312`); o claro é opção persistida, para luz do dia e impressão. O teal (`--signal`) tem uma só função: ação, foco, seleção e seção atual. O verde (`--brand-green`) só aparece na marca. O verde de "no ar" é outro tom e sempre vem com texto. O símbolo é traço claro feito para fundo escuro; no tema claro ele é escurecido por filtro (`--symbol-filter`).

Tipos: Lexend em peso 300 para títulos e 500 para nomes e marca, por ser a sans geométrica mais próxima do logotipo. Fonte do sistema para interface e dados. IBM Plex Mono só para endereços, porque separa 0/O e 1/l numa string de 56 caracteres.

```
[símbolo] ThreatLinks              Ferramentas  Ransomware  Dark web  OPSEC | English  ◐
Links para inteligência                                    ┌──────────────┐
de ameaças e OSINT            (Lexend 300, 60 px)          │   Anúbis     │
Parágrafo curto                                            │  acorrentado │
Tenho um (Todos)(IP)(Domínio)(URL)(Hash)…   ← elos ovais   └──────────────┘
Custo (Todos)(Grátis)(Freemium)(Pago)  Acesso (Sem cadastro)  (Filtrar… /)  136 ferramentas
 0 RANSOM  8 │ (RANSOM) Ransomware
 ┃           │ ─────────────────────────────────────────────────────────
 0 TOR     7 │ ransomware.live        Rastreador   Sem cadastro   Freemium
 ┃           │
 ◉ IOC    17 │   ← o elo da seção lida acende em teal
```

Assinatura: a corrente. No desktop, o índice lateral é uma corrente vertical (elo oval de pé, elo de perfil entre eles) e o elo da seção em leitura acende. Filtros, busca e botões de copiar são ovais. O Anúbis grande aparece uma vez, na abertura das ferramentas. Nas páginas de ransomware e dark web, os endereços aparecem desarmados como num relatório, com escala de exposição de três células: Aberto, Cautela, Isolar.

Sem sombras; separação por réguas de 1 px; traço de 1,5 px nos elos, como o traço da logo.

## Ataque ao plano

- Um prompt parecido para outro produto daria a mesma coisa? A corrente só faz sentido num site chamado ThreatLinks com essa logo; as marcações de disciplina e o desarme de endereços só fazem sentido em CTI.
- O escuro quase preto com teal fica perto do clichê de "terminal hacker"; vale porque vem da marca. O teal é dessaturado e restrito a estado, e não há monoespaçada fora dos endereços.
- Mudou na revisão: a primeira versão herdava a estrutura do englishmap (fonte do sistema em negrito, fichas quadradas, índice de texto) e não tinha identidade própria. O nome do grupo leva ao perfil no rastreador; endereço adversário nunca é clicável.
