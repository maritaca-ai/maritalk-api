---
id: precos
title: Preços
---

# Preços

Todos os preços são por milhão de tokens processados. A cobrança considera tanto tokens de input quanto de output.

## Modelos

<div className="model-table-scroll" role="region" aria-label="Preços dos modelos" tabIndex={0}>

| | **S5.1** | **S5** | **S5-nano** |
|---|---|---|---|
| **Input** | R$ 0,50 | R$ 0,50 | R$ 0,10 |
| **Output** | R$ 2,50 | R$ 2,50 | R$ 0,60 |
| **Input em cache ¹** | R$ 0,05 | R$ 0,05 | R$ 0,01 |
| **Input noturno ²** | R$ 0,35 | R$ 0,35 | R$ 0,07 |
| **Output noturno ²** | R$ 1,75 | R$ 1,75 | R$ 0,42 |
| **Input Flex ³** | R$ 0,25 | R$ 0,25 | R$ 0,05 |
| **Output Flex ³** | R$ 1,25 | R$ 1,25 | R$ 0,30 |
| **Input Batch API** | — | R$ 0,25 | R$ 0,05 |
| **Output Batch API** | — | R$ 1,25 | R$ 0,30 |

</div>

O S5.1 e o S5 têm as mesmas tarifas padrão, de cache, noturnas e [Flex](flex-tier). O traço indica que a modalidade não está disponível.

### Modelos da geração anterior {#previous-generation-pricing}

<div className="model-table-scroll model-table-details" role="region" aria-label="Preços da geração anterior" tabIndex={0}>

| | **Geração 4, raciocínio** | **Geração 4, geral** | **Geração 4, compacto** |
|---|---|---|---|
| **Input** | R$ 5,00 | R$ 5,00 | R$ 1,00 |
| **Output** | R$ 40,00 | R$ 20,00 | R$ 4,00 |
| **Input em cache ¹** | R$ 1,25 | R$ 1,25 | R$ 0,25 |
| **Input noturno ²** | R$ 3,50 | R$ 3,50 | R$ 0,70 |
| **Output noturno ²** | R$ 28,00 | R$ 14,00 | R$ 2,80 |
| **Input Flex ³** | R$ 2,50 | R$ 2,50 | R$ 0,50 |
| **Output Flex ³** | R$ 20,00 | R$ 10,00 | R$ 2,00 |
| **Input Batch API** | R$ 2,50 | R$ 2,50 | R$ 0,50 |
| **Output Batch API** | R$ 20,00 | R$ 10,00 | R$ 2,00 |

</div>

<small>¹ Tokens de input reutilizados entre requisições são cobrados com 75% de desconto (1/4 do preço); nos modelos S5 (incluindo o S5-nano), com 90% de desconto (1/10 do preço). Saiba mais em [Cache de Prompt](cache-de-prompt).</small>

<small>² Noturno: 22:00–06:00 BRT.</small>

<small>³ Requisições Flex oferecem 50% de desconto, sujeitas a disponibilidade de capacidade. Saiba mais em [Flex Tier](flex-tier).</small>

