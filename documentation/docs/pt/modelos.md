---
id: modelos
title: Modelos
---

# Modelos

A Maritaca AI oferece uma gama de modelos na família Sabiá, projetados para atender a diversas necessidades e cenários de uso. Cada modelo é ajustado para oferecer um equilíbrio ideal entre inteligência, velocidade e custo, permitindo que você escolha a opção que melhor se alinha aos requisitos do seu projeto.

## Modelos disponíveis

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>S5.1</span></span>

Use o S5.1 para analisar documentos, programar e combinar várias chamadas de ferramentas na mesma tarefa.

Use `S5.1`, `s5.1` ou `sabia-5.1` na API. O modelo aceita até **131.072 tokens de saída** em uma janela de **1.000.000 de tokens**. O raciocínio e a resposta final compartilham o limite de saída.

O S5.1 tem os mesmos [preços](precos) e [limites por minuto](rate-limits) do S5 nas chamadas em tempo real. Cada modelo tem sua própria cota. Para Batch ou Flex, use o `S5`.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>S5</span></span>

Modelo para analisar documentos, trabalhar com dados e resolver problemas complexos. Use-o para criar assistentes que consultam informações e executam tarefas com ferramentas.

**Exemplos de uso:** Análise e síntese de documentos, extração de informações, automação de tarefas com ferramentas e geração de conteúdo estruturado.

**Detalhes da API:** O parâmetro `reasoning_effort` controla a intensidade do raciocínio (`none`, `low` ou `minimal`, `medium`, `xhigh` ou `high`; padrão: `xhigh`). O S5 suporta até 1 milhão de tokens de contexto e 64K tokens de saída, e está disponível também na Batch API. Nomes aceitos na API: `S5` ou `s5`.

[Ver scores, custos e protocolos na página exclusiva do S5](s5).

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>S5 BR-SP</span></span>

O mesmo modelo S5, com **inferência e processamento realizados 100% em território nacional** — indicado para casos de uso que exigem soberania e residência de dados no Brasil. Capacidades, contexto e dados de treinamento são idênticos ao S5; o custo é 30% superior. Nomes aceitos na API: `S5-br-sp` ou `s5-br-sp`.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>S5 Nano</span></span>

