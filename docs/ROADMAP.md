# Roadmap

## Now (v2.x)
- [x] Base legal verificada com manifest `verified/pending/blocked`
- [x] Templates PT-BR + EN com numeração equivalente
- [x] Cláusulas modulares (royalties, recoup, audit, termination, liability, moral rights, AI, data protection)
- [x] Validador + CI + frontmatter/schema + checagem de versão
- [x] Exemplos anonimizados e governança do projeto
- [x] Release discipline: SemVer, CHANGELOG, tag/release workflow, docs/RELEASE.md
- [x] Novos templates: beatmaker/produtor, featuring/colaboração, sample clearance, merch/licensing, live/tour, work for hire/músico de sessão (PT/EN)
- [x] Jurisdições desbloqueadas: MX, CO, KR, NG, ZA, IN movidas para `verified` com texto bruto e dispositivos-chave conferidos (25 verified / 0 pending / 0 blocked)
- [x] Aprofundamento inicial das 6 jurisdições recém-verificadas nas sínteses/matriz (com `[pending]` para detalhes ainda não conferidos)
- [x] CLI MVP Node.js sem dependências (`scripts/kit_cli.mjs`: `list`, `validate`, `check-sources`)
- [x] GitHub Pages com landing page bilíngue (`docs/index.html`)
- [x] Matriz cláusula/jurisdição v1.0 (`docs/CLAUSE_JURISDICTION_MATRIX.md`)

## Next
- [ ] Aprofundar detalhamento jurídico das 6 jurisdições recém-verificadas (exceções, conexos, cessão detalhada, consolidações/emendas vigentes)
- [ ] Confirmar texto coreano consolidado da KR (law.go.kr/KLRI) além da tradução KCC
- [ ] Refinar matriz por cláusula com mais dispositivos confirmados por jurisdição
- [ ] Mais exemplos anonimizados por cenário e por público
- [ ] Evoluir CLI para TypeScript (pacote npm): `validate`, `list`, `check-sources`, saída JSON
- [ ] Evoluir site para catálogo/busca de docs (Fase 2 da visão de produto)

## Later
- [ ] Cobertura adicional de jurisdições com fontes oficiais verificadas
- [ ] Heurísticas mais fortes para detectar afirmação jurídica sem citação
- [ ] Pacote de testes de regressão para templates/cláusulas
- [ ] Painel de gravadora com formulários, geração, validação e assinatura (Fase 3)
- [ ] Integrações opcionais com fluxos de revisão humana e assinatura (sem substituir advogado)

> Visão detalhada: [docs/PRODUCT_VISION.md](PRODUCT_VISION.md)
