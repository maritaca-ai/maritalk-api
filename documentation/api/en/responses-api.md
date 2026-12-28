---
id: responses-api
title: Responses
hide_table_of_contents: true
---
import styles from './style_api.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Responses

## Create a response

**POST** `https://chat.maritaca.ai/api/v1/responses`

Sends a question to the model and receives a response. Supports plain text, multi-turn conversations, function calling, structured outputs, and streaming.

<div class="container">

<div class="container-esquerda">

## Request Body

---
### model `string` <sup class="sup-obrigatorio">Required</sup>
Model ID, such as `S5.1` or `S5.1-br-sp`.

---
### input `string or array` <sup class="sup-obrigatorio">Required</sup>
What you want to ask the model. Can be a simple text or a list of input items.

<details>
<summary>Conversation message (object)</summary>

- **role** (string) **Required**: Author role: `user`, `assistant`, `system`, or `developer`.
- **content** (string or array) **Required**: Message content.

</details>

<details>
<summary>function_call (object)</summary>

Represents a function call made by the assistant in a previous turn.

- **type** (string) **Required**: Always `"function_call"`.
- **call_id** (string) **Required**: Unique call identifier.
- **name** (string) **Required**: Name of the called function.
- **arguments** (string) **Required**: Arguments as serialized JSON.

</details>

<details>
<summary>function_call_output (object)</summary>

Result of a function call to return to the model.

- **type** (string) **Required**: Always `"function_call_output"`.
- **call_id** (string) **Required**: Same `call_id` as the corresponding call.
- **output** (string) **Required**: Function result (string, usually JSON).

</details>

<details>
<summary>reasoning (object)</summary>

