---
title: TakeMeter Fine-Tuning Notebook
order: 5
stack: [Python, NLP classifier]
repo: https://github.com/Anush-Prabhu/TakeMeter-Fine-Tuning-Starter-Notebook
summary: Fine-tuned DistilBERT to classify r/cybersecurity certification comments, benchmarked against Llama 3.3 70B zero-shot (which scored higher).
status: approved
---

## The problem

Certification advice is a recurring, high-stakes topic on r/cybersecurity, and its quality varies widely, from role-by-role comparisons to one-line hype. TakeMeter classifies these comments by how substantively they discuss certifications.

## What I built

- **A dataset** of 202 public comments, collected and labelled by hand, with no AI pre-labelling.
- **Four labels:** practical advice, evidence-based comparison, unsupported claim, and hype or gatekeeping. Edge-case rules were written before labelling. For example, "PCNSE and CCNA worked for me" counts as an unsupported claim, not a comparison, because it says nothing about why or for whom.
- **A fine-tuned `distilbert-base-uncased`** on a Colab T4 GPU: 10 epochs at a learning rate of 5e-5, up from the defaults, to help the smaller classes.
- **A zero-shot baseline:** Llama 3.3 70B through Groq, given the label definitions and one example each, at temperature 0.

## Results

On a locked test set of 31 comments, the zero-shot baseline beat the fine-tuned model.

| Model | Test accuracy |
|---|---|
| Llama 3.3 70B, zero-shot | 0.677 |
| DistilBERT, fine-tuned | 0.645 |

The fine-tuned model learned "sounds like helpful cert talk" versus everything else. It over-predicted the largest class (45% of the data) and never predicted hype or gatekeeping, which had only 19 training examples. Its most common confusion was comparisons read as advice, because comparisons often use imperative phrasing like "start with".

## What I'd change

Collect 50 or more hype and gatekeeping examples, use class weights or oversampling, and add more short unsupported one-liners. With labels this subjective and this little data, a large model's world knowledge beat fine-tuning. That is a useful result in itself.
