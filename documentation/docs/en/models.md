---
id: models
title: Models
---

# Models

Choose a model based on task complexity, response time, and cost.

## Available models

### <span className="inline-title"><span className="geo-icon geo-icon-model geo-icon-small" aria-hidden="true"></span><span>S5.1</span></span>

Use S5.1 to analyze documents, write code, and combine multiple tool calls in one task.

Set `model` to `S5.1` in the API request. The model supports up to **131,072 output tokens** within a **1,000,000-token context window**. Reasoning and the final answer share the output budget.

Set `reasoning_effort` in Chat Completions or `reasoning.effort` in the Responses API to control reasoning. `S5.1` and `S5.1-br-sp` accept `none`, `low`, and `xhigh`. Use `none` to disable reasoning. The API defaults to `xhigh`.

S5.1 has the same [prices](precos) and [per-minute limits](rate-limits) as S5 for real-time requests. Each model has its own quota. Both `S5.1` and `S5` support [Flex](flex-tier). For Batch, use `S5`.

[S5.1 results on 16 benchmarks and reproduction instructions](https://github.com/maritaca-ai/observatorio-maritaca/tree/main/comparisons/s5.1)

### <span className="inline-title"><span className="geo-icon geo-icon-model geo-icon-small" aria-hidden="true"></span><span>S5.1 BR-SP</span></span>

S5.1 BR-SP runs **inference entirely in Brazil**. Set `model` to `S5.1-br-sp` or `s5.1-br-sp`. It has the same 1,000,000-token context window and 131,072-token output limit as S5.1. Real-time [rates](precos) are 30% higher than for S5.1 and match those of S5 BR-SP. Batch and Flex are unavailable.

### <span className="inline-title"><span className="geo-icon geo-icon-model geo-icon-small" aria-hidden="true"></span><span>S5</span></span>

A model for analyzing documents, working with data, and solving complex problems. Use it to build assistants that look up information and perform tasks with tools.

**Example use cases:** Document analysis and summarization, information extraction, task automation with tools, and structured content generation.

**API details:** The `reasoning_effort` parameter controls reasoning intensity (`none`, `low` or `minimal`, `medium`, `xhigh` or `high`; default: `xhigh`). S5 supports up to 1 million tokens of context and 64K output tokens, and is also available through the Batch API. API model names: `S5` or `s5`.

[See scores, costs and protocols on the dedicated S5 page](s5).

### <span className="inline-title"><span className="geo-icon geo-icon-model geo-icon-small" aria-hidden="true"></span><span>S5 BR-SP</span></span>

The same S5 model, with **inference and processing performed entirely (100%) within Brazilian territory** — intended for use cases that require Brazilian data sovereignty and residency. Capabilities, context, and training data are identical to S5; pricing is 30% higher. API model names: `S5-br-sp` or `s5-br-sp`.

### <span className="inline-title"><span className="geo-icon geo-icon-model geo-icon-small" aria-hidden="true"></span><span>S5-nano</span></span>

A compact version of S5, with **open weights** ([maritaca-ai/S5-nano on Hugging Face](https://huggingface.co/maritaca-ai/S5-nano)) and the lowest cost in the family: R$ 0.10 per 1M input tokens and R$ 0.60 per 1M output tokens. It has the same **native reasoning** as S5 and, as an open model, returns its reasoning **as plain text**, unencrypted (see [Reasoning](reasoning)). It supports up to **256K tokens of context**, function calling, [built-in tools](tools), and the Batch API. Accepted API names: `S5-nano` or `s5-nano`.

**Use cases:** High-volume classification and information extraction, customer support and chat with fast responses, routing and triage in agentic flows, and simple tasks where cost and latency matter more than peak quality.

`S5.1`, `S5.1-br-sp`, `S5`, `S5-br-sp`, and `S5-nano` accept `temperature` values from `0` to `2`. They use `1` for generation with reasoning enabled and `0.7` with reasoning disabled (`none`).

## Previous-generation models {#previous-generation-models}

Use [List models](/api/en/list-models) to find the model IDs available to your account. In generation 4, the reasoning model supports longer documents. The general-purpose model handles tasks such as reviewing and summarizing text. The compact model prioritizes speed and cost for high-volume tasks.

BR-SP variants run inference in Brazil and cost 30% more than their counterparts. See the [generation 4 technical report](https://arxiv.org/abs/2603.10213).

## Specifications

| | **S5.1** | **S5.1 BR-SP** | **S5** | **S5 BR-SP** | **S5-nano** |
|---|---|---|---|---|---|
| **Max context** | 1M | 1M | 1M | 1M | 256K |
| **Max output tokens** | 131,072 | 131,072 | 64K | 64K | 32K |
| **Model names/aliases** | S5.1<br />s5.1 | S5.1-br-sp<br />s5.1-br-sp | S5<br />s5 | S5-br-sp<br />s5-br-sp | S5-nano<br />s5-nano |

### Previous-generation models {#previous-generation-specs}

| | **Generation 4, reasoning** | **Generation 4, reasoning BR-SP** | **Generation 4, general** | **Generation 4, general BR-SP** | **Generation 4, compact** | **Generation 4, compact BR-SP** |
|---|---|---|---|---|---|---|
| **Max context** | 1M | 1M | 128K | 128K | 128K | 128K |
| **Max output tokens** | 32K | 32K | 32K | 32K | 32K | 32K |

For pricing information, see the [Pricing](precos) page.

## Deprecated models

As we release more advanced and secure models, we regularly discontinue older models. In the table below, you will find a complete list of deprecated models, along with recommended replacements.

| Model | Deprecation date | Recommended replacement |
|-------|--------|-------|
| S5-free | 2026-11-18 | S5 |
| Generation 2, medium | 2024-10-01 | Generation 4, compact |
| Generation 2, small | 2025-01-15 | Generation 4, compact |
| Generation 3 (2024-07-15) | 2024-10-01 | Generation 4, compact |
| Generation 3 (2024-09-09) | 2025-02-17 | Generation 4, compact |
| Generation 3, compact (2024-11-13) | 2025-03-06 | Generation 4, compact |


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
