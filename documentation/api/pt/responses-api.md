---
id: responses-api
title: Responses
hide_table_of_contents: true
---
import styles from './style_api.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Responses

## Criar uma resposta

**POST** `https://chat.maritaca.ai/api/v1/responses`

Envia uma pergunta ao modelo e recebe uma resposta. Suporta texto simples, conversas multi-turno, chamada de funções, saídas estruturadas e streaming.

<div class="container">

<div class="container-esquerda">

## Corpo da Requisição

---
### model `string` <sup class="sup-obrigatorio">Obrigatório</sup>
Identificador do modelo, como `S5.1` ou `S5.1-br-sp`.

---
### input `string ou array` <sup class="sup-obrigatorio">Obrigatório</sup>
O que você quer perguntar ao modelo. Pode ser um texto simples ou uma lista de itens de entrada.

<details>
<summary>Mensagem de conversa (object)</summary>

- **role** (string) **Obrigatório**: Papel do autor: `user`, `assistant`, `system` ou `developer`.
- **content** (string ou array) **Obrigatório**: Conteúdo da mensagem.

</details>

<details>
<summary>function_call (object)</summary>

Representa uma chamada de função feita pelo assistente em um turno anterior.

- **type** (string) **Obrigatório**: Sempre `"function_call"`.
- **call_id** (string) **Obrigatório**: Identificador único da chamada.
- **name** (string) **Obrigatório**: Nome da função chamada.
- **arguments** (string) **Obrigatório**: Argumentos em JSON serializado.

</details>

<details>
<summary>function_call_output (object)</summary>

Resultado de uma chamada de função para devolver ao modelo.

- **type** (string) **Obrigatório**: Sempre `"function_call_output"`.
- **call_id** (string) **Obrigatório**: O mesmo `call_id` da chamada correspondente.
- **output** (string) **Obrigatório**: Resultado da função (string, geralmente JSON).

</details>

<details>
<summary>reasoning (object)</summary>

Item de raciocínio devolvido de uma resposta anterior (modelos S5), para o modelo retomar o raciocínio. Basta repassar o item como veio no `output`. Veja [Raciocínio](/pt/raciocinio).

- **type** (string) **Obrigatório**: Sempre `"reasoning"`.
- **id** (string): Identificador do item (`rs_...`).
- **encrypted_content** (string): Raciocínio cifrado, exatamente como veio na resposta. Um valor alterado ou de outra conta retorna `400` (`invalid_encrypted_content`).
- **content** (array): Deve ficar vazio (`[]`). Texto aqui retorna `400` (`array_above_max_length`).
- **summary** (array): Resumo recebido; pode ser repassado como veio.

</details>

---
### reasoning `object ou null` <sup class="sup-opcional">Opcional</sup>
Configuração do raciocínio (modelos S5). Se `reasoning` ou `reasoning.effort` for omitido ou `null`, usa **`xhigh`**. Veja [Raciocínio](/pt/raciocinio).

<details>
<summary>Mostrar propriedades</summary>

- **effort** (string ou null): Quanto o modelo pensa antes de responder: `none`, `minimal`, `low`, `medium`, `high`, `xhigh` ou `max`. Padrão: `xhigh`. `minimal` equivale a `low`; `high` e `max` equivalem a `xhigh`; `none` desliga o raciocínio.
- **summary** (string): Pede um resumo legível do raciocínio no item `reasoning`: `auto` (igual a `detailed`), `concise` ou `detailed`. Padrão: sem resumo.
- **context** (string): Raciocínio de quais turnos o modelo vê: `all_turns` (padrão, todos os turnos anteriores devolvidos) ou `current_turn` (só o gerado depois da última mensagem do usuário).

</details>

---
### include `array ou null` <sup class="sup-opcional">Opcional</sup>
Aceita `"reasoning.encrypted_content"`, por compatibilidade com a OpenAI. O `encrypted_content` do item `reasoning` vem sempre, com ou sem este parâmetro.

---
### previous_response_id `string ou null` <sup class="sup-opcional">Opcional</sup>
Id de uma resposta anterior guardada (`store: true`). O modelo recebe a conversa daquela resposta, inclusive o raciocínio, e você envia em `input` só o que é novo. Um id inexistente, expirado ou de outra conta retorna `400` (`previous_response_not_found`).

---
### instructions `string ou null` <sup class="sup-opcional">Opcional</sup>
Instruções de sistema que definem o comportamento do modelo (ex: "Responda sempre em português").

---
### temperature `float ou null` <sup class="sup-opcional">Opcional</sup>
`S5.1`, `S5.1-br-sp`, `S5`, `S5-br-sp` e `S5-nano` aceitam valores de `temperature` de `0` a `2`, inclusive. Na geração, os modelos S5 ignoram o valor enviado e usam `1` com raciocínio ativado ou `0.7` com raciocínio desativado (`reasoning={"effort": "none"}`).

Em alguns modelos anteriores, o valor enviado controla a amostragem. O padrão é `0.7`. Valores mais altos tendem a gerar respostas mais variadas.

O campo `response.temperature` informa a temperatura usada na geração, inclusive em Flex e nos eventos de streaming.

---
### top_p `float ou null` <sup class="sup-opcional">Opcional</sup>
Padrão é `0.95`. Amostragem nucleus — mantém tokens com probabilidade cumulativa >= top_p.

---
### max_output_tokens `int ou null` <sup class="sup-opcional">Opcional</sup>
Número máximo de tokens na resposta.

