---
id: visao-geral
title: Visão Geral
hide_table_of_contents: true
---

import S5Cover from '@site/src/components/S5Cover';
import S5Benchmarks from '@site/src/components/S5Benchmarks';
import S5NanoBenchmarks from '@site/src/components/S5NanoBenchmarks';

# Visão Geral

Use o S5.1 no [chat](https://chat.maritaca.ai/) ou integre o S5.1 e o S5-nano aos seus produtos pela API compatível com a da OpenAI.

<S5Cover lang="pt" />

## Conheça os modelos

Use o **S5.1** para analisar documentos, escrever código e trabalhar com dados. Ele aceita até 131.072 tokens de saída e tem os mesmos preços e limites por minuto do **S5** nas chamadas em tempo real.

O `S5.1` e o `S5` aceitam [Flex](flex-tier). Para Batch, use o `S5`. Para fazer a inferência 100% no Brasil, use `S5.1-br-sp` ou `S5-br-sp`. Entre essas duas versões, apenas o `S5-br-sp` aceita Batch e Flex.

O **S5-nano** é a versão compacta, com [pesos abertos](https://huggingface.co/maritaca-ai/S5-nano), para tarefas simples em alto volume. Na API, use `S5-nano`.

A cobrança considera os tokens de entrada e de saída. Veja os [modelos e suas capacidades](modelos) e os [preços](precos).

## Comece agora

- [Primeiros passos com o S5.1](primeiros-passos-s5): exemplos completos em Python e cURL.
- [Começo rápido](api/comeco-rapido): obtenha sua chave e faça a primeira chamada.
- [Compatibilidade com OpenAI](api/openai-compatibilidade): adapte sua integração existente.

## Resultados em benchmarks públicos

### S5 {#s5}

Resultados do S5 com esforço `xhigh`, comparados a Luna 6 max, Haiku 5.5 max e DS V4.1 Flash 1017 max.

<S5Benchmarks lang="pt" />

### S5-nano {#s5-nano}

Resultados do S5-nano nos modos Thinking e Instruct, conforme a avaliação publicada no Observatório Maritaca.

<S5NanoBenchmarks lang="pt" />

## O que você pode fazer

- **Responder perguntas:** crie assistentes que acompanham o contexto de uma conversa.
- **Consultar informações:** combine os modelos com documentos e ferramentas de busca.
- **Traduzir:** traduza textos entre português e outros idiomas.
- **Ensinar e aprender:** explique conceitos e prepare materiais de estudo.
- **Escrever e revisar:** produza textos, histórias, mensagens e outros conteúdos.
- **Atender clientes:** responda dúvidas frequentes e automatize tarefas de suporte.
- **Analisar dados:** interprete informações, organize resultados e elabore análises.
