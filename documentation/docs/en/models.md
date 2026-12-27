---
id: models
title: Models
---

# Models

Maritaca AI offers a range of models in the Sabiá family, designed to meet various needs and usage scenarios. Each model is adjusted to provide an optimal balance between intelligence, speed, and cost, allowing you to choose the option that best aligns with the requirements of your project.

## Available models

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>S5.1</span></span>

Use S5.1 to analyze documents, write code, and combine multiple tool calls in one task.

Use `S5.1`, `s5.1`, or `sabia-5.1` in the API. The model supports up to **131,072 output tokens** within a **1,000,000-token context window**. Reasoning and the final answer share the output budget.

S5.1 has the same [prices](precos) and [per-minute limits](rate-limits) as S5 for real-time requests. Each model has its own quota. For Batch or Flex, use `S5`.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>S5</span></span>

A model for analyzing documents, working with data, and solving complex problems. Use it to build assistants that look up information and perform tasks with tools.

**Example use cases:** Document analysis and summarization, information extraction, task automation with tools, and structured content generation.

**API details:** The `reasoning_effort` parameter controls reasoning intensity (`none`, `low` or `minimal`, `medium`, `xhigh` or `high`; default: `xhigh`). S5 supports up to 1 million tokens of context and 64K output tokens, and is also available through the Batch API. API model names: `S5` or `s5`.

[See scores, costs and protocols on the dedicated S5 page](s5).

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>S5 BR-SP</span></span>

The same S5 model, with **inference and processing performed entirely (100%) within Brazilian territory** — intended for use cases that require Brazilian data sovereignty and residency. Capabilities, context, and training data are identical to S5; pricing is 30% higher. API model names: `S5-br-sp` or `s5-br-sp`.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>S5 Nano</span></span>

A compact version of S5, with **open weights** ([maritaca-ai/S5-nano on Hugging Face](https://huggingface.co/maritaca-ai/S5-nano)) and the lowest cost in the family: R$ 0.10 per 1M input tokens and R$ 0.60 per 1M output tokens. It has the same **native reasoning** as S5 and, as an open model, returns its reasoning **as plain text**, unencrypted (see [Reasoning](reasoning)). It supports up to **256K tokens of context**, function calling, [built-in tools](tools), and the Batch API. Accepted API names: `S5-nano` or `s5-nano`.

**Use cases:** High-volume classification and information extraction, customer support and chat with fast responses, routing and triage in agentic flows, and simple tasks where cost and latency matter more than peak quality.

Like Sabiá 4, `S5.1`, `S5`, `S5-br-sp`, and `S5-nano` accept `temperature` values from `0` to `2`, inclusive. When generating a response, S5 models ignore the supplied value and use `1` with reasoning enabled or `0.7` with reasoning disabled.

## Previous-generation models {#previous-generation-models}

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiá 4 Thinking</span></span>

The reasoning model of the Sabiá family, delivering frontier quality in Portuguese and Brazilian contexts at the lowest cost among the evaluated models. Compared to Sabiá 4, it brings significant gains in tool use, legal tasks, and answer quality. Recommended for complex tasks that benefit from explicit reasoning before answering. Supports up to **1 million tokens of context**, so long documents, entire case files or whole knowledge bases fit in a single request (also available through the Batch API).

**Example use cases:** Multi-step problem solving, agentic workflows and tool use, legal analysis and drafting, and exam questions and technical reasoning.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiá 4 Thinking BR-SP</span></span>

The same Sabiá 4 Thinking model, with **inference and processing performed entirely (100%) within Brazilian territory** — intended for use cases that require Brazilian data residency. Capabilities, context, and training data are identical to Sabiá 4 Thinking; pricing is 30% higher. API model name: `sabia-4-thinking-br-sp`.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiá 4</span></span>

General-purpose model focused on agentic capability and Brazilian context, recommended for uses that need accuracy with cost efficiency. Read the [technical paper (arXiv)](https://arxiv.org/abs/2603.10213) for more details.

**Example use cases:** Drafting and reviewing briefs and opinions, tutoring for exams, analyzing and synthesizing long documents, and orchestrating multi-step agentic workflows.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiá 4 BR-SP</span></span>

The same Sabiá 4 model, with **inference and processing performed entirely (100%) within Brazilian territory** — intended for use cases that require Brazilian data sovereignty and residency. Capabilities, context, and training data are identical to Sabiá 4; pricing is 30% higher. API model name: `sabia-4-br-sp`.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiazinho 4</span></span>

Optimized for large-scale applications with a focus on speed, low cost, and solid accuracy. Delivers the best performance in agentic workflows and is recommended for information extraction, educational assessments, and legal applications, including awareness of the Brazilian legal context.

**Example use cases:** Drafting and reviewing legal documents, analyzing contracts, applying and interpreting Brazilian law, classifying and extracting information from documents, supporting large-scale educational assessments, and running agentic multi-step automations with fast responses and lower cost.

### <span className="inline-title"><span className="geo-icon geo-icon-sabiazinho4 geo-icon-small" aria-hidden="true"></span><span>Sabiazinho 4 BR-SP</span></span>

The same Sabiazinho 4 model, with **inference and processing performed entirely (100%) within Brazilian territory** — intended for use cases that require Brazilian data sovereignty and residency. Capabilities, context, and training data are identical to Sabiazinho 4; pricing is 30% higher. API model name: `sabiazinho-4-br-sp`.

## Specifications

| | **S5.1** | **S5** | **S5 BR-SP** | **S5 Nano** |
|---|---|---|---|---|
| **Max context** | 1M | 1M | 1M | 256K |
| **Max output tokens** | 131,072 | 64K | 64K | 32K |
| **Model names/aliases** | S5.1<br />s5.1<br />sabia-5.1 | S5<br />s5 | S5-br-sp<br />s5-br-sp | S5-nano<br />s5-nano |

### Previous-generation models {#previous-generation-specs}

| | **Sabiá 4 Thinking** | **Sabiá 4 Thinking BR-SP** | **Sabiá 4** | **Sabiá 4 BR-SP** | **Sabiazinho 4** | **Sabiazinho 4 BR-SP** |
|---|---|---|---|---|---|---|
| **Max context** | 1M | 1M | 128K | 128K | 128K | 128K |
| **Max output tokens** | 32K | 32K | 32K | 32K | 32K | 32K |
| **Model names/aliases** | sabia-4-thinking | sabia-4-thinking-br-sp | sabia-4<br />sabia-4-2026-01-06 | sabia-4-br-sp | sabiazinho-4<br />sabiazinho-4-2026-01-06<br />sabia-4-small<br />sabiazim-4 | sabiazinho-4-br-sp |

For pricing information, see the [Pricing](precos) page.

## Deprecated models

As we release more advanced and secure models, we regularly discontinue older models. In the table below, you will find a complete list of deprecated models, along with recommended replacements.

| Model | Deprecation date | Recommended replacement |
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
