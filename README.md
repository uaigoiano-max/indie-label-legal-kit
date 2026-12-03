<div align="center">

# Indie Label Legal Kit

**Suíte jurídica bilíngue para a indústria musical**

Contratos • Cláusulas • Agentes de IA • Base legal verificada • Validação automatizada

[![Validate Plugin](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml/badge.svg)](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml)
![Version](https://img.shields.io/badge/version-2.0.0-111827)
![PT-BR](https://img.shields.io/badge/idioma-PT--BR-009c3b)
![EN](https://img.shields.io/badge/lang-EN-0A7EA4)
![License](https://img.shields.io/badge/license-MIT-2E7D32)

<br/>

**Leia em:** [Português](#-visão-geral) · [English](README.en.md)

</div>

---

> ⚠️ **Aviso legal**  
> Este projeto é um ponto de partida técnico-jurídico. **Não é aconselhamento jurídico** e **não substitui revisão por advogado** licenciado na jurisdição aplicável. Use placeholders — nunca dados pessoais reais.

## Visão geral

O **Indie Label Legal Kit** é um kit open-source para criar, revisar e negociar contratos da indústria musical com mais clareza, segurança e consistência. Ele funciona como **skill/agente de IA** e como base estruturada de templates, cláusulas e referências verificadas.

A v2 foi construída com uma regra central: **não inventar regra jurídica**. Toda afirmação legal relevante deve apontar para fonte verificada ou ser marcada como `[pending]`.

## Para quem é

| Público | Como o kit ajuda |
|---|---|
| **Selos independentes** | Padroniza contratos, reduz risco operacional e acelera negociações. |
| **Editoras musicais** | Organiza cessão/administração, splits, sync e obrigações de repasse. |
| **Artistas e managers** | Ajuda a identificar riscos antes de assinar e negociar com mais confiança. |
| **Produtores e beatmakers** | Separa composição, fonograma, split, créditos e autorizações de uso. |
| **Distribuidoras** | Define escopo de distribuição, takedown, relatórios e deduções. |
| **Desenvolvedores e times de IA** | Permite integrar agentes, validar frontmatter/schema e automatizar fluxos. |

## O que você encontra aqui

<table>
<tr>
<td width="50%" valign="top">

### Base legal verificada
- `raw_sources/` para textos oficiais (ignorado no Git)
- `sources_manifest.json` com status `verified / pending / blocked`
- Sínteses PT/EN em `public_official/`
- Regra anti-alucinação em toda a camada jurídica

</td>
<td width="50%" valign="top">

### Contratos e cláusulas
- Templates canônicos PT-BR em `templates/`
- Espelhos EN em `templates/en/` com mesma numeração
- 8 cláusulas modulares reutilizáveis
- Variantes de postura para negociação de artista

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Agentes e automação
- Skill principal: `SKILL.md`
- Agentes nativos: `.claude/agents` e `.opencode/agents`
- Fluxos para redação, revisão, estratégia e negociação
- Suporte bilíngue PT/EN

</td>
<td width="50%" valign="top">

### Qualidade e governança
- Frontmatter YAML nos documentos do kit
- Schema: `schema/contract_schema.json`
- Validador: `scripts/validate_plugin.py`
- CI: GitHub Actions em push/PR

</td>
</tr>
</table>

## Cobertura de contratos

| Tipo | PT-BR | EN |
|---|---|---|
| Licença artística / fonográfica | `templates/artist_agreement.md` | `templates/en/artist_agreement.md` |
| Licença de fonograma | `templates/phonogram_agreement.md` | `templates/en/phonogram_agreement.md` |
| Edição musical | `templates/publishing_agreement.md` | `templates/en/publishing_agreement.md` |
| Distribuição digital | `templates/distribution_agreement.md` | `templates/en/distribution_agreement.md` |
| Sincronização | `templates/sync_license.md` | `templates/en/sync_license.md` |
| Sync avançado (módulo) | `templates/sync_license_advanced.md` | `templates/en/sync_license_advanced.md` |
| NDA bilateral | `templates/nda.md` | `templates/en/nda.md` |
| Split sheet | `templates/split_sheet.md` | `templates/en/split_sheet.md` |
| Administração de direitos | `templates/rights_management_agreement.md` | `templates/en/rights_management_agreement.md` |

## Cláusulas modulares

`royalties.md` · `recoup.md` · `audit.md` · `termination.md` · `liability.md` · `moral_rights.md` · `ai_and_technology.md` · `data_protection.md`

## Como usar

### 1. Instalar como plugin no Claude Code
```text
/plugin marketplace add uaigoiano-max/indie-label-legal-kit
/plugin install indie-label-legal-kit@indie-label-legal-kit
```

### 2. Usar como skill/agente
- **Skill:** `indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/`
- **Agentes nativos:** `.claude/agents/music-legal.md` e `.opencode/agents/music-legal.md`

### 3. Validar localmente
```bash
python scripts/validate_plugin.py
```

## Estrutura do projeto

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

## Guardrails essenciais

- **Fonte verificada ou `[pending]`:** não citar artigo, prazo, tributo ou percentual sem base verificada.
- **Sem dados reais:** usar placeholders em rascunhos, exemplos e templates.
- **Direitos morais:** não redigir renúncia onde inalienáveis. `[Lei 9.610/98, Arts. 24, 27]`
- **IA, voz e imagem:** exigir autorização específica, escrita, remunerada e revogável. `[Lei 9.610/98, Art. 4º]`
- **LGPD:** tratar dados pessoais com finalidade, base legal e minimização. `[Lei 13.709/2018]`

## Status e contribuição

- **Status:** v2.0.0, validado localmente e por CI.
- **Contribuições:** issues e PRs são bem-vindos.
- **Antes de abrir PR:** rode `python scripts/validate_plugin.py` e mantenha placeholders/citações verificadas.

## Créditos

- **Criação original:** [Monkey In Space Music Group](https://github.com/uaigoiano-max)
- **Evolução v2, manutenção e direção:** [uaigoiano-max](https://github.com/uaigoiano-max)

<div align="center">
<sub>MIT License • Feito para a comunidade da música independente</sub>
</div>
