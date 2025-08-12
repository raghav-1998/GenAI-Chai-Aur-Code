# Simple Tokenizer

A **minimal JavaScript tokenizer** that can learn vocabulary from text, encode sentences into token IDs, and decode IDs back into text.  
Supports **ES modules** (`"type": "module"`).

---

## Features
- Train on an array of sentences to build vocabulary.
- Encode text into integer IDs.
- Decode integer IDs back to text.
- Very small (~40 lines of code) and dependency-free.

---

## Installation

### Local development (linking)
```bash
# In your JS-tokenizer folder
npm link

# In your test project
npm link js-tokenizer