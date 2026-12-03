# Release Discipline

Este documento define o processo de versionamento e release do Indie Label Legal Kit.

## Versionamento

- **SemVer**: `MAJOR.MINOR.PATCH`
  - **MAJOR**: quebra de compatibilidade/estrutura (ex.: mudança de schema incompatível, reorganização de paths).
  - **MINOR**: novas funcionalidades compatíveis (templates, cláusulas, agentes, validações).
  - **PATCH**: correções compatíveis, docs, ajustes semânticos seguros.

## Checklist antes do release

1. **Atualizar versão** em:
   - `indie-label-legal-kit/plugins/indie-label-legal-kit/.claude-plugin/plugin.json`
   - `indie-label-legal-kit/.claude-plugin/marketplace.json`
   - badges de versão em `README.md` e `README.en.md`
2. **Atualizar `CHANGELOG.md`**:
   - mover itens de `[Unreleased]` para nova versão com data `YYYY-MM-DD`
   - manter `[Unreleased]` vazio no topo
   - atualizar links de comparação no rodapé
3. **Validar localmente**:
   ```bash
   python scripts/validate_plugin.py
   python -m unittest discover -s tests -v
   ```
4. **Commit**:
   ```text
   chore(release): vX.Y.Z
   ```
5. **Tag e push**:
   ```bash
   git tag -a vX.Y.Z -m "vX.Y.Z"
   git push origin main
   git push origin vX.Y.Z
   ```
6. **GitHub Release**: o workflow `.github/workflows/release.yml` cria a release ao detectar a tag `v*`; alternativamente:
   ```bash
   gh release create vX.Y.Z --title "vX.Y.Z" --notes-file release-notes.md
   ```

## Notas de release

- Extraia a seção correspondente do `CHANGELOG.md`.
- Inclua: destaques, breaking changes (se houver), validação executada e pendências conhecidas.
- Nunca inclua dados pessoais, segredos ou conteúdo jurídico confidencial nas notas.

## Hotfix

- Criar branch/fix a partir de `main`, aplicar correção, bump `PATCH`, atualizar changelog, validar, tag e release.