:::info Como os descontos interagem
O desconto de cache (90% na família S5 e 75% nos demais modelos) se aplica apenas aos tokens de input em cache. Os descontos de Batch API, Flex e horário noturno se aplicam apenas aos tokens de input não cacheados e de output — eles não se multiplicam com o desconto de cache. Além disso, Batch API, Flex e horário noturno são mutuamente exclusivos. Veja mais detalhes em [Cache de Prompt](cache-de-prompt#como-os-descontos-interagem).
:::

## Modelos BR-SP

Para fazer a inferência 100% no Brasil, use `S5.1-br-sp` ou `S5-br-sp` no campo `model`. As tarifas padrão, de cache e noturnas são iguais nas duas versões e ficam 30% acima das tarifas dos modelos correspondentes sem o sufixo `-br-sp`. Apenas o `S5-br-sp` aceita Flex e Batch.

<div className="model-table-scroll" role="region" aria-label="Preços dos modelos BR-SP" tabIndex={0}>

| | **S5.1 BR-SP** | **S5 BR-SP** |
|---|---|---|
| **Input** | R$ 0,65 | R$ 0,65 |
| **Output** | R$ 3,25 | R$ 3,25 |
| **Input em cache ¹** | R$ 0,065 | R$ 0,065 |
| **Input noturno ²** | R$ 0,455 | R$ 0,455 |
| **Output noturno ²** | R$ 2,275 | R$ 2,275 |
| **Input Flex ³** | — | R$ 0,325 |
| **Output Flex ³** | — | R$ 1,625 |
| **Input Batch API** | — | R$ 0,325 |
| **Output Batch API** | — | R$ 1,625 |

</div>

### Modelos da geração anterior {#previous-generation-br-sp}

<div className="model-table-scroll model-table-details" role="region" aria-label="Preços BR-SP da geração anterior" tabIndex={0}>

| | **Geração 4, raciocínio BR-SP** | **Geração 4, geral BR-SP** | **Geração 4, compacto BR-SP** |
|---|---|---|---|
| **Input** | R$ 6,50 | R$ 6,50 | R$ 1,30 |
| **Output** | R$ 52,00 | R$ 26,00 | R$ 5,20 |
| **Input em cache ¹** | R$ 1,63 | R$ 1,63 | R$ 0,33 |
| **Input noturno ²** | R$ 4,55 | R$ 4,55 | R$ 0,91 |
| **Output noturno ²** | R$ 36,40 | R$ 18,20 | R$ 3,64 |
| **Input Flex ³** | R$ 3,25 | R$ 3,25 | R$ 0,65 |
| **Output Flex ³** | R$ 26,00 | R$ 13,00 | R$ 2,60 |
| **Input Batch API** | R$ 3,25 | R$ 3,25 | R$ 0,65 |
| **Output Batch API** | R$ 26,00 | R$ 13,00 | R$ 2,60 |

</div>

## Ferramentas integradas

As [ferramentas integradas](ferramentas.md) (busca na web, execução de código, Data Ocean e geração de imagens) são cobradas por uso, além dos custos normais de tokens. As cobranças são reportadas em `usage.tool_execution_details` e na sua fatura.

<div className="model-table-scroll model-table-details" role="region" aria-label="Preços das ferramentas" tabIndex={0}>

| Ferramenta | Unidade | Preço (BRL) |
|---|---|---|
| Busca na web | por busca | R$ 0,0165 |
| Leitura de página | por página lida | R$ 0,066 |
| Data Ocean | por GB processado | R$ 0,10 |
| Execução de código | por minuto (arredondado para cima) | R$ 0,016 |
| Geração de imagens | por imagem gerada | R$ 0,25 |
| Geração de imagens: imagem de referência | por imagem enviada usada na geração | R$ 0,10 |

</div>

Uma única requisição com `web_search` pode gerar cobranças tanto de `web_search_calls` quanto de `page_reads`: o modelo busca e depois lê uma ou mais páginas de resultado. O tempo de execução de código é o tempo total de computação no sandbox ao longo da requisição, arredondado para o próximo minuto inteiro.

Como o `data_ocean` liga automaticamente a busca na web e a execução de código (veja [Ferramentas integradas](ferramentas.md)), uma requisição com `data_ocean: true` pode gerar cobranças de **Data Ocean, busca na web (`web_search_calls`/`page_reads`) e execução de código** na mesma resposta.

Na [geração de imagens](geracao-de-imagens.md), só as imagens entregues são cobradas: tentativas bloqueadas pela moderação ou que falham não geram cobrança.

## Como conferir o consumo de tokens?

Em Chat Completions, consulte `usage` na resposta. Os tokens em cache já fazem parte da entrada. Aplique a tarifa de cache apenas a essa parcela e a tarifa de entrada aos demais tokens.

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["MARITACA_API_KEY"],
    base_url="https://chat.maritaca.ai/api",
)
response = client.chat.completions.create(
    model="S5.1",
    messages=[{"role": "user", "content": "Quanto é 25 + 27?"}],
    reasoning_effort="low",
)
usage = response.usage
cached = getattr(usage.prompt_tokens_details, "cached_tokens", 0) or 0
print("Entrada sem cache", usage.prompt_tokens - cached)
print("Entrada em cache", cached)
print("Saída", usage.completion_tokens)
```
