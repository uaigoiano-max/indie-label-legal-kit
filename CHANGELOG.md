# Changelog

Todas as mudanças relevantes deste projeto serão documentadas aqui.

## [Unreleased]

### Added
- GitHub Sponsors funding (`.github/FUNDING.yml`) and sponsor badges in READMEs.
- `CODE_OF_CONDUCT.md`, issue templates, and PR template.
- EN mirrors for artist agreement posture variants (`aggressive`, `balanced`, `friendly`).
- Validator warnings for possible legal assertions without citation/`[pending]` and `--strict` mode.
- Unit tests for `scripts/validate_plugin.py` (`tests/test_validate_plugin.py`).
- `docs/ROADMAP.md`, `docs/USE_CASES.md`, additional anonymized example (`examples/sync_license_example.md`), and Mermaid flow in READMEs.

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
