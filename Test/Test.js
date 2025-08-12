import { Tokenizer } from "js-tokenizer";

const tk = new Tokenizer();
tk.train(["this is a test", "tokenizer example"]);
console.log(tk.encode("this tokenizer test"));
console.log(tk.decode([0, 1, 2]));
