---
id: openai-compatibility
title: Compatibility with OpenAI
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Compatibility with OpenAI

You can use S5.1 and S5-nano with the OpenAI client libraries.

### **Setting Up OpenAI to Use Maritaca API**

#### Library Installation

First, install the openai library by typing this command in the terminal:

```bash
pip install openai
```

### <span className="inline-heading"><span className="geo-icon geo-icon-chain geo-icon-small" aria-hidden="true"></span><span>Setting Up the Client</span></span>
Configure the client with your Maritaca API key and the base URL `https://chat.maritaca.ai/api`. Specify the model in each request.
```python
import os
import openai

client = openai.OpenAI(
    api_key=os.environ.get("MARITACA_API_KEY"),
    base_url="https://chat.maritaca.ai/api",
)
```

### <span className="inline-heading"><span className="geo-icon geo-icon-chat geo-icon-small" aria-hidden="true"></span><span>Making a Request</span></span>

You can make a request to the S5.1 model using the Responses API.

<Tabs>
<TabItem value="python" label="Python" default>
```python
response = client.responses.create(
  model="S5.1",
  instructions="You are a travel agent. Be descriptive and kind.",
  input="Tell me about the Christ the Redeemer.",
  max_output_tokens=8000
)

print(response.output_text)
```
</TabItem>
<TabItem value="curl" label="cURL">
```bash
curl -X POST https://chat.maritaca.ai/api/v1/responses \
  -H "Authorization: Bearer my_key" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "S5.1",
    "instructions": "You are a travel agent. Be descriptive and kind.",
    "input": "Tell me about the Christ the Redeemer.",
    "max_output_tokens": 8000
  }'
```
</TabItem>
</Tabs>

### <span className="inline-heading"><span className="geo-icon geo-icon-chat geo-icon-small" aria-hidden="true"></span><span>Making a Request with Message List</span></span>

You can also pass a list of messages as input for multi-turn conversations.

<Tabs>
<TabItem value="python" label="Python" default>
```python
response = client.responses.create(
  model="S5.1",
  input=[
    {"role": "user", "content": "My name is Alice."},
    {"role": "assistant", "content": "Hello Alice! Nice to meet you."},
    {"role": "user", "content": "What is my name?"},
  ],
  max_output_tokens=8000
)

print(response.output_text)
```
</TabItem>
<TabItem value="curl" label="cURL">
```bash
curl -X POST https://chat.maritaca.ai/api/v1/responses \
  -H "Authorization: Bearer my_key" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "S5.1",
    "input": [
      {"role": "user", "content": "My name is Alice."},
      {"role": "assistant", "content": "Hello Alice! Nice to meet you."},
      {"role": "user", "content": "What is my name?"}
    ],
    "max_output_tokens": 8000
  }'
```
</TabItem>
</Tabs>

### <span className="inline-heading"><span className="geo-icon geo-icon-stream geo-icon-small" aria-hidden="true"></span><span>Streaming Request</span></span>

To receive responses in real time (streaming), you can use the parameter stream=True.

<Tabs>
<TabItem value="python" label="Python" default>
```python
import os
import openai

stream = client.responses.create(
  model="S5.1",
  instructions="You are a travel agent. Be descriptive and kind.",
  input="Tell me about the Christ the Redeemer.",
  stream=True,
  max_output_tokens=8000
)
for event in stream:
  if event.type == "response.output_text.delta":
    print(event.delta, end="", flush=True)
```
</TabItem>
<TabItem value="curl" label="cURL">
```bash
curl -X POST https://chat.maritaca.ai/api/v1/responses \
  -H "Authorization: Bearer my_key" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "S5.1",
    "instructions": "You are a travel agent. Be descriptive and kind.",
    "input": "Tell me about the Christ the Redeemer.",
    "stream": true,
    "max_output_tokens": 8000
  }'
```
</TabItem>
</Tabs>

### <span className="inline-heading"><span className="geo-icon geo-icon-chat geo-icon-small" aria-hidden="true"></span><span>Also available: Chat Completions API</span></span>

<Tabs>
<TabItem value="python" label="Python" default>
```python
response = client.chat.completions.create(
  model="S5.1",
  messages=[
    {"role": "system", "content": "You are a travel agent. Be descriptive and kind."},
    {"role": "user", "content": "Tell me about the Christ the Redeemer."},
  ],
  max_tokens=8000
)

print(response.choices[0].message.content)
```
</TabItem>
<TabItem value="curl" label="cURL">
```bash
curl https://chat.maritaca.ai/api/chat/completions \
  -H "Authorization: Bearer my_key" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "S5.1",
    "messages": [{"role": "system", "content": "You are a travel agent. Be descriptive and kind."},
                 {"role": "user", "content": "Tell me about the Christ the Redeemer."}],
    "max_tokens": 8000
  }'
```
</TabItem>
</Tabs>
