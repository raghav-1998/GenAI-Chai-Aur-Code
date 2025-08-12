export class Tokenizer {
  constructor() {
    this.vocab = {};
    this.invVocab = {};
    this.trained = false;
  }

  train(texts) {
    let words = [];
    texts.forEach(t => words.push(...t.split(/\s+/)));

    // Unique words only
    const unique = [...new Set(words)];

    // Assign IDs
    unique.forEach((word, i) => {
      this.vocab[word] = i;
      this.invVocab[i] = word;
    });

    this.trained = true;
  }

  encode(text) {
    if (!this.trained) throw new Error("Tokenizer not trained yet!");
    return text.split(/\s+/).map(word => this.vocab[word] ?? -1);
  }

  decode(ids) {
    if (!this.trained) throw new Error("Tokenizer not trained yet!");
    return ids.map(id => this.invVocab[id] ?? "<UNK>").join(" ");
  }
}

