# Visão de produto

Este documento descreve a evolução do Indie Label Legal Kit de **kit de templates/agentes** para **produto dev** e, futuramente, **painel web para gravadoras**. O conteúdo jurídico canônico continua em Markdown/JSON verificado; as interfaces mudam.

## Princípios

- **Fonte da verdade única:** templates, cláusulas, schema e `sources_manifest.json`.
- **Duas interfaces, mesmas regras:** skill/agente (linguagem natural) + CLI/produto dev (determinístico).
- **Guardrails primeiro:** fonte verificada ou `[pending]`, sem dados pessoais reais, sem aconselhamento jurídico.
- **Humano no loop:** geração e revisão automatizada não substituem revisão jurídica antes da assinatura.

## Fase 1 — Produto dev (CLI)

**Objetivo:** facilitar uso por devs, CI e agentes.

| Comando | Função | Saída |
|---|---|---|
| `validate` | Frontmatter, schema, links, paridade PT/EN, citações, versão | texto/JSON |
| `list` | Templates, cláusulas, jurisdições e status | tabela/JSON |
| `check-sources` | Consulta `sources_manifest.json` por jurisdição/status | tabela/JSON |
| `init` | Cria config local do projeto | `legal-kit.config.json` |
| `generate` | Monta rascunho determinístico com placeholders | `.md` + relatório |
| `review` | Checklist estático (escopo, recoup, IA, LGPD, `[pending]`) | relatório |

**Onde roda:** terminal local, CI (GitHub Actions), editores, agentes.

## Fase 2 — Site / docs

**Objetivo:** vitrine e documentação navegável.

- Site estático (GitHub Pages/Vercel/Netlify).
- Catálogo de templates, cláusulas, status de jurisdições, exemplos.
- Busca, preview Markdown, download.
- Sem backend, sem coleta de dados pessoais.

## Fase 3 — Painel de gravadora (formulários + assinatura)

**Objetivo:** fluxo operacional para lançamentos, serviços e liberações.

```mermaid
flowchart TD
  A[Gravadora cria processo] --> B[Seleciona contrato/postura]
  B --> C[Artista recebe link seguro]
  C --> D[Preenche formulário]
  D --> E[Motor monta rascunho]
  E --> F[Validador: schema/links/pending/LGPD]
  F --> G{Aprovado?}
  G -- Não --> H[Revisão humana/advogado]
  H --> E
  G -- Sim --> I[Assinatura eletrônica]
  I --> J[PDF assinado + trilha de auditoria]
  J --> K[Arquivo do deal]
```

### Módulos

| Módulo | Responsabilidade |
|---|---|
| Catálogo | Templates, cláusulas, versões, idiomas |
| Formulário guiado | Coleta dados mínimos; campos mapeiam para placeholders |
| Motor de geração | Template + cláusulas + regras de postura |
| Validação | Bloqueia lacunas críticas e marca `[pending]` |
| Revisão/aprovação | Comentários, versões, aprovação jurídica |
| Assinatura | Integração com provedor (Clicksign/ZapSign/Autentique/D4Sign/DocuSign) |
| Arquivo | Contrato assinado, hash, trilha, retenção LGPD |

### Campos mínimos (exemplo)

- **Artista:** nome artístico, nome legal, documento, e-mail.
- **Obra:** título, ISRC/ISWC, participantes, splits.
- **Deal:** tipo, prazo, território, mídia, exclusividade, remuneração, recoup.
- **Aprovações:** imagem, sync, publicidade, IA/voz, menor de idade.

### Controles de segurança e compliance

- **LGPD:** minimização, base legal, retenção, acesso por papel, criptografia em repouso/trânsito.
- **Dados sensíveis:** bancários/documentos só em etapa segura; nunca no template público.
- **Assinatura:** provedor externo; guardar versão assinada, hash, eventos, IP/data/hora conforme capacidade do provedor.
- **Versionamento:** contrato assinado é imutável; alterações geram nova versão.
- **Aviso:** “Não é aconselhamento jurídico. Revisão profissional antes de assinar.”

## Fora de escopo (por enquanto)

- Parecer jurídico automatizado definitivo.
- Armazenar segredos ou dados reais no repositório.
- Implementar criptografia/assinatura própria; usar provedores auditados.