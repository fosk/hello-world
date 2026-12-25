# hello-world

[![Verify](https://github.com/fosk/hello-world/actions/workflows/verify.yml/badge.svg)](https://github.com/fosk/hello-world/actions/workflows/verify.yml)

"Hello, world!" in 5,000 versions, each with the typical file extension of its language.

Files are named `hello-<language>.<extension>`, with the language in lowercase. They are in two folders, divided by initial because GitHub lists at most 1,000 files per folder:

- `languages/<initial>/`: 2,738, with the best-known languages, dialects, assemblers, markup languages and tools. Many names and syntax examples come from [Rosetta Code](https://rosettacode.org), [Linguist](https://github.com/github-linguist/linguist), [PLDB](https://pldb.io), [99 Bottles of Beer](https://99-bottles-of-beer.net), the [Hello World Collection](http://helloworldcollection.de) and [leachim6/hello-world](https://github.com/leachim6/hello-world)
- `esolang/<initial>/`: 2,262 from the [Language list](https://esolangs.org/wiki/Language_list) of Esolang

Some tools don't accept a hyphen in the file name or want a specific name: for example Nim, Gleam, Haxe, Coq, MATLAB, Clean, TLA+ and ActionScript. In those cases, rename the file before using it.

## Verification

`verify/` holds the interpreters written to check the programs, and a script that needs only Node.js:

```
node verify/verify.js
```

It runs 1,698 programs and compares their output. It only makes sure that the others contain the text.

At each push, [GitHub Actions](.github/workflows/verify.yml) runs this script and also runs 872 programs with their real compilers and interpreters on Linux, macOS and Windows. See [verify/README.md](verify/README.md) for the details.

## How to read the tables

- **Type**: what the language is mainly for or, if it is esoteric, its family. Each language has only one type, even when it could have more: for esoteric languages it comes from the categories on Esolang, for the others it was chosen by hand. The types are Assembly and bytecode, BASIC, Brainfuck family, Build and configuration, Cell-based, Data format, Database, Functional, Games and interactive fiction, General-purpose, Golfing, Graphics, audio and diagrams, Hardware and GPU, High-level, Industrial and robotics, Joke, Lisp, Logic and proofs, Low-level, Markup and styling, Mathematics and statistics, Other, Other esoteric, Output only, Parser generator, Pseudonatural, Queue-based, Shell, Stack-based, String rewriting, Template, Text processing and editors, Themed, Two-dimensional.
- **Verified**: `Yes` if the output was checked, with the real tool or, for almost all the esoteric languages, with an interpreter in `verify/`. The other programs were not run, only reread.
- **Turing complete**: for esoteric languages this follows the classification on Esolang, when there is one. Otherwise it depends on the instructions: `Yes` if the language has conditional loops or recursion and memory without a stated limit, `No` if either is missing. The cell is empty when it is unclear.
- **Esoteric**: `Yes` for languages created as a joke or an experiment. Almost all of those from Esolang are: the 21 marked `No` are described by their own page as non-esoteric, educational, historical or general-purpose.
- **Wikipedia it** and **Wikipedia en**: the page about the language in Italian and in English. If it has no page of its own, the link may lead to a section or an article that mentions it.
- **Esolang**: the page on [Esolang](https://esolangs.org), the esoteric programming languages wiki, whose content is released under CC0. Programs marked "copied" (528) are identical to those on the wiki. Those marked "adapted" (1,774) were changed because the original prints a variant such as "Hello World!", prints something more or contains a mistake. Those without a mark were written from scratch. The cell is empty if the language has no page or if the page with the same name is about another language.

Special cases: the Piet (10-pixel codels) and Brainloller (1-pixel codels) programs are PNG images. A FolderCode program is a tree of folders, described here in a text file.

## Languages

The languages are in alphabetical order, with a page for each initial:

| Page | Languages | Verified | Esoteric |
|---|--:|--:|--:|
| [Symbols](tables/symbols.md) | 117 | 89 | 108 |
| [0-9](tables/0-9.md) | 71 | 53 | 69 |
| [A](tables/a.md) | 426 | 191 | 124 |
| [B](tables/b.md) | 301 | 191 | 205 |
| [C](tables/c.md) | 340 | 151 | 127 |
| [D](tables/d.md) | 184 | 98 | 94 |
| [E](tables/e.md) | 168 | 76 | 81 |
| [F](tables/f.md) | 189 | 104 | 103 |
| [G](tables/g.md) | 212 | 110 | 75 |
| [H](tables/h.md) | 143 | 82 | 74 |
| [I](tables/i.md) | 110 | 46 | 54 |
| [J](tables/j.md) | 119 | 62 | 31 |
| [K](tables/k.md) | 78 | 25 | 23 |
| [L](tables/l.md) | 176 | 92 | 72 |
| [M](tables/m.md) | 300 | 143 | 125 |
| [N](tables/n.md) | 153 | 84 | 69 |
| [O](tables/o.md) | 124 | 59 | 52 |
| [P](tables/p.md) | 323 | 153 | 145 |
| [Q](tables/q.md) | 55 | 28 | 31 |
| [R](tables/r.md) | 191 | 109 | 86 |
| [S](tables/s.md) | 454 | 225 | 219 |
| [T](tables/t.md) | 265 | 143 | 132 |
| [U](tables/u.md) | 85 | 45 | 42 |
| [V](tables/v.md) | 89 | 35 | 29 |
| [W](tables/w.md) | 105 | 52 | 51 |
| [X](tables/x.md) | 79 | 45 | 17 |
| [Y](tables/y.md) | 38 | 23 | 14 |
| [Z](tables/z.md) | 39 | 14 | 12 |
| [Other scripts](tables/other.md) | 66 | 47 | 65 |
| **Total** | **5,000** | **2,575** | **2,329** |

## License

[MIT](LICENSE), except for the programs marked "copied" or "adapted" in the tables: they come from [Esolang](https://esolangs.org/wiki/Esolang:Copyrights) and stay in the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
