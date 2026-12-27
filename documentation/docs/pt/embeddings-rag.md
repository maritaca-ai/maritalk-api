---
id: embeddings-rag
title: Embeddings e RAG com o S5.1
---

Nesta seção, você vai aprender a usar o S5.1 com **RAG** (*Retrieval-Augmented Generation*) para responder a perguntas sobre uma base de documentos.

Imagine que uma universidade mantenha em sua base os editais dos últimos dez anos. As regras de matrícula podem mudar de um ano para outro. Se um candidato perguntar quais documentos precisa apresentar, a resposta deve ser fiel ao edital da edição em que ele se inscreveu.

Com RAG, a aplicação consulta a base antes de pedir uma resposta ao modelo. Neste exemplo, vamos usar a busca por **embeddings** para recuperar os trechos relevantes do edital e enviá-los ao S5.1 junto com a pergunta. Vamos pedir ao modelo que use apenas esses trechos, cite a página de origem e avise se não encontrar a informação.

## Prepare o ambiente

Crie uma [chave da Maritaca](https://plataforma.maritaca.ai/chaves-de-api) e defina a variável de ambiente `MARITACA_API_KEY` conforme o [guia de primeiros passos](primeiros-passos-s5). Em um ambiente virtual com Python 3.13, instale as dependências.

```bash
python -m pip install pypdf faiss-cpu "langchain-community==0.4.2" "langchain-text-splitters>=1,<2" "langchain-openai>=1,<2"
python -m pip install "langchain-huggingface>=1.3,<2" "sentence-transformers>=5,<6"
```

Execute os blocos Python na ordem, na mesma sessão ou em um único arquivo. Na primeira execução, o modelo de embeddings ocupa cerca de 2,2 GB em disco. Para usar a [DeepInfra](#deepinfra), pule o segundo comando de instalação e substitua apenas o bloco que cria os embeddings.

## 1. Baixe o PDF e divida o texto

Vamos usar o [edital do Vestibular Unicamp 2024](https://www.comvest.unicamp.br/wp-content/uploads/2023/10/31-2023-Dispoe-sobre-o-Vestibular-Unicamp-2024_com-retificacao.pdf) como exemplo. O carregador preserva a página de origem de cada trecho. A sobreposição de 100 caracteres ajuda a manter juntas as informações perto de cada corte.

```python
from pathlib import Path
from urllib.request import urlretrieve

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

pdf = Path("edital_unicamp_2024.pdf")
if not pdf.exists():
    urlretrieve(
        "https://www.comvest.unicamp.br/wp-content/uploads/2023/10/"
        "31-2023-Dispoe-sobre-o-Vestibular-Unicamp-2024_com-retificacao.pdf",
        pdf,
    )

pages = PyPDFLoader(str(pdf)).load()
splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=100)
chunks = splitter.split_documents(pages)
```

## 2. Gere os embeddings localmente

O [Multilingual E5 Large](https://huggingface.co/intfloat/multilingual-e5-large), disponível no Hugging Face, converte cada trecho do PDF e cada pergunta em um vetor numérico chamado *embedding*. O modelo usa o prefixo `passage: ` para trechos e `query: ` para perguntas, inclusive em português. Com esta opção, a busca acontece no seu computador.

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="intfloat/multilingual-e5-large",
    encode_kwargs={"prompt": "passage: ", "normalize_embeddings": True},
    query_encode_kwargs={"prompt": "query: ", "normalize_embeddings": True},
)
```

Para obter apenas o vetor de uma pergunta, use `embeddings.embed_query("Como funciona a busca?")`. O E5 Large retorna uma lista de 1.024 números. No próximo passo, o buscador faz essa chamada por você.

## 3. Busque os cinco trechos mais relevantes

Crie um índice do FAISS com os vetores dos trechos do PDF. A cada consulta, o FAISS localiza os cinco vetores mais próximos do vetor da pergunta e o buscador devolve os trechos correspondentes. Para fazer outra pergunta, reutilize `retriever`.

O carregador numera as páginas a partir de zero, por isso somamos 1 ao exibir a fonte.

```python
from langchain_community.vectorstores import FAISS

index = FAISS.from_documents(chunks, embeddings)
retriever = index.as_retriever(search_kwargs={"k": 5})
question = "Qual é o tempo máximo para a realização da prova da 1ª fase?"
docs = retriever.invoke(question)
context = "\n\n".join(
    f"[PDF p. {doc.metadata['page'] + 1}] {doc.page_content}" for doc in docs
)
print(context)
```

Confira se a busca recuperou o trecho da página 9 que menciona a duração da prova. Se a resposta estiver ausente dos trechos, reformule a pergunta ou aumente `k` antes de chamar o S5.1.

## 4. Peça ao S5.1 que responda com a fonte

```python
import os

from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="S5.1",
    base_url="https://chat.maritaca.ai/api",
    api_key=os.environ["MARITACA_API_KEY"],
    reasoning_effort="none",
)
answer = llm.invoke([
    ("system", "Responda em uma frase com base apenas nos trechos do edital. "
               "Cite a página do PDF. Se faltar informação, diga que não encontrou a resposta."),
    ("human", f"Trechos do edital:\n{context}\n\nPergunta: {question}"),
])
print(answer.content)
```

A resposta deve indicar **5 horas** e citar a [página 9 do edital](https://www.comvest.unicamp.br/wp-content/uploads/2023/10/31-2023-Dispoe-sobre-o-Vestibular-Unicamp-2024_com-retificacao.pdf#page=9). O art. 19, § 1º, também prevê tempo adicional nos casos descritos no art. 14.

## Alternativa para os embeddings com a DeepInfra {#deepinfra}

Para usar o mesmo modelo de embeddings pela [API da DeepInfra](https://deepinfra.com/intfloat/multilingual-e5-large/api), defina a variável de ambiente `DEEPINFRA_API_TOKEN` com sua chave desse serviço. Substitua o código do passo 2 pelo bloco abaixo e continue no passo 3.

```python
from langchain_community.embeddings import DeepInfraEmbeddings

embeddings = DeepInfraEmbeddings(
    model_id="intfloat/multilingual-e5-large",
    embed_instruction="passage: ",
    query_instruction="query: ",
    normalize=True,
    batch_size=32,
)
```

Essa opção envia todos os trechos e a pergunta à DeepInfra, que cobra pelo processamento. A geração da resposta continua na API da Maritaca.
