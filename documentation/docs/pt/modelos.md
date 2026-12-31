---
id: modelos
title: Modelos
---

# Modelos

Escolha o modelo de acordo com a complexidade da tarefa, o tempo de resposta e o custo.

## Modelos disponíveis

### <span className="inline-title"><span className="geo-icon geo-icon-model geo-icon-small" aria-hidden="true"></span><span>S5.1</span></span>

Use o S5.1 para analisar documentos, programar e combinar várias chamadas de ferramentas na mesma tarefa.

Na API, informe `S5.1` no campo `model`. O modelo aceita até **131.072 tokens de saída** em uma janela de **1.000.000 de tokens**. O raciocínio e a resposta final compartilham o limite de saída.

Para ajustar o raciocínio, use `reasoning_effort` em Chat Completions ou `reasoning.effort` na Responses API. O `S5.1` e o `S5.1-br-sp` aceitam `none`, `low` e `xhigh`. Use `none` para desativar o raciocínio. O padrão na API é `xhigh`.

O S5.1 tem os mesmos [preços](precos) e [limites por minuto](rate-limits) do S5 nas chamadas em tempo real. Cada modelo tem sua própria cota. O `S5.1` e o `S5` aceitam [Flex](flex-tier). Para Batch, use o `S5`.

[Resultados do S5.1 nos 16 benchmarks e instruções de reprodução](https://github.com/maritaca-ai/observatorio-maritaca/tree/main/comparisons/s5.1)

### <span className="inline-title"><span className="geo-icon geo-icon-model geo-icon-small" aria-hidden="true"></span><span>S5.1 BR-SP</span></span>

O S5.1 BR-SP executa a **inferência 100% no Brasil**. Para usá-lo, envie `S5.1-br-sp` ou `s5.1-br-sp` no campo `model`. Ele mantém a janela de 1.000.000 de tokens e o limite de 131.072 tokens de saída do S5.1. As [tarifas](precos) são 30% maiores que as do S5.1 e iguais às do S5 BR-SP em tempo real. Batch e Flex não estão disponíveis.

### <span className="inline-title"><span className="geo-icon geo-icon-model geo-icon-small" aria-hidden="true"></span><span>S5</span></span>

Modelo para analisar documentos, trabalhar com dados e resolver problemas complexos. Use-o para criar assistentes que consultam informações e executam tarefas com ferramentas.

**Exemplos de uso:** Análise e síntese de documentos, extração de informações, automação de tarefas com ferramentas e geração de conteúdo estruturado.

**Detalhes da API:** O parâmetro `reasoning_effort` controla a intensidade do raciocínio (`none`, `low` ou `minimal`, `medium`, `xhigh` ou `high`; padrão: `xhigh`). O S5 suporta até 1 milhão de tokens de contexto e 64K tokens de saída, e está disponível também na Batch API. Nomes aceitos na API: `S5` ou `s5`.

[Ver scores, custos e protocolos na página exclusiva do S5](s5).

### <span className="inline-title"><span className="geo-icon geo-icon-model geo-icon-small" aria-hidden="true"></span><span>S5 BR-SP</span></span>

O mesmo modelo S5, com **inferência e processamento realizados 100% em território nacional** — indicado para casos de uso que exigem soberania e residência de dados no Brasil. Capacidades, contexto e dados de treinamento são idênticos ao S5; o custo é 30% superior. Nomes aceitos na API: `S5-br-sp` ou `s5-br-sp`.

### <span className="inline-title"><span className="geo-icon geo-icon-model geo-icon-small" aria-hidden="true"></span><span>S5-nano</span></span>

Versão compacta do S5, com **pesos abertos** ([maritaca-ai/S5-nano no Hugging Face](https://huggingface.co/maritaca-ai/S5-nano)) e o melhor custo da família: R$ 0,10 por 1M de tokens de entrada e R$ 0,60 por 1M de saída. Tem o mesmo **raciocínio nativo** do S5 e, por ser um modelo aberto, devolve o raciocínio **em texto**, sem cifra (veja [Raciocínio](raciocinio)). Suporta até **256 mil tokens de contexto**, chamada de funções, [ferramentas integradas](ferramentas) e Batch API. Nomes aceitos na API: `S5-nano` ou `s5-nano`.

**Exemplos de uso:** Classificação e extração de informações em alto volume, atendimento e conversas com respostas rápidas, roteamento e triagem em fluxos agênticos, e tarefas simples em que custo e latência importam mais que o máximo de qualidade.

`S5.1`, `S5.1-br-sp`, `S5`, `S5-br-sp` e `S5-nano` aceitam `temperature` de `0` a `2`. Na geração, usam `1` com raciocínio e `0.7` com o raciocínio desativado (`none`).

## Modelos da geração anterior {#previous-generation-models}

Para consultar os identificadores disponíveis na sua conta, use [Listar modelos](/api/pt/list-models). Na geração 4, o modelo de raciocínio aceita documentos mais longos. O modelo de uso geral atende a tarefas como revisão e síntese de textos. O compacto prioriza velocidade e custo em tarefas de alto volume.

As versões BR-SP executam a inferência no Brasil e custam 30% a mais que as versões correspondentes. Consulte o [artigo técnico da geração 4](https://arxiv.org/abs/2603.10213).

## Especificações

| | **S5.1** | **S5.1 BR-SP** | **S5** | **S5 BR-SP** | **S5-nano** |
|---|---|---|---|---|---|
| **Contexto máximo** | 1M | 1M | 1M | 1M | 256K |
| **Máximo de tokens de saída** | 131.072 | 131.072 | 64K | 64K | 32K |
| **Nomes aceitos (alias)** | S5.1<br />s5.1 | S5.1-br-sp<br />s5.1-br-sp | S5<br />s5 | S5-br-sp<br />s5-br-sp | S5-nano<br />s5-nano |

### Modelos da geração anterior {#previous-generation-specs}

| | **Geração 4, raciocínio** | **Geração 4, raciocínio BR-SP** | **Geração 4, geral** | **Geração 4, geral BR-SP** | **Geração 4, compacto** | **Geração 4, compacto BR-SP** |
|---|---|---|---|---|---|---|
| **Contexto máximo** | 1M | 1M | 128K | 128K | 128K | 128K |
| **Máximo de tokens de saída** | 32K | 32K | 32K | 32K | 32K | 32K |

Para informações sobre preços, consulte a página de [Preços](precos).

## Modelos descontinuados

Conforme lançamos modelos mais seguros e avançados, descontinuamos regularmente os modelos antigos. Na tabela abaixo, você encontrará uma lista completa de modelos descontinuados, além das recomendações de substituição.

| Modelo | Data de encerramento | Substituição recomendada |
|-------|--------|-------|
| S5-free | 2026-11-18 | S5 |
| Geração 2, médio | 2024-10-01 | Geração 4, compacto |
| Geração 2, pequeno | 2025-01-15 | Geração 4, compacto |
| Geração 3 (2024-07-15) | 2024-10-01 | Geração 4, compacto |
| Geração 3 (2024-09-09) | 2025-02-17 | Geração 4, compacto |
| Geração 3, compacto (2024-11-13) | 2025-03-06 | Geração 4, compacto |


<style>
  {`
    .markdown table,
    .theme-doc-markdown table {
      display: table;
      width: 100% !important;
      max-width: 100% !important;
      min-width: 100%;
      table-layout: fixed;
      overflow-x: auto;
      border-collapse: collapse;
    }
    .markdown table th,
    .markdown table td,
    .theme-doc-markdown table th,
    .theme-doc-markdown table td {
      white-space: normal;
      word-break: normal;
      overflow-wrap: break-word;
    }
  `}
</style>
