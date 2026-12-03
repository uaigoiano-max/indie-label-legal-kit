<div align="center">

# Indie Label Legal Kit

**Suíte jurídica bilíngue para a indústria musical independente**

Templates • Cláusulas • Base legal verificada • Validação • Agente de IA

[![Validate Plugin](https://github.com/monkeyinspace-tech/indie-label-legal-kit/actions/workflows/validate-plugin.yml/badge.svg)](https://github.com/monkeyinspace-tech/indie-label-legal-kit/actions/workflows/validate-plugin.yml)
![Version](https://img.shields.io/badge/version-2.3.0-111827)
![Release](https://img.shields.io/github/v/release/monkeyinspace-tech/indie-label-legal-kit?display_name=tag)
![Templates](https://img.shields.io/badge/templates-18_PT%2FEN-0A7EA4)
![Jurisdictions](https://img.shields.io/badge/jurisdições-25_verified-2E7D32)
![License](https://img.shields.io/badge/license-MIT-2E7D32)

**[Português](#visão-geral)** · **[English](README.en.md)** · **[Site](https://monkeyinspace-tech.github.io/indie-label-legal-kit/)** · **[Changelog](CHANGELOG.md)** · **[Roadmap](docs/ROADMAP.md)**

</div>

> ⚠️ **Aviso legal**  
> Este projeto é um ponto de partida técnico-jurídico. **Não é aconselhamento jurídico** e não substitui revisão por advogado licenciado na jurisdição aplicável. Use apenas placeholders — nunca dados pessoais reais.

## Visão geral

O **Indie Label Legal Kit** é um kit open-source para redigir, revisar e negociar contratos da música com mais consistência e rastreabilidade. Ele reúne:

- **18 templates bilíngues PT/EN** com frontmatter canônico e cláusulas modulares.
- **Base legal desacoplada**: `raw_sources/` (prova), `sources_manifest.json` (status) e `public_official/` (sínteses citáveis).
- **Regra anti-alucinação**: toda afirmação jurídica relevante deve citar fonte verificada ou ficar marcada como `[pending]`.
- **Validação automatizada** (Python + CI) e **CLI TypeScript/npm** (`list/validate/check-sources`, saída `--json`).

## Para quem é

| Público | Uso principal |
|---|---|
| **Selos e editoras** | Padronizar contratos, splits, sync, repasses e auditoria. |
| **Artistas e managers** | Identificar riscos antes de assinar e negociar com clareza. |
| **Produtores/beatmakers** | Beat license, featuring, split, créditos, samples e IA. |
| **Distribuidoras** | Escopo de distribuição, takedown, relatórios e deduções. |
| **Devs e times de IA** | Integrar skill/agente, validar schema/frontmatter e automatizar fluxos. |

## Cobertura de templates

| Template | PT | EN | Destaques |
|---|:--:|:--:|---|
| Artista / fonograma | ✅ | ✅ | royalties, recoup, moral rights, IA, LGPD |
| Fonograma | ✅ | ✅ | escopo, recoup, auditoria, rescisão |
| Edição musical / publishing | ✅ | ✅ | cessão/admin, split, sync, repasse |
| Distribuição digital | ✅ | ✅ | prazo, takedown, deduções, relatórios |
| Sincronização (sync) | ✅ | ✅ | mídia, prazo, território, aprovação |
| NDA | ✅ | ✅ | confidencialidade, exceções, prazo, LGPD |
| Split sheet | ✅ | ✅ | percentuais, créditos, assinaturas |
| Administração de direitos | ✅ | ✅ | mandato, prestação de contas, auditoria |
| Beatmaker / produtor | ✅ | ✅ | fee/splits, samples, IA, créditos |
| Featuring / colaboração | ✅ | ✅ | master/composição split, imagem/voz, aprovações |
| Sample clearance | ✅ | ✅ | master+composição, escopo, fee/royalty, IA |
| Licença de merchandising | ✅ | ✅ | ativos, aprovação, royalties, auditoria, sell-off |
| Show ao vivo / turnê | ✅ | ✅ | cachê, rider, execução pública, imagem/transmissão |
| Work for hire / músico de sessão | ✅ | ✅ | entregáveis, cessão/licença, moral rights, IA |

## Base jurídica

- **25 jurisdições verificadas** · **0 pending** · **0 blocked** (ver [`sources_manifest.json`](indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/references/legal_library/sources_manifest.json)).
- Cobertura verificada inclui: BR (Lei 9.610, 9.609, LGPD), US, UK, UE (2001/29, 2019/790), Berna, Roma, WCT, WPPT, TRIPS, CA, DE, FR, ES, SE, JP, AU, MX, CO, KR, NG, ZA, IN.
- Detalhes não conferidos no texto bruto permanecem marcados como `[pending — confirmar no texto bruto]`.

## Quick start

### 1) Usar como plugin (Claude Code)
```text
/plugin marketplace add monkeyinspace-tech/indie-label-legal-kit
/plugin install indie-label-legal-kit@indie-label-legal-kit
```

### 2) Usar os templates
Abra os arquivos em `indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/templates/` (PT) ou `templates/en/` (EN), preencha os placeholders e revise com advogado.

### 3) Validar localmente
```bash
python scripts/validate_plugin.py
node scripts/kit_cli.mjs list
node scripts/kit_cli.mjs check-sources
# CLI TypeScript/npm
npm run build
node cli/dist/index.js list --json
```

<details>
<summary>Prompts de exemplo</summary>

```text
Redija um contrato de beatmaker não exclusivo no Brasil, fee de R$[X], split [Y%], território mundial, prazo 24 meses. Use placeholders e cite fontes verificadas.
```

```text
Revise este NDA bilateral para uma negociação entre selo e distribuidora. Identifique riscos, severidade e sugira redação alternativa com base verificada.
```

</details>

## Como o kit trabalha

```mermaid
flowchart LR
    A[Pedido] --> B[Identificar parte, jurisdição e postura]
    B --> C[Selecionar template + cláusulas]
    C --> D[Consultar manifest / fonte verificada]
    D --> E{Verificada?}
    E -->|Sim| F[Citar dispositivo]
    E -->|Não| G[Marcar pending]
    F --> H[Gerar contrato/análise + checklist]
    G --> H
```

## Estrutura do projeto

```text
.
├── scripts/                  # validate_plugin.py, kit_cli.mjs (CLI MVP)
├── schema/                   # contract_schema.json
├── docs/                     # ROADMAP, PRODUCT_VISION, USE_CASES, RELEASE
├── examples/                 # exemplos anonimizados
├── tests/                    # testes do validador
└── indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/
    ├── SKILL.md
    ├── templates/            # PT-BR (canônicos)
    ├── templates/en/         # EN (espelho)
    ├── clauses/              # cláusulas modulares
    └── references/legal_library/
        ├── sources_manifest.json
        ├── public_official/  # sínteses citáveis
        └── raw_sources/      # prova local (gitignored)
```

## Exemplos

- **Antes/depois (NDA)**: [`examples/before_after_nda.md`](examples/before_after_nda.md) — cláusula vaga transformada em NDA com escopo, finalidade, exceções e LGPD.
- **Antes/depois (Beatmaker)**: [`examples/before_after_beatmaker.md`](examples/before_after_beatmaker.md) — “venda de beat” ambígua transformada em licença com escopo, splits, crédito e IA.
- **Antes/depois (Sync)**: [`examples/before_after_sync_license.md`](examples/before_after_sync_license.md) — sincronização vaga transformada em licença com escopo, mídia, prazo e IA.
- **Antes/depois (Distribuição)**: [`examples/before_after_distribution.md`](examples/before_after_distribution.md) — distribuição desequilibrada transformada em contrato com repasse, deduções e takedown.
- Mais exemplos: [`examples/`](examples/) e [`docs/USE_CASES.md`](docs/USE_CASES.md).

<div align="center">
  <img src="docs/assets/cli-demo.svg" alt="Demonstração do CLI do Indie Label Legal Kit" width="820" />
</div>

## Limites e segurança

- **Não** substitui advogado, contador ou parecer jurídico.
- **Não** inventa jurisprudência, prazo, percentual, tributo ou regra local sem fonte verificada.
- **Não** usa dados pessoais reais em templates/exemplos.
- Contratos reais do usuário devem ficar em `references/legal_library/own_contracts/` (ignorado pelo Git).

## Status e roadmap

**Entregue (v2.3.0+):** 18 templates PT/EN, 25 jurisdições verificadas, validador + CI + testes, CLI MVP + CLI TypeScript/npm (`list/validate/check-sources --json`), GitHub Pages com catálogo/busca e [Painel MVP](docs/panel/index.html), [matriz cláusula/jurisdição v1.1](docs/CLAUSE_JURISDICTION_MATRIX.md), exemplos before/after (NDA, beatmaker, sync, distribuição), docs/governança, Backend Fase A opcional (`apps/api`).

**Próximo:** consolidar leitura jurídica profunda por dispositivo (exceções/conexos/cessão/emendas), ampliar catálogo/busca com metadados gerados, evoluir painel para formulários completos por template com validação e trilha de auditoria. Detalhes: [docs/ROADMAP.md](docs/ROADMAP.md).

## Contribuir e release

- Leia [`CONTRIBUTING.md`](CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md), [`SECURITY.md`](SECURITY.md).
- Antes de PR: `python scripts/validate_plugin.py` e `python -m unittest discover -s tests -v`.
- Release: SemVer + [Keep a Changelog](CHANGELOG.md), tags `vX.Y.Z` disparam GitHub Actions. Processo: [`docs/RELEASE.md`](docs/RELEASE.md).

## Créditos

- **Criação original:** [Monkey In Space Music Group](https://www.monkeyinspace.rec.br)
- **Evolução v2, manutenção e direção:** [uaigoiano-max](https://github.com/uaigoiano-max)

<div align="center">
<sub>MIT License • <a href="CHANGELOG.md">Changelog</a> • Feito para a comunidade da música independente</sub>
</div>
