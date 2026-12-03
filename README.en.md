<div align="center">

# Indie Label Legal Kit

**A bilingual legal suite for the music industry**

Contracts • Clauses • AI Agents • Verified legal knowledge base • Automated validation

[![Validate Plugin](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml/badge.svg)](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml)
![Version](https://img.shields.io/badge/version-2.2.0-111827)
![PT-BR](https://img.shields.io/badge/lang-PT--BR-009c3b)
![EN](https://img.shields.io/badge/language-EN-0A7EA4)
![License](https://img.shields.io/badge/license-MIT-2E7D32)
[![Sponsor](https://img.shields.io/badge/sponsor-GitHub%20Sponsors-ea4aaa?logo=github-sponsors)](https://github.com/sponsors/uaigoiano-max)

<br/>

**Read in:** [English](#overview) · [Português](README.md)

</div>

---

> ⚠️ **Legal notice**  
> This project is a technical/legal starting point. **It is not legal advice** and **does not replace review by a lawyer** licensed in the applicable jurisdiction. Use placeholders — never real personal data.

## Overview

**Indie Label Legal Kit** is an open-source toolkit for drafting, reviewing, and negotiating music-industry contracts with more clarity, safety, and consistency. It works as an **AI skill/agent** and as a structured base of templates, clauses, and verified references.

The core v2 rule is simple: **do not hallucinate legal rules**. Every relevant legal statement must point to a verified source or be marked as `[pending]`.

## Kit flow

```mermaid
flowchart LR
    A[User request] --> B[Identify party, jurisdiction, posture]
    B --> C[Select template + clauses]
    C --> D[Consult verified base / manifest]
    D --> E{Verified source?}
    E -->|Yes| F[Cite exact provision]
    E -->|No| G[Mark pending]
    F --> H[Generate contract / review]
    G --> H
    H --> I[Checklist + legal review notice]
```

## Quick start

### Install in Claude Code
```text
/plugin marketplace add uaigoiano-max/indie-label-legal-kit
/plugin install indie-label-legal-kit@indie-label-legal-kit
```

### Ready-to-use prompts

```text
Draft an artist/master licence agreement for an independent artist in Brazil, balanced posture, 24-month term, worldwide territory, streaming and download. Use placeholders and cite verified legal sources.
```

```text
Review this mutual NDA for a negotiation between a label and a distributor. Identify risks, severity, problematic clauses, and suggest alternative wording.
```

```text
Compare 3 publishing deal models: partial assignment, administration, and co-publishing. Show trade-offs for the party representing the artist.
```

### Validate locally
```bash
python scripts/validate_plugin.py
```

## Who it's for

| Audience | How the kit helps |
|---|---|
| **Indie labels** | Standardize contracts, reduce operational risk, and move faster. |
| **Music publishers** | Organize assignment/administration, splits, sync, and payout obligations. |
| **Artists & managers** | Spot risks before signing and negotiate with more confidence. |
| **Producers & beatmakers** | License beats, separate composition/master, splits, credits, and usage permissions (`beatmaker_agreement`, `split_sheet`). |
| **Distributors** | Define distribution scope, takedown, reporting, and deductions. |
| **Developers & AI teams** | Integrate agents, validate frontmatter/schema, and automate workflows. |

## Coverage matrix

| Type | PT-BR | EN | Key clauses | Status |
|---|---:|---:|---|---|
| Artist / master | ✅ | ✅ | royalties, recoup, moral rights, AI, data protection | Canonical |
| Phonogram | ✅ | ✅ | scope, recoup, audit, termination | Canonical |
| Publishing | ✅ | ✅ | assignment/admin, split, sync, payouts | Canonical |
| Digital distribution | ✅ | ✅ | term, takedown, deductions, reporting | Canonical |
| Synchronisation | ✅ | ✅ | media scope, term, territory, approval | Canonical |
| NDA | ✅ | ✅ | confidentiality, exceptions, term, data protection | Canonical |
| Split sheet | ✅ | ✅ | percentages, credits, signatures | Canonical |
| Rights management | ✅ | ✅ | mandate, accounting, audit | Canonical |
| Beatmaker / Producer | ✅ | ✅ | scope, fee/splits, samples, AI, credits | Canonical |
| Featuring / Collaboration | ✅ | ✅ | master/composition split, credit, image/voice, approvals | Canonical |

## Jurisdiction status (manifest summary)

| Status | Count | Jurisdictions/sources |
|---|---:|---|
| **Verified** | 24 | Brazil (Law 9.610, 9.609, LGPD), US, UK, EU (2001/29, 2019/790), Berne, Rome, WCT, WPPT, TRIPS, Canada, Germany, France, Spain, Sweden, Japan, Australia, Mexico (LFDA), Colombia (Law 23/1982), Nigeria (Copyright Act 2022), South Africa (Copyright Act 1978), India (Copyright Act 1957) |
| **Pending** | 1 | South Korea (official source identified; raw text not yet verified with 5 key provisions) |
| **Blocked** | 0 | — |

> Full source: [`sources_manifest.json`](indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/references/legal_library/sources_manifest.json). Rules from `pending` jurisdictions must be marked `[pending]` until verified against the raw text.

## What the kit does not do

- It does not replace a lawyer, accountant, or legal opinion.
- It does not guarantee automatic compliance in every jurisdiction.
- It does not invent case law, deadlines, percentages, taxes, or local rules without a verified source.
- It should not be used with real personal data in public drafts or examples.

## Examples and docs

- [`examples/artist_contract_example.md`](examples/artist_contract_example.md) — fictional contract excerpt with placeholders.
- [`examples/contract_review_example.md`](examples/contract_review_example.md) — fictional risk review with severity and fixes.
- [`examples/sync_license_example.md`](examples/sync_license_example.md) — fictional sync licence with limited scope.
- [`docs/USE_CASES.md`](docs/USE_CASES.md) — use cases by audience.
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — public roadmap.

## Project structure

```text
.
├── .claude/agents/music-legal.md
├── .opencode/agents/music-legal.md
├── .github/workflows/validate-plugin.yml
├── schema/contract_schema.json
├── scripts/validate_plugin.py
├── examples/
├── CONTRIBUTING.md
├── SECURITY.md
├── CHANGELOG.md
├── README.md
├── README.en.md
└── indie-label-legal-kit/
    └── plugins/indie-label-legal-kit/
        └── skills/legal-kit/
            ├── SKILL.md
            ├── agents/ · scripts/ · templates/ · templates/en/ · clauses/
            └── references/legal_library/
```

## FAQ

**Can I use it in production?**  
As a starting point, yes. As a final document without legal review, no.

**How do I add a new jurisdiction?**  
Add the source to `sources_manifest.json`, download the official text into `raw_sources/`, create a synthesis in `public_official/`, and keep `[pending]` until verified.

**Where do I put my real contracts?**  
In `references/legal_library/own_contracts/` (gitignored by default). Anonymize before using as reference.

**Can I use it for AI/voice/likeness?**  
Yes, but the kit requires specific, written, remunerated, revocable authorization — never a generic clause.

## Product vision

The kit evolves in three layers, sharing the same canonical base (templates/clauses/schema/manifest):

1. **Skill/agent + CLI** — draft, review, validate, automate.
2. **Docs/site** — browsable catalog, search, previews.
3. **Label panel** — form -> draft -> validation -> human review -> signature.

Details: [`docs/PRODUCT_VISION.md`](docs/PRODUCT_VISION.md).

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md), and [`SECURITY.md`](SECURITY.md). Before opening a PR:

```bash
python scripts/validate_plugin.py
python -m unittest discover -s tests -v
```

## Release

- SemVer + Keep a Changelog.
- `vX.Y.Z` tags trigger the GitHub Actions release workflow.
- Full process: [`docs/RELEASE.md`](docs/RELEASE.md).

## Credits

- **Original creation:** [Monkey In Space Music Group](https://www.monkeyinspace.rec.br)
- **v2 evolution, maintenance, and direction:** [uaigoiano-max](https://github.com/uaigoiano-max)

<div align="center">
<sub>MIT License • <a href="CHANGELOG.md">Changelog</a> • Built for the independent music community</sub>
</div>
