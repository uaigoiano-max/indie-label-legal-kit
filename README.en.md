<div align="center">

# Indie Label Legal Kit

**A bilingual legal suite for the music industry**

Contracts • Clauses • AI Agents • Verified legal knowledge base • Automated validation

[![Validate Plugin](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml/badge.svg)](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml)
![Version](https://img.shields.io/badge/version-2.0.0-111827)
![PT-BR](https://img.shields.io/badge/lang-PT--BR-009c3b)
![EN](https://img.shields.io/badge/language-EN-0A7EA4)
![License](https://img.shields.io/badge/license-MIT-2E7D32)

<br/>

**Read in:** [English](#overview) · [Português](README.md)

</div>

---

> ⚠️ **Legal notice**  
> This project is a technical/legal starting point. **It is not legal advice** and **does not replace review by a lawyer** licensed in the applicable jurisdiction. Use placeholders — never real personal data.

## Overview

**Indie Label Legal Kit** is an open-source toolkit for drafting, reviewing, and negotiating music-industry contracts with more clarity, safety, and consistency. It works as an **AI skill/agent** and as a structured base of templates, clauses, and verified references.

v2 is built around one core rule: **do not hallucinate legal rules**. Every relevant legal statement must point to a verified source or be marked as `[pending]`.

## Who it's for

| Audience | How the kit helps |
|---|---|
| **Indie labels** | Standardize contracts, reduce operational risk, and move faster. |
| **Music publishers** | Organize assignment/administration, splits, sync, and payout obligations. |
| **Artists & managers** | Spot risks before signing and negotiate with more confidence. |
| **Producers & beatmakers** | Separate composition, master, split, credits, and usage permissions. |
| **Distributors** | Define distribution scope, takedown, reporting, and deductions. |
| **Developers & AI teams** | Integrate agents, validate frontmatter/schema, and automate workflows. |

## What you'll find here

<table>
<tr>
<td width="50%" valign="top">

### Verified legal base
- `raw_sources/` for official source texts (gitignored)
- `sources_manifest.json` with `verified / pending / blocked` status
- PT/EN syntheses in `public_official/`
- Anti-hallucination rule across the legal layer

</td>
<td width="50%" valign="top">

### Contracts and clauses
- Canonical PT-BR templates in `templates/`
- EN mirrors in `templates/en/` with identical numbering
- 8 reusable modular clauses
- Artist negotiation posture variants

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Agents and automation
- Main skill: `SKILL.md`
- Native agents: `.claude/agents` and `.opencode/agents`
- Workflows for drafting, review, strategy, and negotiation
- Bilingual PT/EN support

</td>
<td width="50%" valign="top">

### Quality and governance
- YAML frontmatter in kit documents
- Schema: `schema/contract_schema.json`
- Validator: `scripts/validate_plugin.py`
- CI: GitHub Actions on push/PR

</td>
</tr>
</table>

## Contract coverage

| Type | PT-BR | EN |
|---|---|---|
| Artist & master licence | `templates/artist_agreement.md` | `templates/en/artist_agreement.md` |
| Phonogram licence | `templates/phonogram_agreement.md` | `templates/en/phonogram_agreement.md` |
| Music publishing | `templates/publishing_agreement.md` | `templates/en/publishing_agreement.md` |
| Digital distribution | `templates/distribution_agreement.md` | `templates/en/distribution_agreement.md` |
| Synchronisation | `templates/sync_license.md` | `templates/en/sync_license.md` |
| Advanced sync module | `templates/sync_license_advanced.md` | `templates/en/sync_license_advanced.md` |
| Mutual NDA | `templates/nda.md` | `templates/en/nda.md` |
| Split sheet | `templates/split_sheet.md` | `templates/en/split_sheet.md` |
| Rights management | `templates/rights_management_agreement.md` | `templates/en/rights_management_agreement.md` |

## Modular clauses

`royalties.md` · `recoup.md` · `audit.md` · `termination.md` · `liability.md` · `moral_rights.md` · `ai_and_technology.md` · `data_protection.md`

## How to use

### 1. Install as a Claude Code plugin
```text
/plugin marketplace add uaigoiano-max/indie-label-legal-kit
/plugin install indie-label-legal-kit@indie-label-legal-kit
```

### 2. Use as skill/agent
- **Skill:** `indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/`
- **Native agents:** `.claude/agents/music-legal.md` and `.opencode/agents/music-legal.md`

### 3. Validate locally
```bash
python scripts/validate_plugin.py
```

## Project structure

```text
.
├── .claude/agents/music-legal.md
├── .opencode/agents/music-legal.md
├── .github/workflows/validate-plugin.yml
├── schema/contract_schema.json
├── scripts/validate_plugin.py
├── README.md
├── README.en.md
└── indie-label-legal-kit/
    └── plugins/indie-label-legal-kit/
        └── skills/legal-kit/
            ├── SKILL.md
            ├── agents/
            ├── scripts/
            ├── templates/            # PT-BR
            │   └── en/               # EN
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

## Core guardrails

- **Verified source or `[pending]`:** do not cite articles, deadlines, taxes, or percentages without a verified basis.
- **No real data:** use placeholders in drafts, examples, and templates.
- **Moral rights:** do not draft waivers where inalienable. `[Lei 9.610/98, Arts. 24, 27]`
- **AI, voice, and likeness:** require specific, written, remunerated, revocable authorization. `[Lei 9.610/98, Art. 4]`
- **LGPD/data protection:** handle personal data with purpose, legal basis, and minimization. `[Lei 13.709/2018]`

## Status and contributing

- **Status:** v2.0.0, locally validated and CI-covered.
- **Contributions:** issues and PRs are welcome.
- **Before opening a PR:** run `python scripts/validate_plugin.py` and keep placeholders/verified citations.

## Credits

- **Original creation:** [Monkey In Space Music Group](https://github.com/uaigoiano-max)
- **v2 evolution, maintenance, and direction:** [uaigoiano-max](https://github.com/uaigoiano-max)

<div align="center">
<sub>MIT License • Built for the independent music community</sub>
</div>
