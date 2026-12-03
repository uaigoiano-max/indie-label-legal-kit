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
- [x] Aprofundamento das 6 jurisdições recém-verificadas nas sínteses/matriz (Art. 131 MX; Art. 168/180 CO; Art. 10/39/45/46/64 KR; s.20/28/30/63 NG; s.12/20/22 ZA; s.18/19/30 IN) com `[pending]` para escopo completo
- [x] CLI MVP Node.js sem dependências (`scripts/kit_cli.mjs`: `list`, `validate`, `check-sources`)
- [x] CLI TypeScript/npm (`cli/`, `npm run build`, `--json`, `--strict`)
- [x] GitHub Pages com landing page bilíngue, catálogo/busca e Painel MVP (`docs/index.html`, `docs/panel/index.html`)
- [x] Matriz cláusula/jurisdição v1.1 (`docs/CLAUSE_JURISDICTION_MATRIX.md`)
- [x] KR: verificação KLRI/law.go.kr documentada (KCC como raw verificado; consolidado coreano pendente de confirmação direta)

## Next
- [ ] Consolidar leitura jurídica profunda por dispositivo nas 6 jurisdições (exceções completas, conexos, cessão formal, gestão coletiva, emendas/consolidações vigentes)
- [ ] Confirmar texto coreano consolidado da KR (law.go.kr/KLRI) com extração direta quando disponível
- [ ] Refinar matriz por cláusula com mais dispositivos confirmados por jurisdição
- [ ] Mais exemplos anonimizados por cenário e por público
- [ ] Catálogo/busca com metadados gerados a partir de frontmatter/manifest
- [ ] Evoluir painel para formulários completos por template, validação automática e exportação

## Later
- [ ] Cobertura adicional de jurisdições com fontes oficiais verificadas
- [ ] Heurísticas mais fortes para detectar afirmação jurídica sem citação
- [ ] Pacote de testes de regressão para templates/cláusulas
- [ ] Painel de gravadora com autenticação, trilha de auditoria e assinatura (Fase 3 completa)
- [ ] Integrações opcionais com fluxos de revisão humana e assinatura (sem substituir advogado)

> Visão detalhada: [docs/PRODUCT_VISION.md](PRODUCT_VISION.md)
