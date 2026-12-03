<div align="center">

# Indie Label Legal Kit

**Suíte jurídica bilíngue para a indústria musical**  
**Bilingual legal suite for the music industry**

*Contratos • Cláusulas • Agentes de IA • Base legal verificada*  
*Contracts • Clauses • AI agents • Verified legal knowledge base*

[![Validate Plugin](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml/badge.svg)](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml)
![Version](https://img.shields.io/badge/version-2.0.0-111827)
![Bilingual](https://img.shields.io/badge/language-PT--BR%20%7C%20EN-0A7EA4)
![License](https://img.shields.io/badge/license-MIT-2E7D32)
![Focus](https://img.shields.io/badge/focus-music%20contracts-8B5CF6)

<br/>

[**Português (BR)**](#português-br) · [**English**](#english)

</div>

---

> ⚠️ **Aviso legal / Legal notice**  
> **PT-BR:** Este projeto é um ponto de partida técnico-jurídico. Não é aconselhamento jurídico e não substitui revisão por advogado licenciado na jurisdição aplicável.  
> **EN:** This project is a technical/legal starting point. It is not legal advice and does not replace review by a lawyer licensed in the applicable jurisdiction.

---

# Português (BR)

## Visão geral

O **Indie Label Legal Kit** é um kit open-source para criar, revisar e negociar contratos da indústria musical com mais clareza, segurança e consistência. Ele foi desenhado para funcionar tanto como **skill/agente de IA** quanto como base estruturada de templates, cláusulas e referências verificadas.

## Para quem é

| Público | Valor principal |
|---|---|
| **Selos independentes** | Padronizam contratos, reduzem risco e ganham velocidade. |
| **Editoras musicais** | Organizam cessão, administração, splits, sync e repasses. |
| **Artistas e managers** | Entendem riscos antes de assinar e negociam com mais confiança. |
| **Produtores e beatmakers** | Separam obra, fonograma, split e autorizações de uso. |
| **Distribuidoras** | Definem escopo, takedown, relatórios, deduções e responsabilidades. |
| **Desenvolvedores e times de IA** | Integram agentes, validam schema/frontmatter e automatizam fluxos jurídicos. |

## Destaques da v2

<table>
<tr>
<td width="50%">

### Base legal verificada
- `raw_sources/` para textos oficiais (ignorado no Git)
- `sources_manifest.json` com status `verified/pending/blocked`
- Sínteses PT/EN em `public_official/`

</td>
<td width="50%">

### Anti-alucinação por padrão
- Citar apenas dispositivo/fonte verificada
- Marcar `[pending]` quando não houver base
- Sem jurisprudência inventada
- Sem dados pessoais reais

</td>
</tr>
<tr>
<td width="50%">

### Bilíngue de verdade
- Templates canônicos em `templates/` (PT-BR)
- Espelhos em `templates/en/` (EN)
- Mesma numeração de cláusulas para leitura lado a lado

</td>
<td width="50%">

### Pronto para agentes
- Skill principal em `SKILL.md`
- Agentes nativos em `.claude/agents` e `.opencode/agents`
- Fluxos para redação, revisão, estratégia e negociação

</td>
</tr>
</table>

## O que o kit cobre

### Contratos
- Licença artística e fonográfica
- Licença de fonograma
- Edição musical (cessão/administração)
- Distribuição digital
- Sincronização (master + obra)
- NDA bilateral
- Split sheet
- Administração de direitos e catálogo

### Cláusulas modulares
`royalties.md` · `recoup.md` · `audit.md` · `termination.md` · `liability.md` · `moral_rights.md` · `ai_and_technology.md` · `data_protection.md`

### Capacidades
- **Redação:** gera contratos completos a partir de templates e cláusulas.
- **Revisão:** identifica riscos, lacunas e sugere redação alternativa.
- **Estratégia:** compara modelos de deal com trade-offs explícitos.
- **Negociação:** apoia postura agressiva, equilibrada ou favorável ao artista.

## Estrutura do projeto

```text
.
├── .claude/agents/music-legal.md
├── .opencode/agents/music-legal.md
├── .github/workflows/validate-plugin.yml
├── schema/contract_schema.json
├── scripts/validate_plugin.py
└── indie-label-legal-kit/
    └── plugins/indie-label-legal-kit/
        └── skills/legal-kit/
            ├── SKILL.md
            ├── agents/
            ├── scripts/
            ├── templates/            # PT-BR
            │   └── en/               # EN
            ├── templates_bilingual/  # índice/glossário
            ├── clauses/
            └── references/legal_library/
                ├── sources_manifest.json
                ├── raw_sources/      # gitignored
                ├── public_official/
                ├── public_sanitized/
                ├── extended/
                ├── licensed/
                └── own_contracts/    # gitignored
```

## Como usar

### Instalação como plugin (Claude Code)
```text
/plugin marketplace add uaigoiano-max/indie-label-legal-kit
/plugin install indie-label-legal-kit@indie-label-legal-kit
```

### Uso como skill/agente
- **Skill:** `indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/`
- **Agentes nativos:** `.claude/agents/music-legal.md` e `.opencode/agents/music-legal.md`

### Validação local
```bash
python scripts/validate_plugin.py
```

## Guardrails essenciais

- Não citar artigo, prazo, tributo ou percentual sem fonte verificada.
- Marcar `[pending]` quando a base não estiver verificada.
- Não renunciar direitos morais onde forem inalienáveis. `[Lei 9.610/98, Arts. 24, 27]`
- Não autorizar IA, voz ou imagem por cláusula genérica. `[Lei 9.610/98, Art. 4º]`
- Tratar dados pessoais com base legal e minimização. `[Lei 13.709/2018]`
- Usar placeholders — nunca dados pessoais reais.

## Sugestões de nome do repositório

O nome atual é claro e funciona bem. Alternativas possíveis:

| Nome | Quando faz sentido |
|---|---|
| `indie-label-legal-kit` | **Atual/recomendado.** Direto, descritivo, já instalado por usuários. |
| `music-legal-kit` | Se quiser ampliar o posicionamento para toda a indústria musical. |
| `artist-label-legal-kit` | Se quiser enfatizar a relação artista-selo. |
| `rights-and-contracts-kit` | Se quiser focar mais em direitos e contratos do que em “label”. |

---

# English

## Overview

**Indie Label Legal Kit** is an open-source toolkit for drafting, reviewing, and negotiating music-industry contracts with more clarity, safety, and consistency. It is designed to work both as an **AI skill/agent** and as a structured base of templates, clauses, and verified references.

## Who it's for

| Audience | Core value |
|---|---|
| **Indie labels** | Standardize contracts, reduce risk, and move faster. |
| **Music publishers** | Organize assignment, administration, splits, sync, and payouts. |
| **Artists & managers** | Understand risks before signing and negotiate with confidence. |
| **Producers & beatmakers** | Separate composition, master, split, and usage permissions. |
| **Distributors** | Define scope, takedown, reporting, deductions, and responsibilities. |
| **Developers & AI teams** | Integrate agents, validate schema/frontmatter, and automate legal workflows. |

## v2 highlights

<table>
<tr>
<td width="50%">

### Verified legal base
- `raw_sources/` for official source texts (gitignored)
- `sources_manifest.json` with `verified/pending/blocked` status
- PT/EN syntheses in `public_official/`

</td>
<td width="50%">

### Anti-hallucination by default
- Cite only verified legal sources/devices
- Mark `[pending]` when basis is missing
- No invented case law
- No real personal data

</td>
</tr>
<tr>
<td width="50%">

### Truly bilingual
- Canonical PT-BR templates in `templates/`
- EN mirrors in `templates/en/`
- Identical clause numbering for side-by-side reading

</td>
<td width="50%">

### Agent-ready
- Main skill in `SKILL.md`
- Native agents in `.claude/agents` and `.opencode/agents`
- Workflows for drafting, review, strategy, and negotiation

</td>
</tr>
</table>

## What the kit covers

### Contracts
- Artist & master licence
- Phonogram licence
- Music publishing (assignment/administration)
- Digital distribution
- Synchronisation (master + composition)
- Mutual NDA
- Split sheet
- Rights & catalogue administration

### Modular clauses
`royalties.md` · `recoup.md` · `audit.md` · `termination.md` · `liability.md` · `moral_rights.md` · `ai_and_technology.md` · `data_protection.md`

### Capabilities
- **Drafting:** generates complete contracts from templates and clauses.
- **Review:** identifies risks, gaps, and proposes alternative wording.
- **Strategy:** compares deal models with explicit trade-offs.
- **Negotiation:** supports aggressive, balanced, or artist-friendly posture.

## Project structure

```text
.
├── .claude/agents/music-legal.md
├── .opencode/agents/music-legal.md
├── .github/workflows/validate-plugin.yml
├── schema/contract_schema.json
├── scripts/validate_plugin.py
└── indie-label-legal-kit/
    └── plugins/indie-label-legal-kit/
        └── skills/legal-kit/
            ├── SKILL.md
            ├── agents/
            ├── scripts/
            ├── templates/            # PT-BR
            │   └── en/               # EN mirrors
            ├── templates_bilingual/  # index/glossary
            ├── clauses/
            └── references/legal_library/
                ├── sources_manifest.json
                ├── raw_sources/      # gitignored
                ├── public_official/
                ├── public_sanitized/
                ├── extended/
                ├── licensed/
                └── own_contracts/    # gitignored
```

## How to use

### Install as a Claude Code plugin
```text
/plugin marketplace add uaigoiano-max/indie-label-legal-kit
/plugin install indie-label-legal-kit@indie-label-legal-kit
```

### Use as skill/agent
- **Skill:** `indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/`
- **Native agents:** `.claude/agents/music-legal.md` and `.opencode/agents/music-legal.md`

### Local validation
```bash
python scripts/validate_plugin.py
```

## Core guardrails

- Do not cite articles, deadlines, taxes, or percentages without a verified source.
- Mark `[pending]` where the basis is not verified.
- Do not waive moral rights where inalienable. `[Lei 9.610/98, Arts. 24, 27]`
- Do not authorize AI, voice, or likeness through generic clauses. `[Lei 9.610/98, Art. 4]`
- Handle personal data with proper legal basis and minimization. `[Lei 13.709/2018]`
- Use placeholders — never real personal data.

## Repository name suggestions

The current name is clear and works well. Possible alternatives:

| Name | When it makes sense |
|---|---|
| `indie-label-legal-kit` | **Current/recommended.** Clear, descriptive, already used by installs/links. |
| `music-legal-kit` | If you want broader positioning across the whole music industry. |
| `artist-label-legal-kit` | If you want to emphasize the artist-label relationship. |
| `rights-and-contracts-kit` | If you want a stronger focus on rights and contracts. |

---

<div align="center">

## Créditos / Credits

**Criação original / Original creation:** [Monkey In Space Music Group](https://github.com/uaigoiano-max)  
**Evolução v2, manutenção e direção / v2 evolution, maintenance, and direction:** [uaigoiano-max](https://github.com/uaigoiano-max)

<sub>Contribuições são bem-vindas • Contributions are welcome</sub><br/>
<sub>MIT License</sub>

</div>
