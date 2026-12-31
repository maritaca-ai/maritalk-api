# MariTalk API

## Conteúdo

- [Introdução](#introdução)
- [Compatibilidade com API da Open AI](#a-api-da-maritalk-é-compatível-com-a-api-da-open-ai)
- [Instalação](#instalação)
- [Exemplo de uso](#exemplo-de-uso)
- [Exemplo de uso em JavaScript](https://docs.maritaca.ai/pt/examples/csharp-js)
- [Exemplo de uso em C#](https://docs.maritaca.ai/pt/examples/csharp-js)
- [Exemplo de ferramentas com LangChain](https://docs.maritaca.ai/pt/examples/langchain)
- [Exemplo Maritaca no LlamaIndex](https://docs.maritaca.ai/pt/examples/llama-index)
- [Documentação da API](https://docs.maritaca.ai)

[MariTalk Local](https://github.com/maritaca-ai/maritalk-api/blob/main/README-Local.md)

[Chat (gratuito)](#web-chat)


# Introdução
Este repositório contém o código e a documentação explicando como usar a API da MariTalk e a versão local para deploy on-premises.
A API permite integrar o S5.1 e o S5-nano aos seus aplicativos.

A cobrança pelo uso dos modelos é baseada no volume de tokens, considerando tanto os dados de entrada quanto os de saída.

Para tanto, acesse [plataforma.maritaca.ai/recarga](https://plataforma.maritaca.ai/recarga)

Novos usuários recebem R$20 em créditos da API ao cadastrarem um cartão de crédito ou fazerem a primeira recarga (cujo valor mínimo é R$5).

[Consulte os preços aqui.](https://docs.maritaca.ai/pt/modelos)


# A API da MariTalk é compatível com a API da Open AI

Configure o cliente da OpenAI com a URL base `https://chat.maritaca.ai/api`, a chave da Maritaca e o modelo que você quer usar.

Veja o exemplo em Python a seguir:


```bash
# Primeiro instale a biblioteca da openai, digitando este comando no terminal:
pip install openai
```

```python
import openai

client = openai.OpenAI(
  api_key="insira sua chave aqui. Ex: '100088...'",
  base_url="https://chat.maritaca.ai/api",   # ** Esta linha de código que foi trocada **
)

response = client.responses.create(
    model="S5.1",   # ** Esta linha de código que foi trocada **
    input="Quanto é 25 + 27?",
)
answer = response.output_text

print(answer)  # Deve imprimir algo como "25 + 27 é 52"
```

# Biblioteca Python da Maritaca

# Instalação

Instale a biblioteca da OpenAI usando pip:
```bash
pip install openai
```

Opcionalmente, instale a biblioteca da Maritaca para utilitários como contagem de tokens:
```bash
pip install maritalk
```

# Exemplo de Uso

Mostramos abaixo um exemplo simples de uso em Python. Na [pasta exemplos](https://github.com/maritaca-ai/maritalk-api/tree/main/examples/api) existem mais códigos mostrando como chamar a API.

Primeiramente, você precisa de uma chave da API, que pode ser obtida em [plataforma.maritaca.ai](https://plataforma.maritaca.ai/chaves-de-api) -> "Criar nova chave".

```python
import openai

client = openai.OpenAI(
    api_key="insira sua chave aqui. Ex: '100088...'",
    base_url="https://chat.maritaca.ai/api",
)

response = client.responses.create(
    model="S5-nano",
    input="Quanto é 25 + 27?",
)
answer = response.output_text

print(f"Resposta: {answer}")   # Deve imprimir algo como "25 + 27 é igual a 52."
```

### Streaming
Para tarefas de geração de texto longo, como a criação de um artigo extenso ou a tradução de um documento grande, pode ser vantajoso receber a resposta em partes, à medida que o texto é gerado, em vez de esperar pelo texto completo. Isso torna a aplicação mais responsiva e eficiente, especialmente quando o texto gerado é extenso. Oferecemos duas abordagens para atender a essa necessidade: o uso de um generator e de um async_generator.

#### Generator
- Ao usar `stream=True`, o código irá retornar um stream de eventos. Cada evento de texto pode ser processado à medida que os tokens são produzidos.

```python
stream = client.responses.create(
    model="S5.1",
    input=messages,
    max_output_tokens=200,
    reasoning={"effort": "none"},
    stream=True,
)
for event in stream:
    if event.type == "response.output_text.delta":
        print(event.delta, end="", flush=True)
```

#### AsyncGenerator
Ao utilizar `stream=True` em conjunto com o cliente assíncrono, o código irá retornar um `AsyncStream`. Este tipo de stream é projetado para ser consumido de forma assíncrona, o que significa que você pode executar o código que consome o stream de maneira concorrente com outras tarefas, melhorando a eficiência do seu processamento.

```python
import asyncio
import openai

async def consume_stream():
    client = openai.AsyncOpenAI(
        api_key="insira sua chave aqui. Ex: '100088...'",
        base_url="https://chat.maritaca.ai/api",
    )
    stream = await client.responses.create(
        model="S5.1",
        input=messages,
        max_output_tokens=200,
        reasoning={"effort": "none"},
        stream=True,
    )
    async for event in stream:
        if event.type == "response.output_text.delta":
            print(event.delta, end="", flush=True)
            # Seu código aqui...

asyncio.run(consume_stream())
```

## Modo chat

Você pode definir uma conversa especificando uma lista de dicionários como entrada, sendo que cada dicionário precisa ter duas chaves: `content` e `role`.

Atualmente, a API da MariTalk suporta três valores para `role`: "system" para mensagem de instrução do chatbot, "user" para mensagens do usuário, e "assistant" para mensagens do assistente.

Mostramos um exemplo de conversa abaixo:
```python
messages = [
    {"role": "user", "content": "sugira três nomes para a minha cachorra"},
    {"role": "assistant", "content": "nina, bela e luna."},
    {"role": "user", "content": "e para o meu peixe?"},
]

response = client.responses.create(
    model="S5.1",
    input=messages,
    max_output_tokens=200,
    reasoning={"effort": "none"},
)
answer = response.output_text

print(f"Resposta: {answer}")   # Deve imprimir algo como "nemo, dory e neptuno."
```

## Exemplos few-shot

Embora a MariTalk seja capaz de responder a instruções sem nenhum exemplo de demonstração, fornecer alguns exemplos da tarefa pode melhorar significativamente a qualidade de suas respostas.

Abaixo mostramos como isso é feito para uma tarefa simples de análise de sentimento, i.e., classificar se uma resenha de filme é positiva ou negativa.
Neste caso, passaremos dois exemplos few-shot, um positivo e outro negativo, e um terceiro exemplo, para o qual a MariTalk efetivamente fará a predição.

```python
prompt = """Classifique a resenha de filme como "positiva" ou "negativa".

Resenha: Gostei muito do filme, é o melhor do ano!
Classe: positiva

Resenha: O filme deixa muito a desejar.
Classe: negativa

Resenha: Apesar de longo, valeu o ingresso..
Classe:"""

response = client.responses.create(
    model="S5.1",
    input=prompt,
    max_output_tokens=20,
    reasoning={"effort": "none"},
)
answer = response.output_text

print(f"Resposta: {answer.strip()}")  # Deve imprimir "positiva"
```

Com `reasoning={"effort": "none"}`, a resposta é gerada sem raciocínio. Veja o [guia de raciocínio](https://docs.maritaca.ai/pt/raciocinio).

## Como conferir o consumo de tokens?

Na Responses API, consulte `response.usage.input_tokens` e `response.usage.output_tokens`. Para detalhes sobre cache e cobrança, consulte os [preços](https://docs.maritaca.ai/pt/precos).

# Web Chat

Teste a MariTalk via interface web em:
[chat.maritaca.ai](https://chat.maritaca.ai/)

<img src="https://raw.githubusercontent.com/maritaca-ai/maritalk-api/main/.github/imgs/web-interface.png" width="600">

# Citação

Para citar o [relatório técnico da segunda geração](https://arxiv.org/abs/2403.09887), use a [referência em BibTeX](CITATION.bib).
