# Antes/Depois — NDA (exemplo fictício)

> **Aviso:** Exemplo anonimizado com placeholders. Não é aconselhamento jurídico.

## Contexto
Negociação entre `[SELO_X]` e `[DISTRIBUIDORA_Y]` para avaliar um possível contrato de distribuição. As partes trocariam dados de catálogo, relatórios e condições comerciais.

## Antes (arriscado)

```text
As partes concordam em manter sigilo sobre tudo. 
A parte que receber informações pode usar para qualquer finalidade relacionada ao negócio ou futuras parcerias.
Este NDA vale para sempre.
```

**Problemas**
| Problema | Severidade | Por quê |
|---|---|---|
| “Tudo” é vago | Alta | Não define Informação Confidencial; gera disputa sobre o que está protegido. |
| Uso “para qualquer finalidade...” | Alta | Permite uso além da avaliação da negociação. |
| “Para sempre” sem nuance | Média | Prazo indefinido pode ser desproporcional; segredos comerciais e dados pessoais exigem tratamento distinto. |
| Sem exceções, sem LGPD, sem devolução | Alta | Falta fluxo de exceções legais, obrigação de retorno/destruição e base LGPD. |

## Depois (melhorado, com placeholders)

```text
1. Informação Confidencial: toda informação técnica, comercial, financeira, artística, relatórios,
   termos negociados e dados pessoais divulgados por [PARTE_REVELADORA] a [PARTE_RECEPTORA],
   marcada ou razoavelmente identificável como confidencial. [Lei 9.610/98; Lei 13.709/2018, Art. 5º]

2. Finalidade: uso exclusivo para avaliar a potencial negociação de [OBJETO] entre as partes;
   vedado qualquer outro uso, exploração, sublicenciamento ou compartilhamento não autorizado. [LGPD, Arts. 6º, 7º]

3. Exceções: não é confidencial informação que (i) já era pública sem culpa; (ii) já era legitimamente
   conhecida; (iii) foi recebida de terceiro lícito; ou (iv) deva ser divulgada por lei/ordem,
   com aviso prévio quando legalmente possível. [pending — confirmar conforme lei aplicável]

4. Prazo: vigência de [24] meses; obrigações de confidencialidade sobrevivem por [5] anos após o término.
   Segredos comerciais e dados pessoais seguem enquanto aplicável por lei. [pending — confirmar]

5. Devolução/destruição: ao término ou mediante solicitação, devolver ou destruir cópias, salvo retenção
   obrigatória por backup/legal, mantendo sigilo. [LGPD, Art. 16]

6. Lei/foro: [BRASIL/UF]. Revisão por advogado licenciado antes da assinatura.
```

**O que melhorou**
- Escopo definido e finalidade limitada.
- Exceções padrão e tratamento de ordem legal.
- Prazo razoável + sobrevivência.
- Devolução/destruição e referência LGPD.
- Placeholders e marcação `[pending]` onde a regra depende de confirmação local.