---
### stop `array ou null` <sup class="sup-opcional">Opcional</sup>
Sequências que, quando geradas, fazem o modelo parar de gerar.

---
### stream `bool ou null` <sup class="sup-opcional">Opcional</sup>
Padrão é `false`. Se `true`, retorna a resposta via Server-Sent Events em tempo real.

---
### tools `array ou null` <sup class="sup-opcional">Opcional</sup>
Lista de ferramentas que o modelo pode chamar. Aceita funções e ferramentas
integradas, incluindo `web_search`.

<details>
<summary>Formato de uma função</summary>

- **type** (string): Sempre `"function"`.
- **name** (string) **Obrigatório**: Nome da função.
- **description** (string): Descrição da função.
- **parameters** (object): JSON Schema dos parâmetros.
- **strict** (bool): Se `true`, ativa validação estrita do schema. Padrão: `true`.

</details>

<details>
<summary>Formato da busca na web</summary>

- **type** (string) **Obrigatório**: Sempre `"web_search"`.
- **filters** (object): Filtros opcionais de domínio.
  - **allowed_domains** (array de strings): Mantém apenas resultados destes domínios. Máximo de 100.
  - **blocked_domains** (array de strings): Exclui resultados destes domínios. Máximo de 100.

Quando as duas listas são usadas, `allowed_domains` restringe o conjunto de
resultados e `blocked_domains` remove resultados desse conjunto, tendo
precedência. Informe apenas domínios, sem protocolo, porta ou caminho. Cada
domínio também inclui seus subdomínios. A busca na web exige `stream: false`.

```json
{
  "type": "web_search",
  "filters": {
    "allowed_domains": ["stf.jus.br", "gov.br"]
  }
}
```

</details>

---
### tool_choice `string ou object ou null` <sup class="sup-opcional">Opcional</sup>
Padrão é `"auto"`. Controla o uso de ferramentas:
  - `"auto"`: o modelo decide se usa uma ferramenta.
  - `"none"`: o modelo não usará ferramentas.
  - `"required"`: o modelo deve chamar ao menos uma ferramenta.
  - `{"type": "function", "name": "nome"}`: força uma função específica.

---
### parallel_tool_calls `bool ou null` <sup class="sup-opcional">Opcional</sup>
Padrão é `true`. Permite que o modelo faça múltiplas chamadas de função em paralelo.

---
### text `object ou null` <sup class="sup-opcional">Opcional</sup>
Configuração de formato de saída estruturada.

<details>
<summary>Mostrar propriedades</summary>

- **format.type** (string): `"text"`, `"json_schema"` ou `"json_object"`. Padrão: `"text"`.
- **format.name** (string): Nome do schema (obrigatório quando type é `"json_schema"`).
- **format.schema** (object): JSON Schema da saída (obrigatório quando type é `"json_schema"`).
- **format.strict** (bool): Ativa modo estrito para validação do schema.

</details>

---
### metadata `object ou null` <sup class="sup-opcional">Opcional</sup>
Pares chave-valor para rastreamento. Máximo 16 pares, chave até 64 caracteres, valor até 512 caracteres.

---
### store `bool ou null` <sup class="sup-opcional">Opcional</sup>
Padrão é `true`. Guarda a resposta por 30 dias, com o raciocínio cifrado, para uso com `previous_response_id`. Use `false` para não guardar nada; nesse caso, devolva os itens do `output` na próxima chamada.

---
</div>

<div class="container-direita" style={{ overflowY: 'auto', whiteSpace: 'nowrap', position: 'sticky', top: '0' }}>

### Exemplo de Request

<Tabs>
<TabItem value="python" label="Texto simples" default>
```python
import openai

client = openai.OpenAI(
    api_key="SUA_CHAVE_API",
    base_url="https://chat.maritaca.ai/api",
)

response = client.responses.create(
    model="S5.1",
    input="Qual é a capital do Brasil?",
)

print(response.output_text)
```
</TabItem>
<TabItem value="python2" label="Streaming">
```python
import openai

client = openai.OpenAI(
    api_key="SUA_CHAVE_API",
    base_url="https://chat.maritaca.ai/api",
)

stream = client.responses.create(
    model="S5.1",
    input="Conte uma história sobre o Brasil.",
    stream=True,
)

for event in stream:
    if event.type == "response.output_text.delta":
        print(event.delta, end="", flush=True)
```
</TabItem>
<TabItem value="python3" label="Function Calling">
```python
import openai
import json

client = openai.OpenAI(
    api_key="SUA_CHAVE_API",
    base_url="https://chat.maritaca.ai/api",
)

tools = [
    {
        "type": "function",
        "name": "get_weather",
        "description": "Retorna o clima de uma cidade.",
        "parameters": {
            "type": "object",
            "properties": {
                "city": {
                    "type": "string",
                    "description": "Nome da cidade",
                },
            },
            "required": ["city"],
        },
    }
]

response = client.responses.create(
    model="S5.1",
    input="Qual o clima em São Paulo?",
    tools=tools,
)

# Verificar function_call
tool_call = next(item for item in response.output if item.type == "function_call")
print(f"Função: {tool_call.name}")
print(f"Argumentos: {tool_call.arguments}")
print(f"call_id: {tool_call.call_id}")
```
</TabItem>
<TabItem value="curl" label="cURL">
```bash
curl -X POST https://chat.maritaca.ai/api/v1/responses \
  -H "Authorization: Bearer SUA_CHAVE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "S5.1",
    "input": "Qual é a capital do Brasil?"
  }'
```
</TabItem>
</Tabs>

</div></div>
