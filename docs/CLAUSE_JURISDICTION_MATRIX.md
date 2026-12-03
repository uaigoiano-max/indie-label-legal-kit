# Matriz por Cláusula / Jurisdição

> **Regra:** só marque ✅ quando a regra estiver confirmada no texto bruto (`raw_sources/`) e refletida no `sources_manifest.json`. Detalhes não conferidos ficam `[pending — confirmar no texto bruto]`.  
> **Rule:** only mark ✅ when the rule is confirmed in the raw text (`raw_sources/`) and reflected in `sources_manifest.json`. Unconfirmed details remain `[pending — confirm in raw text]`.

**Versão:** 1.1  
**Data:** 2026-12-03  
**Base:** `sources_manifest.json` (25 verified, 0 pending, 0 blocked)

## Legenda / Legend

- ✅ = confirmado no texto bruto / confirmed in raw text
- ⚠️ = confirmado parcialmente; detalhe pendente / partially confirmed; detail pending
- ⛔ = não usar sem verificação / do not use without verification
- `[pending]` = não confirmado / not confirmed

## Matriz resumida (foco nas 6 jurisdições recém-verificadas + BR/US referência)

| Cláusula / Clause | BR | US | MX | CO | KR | NG | ZA | IN |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Titularidade inicial / Initial ownership | ✅ Art. 11 | ✅ §201(a) | ⚠️ confirmar | ⚠️ confirmar | ⚠️ confirmar | ⚠️ s.28 (autor, com exceções contratuais/emprego) | ⚠️ confirmar | ✅ s.17 |
| Direitos morais / Moral rights | ✅ Art. 24/27 | ⚠️ §106A (visual) | ✅ Art. 18/21 | ✅ Art. 30 | ✅ Art. 10-14 | ⚠️ s.14 (confirmar escopo) | ✅ s.20 (autoria/integridade) | ✅ s.57 |
| Cessão/transferência / Assignment/transfer | ✅ Art. 49 (escrito) | ✅ §204(a) | ⚠️ Art. 33 (5 anos default) | ⚠️ confirmar | ✅ Art. 45/46 | ⚠️ s.30 (bem móvel, transferível) | ⚠️ s.22 (bem móvel, transferível) | ✅ s.18/19/30 (escrito) |
| Prazo patrimonial / Economic term | ✅ vida+70 Art. 41 | ✅ vida+70 §302 | ✅ vida+100 Art. 29 | ✅ vida+80 Art. 21 | ✅ vida+70 Art. 39 | ⚠️ s.19 (confirmar) | ⚠️ confirmar | ✅ vida+60 s.22 |
| Direitos conexos / Related rights | ✅ Art. 90 | ⚠️ §114 limitado | ⚠️ Art. 131 (fonogramas) | ⚠️ Art. 168/180 | ⚠️ Art. 64 | ⚠️ s.63 (performers) | ⚠️ confirmar | ⚠️ confirmar |
| Exceções/limitações / Exceptions/limitations | ✅ Art. 46 | ✅ §107 fair use | ⚠️ Art. 148 (limitações, citar fonte) | ⚠️ Art. 32 (ensino/ilustração) | ⚠️ confirmar | ✅ s.20 (fair dealing) | ⚠️ s.12 (fair dealing, OCR) | ⚠️ s.52 (fair dealing) |
| Obra por encomenda / Work made for hire | ⚠️ cuidado (sem equivalente automático) | ✅ §101/201(b) | ⚠️ Art. 83 (comitente, salvo pacto) | ⚠️ confirmar | ⚠️ confirmar | ⚠️ confirmar | ⚠️ confirmar | ⚠️ s.17 exceções |
| IA/voz/imagem / AI/voice/likeness | ⚠️ base Art. 4/5/27, sem lei específica | ⚠️ sem regra federal específica | `[pending]` | `[pending]` | `[pending]` | `[pending]` | `[pending]` | `[pending]` |
| Remuneração/splits / Compensation/splits | Contratual | Contratual | Contratual | Contratual | Contratual | Contratual | Contratual | Contratual |
| Dados pessoais / Personal data | ✅ LGPD | ⚠️ estadual/federal setorial | `[pending]` | `[pending]` | `[pending]` | `[pending]` | `[pending]` | `[pending]` |

## Observações por jurisdição (6 recém-verificadas)

### MX — Ley Federal del Derecho de Autor
- ✅ Confirmados: Art. 11, 18, 21, 27, 29 (vida+100), 30, 33 (5 anos default; >15 excepcional), 131 (produtores de fonogramas: autorizar/proibir reprodução direta/indireta, importação de cópias não autorizadas, distribuição pública - enumeração completa pending), 148 (limitações: obras já divulgadas, sem afetar exploração normal, citar fonte, sem alterar; ex. cita de textos - escopo completo pending).
- ⚠️ Pendentes: escopo completo de direitos conexos/intérpretes, exceções (demais hipóteses do Art. 148), obra por encomenda, gestão coletiva, reformas recentes.
- Fonte: `raw_sources/mx_ley_federal_derecho_autor.md`.

