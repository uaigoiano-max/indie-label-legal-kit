# Changelog

Todas as mudanças relevantes deste projeto serão documentadas aqui.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o projeto adota [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [Unreleased]

### Added
- GitHub Pages: landing page bilíngue redesenhada em `docs/index.html` (habilitada via `/docs`), com visual institucional/produto, métricas, status do kit, tabela de templates, seção antes/depois, painel Monkey In Space, demo CLI, OG image e favicon.
- Catálogo/busca estática de templates e documentos no site (`docs/index.html`).
- Painel schema-driven (estático, integration-ready) em `docs/panel/index.html`: 18 templates com schemas/campos dinâmicos, validação, exportação .md/.json, fluxo de status (draft/review/approved/signed placeholder), trilha local exportável e adapters stub (Auth/Signature/Audit).
- Exemplos antes/depois: `examples/before_after_nda.md`, `examples/before_after_beatmaker.md`, `examples/before_after_sync_license.md`, `examples/before_after_distribution.md`.
- Demo visual do CLI em GIF (`docs/assets/cli-demo.gif`) e badge de release nos READMEs.
- Matriz cláusula/jurisdição v1.1 (`docs/CLAUSE_JURISDICTION_MATRIX.md`) com status por cláusula e observações por jurisdição.
- CLI TypeScript/npm em `cli/` (`package.json`, `tsconfig.json`, `src/index.ts`, `dist/index.js`) com `--json` e `--strict`.
- Backend Fase A (MVP) em `apps/api/`: Fastify+Prisma+SQLite/Postgres, auth JWT+RBAC, templates/contratos/versões/revisão/eventos, stub de assinatura/webhook, docker-compose e README.
- Painel com integração API opcional (login/salvar/carregar) mantendo modo estático.

### Changed
- Aprofundamento das 6 jurisdições recém-verificadas: MX (Art. 30/33/83/131/148), KR (Art. 10/39/45/46/64 + WIPO Lex KR348 KO consolidado + mapeamento artigo-a-artigo KCC EN/KR348 KO/WIPO EN 2024), CO (Art. 32/168/180), NG (s.20/28/30/63), ZA (s.12/20/22), IN (s.18/19/30/31/38/52) confirmados no texto bruto; manifest, sínteses e matriz atualizados.
- Topics do repositório atualizados para descoberta (contracts, legal-tech, open-source, indie-music, etc.).
- READMEs com CLI TS/npm, novos exemplos, painel, catálogo e matriz v1.1.
- Referências de repositório preparadas para transferência para `monkeyinspace-tech/indie-label-legal-kit` (READMEs, docs/site, CITATION, schema, changelog).

## [2.3.0] - 2026-12-03

### Added
- 4 novos templates bilíngues PT/EN: `sample_clearance`, `merch_licensing`, `live_performance_agreement`, `work_for_hire_agreement`.
- CLI MVP Node.js sem dependências (`scripts/kit_cli.mjs`) com comandos `list`, `validate`, `check-sources`.

### Changed
- Aprofundamento jurídico das 6 jurisdições recém-verificadas: MX (vida+100, Art. 33 prazo supletivo), CO (vida+80, Art. 21), KR (vida+70, Art. 39), IN (vida+60, s. 22; atribuição escrita, s. 19), NG/ZA (dispositivos adicionais conferidos), com atualizações em sínteses, matriz e fichas regionais.
- READMEs (PT/EN) atualizados com CLI MVP, status 25/0/0, novos templates e seção "O que já existe / Próximos passos".
- ROADMAP, USE_CASES e SKILL atualizados para refletir novos templates e cobertura.

## [2.2.1] - 2026-12-03

### Added
- Síntese e texto bruto verificado para Coreia do Sul (`kr_copyright_act`, KCC).

### Changed
- KR promovida para `verified` (25 verified / 0 pending / 0 blocked).
- Fichas regionais (Americas/APAC/MEA), matriz, READMEs e ROADMAP atualizados para refletir desbloqueio completo e detalhes `[pending]` remanescentes.
- Limpeza de metadados obsoletos `blocked_reason`/contagens no manifest e histórico de desbloqueio.

## [2.2.0] - 2026-12-03

### Added
- Novos templates canônicos PT/EN: `beatmaker_agreement` e `featuring_agreement`.
- `docs/PRODUCT_VISION.md` com visão de produto dev, site/docs e painel de gravadora com formulários/assinatura.
- `CITATION.cff`, `.editorconfig` e `.gitattributes`.
- Checagem de consistência de versão no `scripts/validate_plugin.py` (plugin, marketplace, READMEs, CITATION).
- Sínteses e textos brutos para 6 jurisdições: MX (LFDA), CO (Ley 23/1982), KR (Copyright Act - KCC), NG (Copyright Act 2022), ZA (Copyright Act 1978), IN (Copyright Act 1957).

### Changed
- Créditos: Monkey In Space Music Group aponta para `https://www.monkeyinspace.rec.br`; mantenedor `uaigoiano-max` permanece com link para GitHub.
- Manifesto jurídico: MX, CO, KR, NG, ZA, IN promovidas para `verified` com 5 dispositivos-chave conferidos cada (25 verified / 0 pending / 0 blocked).
- `legal_systems_matrix.md`, fichas regionais (Americas/APAC/MEA), READMEs e ROADMAP atualizados para refletir cobertura verificada e detalhes `[pending]` onde ainda falta leitura aprofundada.
- `README.md` e `README.en.md`: catálogo ampliado, visão de produto, seção de release e instruções de validação/testes.
- `SKILL.md`, `docs/USE_CASES.md`, `docs/ROADMAP.md`, `CONTRIBUTING.md` atualizados para novos templates e fluxo de release.
- Validador deduplica arquivos de frontmatter para evitar warnings duplicados.

## [2.1.0] - 2026-12-03

### Added
- GitHub Sponsors funding (`.github/FUNDING.yml`) and sponsor badges in READMEs.
- `CODE_OF_CONDUCT.md`, issue templates, and PR template.
- EN mirrors for artist agreement posture variants (`aggressive`, `balanced`, `friendly`).
- Validator warnings for possible legal assertions without citation/`[pending]` and `--strict` mode.
- Unit tests for `scripts/validate_plugin.py` (`tests/test_validate_plugin.py`).
- `docs/ROADMAP.md`, `docs/USE_CASES.md`, additional anonymized example (`examples/sync_license_example.md`), and Mermaid flow in READMEs.
- Release discipline: `docs/RELEASE.md`, tag-based release workflow, and GitHub Releases process.

### Changed
- Validator now checks local Markdown links and PT/EN template parity.
- READMEs expanded with quick start prompts, coverage matrix, jurisdiction status, FAQ, limitations, and docs links.

## [2.0.0] - 2026-12-03

### Added
- Base legal verificada: `raw_sources/`, `sources_manifest.json`, sínteses PT/EN em `public_official/` com status `verified/pending/blocked`.
- Templates canônicos PT-BR e espelhos EN com numeração equivalente em `templates/` e `templates/en/`.
- Cláusulas modulares: `ai_and_technology.md`, `data_protection.md`, `moral_rights.md` e reescrita das cláusulas existentes.
- Agentes nativos `.claude/agents/music-legal.md` e `.opencode/agents/music-legal.md`.
- Frontmatter YAML, `schema/contract_schema.json`, `scripts/validate_plugin.py` e CI `.github/workflows/validate-plugin.yml`.
- READMEs bilíngues separados (`README.md` PT-BR, `README.en.md` EN), `CONTRIBUTING.md`, `SECURITY.md` e `examples/`.

### Changed
- `SKILL.md`, agentes internos e scripts alinhados à regra anti-alucinação, placeholders e citações verificadas.
- `templates_bilingual/` convertido em índice/glossário, removendo conteúdo legado arriscado.
- Manifests de plugin/marketplace atualizados para v2.0.0.

### Security / Legal guardrails
- Proibição de citar regra jurídica sem fonte verificada; usar `[pending]` quando faltar base.
- Proibição de dados pessoais reais em templates/exemplos.
- Guardrails para direitos morais, IA/imagem/voz e LGPD.

[Unreleased]: https://github.com/monkeyinspace-tech/indie-label-legal-kit/compare/v2.3.0...HEAD
[2.3.0]: https://github.com/monkeyinspace-tech/indie-label-legal-kit/compare/v2.2.1...v2.3.0
[2.2.1]: https://github.com/monkeyinspace-tech/indie-label-legal-kit/compare/v2.2.0...v2.2.1
[2.2.0]: https://github.com/monkeyinspace-tech/indie-label-legal-kit/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/monkeyinspace-tech/indie-label-legal-kit/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/monkeyinspace-tech/indie-label-legal-kit/releases/tag/v2.0.0
