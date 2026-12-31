---
id: precos
title: Pricing
---

# Pricing

All prices are per million tokens processed. Billing considers both input and output tokens.

## Models

<div className="model-table-scroll" role="region" aria-label="Model pricing" tabIndex={0}>

| | **S5.1** | **S5** | **S5-nano** |
|---|---|---|---|
| **Input** | R$ 0.50 | R$ 0.50 | R$ 0.10 |
| **Output** | R$ 2.50 | R$ 2.50 | R$ 0.60 |
| **Cached input ¹** | R$ 0.05 | R$ 0.05 | R$ 0.01 |
| **Off-peak input ²** | R$ 0.35 | R$ 0.35 | R$ 0.07 |
| **Off-peak output ²** | R$ 1.75 | R$ 1.75 | R$ 0.42 |
| **Flex input ³** | R$ 0.25 | R$ 0.25 | R$ 0.05 |
| **Flex output ³** | R$ 1.25 | R$ 1.25 | R$ 0.30 |
| **Batch API input** | — | R$ 0.25 | R$ 0.05 |
| **Batch API output** | — | R$ 1.25 | R$ 0.30 |

</div>

S5.1 and S5 have the same standard, cached input, off-peak, and [Flex](flex-tier) rates. A dash indicates that a service tier is unavailable.

### Previous-generation models {#previous-generation-pricing}

<div className="model-table-scroll model-table-details" role="region" aria-label="Previous generation pricing" tabIndex={0}>

| | **Generation 4, reasoning** | **Generation 4, general** | **Generation 4, compact** |
|---|---|---|---|
| **Input** | R$ 5.00 | R$ 5.00 | R$ 1.00 |
| **Output** | R$ 40.00 | R$ 20.00 | R$ 4.00 |
| **Cached input ¹** | R$ 1.25 | R$ 1.25 | R$ 0.25 |
| **Off-peak input ²** | R$ 3.50 | R$ 3.50 | R$ 0.70 |
| **Off-peak output ²** | R$ 28.00 | R$ 14.00 | R$ 2.80 |
| **Flex input ³** | R$ 2.50 | R$ 2.50 | R$ 0.50 |
| **Flex output ³** | R$ 20.00 | R$ 10.00 | R$ 2.00 |
| **Batch API input** | R$ 2.50 | R$ 2.50 | R$ 0.50 |
| **Batch API output** | R$ 20.00 | R$ 10.00 | R$ 2.00 |

</div>

<small>¹ Reused input tokens are charged at a 75% discount (1/4 of the price); on S5 models (including S5-nano), at a 90% discount (1/10 of the price). Learn more at [Prompt Caching](prompt-caching).</small>

<small>² Off-peak: 10 p.m.–6 a.m. BRT.</small>

<small>³ Flex requests offer a 50% discount, subject to capacity availability. Learn more at [Flex Tier](flex-tier).</small>

:::info How discounts interact
The cache discount (90% for the S5 family and 75% for other models) applies only to cached input tokens. Batch API, Flex, and off-peak discounts apply only to non-cached input tokens and output tokens — they do not multiply with the cache discount. Additionally, Batch API, Flex, and off-peak are mutually exclusive. See more details at [Prompt Caching](prompt-caching#how-discounts-interact).
:::

## BR-SP models

To run inference entirely in Brazil, set `model` to `S5.1-br-sp` or `S5-br-sp`. Both versions have the same standard, cached input and off-peak rates, 30% above the corresponding rates for S5.1 and S5. Only `S5-br-sp` supports Flex and Batch.

<div className="model-table-scroll" role="region" aria-label="BR-SP model pricing" tabIndex={0}>

| | **S5.1 BR-SP** | **S5 BR-SP** |
|---|---|---|
| **Input** | R$ 0.65 | R$ 0.65 |
| **Output** | R$ 3.25 | R$ 3.25 |
| **Cached input ¹** | R$ 0.065 | R$ 0.065 |
| **Off-peak input ²** | R$ 0.455 | R$ 0.455 |
| **Off-peak output ²** | R$ 2.275 | R$ 2.275 |
| **Flex input ³** | — | R$ 0.325 |
| **Flex output ³** | — | R$ 1.625 |
| **Batch API input** | — | R$ 0.325 |
| **Batch API output** | — | R$ 1.625 |

</div>

### Previous-generation models {#previous-generation-br-sp}

<div className="model-table-scroll model-table-details" role="region" aria-label="Previous generation BR-SP pricing" tabIndex={0}>

| | **Generation 4, reasoning BR-SP** | **Generation 4, general BR-SP** | **Generation 4, compact BR-SP** |
|---|---|---|---|
| **Input** | R$ 6.50 | R$ 6.50 | R$ 1.30 |
| **Output** | R$ 52.00 | R$ 26.00 | R$ 5.20 |
| **Cached input ¹** | R$ 1.63 | R$ 1.63 | R$ 0.33 |
| **Off-peak input ²** | R$ 4.55 | R$ 4.55 | R$ 0.91 |
| **Off-peak output ²** | R$ 36.40 | R$ 18.20 | R$ 3.64 |
| **Flex input ³** | R$ 3.25 | R$ 3.25 | R$ 0.65 |
| **Flex output ³** | R$ 26.00 | R$ 13.00 | R$ 2.60 |
| **Batch API input** | R$ 3.25 | R$ 3.25 | R$ 0.65 |
| **Batch API output** | R$ 26.00 | R$ 13.00 | R$ 2.60 |

</div>

## Built-in tools

[Built-in tool](tools.md) executions (web search, code execution, Data Ocean, and image generation) are billed per use, in addition to the usual token costs. Charges are reported in `usage.tool_execution_details` and on your invoice.

<div className="model-table-scroll model-table-details" role="region" aria-label="Tool pricing" tabIndex={0}>

| Tool | Unit | Price (BRL) |
|---|---|---|
| Web search | per search | R$ 0.0165 |
| Page read | per page read | R$ 0.066 |
| Data Ocean | per GB scanned | R$ 0.10 |
| Code execution | per minute (rounded up) | R$ 0.016 |
| Image generation | per generated image | R$ 0.25 |
| Image generation: reference image | per input image used in the generation | R$ 0.10 |

</div>

A single `web_search` request can incur both `web_search_calls` and `page_reads` charges: the model searches, then reads one or more result pages. Code execution time is the total sandbox compute time across the request, rounded up to the next whole minute.

Because `data_ocean` automatically turns on web search and code execution (see [Built-in tools](tools.md)), a request with `data_ocean: true` can incur charges for **Data Ocean, web search (`web_search_calls`/`page_reads`), and code execution** in the same response.

For [image generation](image-generation.md), only delivered images are billed: attempts blocked by moderation or that fail are free.

## How do I check token usage?

In Chat Completions, check the `usage` field in the response. Cached tokens are included in the input count. Apply the cache rate only to those tokens and the input rate to the rest.

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["MARITACA_API_KEY"],
    base_url="https://chat.maritaca.ai/api",
)
response = client.chat.completions.create(
    model="S5.1",
    messages=[{"role": "user", "content": "What is 25 + 27?"}],
    reasoning_effort="low",
)
usage = response.usage
cached = getattr(usage.prompt_tokens_details, "cached_tokens", 0) or 0
print("Uncached input", usage.prompt_tokens - cached)
print("Cached input", cached)
print("Output", usage.completion_tokens)
```