### CO — Ley 23 de 1982
- ✅ Confirmados: Art. 1, 6, 21 (vida+80), 30 (moral rights), 32 (uso para ilustração em ensino, dentro de limites justificados - escopo completo pending), 168 (intérpretes/executantes em audiovisual: remuneração equitativa por comunicação pública/colocação à disposição/aluguel comercial), 180 (fonogramas: símbolo P, ano, identificação produtor/titular/intérpretes), 183.
- ⚠️ Pendentes: consolidação com normas posteriores (Lei 44/1993, Decisão Andina 351), cessão formal, escopo completo de conexos/exceções, gestão coletiva.
- Fonte: `raw_sources/co_ley_23_1982.md`.

### KR — Copyright Act (KCC English + WIPO Lex KO)
- ✅ Confirmados: Art. 10 (criação sem formalidade; moral+economic rights), 11-14 (moral rights - presença), 16-22 (economic rights - presença), 39 (vida+70; coautoria último sobrevivente), 45 (cessão total/parcial; programa: derivado presumido), 46 (autorização; sem sublicessão sem consentimento), 64 (performances/phonograms/broadcasts protegidos - categorias confirmadas).
- ✅ Evidência adicional: WIPO Lex KR348 PDF coreano consolidado (Act 21336, emendado até 2026-02-10, vigência 2026-08-11) baixado e extraído; artigos-chave 제10/11/12/13/14/39/45/46/64 confirmados por grep.
- ⚠️ Pendentes: leitura jurídica completa do texto coreano consolidado (mapeamento artigo-a-artigo criado com cruzamento KCC EN + KR348 KO grep + WIPO EN 2024 ref, mas não substitui leitura jurídica em coreano), exceções detalhadas, escopo completo de conexos, remuneração.
- Fontes: `raw_sources/kr_copyright_act.md`, `raw_sources/kr_copyright_act_ko_wipo_2026.md`, `kr340en` (ref. WIPO EN 2024).

### NG — Copyright Act 2022
- ✅ Confirmados: s.2, s.5, s.9-s.12, s.14, s.19, s.20 (fair dealing: private use, parody/satire/pastiche/caricature, research/private study, criticism/review/reporting; fatores de fair dealing), s.28 (first ownership no autor; exceções contrato/emprego), s.30 (copyright como bem móvel; cessão/testamento/operação de lei; limitação por atos), s.63 (performers: controle de fixação/reprodução, com condições).
- ⚠️ Pendentes: duração exata por tipo de obra, formalidades completas de cessão/licença, escopo completo de exceções/conexos, gestão coletiva.
- Fonte: `raw_sources/ng_copyright_act_2022.md`.

### ZA — Copyright Act 1978
- ✅ Confirmados: s.6, s.7, s.12 (fair dealing: research/private study, criticism/review, reporting - OCR varia), s.20 (autoria e objeção a distorção/mutilação/modificação prejudicial à honra/reputação; limitações para filme/TV), s.22 (bem móvel; cessão/testamento/operação de lei; limitação por atos/parte do prazo), s.23, s.43.
- ⚠️ Pendentes: prazo exato por tipo de obra, escopo completo de cessão/exceções, performers/sound recordings, status de emendas/Copyright Amendment Bill.
- Fonte: `raw_sources/za_copyright_act_1978.md`.

### IN — Copyright Act 1957
- ✅ Confirmados: s.14, s.17, s.18, s.19 (atribuição escrita; identifica obra/direitos/prazo/território/royalty; revisão/extensão/terminação por acordo mútuo), s.22 (vida+60), s.30 (licença por escrito, assinada por dono/agente autorizado; licença de obra futura efetiva quando obra existir), s.52 (fair dealing: private/personal/research, criticism/review, reporting current events/affairs - escopo completo pending), s.57, s.63.
- ⚠️ Pendentes: emendas consolidadas vigentes (India Code), escopo completo de exceções, conexos, licenças obrigatórias/gestão coletiva.
- Fonte: `raw_sources/in_copyright_act_1957.md`.

## Como usar na redação

1. Escolha a jurisdição do contrato.
2. Antes de escrever cláusula, verifique a linha correspondente nesta matriz e o texto bruto.
3. Se estiver ✅, cite o dispositivo. Se ⚠️ ou `[pending]`, marque `[pending — confirmar no texto bruto]` e não afirme como regra fechada.
4. Para IA/voz/imagem e dados pessoais fora do BR, use base contratual cautelosa e marque `[pending]` quando não houver base local verificada.