# Brief e plano de design

## Brief

1. **Quem e qual tarefa.** Um analista de CTI ou OSINT no meio de uma investigação, que precisa achar rápido a ferramenta certa ou o endereço atual do site de vazamento de um grupo.
2. **Conteúdo real.** 136 ferramentas em 14 disciplinas (6 a 17 por disciplina), cada uma marcada com os tipos de indicador que aceita; 163 grupos de ransomware com 1 a 10 endereços cada; 416 fóruns e buscadores. Endereços onion v3 têm 56 caracteres antes de `.onion`.
3. **Elemento principal.** A linha: nome, o que é e como acessar com segurança.
4. **Mundo do assunto.** O relatório de inteligência: marcações de seção como `(U//FOUO)` e indicadores desarmados (`hxxp`, `[.]`). A marca é Anúbis acorrentado, o guardião que pesa o que passa: traço fino em teal e verde sobre quase preto (`docs/brand/`).
5. **Densidade e cena.** Consulta rápida, quase sempre no desktop, às vezes à noite. O tema segue o sistema, com alternância persistida.

Modos: **Operate** nas três listas, **Read** no guia de OPSEC. Nada vende.

## Plano

Cores (OKLCH, temas compostos separadamente), tiradas da logo: o tema escuro usa o quase preto dela (`#121312`); o claro, papel frio e tinta grafite. O teal da logo (`--signal`) tem uma só função: ação, foco e item atual. O verde da logo (`--brand-green`) só aparece na marca. O verde de "no ar" é outro tom e sempre vem com texto. O símbolo é traço claro feito para fundo escuro; no tema claro ele é escurecido por filtro (`--symbol-filter`).

Tipos: a fonte do sistema para interface e dados (zero download). IBM Plex Mono só para endereços, porque separa 0/O e 1/l numa string de 56 caracteres que o analista vai conferir. Escala de cerca de 1,2.

```
ThreatLinks                       Ferramentas  Ransomware  Dark web  OPSEC | English  ◐
Links para inteligência de ameaças e OSINT
Parágrafo curto
Custo [Todos Grátis Freemium Pago]  Acesso [Sem cadastro]  [Filtrar…]   122 ferramentas
RANSOM   7 │ (RANSOM) Ransomware
TOR      7 │ Quem está extorquindo quem…
IOC     17 │ ─────────────────────────────────────────────────────────
…          │ ransomware.live        Rastreador   Sem cadastro   Freemium
```

Assinatura: cada seção é uma marcação de parágrafo de relatório, `(FININT) Criptomoedas`, e o índice lateral lista os códigos. Nas páginas de ransomware e dark web, os endereços aparecem desarmados como num relatório, com botão de copiar e uma escala de exposição de três células: Aberto, Cautela, Isolar.

Raio de 3 px só em controles; sem sombras; separação por réguas de 1 px.

## Ataque ao plano

- Um prompt parecido para outro produto daria a mesma coisa? As marcações de disciplina, o desarme de endereços e a escala de exposição só fazem sentido em CTI.
- O escuro quase preto com teal fica perto do clichê de "terminal hacker"; vale porque vem da marca, e o teal é dessaturado e restrito a ação. Evitado: verde ácido, monoespaçada como fantasia (ela só aparece em endereços), cards com ícone, rótulos em caixa alta espaçada.
- Mudou na revisão: o nome do grupo deixou de linkar para o site de vazamento e passou a linkar para o perfil no rastreador; endereço adversário nunca é clicável.
