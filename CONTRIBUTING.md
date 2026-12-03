# Contribuindo / Contributing

Obrigado por contribuir com o **Indie Label Legal Kit**. Este projeto lida com material jurídico sensível: qualidade, fonte e segurança importam mais do que velocidade.

## Princípios

- **Fonte verificada ou `[pending]`:** não cite artigo, prazo, tributo, percentual ou jurisprudência sem base verificável.
- **Sem dados reais:** nunca inclua CPF, RG, endereço, dados bancários, contratos reais, nomes reais de pessoas ou empresas em exemplos.
- **Sem cópia de terceiros:** não adicione contratos/licenças de terceiros sem autorização explícita.
- **Bilíngue quando aplicável:** templates canônicos devem manter par PT-BR/EN com numeração equivalente.

## Como contribuir

1. **Abra uma issue** descrevendo o problema, risco jurídico, fonte ou melhoria.
2. **Crie uma branch** a partir de `main`.
3. **Faça a mudança** seguindo a estrutura do repositório.
4. **Valide localmente:**
   ```bash
   python scripts/validate_plugin.py
   python -m unittest discover -s tests -v
   ```
5. **Abra um Pull Request** com contexto, fonte e impacto.

## Adicionando templates ou cláusulas

- Coloque templates PT-BR em `indie-label-legal-kit/plugins/indie-label-legal-kit/skills/legal-kit/templates/`.
- Coloque espelhos EN em `.../templates/en/` com o **mesmo nome** e numeração de cláusulas equivalente.
- Coloque cláusulas modulares em `.../clauses/`.
- Adicione frontmatter YAML compatível com `schema/contract_schema.json`.
- Use placeholders como `[NOME DA GRAVADORA]`, `[X%]`, `[VALOR]`, `[DATA]`.

## Adicionando base jurídica

- Registre a fonte em `references/legal_library/sources_manifest.json`.
- Coloque texto oficial em `raw_sources/` (gitignored) quando aplicável.
- Adicione síntese derivada em `public_official/` com citação de dispositivo exato.
- Se a fonte não puder ser verificada, marque `pending` ou `blocked` no manifest e use `[pending]` no conteúdo.

## Checklist do PR

- [ ] Sem dados pessoais reais ou documentos confidenciais.
- [ ] Citações legais verificadas ou marcadas `[pending]`.
- [ ] Frontmatter válido para templates/cláusulas.
- [ ] Links Markdown válidos e paridade PT/EN preservada.
- [ ] `python scripts/validate_plugin.py` passou.
- [ ] `python -m unittest discover -s tests -v` passou.
- [ ] Versões consistentes (`plugin.json`, `marketplace.json`, `README`, `README.en.md`, `CITATION.cff`) quando houver bump.
- [ ] README/CHANGELOG/docs atualizados quando necessário.

## Release

Siga [`docs/RELEASE.md`](docs/RELEASE.md). Não crie tag/release sem validação verde e changelog atualizado.
