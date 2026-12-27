---
id: embeddings-rag
title: Embeddings and RAG with S5.1
---

In this section, you'll learn how to use S5.1 with **retrieval-augmented generation** (RAG) to answer questions about a collection of documents.

Imagine a university that keeps ten years of admissions notices on file. Enrollment requirements can change from year to year. If an applicant asks which documents to submit, the answer needs to reflect the requirements in the notice for the year they applied.

With RAG, the application searches the collection before asking the model to answer. In this example, we'll use **embeddings** to retrieve relevant passages from an admissions notice and send them to S5.1 along with the question. We'll ask the model to rely only on those passages, cite the page number, and say when it can't find the information.

## Set up your environment

Create a [Maritaca API key](https://plataforma.maritaca.ai/chaves-de-api) and set the `MARITACA_API_KEY` environment variable as shown in the [quick start](s5-quick-start). Install the dependencies in a Python 3.13 virtual environment.

```bash
python -m pip install pypdf faiss-cpu "langchain-community==0.4.2" "langchain-text-splitters>=1,<2" "langchain-openai>=1,<2"
python -m pip install "langchain-huggingface>=1.3,<2" "sentence-transformers>=5,<6"
```

Run the Python blocks in order in the same session or script. The first run downloads about 2.2 GB of embedding model weights. To use [DeepInfra](#deepinfra), skip the second installation command and replace only the embedding setup in step 2.

## 1. Download and split the PDF

For this example, use the [official notice for Unicamp’s 2024 entrance exam](https://www.comvest.unicamp.br/wp-content/uploads/2023/10/31-2023-Dispoe-sobre-o-Vestibular-Unicamp-2024_com-retificacao.pdf). The loader preserves each passage’s page number. A 100-character overlap helps retain context at chunk boundaries.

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

## 2. Run the embedding model locally

[Multilingual E5 Large](https://huggingface.co/intfloat/multilingual-e5-large), available on Hugging Face, converts each passage in the PDF and each question into a numerical vector called an *embedding*. The model uses the prefix `passage: ` for passages and `query: ` for questions, even in other languages. This option keeps retrieval on your computer.

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="intfloat/multilingual-e5-large",
    encode_kwargs={"prompt": "passage: ", "normalize_embeddings": True},
    query_encode_kwargs={"prompt": "query: ", "normalize_embeddings": True},
)
```

To get just the vector for a question, use `embeddings.embed_query("How does search work?")`. E5 Large returns a list of 1,024 numbers. The retriever in the next step makes this call for you.

## 3. Retrieve the five most relevant passages

Build a FAISS index from the passage vectors. For each question, FAISS finds the five vectors closest to the question vector, and the retriever returns the corresponding passages. Reuse `retriever` for subsequent questions.

The question is in Portuguese to match the source document. The loader counts pages from zero, so we add 1 to display the PDF page number.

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

Check that the passages include the time limit on page 9. If the retrieved text doesn’t contain the answer, rephrase the question or increase `k` before calling S5.1.

## 4. Ask S5.1 to cite its source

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
    ("system", "Answer in one sentence in English using only the excerpts. "
               "Cite the PDF page. If the answer is missing, say so."),
    ("human", f"Excerpts:\n{context}\n\nQuestion: {question}"),
])
print(answer.content)
```

The answer should give the limit of **5 hours** and cite [page 9 of the notice](https://www.comvest.unicamp.br/wp-content/uploads/2023/10/31-2023-Dispoe-sobre-o-Vestibular-Unicamp-2024_com-retificacao.pdf#page=9). Article 19, paragraph 1 also allows extra time in the cases covered by article 14.

## Optional embeddings with DeepInfra {#deepinfra}

To run the same embedding model via the [DeepInfra API](https://deepinfra.com/intfloat/multilingual-e5-large/api), set the `DEEPINFRA_API_TOKEN` environment variable to your DeepInfra key. Replace the code in step 2 with the following block, then continue with step 3.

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

This option sends all passages and the question to DeepInfra for processing and incurs a separate charge. The Maritaca API still generates the answer.
