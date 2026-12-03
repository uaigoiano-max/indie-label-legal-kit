# Indie Label Legal Kit

**PT/EN | Contratos musicais • Automação jurídica • Agentes de IA • Base legal verificada**

> **PT-BR:** Um kit jurídico bilíngue e open-source para a indústria musical — feito para transformar contratos, cláusulas e decisões de negociação em fluxos claros, auditáveis e mais seguros.  
> **EN:** A bilingual, open-source legal kit for the music industry — built to turn contracts, clauses, and negotiation decisions into clear, auditable, safer workflows.

[![Validate Plugin](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml/badge.svg)](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml)
![Version](https://img.shields.io/badge/version-2.0.0-blue)
![Bilingual](https://img.shields.io/badge/PT%2FEN-bilingual-0a7ea4)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Aviso legal / Legal notice

**PT-BR:** Este repositório é um ponto de partida técnico-jurídico. **Não é aconselhamento jurídico** e **não substitui revisão por advogado** licenciado na jurisdição aplicável. Não insira dados pessoais reais em rascunhos ou exemplos.

**EN:** This repository is a technical/legal starting point. **It is not legal advice** and **does not replace review by a lawyer** licensed in the applicable jurisdiction. Do not insert real personal data into drafts or examples.

---

## Para quem é / Who it's for

| Público / Audience | Como usa / How they use it |
|---|---|
| Selos independentes / Indie labels | Padronizam contratos, protegem catálogo e aceleram negociações. / Standardize contracts, protect catalog, and speed up negotiations. |
| Editoras / Publishers | Organizam cessão/administração, splits, sync e obrigações de repasse. / Organize assignment/admin, splits, sync, and payment duties. |
| Artistas e managers / Artists & managers | Entendem riscos, revisam cláusulas e negociam com mais clareza. / Understand risks, review clauses, and negotiate with clarity. |
| Produtores e beatmakers / Producers & beatmakers | Separam composição, master, split e autorização de uso. / Separate composition, master, split, and usage permissions. |
| Distribuidoras / Distributors | Definem escopo de distribuição, takedown, relatórios e deduções. / Define distribution scope, takedown, reporting, and deductions. |
| Desenvolvedores e times de IA / Developers & AI teams | Integram skill/agentes, validam schema/frontmatter e automatizam fluxos. / Integrate skill/agents, validate schema/frontmatter, and automate workflows. |

---

## Destaques da v2 / v2 highlights

- **Base legal verificada / Verified legal base:** `raw_sources/` + `sources_manifest.json` + sínteses PT/EN em `public_official/`, com status `verified/pending/blocked`.
- **Anti-alucinação / Anti-hallucination:** toda regra jurídica deve citar fonte verificada ou ser marcada como `[pending]`. Sem jurisprudência inventada.
- **Bilíngue de verdade / Real bilingual support:** pares canônicos PT-BR/EN em `templates/` e `templates/en/`, com numeração de cláusulas idêntica.
- **Cláusulas modulares / Modular clauses:** royalties, recoup, auditoria, rescisão, responsabilidade, direitos morais, IA e proteção de dados.
- **Agentes nativos / Native agents:** `.claude/agents/music-legal.md` e `.opencode/agents/music-legal.md`.
- **Governança / Governance:** frontmatter YAML, `schema/contract_schema.json`, validador local e CI no GitHub Actions.
- **Privacidade por padrão / Privacy by default:** placeholders em vez de dados reais; `own_contracts/` e `raw_sources/` ignorados pelo Git.

---

## O que o kit cobre / What the kit covers

### Contratos e documentos / Contracts and documents
- Licença artística/fonográfica / Artist & master licence
- Licença de fonograma / Phonogram licence
- Edição musical (cessão/administração) / Publishing (assignment/admin)
- Distribuição digital / Digital distribution
- Sincronização (master + obra) / Sync (master + composition)
- NDA bilateral / Mutual NDA
- Split sheet / Co-authorship split sheet
- Administração de direitos e catálogo / Rights & catalogue administration

### Fluxos de trabalho / Workflows
- Redação contratual / Contract drafting
- Revisão e diagnóstico de risco / Review and risk diagnosis
- Estruturação de deal com trade-offs / Deal structuring with trade-offs
- Apoio à negociação por postura / Negotiation support by posture

---

## Estrutura do repositório / Repository structure

```text
.
├── .claude/agents/music-legal.md
├── .opencode/agents/music-legal.md
├── .github/workflows/validate-plugin.yml
├── schema/contract_schema.json
├── scripts/validate_plugin.py
├── README.md
└── indie-label-legal-kit/
    ├── .claude-plugin/marketplace.json
    └── plugins/indie-label-legal-kit/
        ├── .claude-plugin/plugin.json
        └── skills/legal-kit/
            ├── SKILL.md
            ├── agents/
            ├── scripts/
            ├── templates/                 # PT-BR canônicos
            │   └── en/                    # EN mirrors
            ├── templates_bilingual/       # índice/glossário
            ├── clauses/
            └── references/
                └── legal_library/
                    ├── sources_manifest.json
                    ├── raw_sources/        # gitignored
                    ├── public_official/
                    ├── public_sanitized/
                    ├── extended/
                    ├── licensed/
                    └── own_contracts/      # gitignored
```

---

## Como usar / How to use

### 1) Como plugin no Claude Code / As a Claude Code plugin

```text
/plugin marketplace add uaigoiano-max/indie-label-legal-kit
/plugin install indie-label-legal-kit@indie-label-legal-kit
```

### 2) Como skill/agente / As a skill/agent

- **Skill:** `indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/`
- **Agentes nativos / Native agents:** `.claude/agents/music-legal.md`, `.opencode/agents/music-legal.md`

### 3) Validação local / Local validation

```bash
python scripts/validate_plugin.py
```

---

## Guardrails importantes / Important guardrails

- **PT-BR:** Não citar artigo/prazo/tributo sem fonte verificada; usar `[pending]` quando faltar base.
- **EN:** Do not cite articles/deadlines/taxes without a verified source; use `[pending]` when the basis is missing.
- **PT-BR:** Direitos morais não devem ser renunciados onde inalienáveis. `[Lei 9.610/98, Arts. 24, 27]`
- **EN:** Moral rights must not be waived where inalienable. `[Lei 9.610/98, Arts. 24, 27]`
- **PT-BR:** IA, voz, imagem e dados pessoais exigem autorização específica e base legal adequada. `[Lei 9.610/98, Art. 4º; Lei 13.709/2018]`
- **EN:** AI, voice, likeness, and personal data require specific authorization and proper legal basis. `[Lei 9.610/98, Art. 4; Lei 13.709/2018]`

---

## Sugestões de nome para o repositório / Repository name suggestions

O nome atual funciona bem por ser descritivo. Se quiser evoluir o posicionamento, opções:  
The current name works well because it's descriptive. If you want to evolve positioning, options:

- `indie-label-legal-kit` — **atual / current**, claro e direto.
- `music-legal-kit` — mais amplo, cobre toda a indústria musical.
- `artist-label-legal-kit` — destaca a relação artista/selo.
- `rights-and-contracts-kit` — foco em direitos e contratos.

**Recomendação / Recommendation:** manter `indie-label-legal-kit` por enquanto, para não quebrar links e instalações; renomear só se o posicionamento do projeto mudar.

---

## Créditos / Credits

- **Criação original / Original creation:** [Monkey In Space Music Group](https://github.com/uaigoiano-max)
- **Evolução v2, manutenção e direção do kit / v2 evolution, maintenance, and kit direction:** [uaigoiano-max](https://github.com/uaigoiano-max)
- **Comunidade / Community:** contribuições, issues e melhorias são bem-vindas. / Contributions, issues, and improvements are welcome.

---

## Contribuir / Contributing

1. Crie uma branch / Create a branch.
2. Mantenha placeholders, frontmatter e citações verificadas / Keep placeholders, frontmatter, and verified citations.
3. Rode `python scripts/validate_plugin.py`.
4. Abra PR com contexto claro / Open a PR with clear context.

## Licença / License

MIT — veja `LICENSE`. / See `LICENSE`.
