<div align="center">

# Indie Label Legal Kit

**Suíte jurídica bilíngue para a indústria musical**

Contratos • Cláusulas • Agentes de IA • Base legal verificada • Validação automatizada

[![Validate Plugin](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml/badge.svg)](https://github.com/uaigoiano-max/indie-label-legal-kit/actions/workflows/validate-plugin.yml)
![Version](https://img.shields.io/badge/version-2.3.0-111827)
![PT-BR](https://img.shields.io/badge/idioma-PT--BR-009c3b)
![EN](https://img.shields.io/badge/lang-EN-0A7EA4)
![License](https://img.shields.io/badge/license-MIT-2E7D32)
[![Sponsor](https://img.shields.io/badge/sponsor-GitHub%20Sponsors-ea4aaa?logo=github-sponsors)](https://github.com/sponsors/uaigoiano-max)

<br/>

**Leia em:** [Português](#-visão-geral) · [English](README.en.md)

</div>

---

> ⚠️ **Aviso legal**  
> Este projeto é um ponto de partida técnico-jurídico. **Não é aconselhamento jurídico** e **não substitui revisão por advogado** licenciado na jurisdição aplicável. Use placeholders — nunca dados pessoais reais.

## Visão geral

O **Indie Label Legal Kit** é um kit open-source para criar, revisar e negociar contratos da indústria musical com mais clareza, segurança e consistência. Ele funciona como **skill/agente de IA** e como base estruturada de templates, cláusulas e referências verificadas.

A regra central da v2 é simples: **não inventar regra jurídica**. Toda afirmação legal relevante deve apontar para fonte verificada ou ser marcada como `[pending]`.

## Fluxo do kit

```mermaid
flowchart LR
    A[Pedido do usuário] --> B[Identificar parte, jurisdição e postura]
    B --> C[Selecionar template + cláusulas]
    C --> D[Consultar base verificada / manifest]
    D --> E{Fonte verificada?}
    E -->|Sim| F[Citar dispositivo exato]
    E -->|Não| G[Marcar pending]
    F --> H[Gerar contrato / análise]
    G --> H
    H --> I[Checklist + aviso de revisão jurídica]
```

## Quick start

### Instalar no Claude Code
```text
/plugin marketplace add uaigoiano-max/indie-label-legal-kit
/plugin install indie-label-legal-kit@indie-label-legal-kit
```

### Prompts prontos

```text
Redija um contrato de licença artística/fonográfica para um artista independente no Brasil, postura equilibrada, prazo de 24 meses, território mundial, streaming e download. Use placeholders e cite a base legal verificada.
```

```text
Revise este NDA bilateral para uma negociação entre selo e distribuidora. Identifique riscos, severidade, cláusulas problemáticas e sugira redação alternativa.
```

```text
Compare 3 modelos de deal para publishing: cessão parcial, administração e coedição. Mostre trade-offs para quem representa o artista.
```

### Validar localmente / CLI MVP
```bash
# Validação completa (Python)
python scripts/validate_plugin.py

# CLI MVP (Node.js, sem dependências)
node scripts/kit_cli.mjs list
node scripts/kit_cli.mjs validate
node scripts/kit_cli.mjs check-sources
```

## Para quem é

| Público | Como o kit ajuda |
|---|---|
| **Selos independentes** | Padroniza contratos, reduz risco operacional e acelera negociações. |
| **Editoras musicais** | Organiza cessão/administração, splits, sync e obrigações de repasse. |
| **Artistas e managers** | Ajuda a identificar riscos antes de assinar e negociar com mais confiança. |
| **Produtores e beatmakers** | Licenciar beat, separar composição/master, split, créditos e autorizações de uso (`beatmaker_agreement`, `split_sheet`). |
| **Distribuidoras** | Define escopo de distribuição, takedown, relatórios e deduções. |
| **Desenvolvedores e times de IA** | Permite integrar agentes, validar frontmatter/schema e automatizar fluxos. |

## Matriz de cobertura

| Tipo | PT-BR | EN | Cláusulas-chave | Status |
|---|---:|---:|---|---|
| Artista / fonograma | ✅ | ✅ | royalties, recoup, moral rights, IA, LGPD | Canônico |
| Fonograma | ✅ | ✅ | escopo, recoup, auditoria, rescisão | Canônico |
| Edição musical | ✅ | ✅ | cessão/admin, split, sync, repasse | Canônico |
| Distribuição digital | ✅ | ✅ | prazo, takedown, deduções, relatórios | Canônico |
| Sincronização | ✅ | ✅ | escopo de mídia, prazo, território, aprovação | Canônico |
| NDA | ✅ | ✅ | confidencialidade, exceções, prazo, LGPD | Canônico |
| Split sheet | ✅ | ✅ | percentuais, créditos, assinaturas | Canônico |
| Administração de direitos | ✅ | ✅ | mandato, prestação de contas, auditoria | Canônico |
| Beatmaker / Produtor | ✅ | ✅ | escopo, fee/splits, samples, IA, créditos | Canônico |
| Featuring / Colaboração | ✅ | ✅ | master/composição split, crédito, imagem/voz, aprovações | Canônico |
| Sample clearance | ✅ | ✅ | master/composição, escopo, fee/royalty, crédito, IA | Canônico |
| Licença de merchandising | ✅ | ✅ | ativos, aprovação, royalties, auditoria, sell-off | Canônico |
| Show ao vivo / turnê | ✅ | ✅ | cachê, rider, execução pública, imagem/transmissão | Canônico |
| Work for hire / músico de sessão | ✅ | ✅ | entregáveis, cessão/licença, moral rights, IA | Canônico |

## Status das jurisdições (resumo do manifest)

| Status | Quantidade | Jurisdições/fontes |
|---|---:|---|
| **Verified** | 25 | Brasil (Lei 9.610, 9.609, LGPD), EUA, Reino Unido, UE (2001/29, 2019/790), Berna, Roma, WCT, WPPT, TRIPS, Canadá, Alemanha, França, Espanha, Suécia, Japão, Austrália, México (LFDA), Colômbia (Ley 23/1982), Coreia do Sul (Copyright Act), Nigéria (Copyright Act 2022), África do Sul (Copyright Act 1978), Índia (Copyright Act 1957) |
| **Pending** | 0 | — |
| **Blocked** | 0 | — |

> Fonte completa: [`sources_manifest.json`](indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/references/legal_library/sources_manifest.json). Toda regra citada deve apontar para fonte verificada no texto bruto; detalhes não conferidos permanecem `[pending]`.

## O que o kit não faz

- Não substitui advogado, contador ou parecer jurídico.
- Não garante conformidade automática em todas as jurisdições.
- Não inventa jurisprudência, prazo, percentual, tributo ou regra local sem fonte verificada.
- Não deve ser usado com dados pessoais reais em rascunhos públicos ou exemplos.

## Exemplos e documentação

- [`examples/artist_contract_example.md`](examples/artist_contract_example.md) — trecho fictício de contrato com placeholders.
- [`examples/contract_review_example.md`](examples/contract_review_example.md) — análise fictícia de risco com severidade e correção.
- [`examples/sync_license_example.md`](examples/sync_license_example.md) — licença de sincronização fictícia com escopo limitado.
- [`docs/USE_CASES.md`](docs/USE_CASES.md) — casos de uso por público.
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — roadmap público.

## Estrutura do projeto

```text
.
├── .claude/agents/music-legal.md
├── .opencode/agents/music-legal.md
├── .github/workflows/validate-plugin.yml
├── schema/contract_schema.json
├── scripts/validate_plugin.py
├── scripts/kit_cli.mjs
├── docs/
├── examples/
├── tests/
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

**Posso usar em produção?**  
Como ponto de partida, sim. Como documento final sem revisão jurídica, não.

**Como adiciono uma nova jurisdição?**  
Adicione a fonte no `sources_manifest.json`, baixe o texto oficial em `raw_sources/`, crie síntese em `public_official/` e marque `[pending]` até verificação.

**Onde coloco meus contratos reais?**  
Em `references/legal_library/own_contracts/` (ignorado por padrão pelo Git). Anonimize antes de usar como referência.

**Posso usar para IA/voz/imagem?**  
Sim, mas o kit exige autorização específica, escrita, remunerada e revogável — nunca cláusula genérica.

## O que já existe / Próximos passos

**Já existe**
- Base desacoplada: `raw_sources/` (prova, gitignored), `sources_manifest.json` (status), `public_official/` (sínteses citáveis).
- 18 templates bilíngues PT/EN com frontmatter canônico.
- 25 jurisdições verificadas (0 pending / 0 blocked) no manifest, com sínteses e matriz.
- Validador Python + testes automatizados + CI.
- CLI MVP Node.js sem dependências (`scripts/kit_cli.mjs`: `list`, `validate`, `check-sources`).
- Documentação, exemplos, visão de produto e governança de adoção.

**Próximos passos**
- Detalhamento jurídico aprofundado das 6 jurisdições recém-verificadas (exceções, conexos, cessão detalhada, consolidações/emendas).
- Matriz de jurisdição por cláusula (o que pode ser afirmado por país/fonte).
- Evoluir CLI para TypeScript com pacote/publicação npm.
- Site estático de docs + busca.
- Painel de formulário + geração/validação/assinatura com LGPD/auditoria (fase posterior).

## Visão de produto

O kit evolui em três camadas, com a mesma base canônica (templates/cláusulas/schema/manifest):

1. **Skill/agente + CLI MVP** — redigir, revisar, validar e automatizar. *(CLI MVP entregue em `scripts/kit_cli.mjs`)*
2. **Site/docs** — catálogo navegável, busca e previews.
3. **Painel de gravadora** — formulário -> rascunho -> validação -> revisão humana -> assinatura.

Detalhes: [`docs/PRODUCT_VISION.md`](docs/PRODUCT_VISION.md).

## Contribuir

Leia [`CONTRIBUTING.md`](CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) e [`SECURITY.md`](SECURITY.md). Antes de abrir PR:

```bash
python scripts/validate_plugin.py
python -m unittest discover -s tests -v
```

## Release

- SemVer + Keep a Changelog.
- Tags `vX.Y.Z` disparam workflow de release no GitHub Actions.
- Processo completo: [`docs/RELEASE.md`](docs/RELEASE.md).

## Créditos

- **Criação original:** [Monkey In Space Music Group](https://www.monkeyinspace.rec.br)
- **Evolução v2, manutenção e direção:** [uaigoiano-max](https://github.com/uaigoiano-max)

<div align="center">
<sub>MIT License • <a href="CHANGELOG.md">Changelog</a> • Feito para a comunidade da música independente</sub>
</div>
