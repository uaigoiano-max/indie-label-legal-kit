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
- [x] Aprofundamento das 6 jurisdições recém-verificadas nas sínteses/matriz (MX Art.131/148; CO Art.32/168/180; KR Art.10/39/45/46/64; NG s.20/28/30/63; ZA s.12/20/22; IN s.18/19/30/52) com `[pending]` para escopo completo
- [x] CLI MVP Node.js sem dependências (`scripts/kit_cli.mjs`: `list`, `validate`, `check-sources`)
- [x] CLI TypeScript/npm (`cli/`, `npm run build`, `--json`, `--strict`)
- [x] GitHub Pages com landing page bilíngue, catálogo/busca e Painel MVP (`docs/index.html`, `docs/panel/index.html`)
- [x] Matriz cláusula/jurisdição v1.1 (`docs/CLAUSE_JURISDICTION_MATRIX.md`)
- [x] KR: WIPO Lex KR348 PDF coreano consolidado (Act 21336, 2026-02-10) baixado e extraído; artigos-chave confirmados por grep; mapeamento artigo-a-artigo (KCC EN + KR348 KO + WIPO EN 2024 ref) criado na síntese; leitura jurídica completa em coreano ainda `[pending]`
- [x] Painel schema-driven (estático, integration-ready): 18 templates com campos dinâmicos, validação, export .md/.json, fluxo draft/review/approved/signed-placeholder, trilha local exportável, adapters stub (Auth/Signature/Audit)

## Next
- [x] Consolidar leitura jurídica profunda por dispositivo nas 6 jurisdições (exceções, conexos, cessão/licença, obra por encomenda, performers) com base nos textos brutos baixados e sínteses/matriz atualizadas
- [x] Mapeamento artigo-a-artigo KR (KR348 KO + KCC EN + WIPO EN 2024 ref) confirmado e integrado à síntese/matriz
- [ ] Refinar matriz por cláusula com mais dispositivos confirmados por jurisdição (leitura exaustiva dos raws restantes)
- [ ] Mais exemplos anonimizados por cenário e por público
- [ ] Catálogo/busca com metadados gerados a partir de frontmatter/manifest
- [x] Backend Fase A (MVP): `apps/api` com Fastify+Prisma, auth JWT+RBAC, contratos/versões/revisão/auditoria append-only, stub assinatura/webhook, SQLite dev/Postgres docker
- [ ] Integrar painel com backend real em produção: auth OIDC/OAuth, assinatura (DocuSign/Clicksign/provider-agnostic), auditoria append-only com trigger DB, storage S3/R2, observabilidade

## Later
- [ ] Cobertura adicional de jurisdições com fontes oficiais verificadas
- [ ] Heurísticas mais fortes para detectar afirmação jurídica sem citação
- [ ] Pacote de testes de regressão para templates/cláusulas
- [ ] Painel de gravadora com autenticação, trilha de auditoria e assinatura (Fase 3 completa)
- [ ] Integrações opcionais com fluxos de revisão humana e assinatura (sem substituir advogado)

> Visão detalhada: [docs/PRODUCT_VISION.md](PRODUCT_VISION.md)
