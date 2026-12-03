# Casos de uso / Use cases

## 1. Selo independente / Indie label
- **Objetivo:** contratar artista com escopo claro de fonograma.
- **Template:** `artist_agreement` (balanced/aggressive/friendly).
- **Cláusulas:** royalties, recoup, audit, termination, moral rights, AI, data protection.
- **Prompt:** “Gere um contrato de artista para meu selo, postura equilibrada, 24 meses, streaming e download, com placeholders e citações verificadas.”

## 2. Artista ou manager / Artist or manager
- **Objetivo:** revisar contrato recebido antes de assinar.
- **Fluxo:** contract review → tabela de riscos → redação alternativa.
- **Prompt:** “Revise este contrato recebido, identifique cláusulas abusivas, marque [pending] onde faltar base legal e sugira alterações.”

## 3. Editora / Publisher
- **Objetivo:** estruturar cessão ou administração de obra.
- **Template:** `publishing_agreement`.
- **Atenção:** separar obra x fonograma; definir split, sync, repasse e auditoria.

## 4. Produtor / beatmaker
- **Objetivo:** licenciar beat, definir fee/splits e proteger uso de samples/IA.
- **Template:** `beatmaker_agreement` + `split_sheet`.
- **Atenção:** separar composição e master; listar samples/clearance; vedar IA sem autorização específica.

## 4b. Featuring / colaboração
- **Objetivo:** formalizar participação de artista convidado.
- **Template:** `featuring_agreement`.
- **Atenção:** crédito, split master/composição, aprovação de imagem/voz/publicidade.

## 5. Distribuidora / Distributor
- **Objetivo:** formalizar distribuição digital com deduções taxativas.
- **Template:** `distribution_agreement`.
- **Atenção:** takedown, relatórios, retenção, impostos e prazo.

## 6. Desenvolvedor / AI team
- **Objetivo:** integrar o kit em agente/workflow.
- **Arquivos:** `SKILL.md`, `schema/contract_schema.json`, `scripts/validate_plugin.py`, `.claude/agents/music-legal.md`.
- **Validação:** `python scripts/validate_plugin.py` e `python -m unittest discover -s tests -v`.

## 7. Gravadora com painel interno (futuro)
- **Objetivo:** artista preenche formulário; sistema gera rascunho, valida e envia para assinatura.
- **Base:** templates/cláusulas + validador/CLI + integração com provedor de assinatura.
- **Atenção:** LGPD, minimização de dados, revisão humana, trilha de auditoria, imutabilidade após assinatura.
- **Visão:** [PRODUCT_VISION.md](PRODUCT_VISION.md).
