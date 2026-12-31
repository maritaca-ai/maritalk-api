---
id: overview
title: Overview
hide_table_of_contents: true
---

import S5Cover from '@site/src/components/S5Cover';
import S5Benchmarks from '@site/src/components/S5Benchmarks';
import S5NanoBenchmarks from '@site/src/components/S5NanoBenchmarks';

# Overview

Try S5.1 in [chat](https://chat.maritaca.ai/) or integrate S5.1 and S5-nano into your products through the OpenAI-compatible API.

<S5Cover lang="en" />

## Meet the models

Use **S5.1** to analyze documents, write code, and work with data. It supports up to 131,072 output tokens and has the same prices and per-minute limits as **S5** for real-time requests.

Both `S5.1` and `S5` support [Flex](flex-tier). For Batch, use `S5`. To run inference entirely in Brazil, use `S5.1-br-sp` or `S5-br-sp`. Of these two versions, only `S5-br-sp` supports Batch and Flex.

**S5-nano** is the compact, [open-weights](https://huggingface.co/maritaca-ai/S5-nano) version for simple, high-volume tasks. In the API, use `S5-nano`.

Billing accounts for input and output tokens. See [models and capabilities](models) and [pricing](precos).

## Get started

- [Getting started with S5.1](s5-quick-start): complete Python and cURL examples.
- [Quick start](api/quick-start): get your key and make your first call.
- [OpenAI compatibility](api/openai-compatibility): adapt your existing integration.

## Public benchmark results

### S5 {#s5}

S5 results with `xhigh` reasoning effort, compared with Luna 6 max, Haiku 5.5 max, and DS V4.1 Flash 1017 max.

<S5Benchmarks lang="en" />

### S5-nano {#s5-nano}

S5-nano results in Thinking and Instruct modes, from the evaluation published in the Maritaca Observatory.

<S5NanoBenchmarks lang="en" />

## What you can do

- **Answer questions:** build assistants that follow the context of a conversation.
- **Find information:** combine models with documents and search tools.
- **Translate:** translate text between Portuguese and other languages.
- **Teach and learn:** explain concepts and prepare study materials.
- **Write and edit:** create text, stories, messages, and other content.
- **Support customers:** answer common questions and automate support tasks.
- **Analyze data:** interpret information, organize results, and prepare analyses.