Versão compacta do S5, com **pesos abertos** ([maritaca-ai/S5-nano no Hugging Face](https://huggingface.co/maritaca-ai/S5-nano)) e o melhor custo da família: R$ 0,10 por 1M de tokens de entrada e R$ 0,60 por 1M de saída. Tem o mesmo **raciocínio nativo** do S5 e, por ser um modelo aberto, devolve o raciocínio **em texto**, sem cifra (veja [Raciocínio](raciocinio)). Suporta até **256 mil tokens de contexto**, chamada de funções, [ferramentas integradas](ferramentas) e Batch API. Nomes aceitos na API: `S5-nano` ou `s5-nano`.

**Exemplos de uso:** Classificação e extração de informações em alto volume, atendimento e conversas com respostas rápidas, roteamento e triagem em fluxos agênticos, e tarefas simples em que custo e latência importam mais que o máximo de qualidade.

`S5.1`, `S5`, `S5-br-sp` e `S5-nano` aceitam a mesma faixa de `temperature` do Sabiá 4, de `0` a `2`, inclusive. Na geração, os modelos S5 ignoram o valor enviado e usam `1` com raciocínio ativado ou `0.7` com raciocínio desativado.

## Modelos da geração anterior {#previous-generation-models}

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiá 4 Thinking</span></span>

Modelo de raciocínio da família Sabiá, com qualidade de fronteira em português e contextos brasileiros pelo menor custo entre os modelos avaliados. Em relação ao Sabiá 4, traz ganhos expressivos em uso de ferramentas, tarefas jurídicas e qualidade das respostas. Indicado para tarefas complexas que se beneficiam de raciocínio explícito antes da resposta. Suporta até **1 milhão de tokens de contexto**, o que permite enviar documentos extensos, processos completos ou bases de conhecimento inteiras em um único request (disponível também na Batch API).

**Exemplos de uso:** Resolução de problemas com múltiplas etapas, fluxos agênticos e uso de ferramentas, análise e redação jurídica, e questões de exames e raciocínio técnico.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiá 4 Thinking BR-SP</span></span>

O mesmo modelo Sabiá 4 Thinking, com **inferência e processamento realizados 100% em território nacional** — indicado para casos de uso que exigem soberania e residência de dados no Brasil. Capacidades, contexto e dados de treinamento são idênticos ao Sabiá 4 Thinking; o custo é 30% superior. Nome aceito na API: `sabia-4-thinking-br-sp`.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiá 4</span></span>

Modelo generalista com foco em capacidade agêntica e contexto brasileiro, indicado para usos que precisam de precisão e eficiência de custo. Leia o [artigo técnico (arXiv)](https://arxiv.org/abs/2603.10213) para mais detalhes.

**Exemplos de uso:** Elaboração e revisão de peças e pareceres, tutoria para provas, análise e síntese de documentos longos e orquestração de fluxos agênticos multi-etapas.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiá 4 BR-SP</span></span>

O mesmo modelo Sabiá 4, com **inferência e processamento realizados 100% em território nacional** — indicado para casos de uso que exigem residência de dados no Brasil. Capacidades, contexto e dados de treinamento são idênticos ao Sabiá 4; o custo é 30% superior. Nome aceito na API: `sabia-4-br-sp`.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiazinho 4</span></span>

Modelo otimizado para aplicações em larga escala, com foco em velocidade, baixo custo e boa precisão. Apresenta melhor desempenho em fluxos agênticos, sendo indicado para tarefas de extração de informações, avaliações educacionais e aplicações jurídicas, incluindo conhecimento do contexto legal brasileiro.

**Exemplos de uso:** Escrever e revisar peças jurídicas, analisar contratos, aplicar e interpretar leis brasileiras, classificar e extrair informações de documentos, apoiar avaliações educacionais em larga escala e executar fluxos agênticos para automação de tarefas multi-etapas com respostas rápidas e custo menor.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiazinho 4 BR-SP</span></span>

O mesmo modelo Sabiazinho 4, com **inferência e processamento realizados 100% em território nacional** — indicado para casos de uso que exigem soberania e residência de dados no Brasil. Capacidades, contexto e dados de treinamento são idênticos ao Sabiazinho 4; o custo é 30% superior. Nome aceito na API: `sabiazinho-4-br-sp`.

## Especificações

| | **S5.1** | **S5** | **S5 BR-SP** | **S5 Nano** |
|---|---|---|---|---|
| **Contexto máximo** | 1M | 1M | 1M | 256K |
| **Máximo de tokens de saída** | 131.072 | 64K | 64K | 32K |
| **Nomes aceitos (alias)** | S5.1<br />s5.1<br />sabia-5.1 | S5<br />s5 | S5-br-sp<br />s5-br-sp | S5-nano<br />s5-nano |

### Modelos da geração anterior {#previous-generation-specs}

| | **Sabiá 4 Thinking** | **Sabiá 4 Thinking BR-SP** | **Sabiá 4** | **Sabiá 4 BR-SP** | **Sabiazinho 4** | **Sabiazinho 4 BR-SP** |
|---|---|---|---|---|---|---|
| **Contexto máximo** | 1M | 1M | 128K | 128K | 128K | 128K |
| **Máximo de tokens de saída** | 32K | 32K | 32K | 32K | 32K | 32K |
| **Nomes aceitos (alias)** | sabia-4-thinking | sabia-4-thinking-br-sp | sabia-4<br />sabia-4-2026-01-06 | sabia-4-br-sp | sabiazinho-4<br />sabiazinho-4-2026-01-06<br />sabia-4-small<br />sabiazim-4 | sabiazinho-4-br-sp |

Para informações sobre preços, consulte a página de [Preços](precos).

## Modelos descontinuados

Conforme lançamos modelos mais seguros e avançados, descontinuamos regularmente os modelos antigos. Na tabela abaixo, você encontrará uma lista completa de modelos descontinuados, além das recomendações de substituição.

| Modelo | Data de encerramento | Substituição recomendada |
|-------|--------|-------|
| S5-free | 2026-11-18 | S5 |
| sabia-2-medium | 2024-10-01 | sabiazinho-4 |
| sabia-2-small | 2025-01-15 | sabiazinho-4 |
| sabia-3-2024-07-15 | 2024-10-01 | sabiazinho-4 |
| sabia-3-2024-09-09 | 2025-02-17 | sabiazinho-4 |
| sabiazinho-3-2024-11-13 | 2025-03-06 | sabiazinho-4 |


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