Reasoning item returned by a previous response (S5 models), so the model can resume its reasoning. Just pass the item back as it came in `output`. See [Reasoning](https://docs.maritaca.ai/en/en/reasoning).

- **type** (string) **Required**: Always `"reasoning"`.
- **id** (string): Item identifier (`rs_...`).
- **encrypted_content** (string): Encrypted reasoning, exactly as it came in the response. A modified value, or one from another account, returns `400` (`invalid_encrypted_content`).
- **content** (array): Must be empty (`[]`). Text here returns `400` (`array_above_max_length`).
- **summary** (array): The summary you received; it can be passed back as is.

</details>

---
### reasoning `object or null` <sup class="sup-opcional">Optional</sup>
Reasoning configuration (S5 models). If `reasoning` or `reasoning.effort` is omitted or `null`, it defaults to **`xhigh`**. See [Reasoning](https://docs.maritaca.ai/en/en/reasoning).

<details>
<summary>Show properties</summary>

- **effort** (string or null): How much the model thinks before answering: `none`, `minimal`, `low`, `medium`, `high`, `xhigh` or `max`. Default: `xhigh`. `minimal` is the same as `low`; `high` and `max` are the same as `xhigh`; `none` turns reasoning off.
- **summary** (string): Requests a readable summary of the reasoning in the `reasoning` item: `auto` (same as `detailed`), `concise` or `detailed`. Default: no summary.
- **context** (string): Which turns' reasoning the model sees: `all_turns` (default, every previous turn passed back) or `current_turn` (only what was generated after the last user message).

</details>

---
### include `array or null` <sup class="sup-opcional">Optional</sup>
Accepts `"reasoning.encrypted_content"`, for OpenAI compatibility. The `reasoning` item's `encrypted_content` is always returned, with or without this parameter.

---
### previous_response_id `string or null` <sup class="sup-opcional">Optional</sup>
Id of a previous stored response (`store: true`). The model receives that response's conversation, including its reasoning, and you only send what is new in `input`. An id that does not exist, has expired or belongs to another account returns `400` (`previous_response_not_found`).

---
### instructions `string or null` <sup class="sup-opcional">Optional</sup>
System instructions that define the model's behavior (e.g., "Always respond in Portuguese").

---
### temperature `float or null` <sup class="sup-opcional">Optional</sup>
`S5.1`, `S5.1-br-sp`, `S5`, `S5-br-sp`, and `S5-nano` accept `temperature` values from `0` to `2`, inclusive. When generating a response, S5 models ignore the supplied value and use `1` with reasoning enabled or `0.7` with reasoning disabled (`reasoning={"effort": "none"}`).

Some earlier models use the supplied temperature for sampling. The default is `0.7`. Higher values tend to produce more varied responses.

The `response.temperature` field reports the temperature used for generation, including on Flex and in streaming events.

---
### top_p `float or null` <sup class="sup-opcional">Optional</sup>
Default is `0.95`. Nucleus sampling — keeps tokens with cumulative probability >= top_p.

---
### max_output_tokens `int or null` <sup class="sup-opcional">Optional</sup>
Maximum number of tokens in the response.

---
### stop `array or null` <sup class="sup-opcional">Optional</sup>
Sequences that, when generated, make the model stop generating.

---
### stream `bool or null` <sup class="sup-opcional">Optional</sup>
Default is `false`. If `true`, returns the response via Server-Sent Events in real time.

---
### tools `array or null` <sup class="sup-opcional">Optional</sup>
List of tools the model can call. Accepts functions and built-in tools,
including `web_search`.

<details>
<summary>Function format</summary>

- **type** (string): Always `"function"`.
- **name** (string) **Required**: Function name.
- **description** (string): Function description.
- **parameters** (object): JSON Schema of the parameters.
- **strict** (bool): If `true`, enables strict schema validation. Default: `true`.

</details>

<details>
<summary>Web search format</summary>

- **type** (string) **Required**: Always `"web_search"`.
- **filters** (object): Optional domain filters.
  - **allowed_domains** (array of strings): Keeps only results from these domains. Maximum 100.
  - **blocked_domains** (array of strings): Excludes results from these domains. Maximum 100.

When both lists are used, `allowed_domains` restricts the result set and
`blocked_domains` removes results from that set, taking precedence. Provide
domains without a protocol, port, or path. Each domain also includes its
subdomains. Web search requires `stream: false`.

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
### tool_choice `string or object or null` <sup class="sup-opcional">Optional</sup>
Default is `"auto"`. Controls tool usage:
  - `"auto"`: the model decides whether to use a tool.
  - `"none"`: the model will not use tools.
  - `"required"`: the model must call at least one tool.
  - `{"type": "function", "name": "name"}`: forces a specific function.

---
### parallel_tool_calls `bool or null` <sup class="sup-opcional">Optional</sup>
Default is `true`. Allows the model to make multiple function calls in parallel.

---
### text `object or null` <sup class="sup-opcional">Optional</sup>
Structured output format configuration.

<details>
<summary>Show properties</summary>

- **format.type** (string): `"text"`, `"json_schema"`, or `"json_object"`. Default: `"text"`.
- **format.name** (string): Schema name (required when type is `"json_schema"`).
- **format.schema** (object): Output JSON Schema (required when type is `"json_schema"`).
- **format.strict** (bool): Enables strict mode for schema validation.

</details>

---
### metadata `object or null` <sup class="sup-opcional">Optional</sup>
Key-value pairs for tracking. Maximum 16 pairs, key up to 64 characters, value up to 512 characters.

---
### store `bool or null` <sup class="sup-opcional">Optional</sup>
Default is `true`. Keeps the response for 30 days, with the reasoning encrypted, for use with `previous_response_id`. Use `false` to store nothing; in that case, pass the `output` items back on the next call.

---
</div>

<div class="container-direita" style={{ overflowY: 'auto', whiteSpace: 'nowrap', position: 'sticky', top: '0' }}>

### Request Example

<Tabs>
<TabItem value="python" label="Simple text" default>
```python
import openai

client = openai.OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://chat.maritaca.ai/api",
)

response = client.responses.create(
    model="S5.1",
    input="What is the capital of Brazil?",
)

print(response.output_text)
```
</TabItem>
<TabItem value="python2" label="Streaming">
```python
import openai

client = openai.OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://chat.maritaca.ai/api",
)

stream = client.responses.create(
    model="S5.1",
    input="Tell a story about Brazil.",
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
    api_key="YOUR_API_KEY",
    base_url="https://chat.maritaca.ai/api",
)

tools = [
    {
        "type": "function",
        "name": "get_weather",
        "description": "Returns the weather for a city.",
        "parameters": {
            "type": "object",
            "properties": {
                "city": {
                    "type": "string",
                    "description": "City name",
                },
            },
            "required": ["city"],
        },
    }
]

response = client.responses.create(
    model="S5.1",
    input="What's the weather in São Paulo?",
    tools=tools,
)

# Check function_call
tool_call = next(item for item in response.output if item.type == "function_call")
print(f"Function: {tool_call.name}")
print(f"Arguments: {tool_call.arguments}")
print(f"call_id: {tool_call.call_id}")
```
</TabItem>
<TabItem value="curl" label="cURL">
```bash
curl -X POST https://chat.maritaca.ai/api/v1/responses \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "S5.1",
    "input": "What is the capital of Brazil?"
  }'
```
</TabItem>
</Tabs>

</div></div>
