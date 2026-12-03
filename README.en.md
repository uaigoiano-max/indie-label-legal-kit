<div align="center">

# Indie Label Legal Kit

**Bilingual legal suite for the independent music industry**

Templates • Clauses • Verified legal base • Validation • AI agent

[![Validate Plugin](https://github.com/monkeyinspace-tech/indie-label-legal-kit/actions/workflows/validate-plugin.yml/badge.svg)](https://github.com/monkeyinspace-tech/indie-label-legal-kit/actions/workflows/validate-plugin.yml)
![Version](https://img.shields.io/badge/version-2.3.0-111827)
![Release](https://img.shields.io/github/v/release/monkeyinspace-tech/indie-label-legal-kit?display_name=tag)
![Templates](https://img.shields.io/badge/templates-18_PT%2FEN-0A7EA4)
![Jurisdictions](https://img.shields.io/badge/jurisdictions-25_verified-2E7D32)
![License](https://img.shields.io/badge/license-MIT-2E7D32)

**[English](#overview)** · **[Português](README.md)** · **[Site](https://monkeyinspace-tech.github.io/indie-label-legal-kit/)** · **[Changelog](CHANGELOG.md)** · **[Roadmap](docs/ROADMAP.md)**

</div>

> ⚠️ **Legal notice**  
> This project is a technical-legal starting point. **It is not legal advice** and does not replace review by a licensed attorney in the applicable jurisdiction. Use placeholders only — never real personal data.

## Overview

**Indie Label Legal Kit** is an open-source kit for drafting, reviewing, and negotiating music contracts with more consistency and traceability. It includes:

- **18 bilingual PT/EN templates** with canonical frontmatter and modular clauses.
- **Decoupled legal base**: `raw_sources/` (proof), `sources_manifest.json` (status), and `public_official/` (citable summaries).
- **Anti-hallucination rule**: every relevant legal claim must cite a verified source or be marked `[pending]`.
- **Automated validation** (Python + CI) and a **CLI MVP** for local use.

## Who it's for

| Audience | Primary use |
|---|---|
| **Labels & publishers** | Standardize contracts, splits, sync, payouts, and audits. |
| **Artists & managers** | Spot risks before signing and negotiate with clarity. |
| **Producers/beatmakers** | Beat licenses, featuring, splits, credits, samples, and AI. |
| **Distributors** | Distribution scope, takedown, reporting, and deductions. |
| **Devs & AI teams** | Integrate skill/agent, validate schema/frontmatter, automate flows. |

## Template coverage

| Template | PT | EN | Highlights |
|---|:--:|:--:|---|
| Artist / recording | ✅ | ✅ | royalties, recoup, moral rights, AI, LGPD |
| Phonogram | ✅ | ✅ | scope, recoup, audit, termination |
| Music publishing | ✅ | ✅ | assignment/admin, split, sync, payouts |
| Digital distribution | ✅ | ✅ | term, takedown, deductions, reporting |
| Synchronization (sync) | ✅ | ✅ | media, term, territory, approval |
| NDA | ✅ | ✅ | confidentiality, exceptions, term, LGPD |
| Split sheet | ✅ | ✅ | percentages, credits, signatures |
| Rights administration | ✅ | ✅ | mandate, accounting, audit |
| Beatmaker / producer | ✅ | ✅ | fee/splits, samples, AI, credits |
| Featuring / collaboration | ✅ | ✅ | master/composition split, image/voice, approvals |
| Sample clearance | ✅ | ✅ | master+composition, scope, fee/royalty, AI |
| Merchandising license | ✅ | ✅ | assets, approval, royalties, audit, sell-off |
| Live performance / tour | ✅ | ✅ | fee, rider, public performance, image/broadcast |
| Work for hire / session musician | ✅ | ✅ | deliverables, assignment/licence, moral rights, AI |

## Legal base

- **25 verified jurisdictions** · **0 pending** · **0 blocked** (see [`sources_manifest.json`](indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/references/legal_library/sources_manifest.json)).
- Verified coverage includes: BR (Law 9.610, 9.609, LGPD), US, UK, EU (2001/29, 2019/790), Berne, Rome, WCT, WPPT, TRIPS, CA, DE, FR, ES, SE, JP, AU, MX, CO, KR, NG, ZA, IN.
- Details not confirmed in the raw text remain marked `[pending — confirm in raw text]`.

## Quick start

### 1) Use as a plugin (Claude Code)
```text
/plugin marketplace add monkeyinspace-tech/indie-label-legal-kit
/plugin install indie-label-legal-kit@indie-label-legal-kit
```

### 2) Use the templates
Open files in `indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/templates/` (PT) or `templates/en/` (EN), fill placeholders, and review with a lawyer.

### 3) Validate locally
```bash
python scripts/validate_plugin.py
node scripts/kit_cli.mjs list
node scripts/kit_cli.mjs check-sources
# TypeScript/npm CLI
npm run build
node cli/dist/index.js list --json
```

<details>
<summary>Example prompts</summary>

```text
Draft a non-exclusive beatmaker agreement in Brazil, fee R$[X], split [Y%], worldwide territory, 24-month term. Use placeholders and cite verified sources.
```

```text
Review this mutual NDA for a label-distributor negotiation. Identify risks, severity, and suggest alternative wording grounded in verified sources.
```

</details>

## How the kit works

```mermaid
flowchart LR
    A[Request] --> B[Identify party, jurisdiction, posture]
    B --> C[Select template + clauses]
    C --> D[Consult manifest / verified source]
    D --> E{Verified?}
    E -->|Yes| F[Cite provision]
    E -->|No| G[Mark pending]
    F --> H[Generate contract/analysis + checklist]
    G --> H
```

## Project structure

```text
.
├── scripts/                  # validate_plugin.py, kit_cli.mjs (CLI MVP)
├── schema/                   # contract_schema.json
├── docs/                     # ROADMAP, PRODUCT_VISION, USE_CASES, RELEASE
├── examples/                 # anonymized examples
├── tests/                    # validator tests
└── indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/
    ├── SKILL.md
    ├── templates/            # PT-BR (canonical)
    ├── templates/en/         # EN (mirror)
    ├── clauses/              # modular clauses
    └── references/legal_library/
        ├── sources_manifest.json
        ├── public_official/  # citable summaries
        └── raw_sources/      # local proof (gitignored)
```

## Examples

- **Before/after (NDA)**: [`examples/before_after_nda.md`](examples/before_after_nda.md) — vague clause turned into an NDA with scope, purpose, exceptions, and LGPD.
- **Before/after (Beatmaker)**: [`examples/before_after_beatmaker.md`](examples/before_after_beatmaker.md) — ambiguous “beat sale” turned into a license with scope, splits, credit, and AI.
- **Before/after (Sync)**: [`examples/before_after_sync_license.md`](examples/before_after_sync_license.md) — vague sync turned into scoped license with media, term and AI.
- **Before/after (Distribution)**: [`examples/before_after_distribution.md`](examples/before_after_distribution.md) — unbalanced distribution turned into contract with reporting, deductions and takedown.
- More examples: [`examples/`](examples/) and [`docs/USE_CASES.md`](docs/USE_CASES.md).

<div align="center">
  <img src="docs/assets/cli-demo.svg" alt="Indie Label Legal Kit CLI demo" width="820" />
</div>

## Limits and safety

- **Does not** replace a lawyer, accountant, or legal opinion.
- **Does not** invent case law, terms, percentages, taxes, or local rules without a verified source.
- **Does not** use real personal data in templates/examples.
- User's real contracts should go in `references/legal_library/own_contracts/` (gitignored).

## Status and roadmap

**Delivered (v2.3.0+):** 18 PT/EN templates, 25 verified jurisdictions, validator + CI + tests, MVP + TypeScript/npm CLI (`list/validate/check-sources --json`), GitHub Pages with catalog/search and [Panel MVP](docs/panel/index.html), [clause/jurisdiction matrix v1.1](docs/CLAUSE_JURISDICTION_MATRIX.md), before/after examples (NDA, beatmaker, sync, distribution), docs/governance, optional Phase A backend (`apps/api`).

**Next:** consolidate deep legal reading by provision (exceptions/related rights/assignment/amendments), expand catalog/search with generated metadata, evolve panel into full per-template forms with validation and audit trail. See [docs/ROADMAP.md](docs/ROADMAP.md).

## Contributing and release

- Read [`CONTRIBUTING.md`](CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md), [`SECURITY.md`](SECURITY.md).
- Before PR: `python scripts/validate_plugin.py` and `python -m unittest discover -s tests -v`.
- Release: SemVer + [Keep a Changelog](CHANGELOG.md), `vX.Y.Z` tags trigger GitHub Actions. Process: [`docs/RELEASE.md`](docs/RELEASE.md).

## Credits

- **Original creation:** [Monkey In Space Music Group](https://www.monkeyinspace.rec.br)
- **v2 evolution, maintenance, and direction:** [uaigoiano-max](https://github.com/uaigoiano-max)

<div align="center">
<sub>MIT License • <a href="CHANGELOG.md">Changelog</a> • Built for the independent music community</sub>
</div>
