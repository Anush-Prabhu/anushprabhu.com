---
title: Guardrailed RAG System
order: 1
stack: [Python, RAG, Vector search]
repo: https://github.com/Anush-Prabhu/The-Unofficial-Guide-RAG
summary: A RAG assistant that answers JHU campus-life questions only from collected student posts, cites its sources and refuses when they don't cover the question.
status: approved
---

## The problem

Official Johns Hopkins pages describe policies, but the practical advice students actually share, such as which registration tricks work, where printing is cheapest or how to get home safely at night, is scattered across r/jhu threads. This project makes that advice searchable, with answers that cite where they came from and never fill gaps with guesses.

## What I built

A retrieval-augmented generation (RAG) pipeline over 11 collected r/jhu threads and wiki pages, with a Gradio interface.

- **Ingestion** strips HTML and boilerplate such as share buttons and cookie text, then normalises whitespace.
- **Chunking** splits documents into 500-character chunks with 80 characters of overlap, respecting paragraph boundaries first. The corpus becomes 48 chunks. Short Reddit comments usually fit in one chunk, and the overlap keeps advice that spans a boundary together.
- **Retrieval** embeds chunks locally with `all-MiniLM-L6-v2` (no API key needed) and stores them in ChromaDB.
- **Generation** calls an LLM through Groq with a strict grounding prompt.

## Guardrails

The model may answer only from the retrieved context. Each chunk is labelled with its source file in the prompt, answers cite sources in brackets, and the interface lists the cited files and previews the top chunks with their similarity distances. When the documents don't cover a question, the system says so. Asked "What is the capital of France?", it replied that it didn't have enough information in the collected documents.

## Results

In a five-question evaluation, retrieval returned relevant chunks every time. Two answers were fully accurate and three partially accurate.

The failure analysis traced the misses to retrieval, not generation. With the top four chunks retrieved, a short tip ("less popular time slots may have seats") fell just outside the retrieved set, and because the prompt forbids outside knowledge, the model couldn't add it back. The proposed fix is retrieving more chunks for that kind of question and using slightly smaller chunks or more overlap.

## Limits

The corpus is small and informal. A production version would need to evaluate larger embedding models on student slang and campus vocabulary, and refresh sources as advice goes out of date.
