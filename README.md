# hello-world

[![Verify](https://github.com/fosk/hello-world/actions/workflows/verify.yml/badge.svg)](https://github.com/fosk/hello-world/actions/workflows/verify.yml)

"Hello, world!" in 2,500 versions, each with the typical file extension of its language.

Files are named `hello-<language>.<extension>`, with the language in lowercase. They are in two folders, divided by initial because GitHub lists at most 1,000 files per folder:

- `languages/<initial>/`: 1,090, with the best-known languages, dialects, assemblers, markup languages and tools
- `esolang/<initial>/`: 1,410 from the [Language list](https://esolangs.org/wiki/Language_list) of Esolang

Some tools don't accept a hyphen in the file name or want a specific name: for example Nim, Gleam, Haxe, Coq, MATLAB, Clean, TLA+ and ActionScript. In those cases, rename the file before using it.

## Verification

`verify/` holds the interpreters written to check the programs, and a script that needs only Node.js:

```
node verify/verify.js
```

It runs 838 programs and compares their output. It only makes sure that the others contain the text.

At each push, [GitHub Actions](.github/workflows/verify.yml) runs this script and also runs 448 programs with their real compilers and interpreters on Linux, macOS and Windows. See [verify/README.md](verify/README.md) for the details.

## How to read the table

- **Type**: what the language is mainly for or, if it is esoteric, its family. Each language has only one type, even when it could have more: for esoteric languages it comes from the categories on Esolang, for the others it was chosen by hand. The types are Assembly and bytecode, BASIC, Brainfuck family, Build and configuration, Cell-based, Database, Functional, Games and interactive fiction, General-purpose, Golfing, Graphics, audio and diagrams, Hardware and GPU, High-level, Industrial and robotics, Joke, Lisp, Logic and proofs, Low-level, Markup and styling, Mathematics and statistics, Other esoteric, Output only, Parser generator, Pseudonatural, Queue-based, Shell, Stack-based, String rewriting, Template, Text processing and editors, Themed, Two-dimensional.
- **Verified**: `Yes` if the output was checked, with the real tool or, for almost all the esoteric languages, with an interpreter in `verify/`. The other programs were not run, only reread.
- **Turing complete**: for esoteric languages this follows the classification on Esolang, when there is one. Otherwise it depends on the instructions: `Yes` if the language has conditional loops or recursion and memory without a stated limit, `No` if either is missing. The cell is empty when it is unclear.
- **Esoteric**: `Yes` for languages created as a joke or an experiment. Almost all of those from Esolang are: the 21 marked `No` are described by their own page as non-esoteric, educational, historical or general-purpose.
- **Wikipedia it** and **Wikipedia en**: the page about the language in Italian and in English. If it has no page of its own, the link may lead to a section or an article that mentions it.
- **Esolang**: the page on [Esolang](https://esolangs.org), the esoteric programming languages wiki, whose content is released under CC0. Programs marked "copied" (379) are identical to those on the wiki. Those marked "adapted" (1,076) were changed because the original prints a variant such as "Hello World!", prints something more or contains a mistake. Those without a mark were written from scratch. The cell is empty if the language has no page or if the page with the same name is about another language.

Special cases: the Piet (10-pixel codels) and Brainloller (1-pixel codels) programs are PNG images. A FolderCode program is a tree of folders, described here in a text file.

## Languages

[Symbols](#letter-symbols) · [0-9](#letter-digits) · [A](#letter-a) · [B](#letter-b) · [C](#letter-c) · [D](#letter-d) · [E](#letter-e) · [F](#letter-f) · [G](#letter-g) · [H](#letter-h) · [I](#letter-i) · [J](#letter-j) · [K](#letter-k) · [L](#letter-l) · [M](#letter-m) · [N](#letter-n) · [O](#letter-o) · [P](#letter-p) · [Q](#letter-q) · [R](#letter-r) · [S](#letter-s) · [T](#letter-t) · [U](#letter-u) · [V](#letter-v) · [W](#letter-w) · [X](#letter-x) · [Y](#letter-y) · [Z](#letter-z) · [Other scripts](#letter-other)

| Language | Type | File | Verified | Turing complete | Esoteric | Wikipedia it | Wikipedia en | Esolang |
|---|---|---|---|---|---|---|---|---|
| <a name="letter-symbols"></a>--C-=C-C-- | Other esoteric | [hello-minusminus-c-c-cminusminus.mccc](esolang/m/hello-minusminus-c-c-cminusminus.mccc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/--C-%3DC-C--) · adapted |
| --yay | Stack-based | [hello-minusminus-yay.minusminusyay](esolang/m/hello-minusminus-yay.minusminusyay) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/--yay) · adapted |
| -C++ | High-level | [hello-minus-cpp.mcpp](esolang/m/hello-minus-cpp.mcpp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/-C%2B%2B) · adapted |
| -Output | Stack-based | [hello-minus-output.poutput](esolang/m/hello-minus-output.poutput) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/-Output) · adapted |
| , | Joke | [hello-comma.comma](esolang/c/hello-comma.comma) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/,) · adapted |
| ,,, | Golfing | [hello-commata.commata](esolang/c/hello-commata.commata) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/,,,) · adapted |
| ;) | Stack-based | [hello-wink.wink](esolang/w/hello-wink.wink) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%3B%29) · copied |
| &#58;) | Cell-based | [hello-smile.smile](esolang/s/hello-smile.smile) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%EF%B8%8F:%29) · adapted |
| &#58;&#93; (Robotic smiley face) | Themed | [hello-robotic-smiley-face.rsf](esolang/r/hello-robotic-smiley-face.rsf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Robotic_smiley_face) · adapted |
| &#58;g+&#42;^n | Joke | [hello-lusaste.lusaste](esolang/l/hello-lusaste.lusaste) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/G%2B%2A%5En) · adapted |
| ! | Other esoteric | [hello-not.not](esolang/n/hello-not.not) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%21) · adapted |
| !!!Batch | Other esoteric | [hello-triple-bang-batch.tbb](esolang/t/hello-triple-bang-batch.tbb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%21%21%21Batch) · adapted |
| !!brainfeed | Cell-based | [hello-double-bang-brainfeed.txt](esolang/d/hello-double-bang-brainfeed.txt) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%21%21brainfeed) · adapted |
| !!Fuck | Brainfuck family | [hello-double-bang-fuck.doublebangfuck](esolang/d/hello-double-bang-fuck.doublebangfuck) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Brainfuck) | [Esolang](https://esolangs.org/wiki/%21%21Fuck) · adapted |
| !&#64;#&#36;%^&#38;&#42;()&#95;+ | Stack-based | [hello-bang-at-sharp-dollar.basd](esolang/b/hello-bang-at-sharp-dollar.basd) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%21%40%24%25%5E%26%2A%28%29%2B) · adapted |
| !/&#42; | Low-level | [hello-bang-slash-star.islst](esolang/b/hello-bang-slash-star.islst) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%21/%2A) · adapted |
| !aoQ&#62;&#58; | Golfing | [hello-aoq.aoq](esolang/a/hello-aoq.aoq) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%21aoQ%29:) |
| !itoe | Other esoteric | [hello-bang-itoe.bangitoe](esolang/b/hello-bang-itoe.bangitoe) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%21itoe) · copied |
| !Romanian | Pseudonatural | [hello-bang-romanian.bangromanian](esolang/b/hello-bang-romanian.bangromanian) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%21Romanian) · copied |
| ?! | Brainfuck family | [hello-question-bang.questionbang](esolang/q/hello-question-bang.questionbang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%3F%21) · adapted |
| ??? | Brainfuck family | [hello-three-question-marks.tqm](esolang/t/hello-three-question-marks.tqm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%3F%3F%3F) · adapted |
| ?Q? | String rewriting | [hello-qustjeon.qustjeon](esolang/q/hello-qustjeon.qustjeon) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%3FQ%3F) · adapted |
| .NET CIL | Assembly and bytecode | [hello-cil.il](languages/c/hello-cil.il) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Common_Intermediate_Language) | [en](https://en.wikipedia.org/wiki/Common_Intermediate_Language) | |
| ( ͡° ͜ʖ ͡°)fuck | Brainfuck family | [hello-lennyfuck.lennyfuck](esolang/l/hello-lennyfuck.lennyfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%28_%CD%A1%C2%B0_%CD%9C%CA%96_%CD%A1%C2%B0%29fuck) · adapted |
| (?!) | Output only | [hello-paren-question-bang.pqb](esolang/p/hello-paren-question-bang.pqb) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%28%3F%21%29) · adapted |
| (...) IS 2D!! | Two-dimensional | [hello-bi2d.bi2d](esolang/b/hello-bi2d.bi2d) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%28...%29_IS_2D%21%21) · adapted |
| ()&#58;;+-#?! (Symbols) | Other esoteric | [hello-symbols.symbols](esolang/s/hello-symbols.symbols) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Symbols) · copied |
| &#91; &#93; | Output only | [hello-praces.praces](esolang/p/hello-praces.praces) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%28_%29) · adapted |
| {}&#91;&#93;()1,0 | Other esoteric | [hello-brackets-1-0.brackets10](esolang/b/hello-brackets-1-0.brackets10) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%28%291,0) · adapted |
| &#64;everyone | Themed | [hello-at-everyone.ateveryone](esolang/a/hello-at-everyone.ateveryone) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/%40everyone) · adapted |
| &#42;&#62;&#60;&#62; (Starfish) | Two-dimensional | [hello-starfish.starfish](esolang/s/hello-starfish.starfish) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Starfish) · copied |
| &#42;lang | Output only | [hello-pointerlang.pointerlang](esolang/p/hello-pointerlang.pointerlang) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%2Alang) · copied |
| /// | String rewriting | [hello-slashes.slashes](languages/s/hello-slashes.slashes) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki////) · copied |
| &#92;&#92;&#92; | String rewriting | [hello-backslashes.bs](esolang/b/hello-backslashes.bs) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%5C%5C%5C) · adapted |
| &#92;ELLOWOS | Other esoteric | [hello-ellowos.ellowos](esolang/e/hello-ellowos.ellowos) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%5CELLOWOS) · adapted |
| #b (Sharp flat) | Brainfuck family | [hello-sharp-flat.sharpflat](esolang/s/hello-sharp-flat.sharpflat) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sharp_flat) · adapted |
| #hell (HashHell) | Other esoteric | [hello-hashhell.hashhell](esolang/h/hello-hashhell.hashhell) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HashHell) · adapted |
| &#96; | Output only | [hello-backtick.backtick](esolang/b/hello-backtick.backtick) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%60) · copied |
| ^^&#95;16h&#95;35014ng&#95;15&#95;th15 | Pseudonatural | [hello-16h-35014ng-15-th15.16h](esolang/0-9/hello-16h-35014ng-15-th15.16h) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%5E%5E_16h_35014ng_15_th15) · adapted |
| ^English | Pseudonatural | [hello-caret-english.english](esolang/c/hello-caret-english.english) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%5EEnglish) · copied |
| ^中文 | High-level | [hello-caret-zhongwen.caretzhongwen](esolang/c/hello-caret-zhongwen.caretzhongwen) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%5E%E4%B8%AD%E6%96%87) · copied |
| ++brainfuck++ | Brainfuck family | [hello-plusplus-brainfuck-plusplus.ppbfpp](esolang/p/hello-plusplus-brainfuck-plusplus.ppbfpp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%2B%2Bbrainfuck%2B%2B) · adapted |
| ++C | Other esoteric | [hello-plusplus-c.ppc](esolang/p/hello-plusplus-c.ppc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%2B%2BC) · adapted |
| ++Ↄ | Other esoteric | [hello-plusplus-reversed-c.pprc](esolang/p/hello-plusplus-reversed-c.pprc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%2B%2B%E2%86%83) · adapted |
| +Output | Stack-based | [hello-plus-output.poutput](esolang/p/hello-plus-output.poutput) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%2BOutput) · copied |
| ± | Joke | [hello-plus-minus.plusminus](esolang/p/hello-plus-minus.plusminus) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%C2%B1) · adapted |
| &#60;stack&#62; (LstackG) | Brainfuck family | [hello-lstackg.lsg](esolang/l/hello-lstackg.lsg) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/LstackG) · adapted |
| &#62;&#60;&#62; (Fish) | Two-dimensional | [hello-fish-esolang.fish](languages/f/hello-fish-esolang.fish) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fish) · copied |
| &#62;&#60;x&#62; (Dead fish) | Two-dimensional | [hello-dead-fish.deadfish](esolang/d/hello-dead-fish.deadfish) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Dead_fish) · copied |
| &#126;-&#126;! | Other esoteric | [hello-no-comment.ncmnt](esolang/n/hello-no-comment.ncmnt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%7E-%7E%21) · adapted |
| &#126;English | Pseudonatural | [hello-tilde-english.tildeenglish](esolang/t/hello-tilde-english.tildeenglish) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%7EEnglish) · adapted |
| √Befunge | Stack-based | [hello-sqrt-befunge.sqrtbefunge](esolang/s/hello-sqrt-befunge.sqrtbefunge) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%88%9ABefunge) · adapted |
| ⊗ | Themed | [hello-signs.signs](esolang/s/hello-signs.signs) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%8A%97) · copied |
| ▀▄█▌▐░▒▓ | Brainfuck family | [hello-shade.shade](esolang/s/hello-shade.shade) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%96%80%E2%96%84%E2%96%88%E2%96%8C%E2%96%90%E2%96%91%E2%96%92%E2%96%93) · adapted |
| ◀◀SYNTHESIZE▶▶ | High-level | [hello-synthesize.synthesize](esolang/s/hello-synthesize.synthesize) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%97%80%E2%97%80SYNTHESIZE%E2%96%B6%E2%96%B6) · adapted |
| ⫸fuck | Brainfuck family | [hello-triple-chevron-fuck.tcf](esolang/t/hello-triple-chevron-fuck.tcf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%AB%B8fuck) · adapted |
| 👀 | Other esoteric | [hello-eyes.eyes](esolang/e/hello-eyes.eyes) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%F0%9F%91%80) · adapted |
| &#36; | Output only | [hello-dollar.dollar](esolang/d/hello-dollar.dollar) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%24) · adapted |
| <span>&#36;</span>&#95;<span>&#36;</span> | Low-level | [hello-sus.sus](esolang/s/hello-sus.sus) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%24_%24) · adapted |
| &#36;+-? | Cell-based | [hello-dollar-plus-minus-question.dpmq](esolang/d/hello-dollar-plus-minus-question.dpmq) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%24%2B-%3F) · adapted |
| 11l | General-purpose | [hello-11l.11l](languages/0-9/hello-11l.11l) | No | Yes | No | | | |
| 4DOS / Take Command | Shell | [hello-4dos.btm](languages/0-9/hello-4dos.btm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/4DOS) | |
| 8th | General-purpose | [hello-8th.8th](languages/0-9/hello-8th.8th) | No | Yes | No | | | |
| <a name="letter-digits"></a>0(nop^) | Other esoteric | [hello-0-nop.0nop](esolang/0-9/hello-0-nop.0nop) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/0%28nop%5E%29) · adapted |
| 0bIN | Other esoteric | [hello-0bin.bin](esolang/0-9/hello-0bin.bin) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/0bIN) · adapted |
| 1 | Stack-based | [hello-1.1](esolang/0-9/hello-1.1) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/1) · adapted |
| 01&#95; | Other esoteric | [hello-01.01](esolang/0-9/hello-01.01) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/01) · adapted |
| 1+ | Stack-based | [hello-1plus.1p](esolang/0-9/hello-1plus.1p) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/1%2B) · adapted |
| 1=0 | Other esoteric | [hello-1-equals-0.1equals0](esolang/0-9/hello-1-equals-0.1equals0) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/1%3D0) · adapted |
| 1&#62;&#60;&#62; (1Fish) | Stack-based | [hello-1fish.1fish](esolang/0-9/hello-1fish.1fish) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/1Fish) · copied |
| 1line | Joke | [hello-1line.1line](esolang/0-9/hello-1line.1line) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/1line) · adapted |
| 2dFish | Two-dimensional | [hello-2dfish.2dfish](esolang/0-9/hello-2dfish.2dfish) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/2dFish) · adapted |
| 2DFuck | Brainfuck family | [hello-2dfuck.2dfuck](esolang/0-9/hello-2dfuck.2dfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/2DFuck) · adapted |
| 2ds | Other esoteric | [hello-2ds.2ds](esolang/0-9/hello-2ds.2ds) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/2ds) · adapted |
| 2KWLang | Other esoteric | [hello-2kwlang.2kwlang](esolang/0-9/hello-2kwlang.2kwlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/2KWLang) · copied |
| 3 (AndrewBayly) | Other esoteric | [hello-3.3](esolang/0-9/hello-3.3) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/3_%28AndrewBayly%29) · adapted |
| 3.725254969642999e-321 | Other esoteric | [hello-3-725254969642999e-321.373](esolang/0-9/hello-3-725254969642999e-321.373) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/3.725254969642999e-321) · copied |
| 3D | Two-dimensional | [hello-3d.3d](esolang/0-9/hello-3d.3d) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/3D) · adapted |
| 3x | Stack-based | [hello-3x.3x](esolang/0-9/hello-3x.3x) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/3x) · copied |
| 4 | Themed | [hello-4.4](esolang/0-9/hello-4.4) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/4) · adapted |
| 4DChess | Brainfuck family | [hello-4dchess.4dchess](esolang/0-9/hello-4dchess.4dchess) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/4DChess) · adapted |
| 4ME | Queue-based | [hello-4me.4me](esolang/0-9/hello-4me.4me) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/4ME) · copied |
| 4RL | Brainfuck family | [hello-4rl.4rl](esolang/0-9/hello-4rl.4rl) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/4RL) · adapted |
| 5++ | Cell-based | [hello-5plusplus.5pp](esolang/0-9/hello-5plusplus.5pp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/5%2B%2B) · adapted |
| 05AB1E | Golfing | [hello-05ab1e.05ab1e](languages/0-9/hello-05ab1e.05ab1e) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/05AB1E) · adapted |
| 5MAT | String rewriting | [hello-5mat.5mat](esolang/0-9/hello-5mat.5mat) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/5MAT) · adapted |
| 6A | Joke | [hello-6a.6a](esolang/0-9/hello-6a.6a) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/6A) · adapted |
| 6ix | Other esoteric | [hello-6ix.6ix](esolang/0-9/hello-6ix.6ix) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/6ix) · adapted |
| 7-8 | Brainfuck family | [hello-7-8.78](esolang/0-9/hello-7-8.78) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/7-8) · adapted |
| 7Basic | Other esoteric | [hello-7basic.7basic](esolang/0-9/hello-7basic.7basic) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/7Basic) · adapted |
| 8 | Other esoteric | [hello-8.8](esolang/0-9/hello-8.8) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/8) · adapted |
| 10 1 | Brainfuck family | [hello-10-1.101](esolang/0-9/hello-10-1.101) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/10_1) · adapted |
| 10 digits, 100 digytes | Other esoteric | [hello-10-digits-100-digytes.1d1d](esolang/0-9/hello-10-digits-100-digytes.1d1d) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/10_digits,_100_digytes) · copied |
| 11CORTLANG | Stack-based | [hello-11cortlang.11cortlang](esolang/0-9/hello-11cortlang.11cortlang) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/11CORTLANG) · adapted |
| 14 | Stack-based | [hello-14.14](esolang/0-9/hello-14.14) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/14) · copied |
| 16 bits, 256 bytes | Low-level | [hello-16-bits-256-bytes.pasm](esolang/0-9/hello-16-bits-256-bytes.pasm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/16_bits,_256_bytes) · adapted |
| 22 (None1) | Stack-based | [hello-22.22](esolang/0-9/hello-22.22) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/22_%28None1%29) · copied |
| 23 | Output only | [hello-23.23](esolang/0-9/hello-23.23) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/23) · adapted |
| 29 | Other esoteric | [hello-29.29](esolang/0-9/hello-29.29) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/29) · adapted |
| 33 | Other esoteric | [hello-33.33](esolang/0-9/hello-33.33) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/33) · adapted |
| 81 | Cell-based | [hello-81.81](esolang/0-9/hello-81.81) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/81) · adapted |
| 96 | Other esoteric | [hello-96.96](esolang/0-9/hello-96.96) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/96) · copied |
| 100BF | Brainfuck family | [hello-100bf.100](esolang/0-9/hello-100bf.100) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Brainfuck) | [Esolang](https://esolangs.org/wiki/100BF) · adapted |
| 123 | Brainfuck family | [hello-123.123](esolang/0-9/hello-123.123) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/123) · adapted |
| 200 | Brainfuck family | [hello-200.200](esolang/0-9/hello-200.200) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/200) · adapted |
| 256 | Golfing | [hello-256.256](esolang/0-9/hello-256.256) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/256) · copied |
| 512 | Other esoteric | [hello-512.512s](esolang/0-9/hello-512.512s) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/512) · adapted |
| 0815 | Queue-based | [hello-0815.0815](esolang/0-9/hello-0815.0815) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/0815) |
| 2020 | Other esoteric | [hello-2020.2020](esolang/0-9/hello-2020.2020) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/2020) · copied |
| 6969 Assembler | Low-level | [hello-6969-assembler.6969assembler](esolang/0-9/hello-6969-assembler.6969assembler) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/6969_Assembler) · adapted |
| 12345678 | Brainfuck family | [hello-12345678.12345678](esolang/0-9/hello-12345678.12345678) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/12345678) · adapted |
| 6673846771 | Cell-based | [hello-6673846771.6673846771](esolang/0-9/hello-6673846771.6673846771) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/6673846771) · adapted |
| <a name="letter-a"></a>A IS B | Other esoteric | [hello-a-is-b.aisb](esolang/a/hello-a-is-b.aisb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/A_IS_B) · copied |
| A Language Programmed While Listening to Godspeed You! Black Emperor | Stack-based | [hello-godspeed-you-black-emperor.gybe](esolang/g/hello-godspeed-you-black-emperor.gybe) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/A_Language_Programmed_While_Listening_to_Godspeed_You%21_Black_Emperor) · copied |
| a returns a | Functional | [hello-a-returns-a.areturnsa](esolang/a/hello-a-returns-a.areturnsa) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/A_returns_a) · adapted |
| A Slow Language | Two-dimensional | [hello-a-slow-language.aslowlanguage](esolang/a/hello-a-slow-language.aslowlanguage) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/A_Slow_Language) · adapted |
| A Triple Sharp | Other esoteric | [hello-a-triple-sharp.atriplesharp](esolang/a/hello-a-triple-sharp.atriplesharp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/A_Triple_Sharp) · copied |
| A-DU | Themed | [hello-a-du.adu](esolang/a/hello-a-du.adu) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/A-DU) · adapted |
| a-gram | Other esoteric | [hello-a-gram.agram](esolang/a/hello-a-gram.agram) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/A-gram) · copied |
| A&#58;; | Other esoteric | [hello-a-colon-semicolon.acs](esolang/a/hello-a-colon-semicolon.acs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/A:%3B) · adapted |
| A?! | Themed | [hello-a-question-bang.aquestionbang](esolang/a/hello-a-question-bang.aquestionbang) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/A%3F%21) · adapted |
| A.T.A.L. | Joke | [hello-a-t-a-l.atal](esolang/a/hello-a-t-a-l.atal) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/A.T.A.L.) · adapted |
| A+ | Mathematics and statistics | [hello-a-plus.apl](languages/a/hello-a-plus.apl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/A%2B_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/A%2B_%28programming_language%29) | |
| A0A0 | Queue-based | [hello-a0a0.a0a0](esolang/a/hello-a0a0.a0a0) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/A0A0) · copied |
| Aardvark | Output only | [hello-aardvark.aardvark](esolang/a/hello-aardvark.aardvark) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aardvark) · adapted |
| ABAP | General-purpose | [hello-abap.abap](languages/a/hello-abap.abap) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ABAP) | [en](https://en.wikipedia.org/wiki/ABAP) | |
| ABC | General-purpose | [hello-abc.abc](languages/a/hello-abc.abc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ABC_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/ABC_%28programming_language%29) | |
| ABC (esolang) | Other esoteric | [hello-abc-esolang.abc](esolang/a/hello-abc-esolang.abc) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/ABC) · adapted |
| ABC notation | Graphics, audio and diagrams | [hello-abc-notation.abc](languages/a/hello-abc-notation.abc) | Yes | No | No | [it](https://it.wikipedia.org/wiki/ABC_%28notazione_musicale%29) | [en](https://en.wikipedia.org/wiki/ABC_notation) | |
| Abc!? | Other esoteric | [hello-abc-bang-question.abcbq](esolang/a/hello-abc-bang-question.abcbq) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Abc%21%3F) · copied |
| ABCDE | Other esoteric | [hello-abcde.abcde](esolang/a/hello-abcde.abcde) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ABCDE) · adapted |
| ABFC (Another BrainFuck Clone) | Brainfuck family | [hello-abfc.abfc](esolang/a/hello-abfc.abfc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ABFC_%28Another_BrainFuck_Clone%29) · adapted |
| ABPLWNL | Other esoteric | [hello-abplwnl.abplwnl](esolang/a/hello-abplwnl.abplwnl) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/ABPLWNL) · adapted |
| Acc!! | Low-level | [hello-acc-double-bang.accdoublebang](esolang/a/hello-acc-double-bang.accdoublebang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Acc%21%21) · adapted |
| ACCUMULATOR | Output only | [hello-accumulator.accumulator](esolang/a/hello-accumulator.accumulator) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/ACCUMULATOR) · copied |
| ACIDIC | Other esoteric | [hello-acidic.acidic](esolang/a/hello-acidic.acidic) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/ACIDIC) · copied |
| ACL | Cell-based | [hello-acl.adcl](esolang/a/hello-acl.adcl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ACL) · adapted |
| ACL2 | Logic and proofs | [hello-acl2.lisp](languages/a/hello-acl2.lisp) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/ACL2) | |
| ACS (ZDoom) | Games and interactive fiction | [hello-acs.acs](languages/a/hello-acs.acs) | No | Yes | No | | | |
| Action! | General-purpose | [hello-action.act](languages/a/hello-action.act) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Action!_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Action!_%28programming_language%29) | |
| ActionLang | Two-dimensional | [hello-actionlang.actionlang](esolang/a/hello-actionlang.actionlang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ActionLang) · adapted |
| ActionScript 3 | General-purpose | [hello-actionscript.as](languages/a/hello-actionscript.as) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ActionScript) | [en](https://en.wikipedia.org/wiki/ActionScript) | |
| Ada | General-purpose | [hello-ada.adb](languages/a/hello-ada.adb) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Ada_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Ada_%28programming_language%29) | |
| Addleq | Other esoteric | [hello-addleq.addleq](esolang/a/hello-addleq.addleq) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#Arithmetic-based_Turing-complete_machines) | [Esolang](https://esolangs.org/wiki/Addleq) · adapted |
| AddSubJump | Other esoteric | [hello-addsubjump.addsubjump](esolang/a/hello-addsubjump.addsubjump) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AddSubJump) · copied |
| Adina | General-purpose | [hello-adina.adina](languages/a/hello-adina.adina) | No | Yes | No | | | |
| Ændʒirae | Other esoteric | [hello-aendzirae.aendzirae](esolang/a/hello-aendzirae.aendzirae) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%C3%86nd%CA%92irae) · copied |
| Aeolbonn | Output only | [hello-aeolbonn.aeolbonn](esolang/a/hello-aeolbonn.aeolbonn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aeolbonn) · copied |
| Aeon | Brainfuck family | [hello-aeon.aeon](esolang/a/hello-aeon.aeon) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aeon) · adapted |
| Aetherc | High-level | [hello-aetherc.aetherc](esolang/a/hello-aetherc.aetherc) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Aetherc) · adapted |
| Afth64 | Stack-based | [hello-afth64.a64](esolang/a/hello-afth64.a64) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Afth64) · adapted |
| AFTL | Stack-based | [hello-aftl.aftl](esolang/a/hello-aftl.aftl) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/AFTL) · copied |
| Agda | Logic and proofs | [hello-agda.agda](languages/a/hello-agda.agda) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Agda_%28programming_language%29) | |
| Agena | General-purpose | [hello-agena.agn](languages/a/hello-agena.agn) | No | Yes | No | | | |
| Agony | Brainfuck family | [hello-agony.agony](esolang/a/hello-agony.agony) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Agony) · adapted |
| Ags | Other esoteric | [hello-ags.ags](esolang/a/hello-ags.ags) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ags) · adapted |
| AGS Script | Games and interactive fiction | [hello-ags-script.asc](languages/a/hello-ags-script.asc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Adventure_Game_Studio) | [en](https://en.wikipedia.org/wiki/Adventure_Game_Studio) | |
| AH'TALIQUAE ENGLISH | Themed | [hello-ahtaliquae-english.ae](esolang/a/hello-ahtaliquae-english.ae) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AH%27TALIQUAE_ENGLISH) · adapted |
| Aheui | Two-dimensional | [hello-aheui.aheui](esolang/a/hello-aheui.aheui) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/Linguaggi_di_programmazione_non_basati_sull%27inglese#Linguaggi_di_programmazione_basati_su_lingue_diverse_dall%27inglese) | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_non-English_languages) | [Esolang](https://esolangs.org/wiki/Aheui) · copied |
| AHQ9+- | Output only | [hello-ahq9plusminus.ahq9pm](esolang/a/hello-ahq9plusminus.ahq9pm) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/AHQ9%2B-) |
| Aime | General-purpose | [hello-aime.aime](languages/a/hello-aime.aime) | No | Yes | No | | | |
| Airline Food | Themed | [hello-airline-food.airlinefood](esolang/a/hello-airline-food.airlinefood) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Airline_Food) · copied |
| Aivr | Joke | [hello-aivr.aivr](esolang/a/hello-aivr.aivr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aivr) · adapted |
| AL (Business Central) | General-purpose | [hello-al.al](languages/a/hello-al.al) | No | Yes | No | | | |
| ALAGUF | Two-dimensional | [hello-alaguf.alaguf](esolang/a/hello-alaguf.alaguf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ALAGUF) · copied |
| Alef | General-purpose | [hello-alef.l](languages/a/hello-alef.l) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Alef_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Alef_%28programming_language%29) | |
| ALEFL | High-level | [hello-alefl.alefl](esolang/a/hello-alefl.alefl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ALEFL) · copied |
| Aleph-ZERO | Other esoteric | [hello-aleph-zero.alephzero](esolang/a/hello-aleph-zero.alephzero) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Aleph-ZERO) · copied |
| Alex | Stack-based | [hello-alex.alex](esolang/a/hello-alex.alex) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Alex) · adapted |
| Alex (lexer) | Parser generator | [hello-alex-lexer.x](languages/a/hello-alex-lexer.x) | Yes | Yes | No | | | |
| AlexScript | General-purpose | [hello-alexscript.alxs](languages/a/hello-alexscript.alxs) | No | Yes | No | | | |
| Algae | Mathematics and statistics | [hello-algae.A](languages/a/hello-algae.A) | No | Yes | No | | | |
| ALGOL 60 | General-purpose | [hello-algol-60.alg](languages/a/hello-algol-60.alg) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ALGOL_60) | |
| ALGOL 68 | General-purpose | [hello-algol-68.a68](languages/a/hello-algol-68.a68) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/ALGOL_68) | |
| ALGOL W | General-purpose | [hello-algol-w.alw](languages/a/hello-algol-w.alw) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ALGOL_W) | |
| ALGOL-M | General-purpose | [hello-algol-m.alg](languages/a/hello-algol-m.alg) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ALGOL) | [en](https://en.wikipedia.org/wiki/ALGOL) | |
| ALIMBIHNN | Pseudonatural | [hello-alimbihnn.alimbihnn](esolang/a/hello-alimbihnn.alimbihnn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ALIMBIHNN) · adapted |
| Alisa⚛ | Other esoteric | [hello-alisa.alisa](esolang/a/hello-alisa.alisa) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Alisa%E2%9A%9B) · adapted |
| ALLCAPS | Stack-based | [hello-allcaps.allcaps](esolang/a/hello-allcaps.allcaps) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ALLCAPS) · adapted |
| Alore | General-purpose | [hello-alore.alo](languages/a/hello-alore.alo) | No | Yes | No | | | |
| Alphab | Other esoteric | [hello-alphab.alphab](esolang/a/hello-alphab.alphab) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Alphab) · adapted |
| Alphaprint | Output only | [hello-alphaprint.alphaprint](esolang/a/hello-alphaprint.alphaprint) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Alphaprint) · adapted |
| Alphuck | Brainfuck family | [hello-alphuck.alphuck](languages/a/hello-alphuck.alphuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Alphuck) · adapted |
| ALPL | Functional | [hello-alpl.alpl](esolang/a/hello-alpl.alpl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ALPL) · adapted |
| Amazing Hopper | General-purpose | [hello-amazing-hopper.hopper](languages/a/hello-amazing-hopper.hopper) | No | Yes | No | | | |
| AmbientTalk | General-purpose | [hello-ambienttalk.at](languages/a/hello-ambienttalk.at) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/AmbientTalk) | |
| Amethyst | High-level | [hello-amethyst.ame](esolang/a/hello-amethyst.ame) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Amethyst) · copied |
| Amiga BASIC | BASIC | [hello-amiga-basic.bas](languages/a/hello-amiga-basic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Amiga_Basic) | |
| Amiga E | General-purpose | [hello-amiga-e.e](languages/a/hello-amiga-e.e) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Amiga_E) | |
| AmigaDOS | Shell | [hello-amigados.script](languages/a/hello-amigados.script) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AmigaDOS) | [en](https://en.wikipedia.org/wiki/AmigaDOS) | |
| Amit | Joke | [hello-amit.amit](esolang/a/hello-amit.amit) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Amit) · adapted |
| AmogusScript | Themed | [hello-amogusscript.amogusscript](esolang/a/hello-amogusscript.amogusscript) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AmogusScript) · adapted |
| Among Us | Stack-based | [hello-among-us.amongus](esolang/a/hello-among-us.amongus) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Among_Us) · adapted |
| AMOS BASIC | BASIC | [hello-amos.asc](languages/a/hello-amos.asc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AMOS_BASIC) | [en](https://en.wikipedia.org/wiki/AMOS_%28programming_language%29) | |
| Ampell | Stack-based | [hello-ampell.ampell](esolang/a/hello-ampell.ampell) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ampell) · copied |
| AMPL | Logic and proofs | [hello-ampl.mod](languages/a/hello-ampl.mod) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AMPL) | [en](https://en.wikipedia.org/wiki/AMPL) | |
| AMPscript | Template | [hello-ampscript.amp](languages/a/hello-ampscript.amp) | No | Yes | No | | | |
| an esolang made by yoshifan66 that probably no one will ever use or mention | Other esoteric | [hello-yoshifan66.yfeso](esolang/y/hello-yoshifan66.yfeso) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/An_esolang_made_by_yoshifan66_that_probably_no_one_will_ever_use_or_mention) · copied |
| An unusable esolang made with an one-line interpreter and a long name | Output only | [hello-an-unusable-esolang.aue](esolang/a/hello-an-unusable-esolang.aue) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/An_unusable_esolang_made_with_an_one-line_interpreter_and_a_long_name) · copied |
| Analytical Engine Programming Cards | Low-level | [hello-analytical-engine.ae](esolang/a/hello-analytical-engine.ae) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Macchina_analitica) | [en](https://en.wikipedia.org/wiki/Analytical_engine) | [Esolang](https://esolangs.org/wiki/Analytical_Engine_Programming_Cards) · adapted |
| And | Other esoteric | [hello-and.and](esolang/a/hello-and.and) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/And) · adapted |
| Andrei Machine 9000 | Other esoteric | [hello-andrei-machine-9000.am9](esolang/a/hello-andrei-machine-9000.am9) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Andrei_Machine_9000) · copied |
| AngelScript | General-purpose | [hello-angelscript.as](languages/a/hello-angelscript.as) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AngelScript) | [en](https://en.wikipedia.org/wiki/AngelScript) | |
| Anko | General-purpose | [hello-anko.ank](languages/a/hello-anko.ank) | No | Yes | No | | | |
| Ans | High-level | [hello-ans.ans](esolang/a/hello-ans.ans) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ans) · adapted |
| Ansible | Build and configuration | [hello-ansible.yml](languages/a/hello-ansible.yml) | Yes | | No | [it](https://it.wikipedia.org/wiki/Ansible_%28software%29) | [en](https://en.wikipedia.org/wiki/Ansible_%28software%29) | |
| Answer Set Programming (clingo) | Logic and proofs | [hello-clingo.lp](languages/c/hello-clingo.lp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Answer_set_programming) | [en](https://en.wikipedia.org/wiki/Answer_set_programming) | |
| Ant | Build and configuration | [hello-ant.xml](languages/a/hello-ant.xml) | Yes | | No | [it](https://it.wikipedia.org/wiki/Apache_Ant) | [en](https://en.wikipedia.org/wiki/Apache_Ant) | |
| Ante | Themed | [hello-ante.ante](esolang/a/hello-ante.ante) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ante) · copied |
| AntLang | General-purpose | [hello-antlang.ant](languages/a/hello-antlang.ant) | No | Yes | No | | | |
| ANTLR | Parser generator | [hello-antlr.g4](languages/a/hello-antlr.g4) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/ANTLR) | [en](https://en.wikipedia.org/wiki/ANTLR) | |
| AnyGolf | Golfing | [hello-anygolf.anygolf](esolang/a/hello-anygolf.anygolf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AnyGolf) · adapted |
| AoA | Joke | [hello-aoa.aoa](esolang/a/hello-aoa.aoa) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/AoA) · adapted |
| AOS/VS CLI | Shell | [hello-aos-vs-cli.cli](languages/a/hello-aos-vs-cli.cli) | No | | No | | [en](https://en.wikipedia.org/wiki/Data_General_AOS) | |
| Apers Assembly | Low-level | [hello-apers-assembly.apersassembly](esolang/a/hello-apers-assembly.apersassembly) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Apers_Assembly) · adapted |
| Apex (Salesforce) | General-purpose | [hello-apex.apex](languages/a/hello-apex.apex) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Salesforce#Cloud_computing) | |
| APL | Mathematics and statistics | [hello-apl.apl](languages/a/hello-apl.apl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/APL) | [en](https://en.wikipedia.org/wiki/APL_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/APL) |
| AppleScript | Shell | [hello-applescript.applescript](languages/a/hello-applescript.applescript) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/AppleScript) | [en](https://en.wikipedia.org/wiki/AppleScript) | |
| Applesoft BASIC | BASIC | [hello-applesoft-basic.bas](languages/a/hello-applesoft-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Applesoft_BASIC) | [en](https://en.wikipedia.org/wiki/Applesoft_BASIC) | |
| Apricot | Lisp | [hello-apricot.apr](languages/a/hello-apricot.apr) | No | Yes | No | | | |
| Apsw | Output only | [hello-apsw.apsw](esolang/a/hello-apsw.apsw) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Apsw) · adapted |
| Aq Qoyunlu | Brainfuck family | [hello-aq-qoyunlu.aqqoyunlu](esolang/a/hello-aq-qoyunlu.aqqoyunlu) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aq_Qoyunlu) · copied |
| Aquas | Other esoteric | [hello-aquas.aquas](esolang/a/hello-aquas.aquas) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Aquas) · adapted |
| Arc | Lisp | [hello-arc.arc](languages/a/hello-arc.arc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Arc_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Arc_%28programming_language%29) | |
| Arduino | General-purpose | [hello-arduino.ino](languages/a/hello-arduino.ino) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Arduino_%28hardware%29) | [en](https://en.wikipedia.org/wiki/Arduino) | |
| Arendelle | Graphics, audio and diagrams | [hello-arendelle.arendelle](languages/a/hello-arendelle.arendelle) | No | Yes | No | | | |
| Arepo | Two-dimensional | [hello-arepo.arepo](esolang/a/hello-arepo.arepo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Arepo) · copied |
| Argh! | Two-dimensional | [hello-argh.argh](esolang/a/hello-argh.argh) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Argh%21) · adapted |
| Argile | General-purpose | [hello-argile.arg](languages/a/hello-argile.arg) | No | Yes | No | | | |
| Aria | General-purpose | [hello-aria.aria](languages/a/hello-aria.aria) | No | Yes | No | | | |
| ArkScript | General-purpose | [hello-arkscript.ark](languages/a/hello-arkscript.ark) | No | Yes | No | | | |
| ARMLite | Low-level | [hello-armlite.armlite](esolang/a/hello-armlite.armlite) | No | No | No | | | [Esolang](https://esolangs.org/wiki/ARMLite) · adapted |
| ArnoldC | Joke | [hello-arnoldc.arnoldc](languages/a/hello-arnoldc.arnoldc) | No | | Yes | | [en](https://en.wikipedia.org/wiki/LOLCODE#Related_projects) | [Esolang](https://esolangs.org/wiki/ArnoldC) · copied |
| Arraything | Stack-based | [hello-arraything.arraything](esolang/a/hello-arraything.arraything) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Arraything) · copied |
| Arturo | General-purpose | [hello-arturo.art](languages/a/hello-arturo.art) | Yes | Yes | No | | | |
| ASCII Code | Two-dimensional | [hello-ascii-code.asciicode](esolang/a/hello-ascii-code.asciicode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ASCII_Code) · copied |
| Ascii² | Other esoteric | [hello-ascii2.ascii2](esolang/a/hello-ascii2.ascii2) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Ascii%C2%B2) · adapted |
| AsciiDoc | Markup and styling | [hello-asciidoc.adoc](languages/a/hello-asciidoc.adoc) | Yes | No | No | [it](https://it.wikipedia.org/wiki/AsciiDoc) | [en](https://en.wikipedia.org/wiki/AsciiDoc) | |
| AsciiDots | Two-dimensional | [hello-asciidots.asciidots](esolang/a/hello-asciidots.asciidots) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AsciiDots) · adapted |
| AsciiFunc | High-level | [hello-asciifunc.ascf](esolang/a/hello-asciifunc.ascf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AsciiFunc) · adapted |
| asdf | Brainfuck family | [hello-asdf.asdf](esolang/a/hello-asdf.asdf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Asdf) · copied |
| asm2bf | Brainfuck family | [hello-asm2bf.asm](esolang/a/hello-asm2bf.asm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Asm2bf) · copied |
| AsmFuck | Brainfuck family | [hello-asmfuck.asmfuck](esolang/a/hello-asmfuck.asmfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AsmFuck) · adapted |
| ASP (classic) | Template | [hello-asp.asp](languages/a/hello-asp.asp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Active_Server_Pages) | [en](https://en.wikipedia.org/wiki/Active_Server_Pages) | |
| AspectJ | General-purpose | [hello-aspectj.aj](languages/a/hello-aspectj.aj) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/AspectJ) | [en](https://en.wikipedia.org/wiki/AspectJ) | |
| Assemble | Low-level | [hello-assemble.assemble](esolang/a/hello-assemble.assemble) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Assemble) · copied |
| AssemblerFuck | Brainfuck family | [hello-assemblerfuck.assemblerfuck](esolang/a/hello-assemblerfuck.assemblerfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AssemblerFuck) · adapted |
| Assembliera | Other esoteric | [hello-assembliera.assembliera](esolang/a/hello-assembliera.assembliera) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Assembliera) · copied |
| Assembly | Low-level | [hello-assembly.assembly](esolang/a/hello-assembly.assembly) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Assembly) · copied |
| Assembly 6502 (Apple II) | Assembly and bytecode | [hello-asm-6502-apple2.s](languages/a/hello-asm-6502-apple2.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/MOS_6502) | [en](https://en.wikipedia.org/wiki/MOS_Technology_6502) | |
| Assembly 6502 (C64) | Assembly and bytecode | [hello-asm-6502.a65](languages/a/hello-asm-6502.a65) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/MOS_6502) | [en](https://en.wikipedia.org/wiki/MOS_Technology_6502) | |
| Assembly 6502 (ca65, sim65) | Assembly and bytecode | [hello-ca65.s](languages/c/hello-ca65.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/MOS_6502) | [en](https://en.wikipedia.org/wiki/MOS_Technology_6502) | |
| Assembly 68000 (Amiga) | Assembly and bytecode | [hello-asm-68000-amiga.asm](languages/a/hello-asm-68000-amiga.asm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Motorola_68000) | [en](https://en.wikipedia.org/wiki/Motorola_68000) | |
| Assembly 68000 (Linux, GNU as) | Assembly and bytecode | [hello-gas-m68k.s](languages/g/hello-gas-m68k.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Motorola_68000) | [en](https://en.wikipedia.org/wiki/Motorola_68000) | |
| Assembly 8080 (CP/M) | Assembly and bytecode | [hello-asm-8080.asm](languages/a/hello-asm-8080.asm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Intel_8080) | [en](https://en.wikipedia.org/wiki/Intel_8080) | |
| Assembly 8086 (MASM, MS-DOS) | Assembly and bytecode | [hello-masm-dos.asm](languages/m/hello-masm-dos.asm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Microsoft_Macro_Assembler) | |
| Assembly 8086 (NASM, MS-DOS) | Assembly and bytecode | [hello-nasm-dos.asm](languages/n/hello-nasm-dos.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Assembly_x86) | [en](https://en.wikipedia.org/wiki/X86_assembly_language) | |
| Assembly 68000 (Atari ST) | Assembly and bytecode | [hello-m68k.68k](languages/m/hello-m68k.68k) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Motorola_68000) | [en](https://en.wikipedia.org/wiki/Motorola_68000) | |
| Assembly Alpha (Linux, GNU as) | Assembly and bytecode | [hello-gas-alpha.s](languages/g/hello-gas-alpha.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/DEC_Alpha) | [en](https://en.wikipedia.org/wiki/DEC_Alpha) | |
| Assembly ARM (RISC OS) | Assembly and bytecode | [hello-asm-arm-riscos.bbc](languages/a/hello-asm-arm-riscos.bbc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_ARM) | [en](https://en.wikipedia.org/wiki/ARM_architecture_family) | |
| Assembly ARM 32-bit | Assembly and bytecode | [hello-gas-arm.s](languages/g/hello-gas-arm.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_ARM) | [en](https://en.wikipedia.org/wiki/ARM_architecture_family) | |
| Assembly ARM Thumb-2 (Linux, GNU as) | Assembly and bytecode | [hello-gas-thumb2.s](languages/g/hello-gas-thumb2.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_ARM) | [en](https://en.wikipedia.org/wiki/ARM_architecture_family) | |
| Assembly ARM64 | Assembly and bytecode | [hello-gas-arm64.s](languages/g/hello-gas-arm64.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/AArch64) | [en](https://en.wikipedia.org/wiki/AArch64) | |
| Assembly AVR (ATmega328P) | Assembly and bytecode | [hello-gas-avr.s](languages/g/hello-gas-avr.s) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Atmel_AVR_instruction_set) | |
| Assembly LC-3 | Assembly and bytecode | [hello-lc3.asm](languages/l/hello-lc3.asm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Little_Computer_3) | |
| Assembly LoongArch (Linux, GNU as) | Assembly and bytecode | [hello-gas-loongarch64.s](languages/g/hello-gas-loongarch64.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Loongson) | [en](https://en.wikipedia.org/wiki/Loongson) | |
| Assembly MIPS (SPIM, MARS) | Assembly and bytecode | [hello-mips.asm](languages/m/hello-mips.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_MIPS) | [en](https://en.wikipedia.org/wiki/MIPS_architecture) | |
| Assembly MIPS (Ultrix) | Assembly and bytecode | [hello-mips-ultrix.s](languages/m/hello-mips-ultrix.s) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/DECstation) | |
| Assembly MIPS big-endian (Linux, GNU as) | Assembly and bytecode | [hello-gas-mips-be.s](languages/g/hello-gas-mips-be.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_MIPS) | [en](https://en.wikipedia.org/wiki/MIPS_architecture) | |
| Assembly MIPS64 (Linux, GNU as) | Assembly and bytecode | [hello-gas-mips64.s](languages/g/hello-gas-mips64.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_MIPS) | [en](https://en.wikipedia.org/wiki/MIPS_architecture) | |
| Assembly Nova (RDOS) | Assembly and bytecode | [hello-asm-nova.sr](languages/a/hello-asm-nova.sr) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Data_General_Nova) | |
| Assembly PA-RISC (Linux, GNU as) | Assembly and bytecode | [hello-gas-hppa.s](languages/g/hello-gas-hppa.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PA-RISC) | [en](https://en.wikipedia.org/wiki/PA-RISC) | |
| Assembly PDP-10 (MACRO-10, TOPS-20) | Assembly and bytecode | [hello-macro-10.mac](languages/m/hello-macro-10.mac) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/MACRO-10) | |
| Assembly PDP-11 (MACRO-11, RT-11) | Assembly and bytecode | [hello-pdp11.mac](languages/p/hello-pdp11.mac) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/MACRO-11) | |
| Assembly PDP-11 (Unix as) | Assembly and bytecode | [hello-pdp11-unix.s](languages/p/hello-pdp11-unix.s) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PDP-11_architecture) | |
| Assembly PDP-8 (PAL) | Assembly and bytecode | [hello-pdp8.pal](languages/p/hello-pdp8.pal) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PDP-8) | [en](https://en.wikipedia.org/wiki/PDP-8) | |
| Assembly PowerPC 32 (Linux, GNU as) | Assembly and bytecode | [hello-gas-ppc.s](languages/g/hello-gas-ppc.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PowerPC) | [en](https://en.wikipedia.org/wiki/PowerPC) | |
| Assembly PowerPC 64 | Assembly and bytecode | [hello-gas-ppc64le.s](languages/g/hello-gas-ppc64le.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PowerPC) | [en](https://en.wikipedia.org/wiki/PowerPC) | |
| Assembly PowerPC 64 big-endian (Linux, GNU as) | Assembly and bytecode | [hello-gas-ppc64.s](languages/g/hello-gas-ppc64.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PowerPC) | [en](https://en.wikipedia.org/wiki/PowerPC) | |
| Assembly RISC-V | Assembly and bytecode | [hello-gas-riscv64.s](languages/g/hello-gas-riscv64.s) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/RISC-V_assembly_language) | |
| Assembly RISC-V 32-bit (Linux, GNU as) | Assembly and bytecode | [hello-gas-riscv32.s](languages/g/hello-gas-riscv32.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/RISC-V) | [en](https://en.wikipedia.org/wiki/RISC-V) | |
| Assembly s390x | Assembly and bytecode | [hello-gas-s390x.s](languages/g/hello-gas-s390x.s) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Z/Architecture) | |
| Assembly SPARC V8 (Linux, GNU as) | Assembly and bytecode | [hello-gas-sparc32.s](languages/g/hello-gas-sparc32.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SPARC) | [en](https://en.wikipedia.org/wiki/SPARC) | |
| Assembly SPARC V9 | Assembly and bytecode | [hello-gas-sparc64.s](languages/g/hello-gas-sparc64.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SPARC) | [en](https://en.wikipedia.org/wiki/SPARC) | |
| Assembly SuperH (Linux, GNU as) | Assembly and bytecode | [hello-gas-sh4.s](languages/g/hello-gas-sh4.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SuperH) | [en](https://en.wikipedia.org/wiki/SuperH) | |
| Assembly VAX (Ultrix) | Assembly and bytecode | [hello-vax-ultrix.s](languages/v/hello-vax-ultrix.s) | No | Yes | No | [it](https://it.wikipedia.org/wiki/VAX) | [en](https://en.wikipedia.org/wiki/VAX) | |
| Assembly x86 32-bit (fasm) | Assembly and bytecode | [hello-fasm-i386.asm](languages/f/hello-fasm-i386.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/FASM) | [en](https://en.wikipedia.org/wiki/Flat_Assembler) | |
| Assembly x86 32-bit (GNU as) | Assembly and bytecode | [hello-gas-i386.s](languages/g/hello-gas-i386.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Assembly_x86) | [en](https://en.wikipedia.org/wiki/X86_assembly_language) | |
| Assembly x86 32-bit (NASM, Linux) | Assembly and bytecode | [hello-nasm-i386.asm](languages/n/hello-nasm-i386.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/NASM_%28informatica%29) | [en](https://en.wikipedia.org/wiki/Netwide_Assembler) | |
| Assembly x86-64 (fasm) | Assembly and bytecode | [hello-fasm-x86-64.asm](languages/f/hello-fasm-x86-64.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/FASM) | [en](https://en.wikipedia.org/wiki/Flat_Assembler) | |
| Assembly x86-64 (GNU as, Intel syntax) | Assembly and bytecode | [hello-gas-x86-64-intel.s](languages/g/hello-gas-x86-64-intel.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Assembly_x86) | [en](https://en.wikipedia.org/wiki/X86_assembly_language) | |
| Assembly x86-64 (GNU as) | Assembly and bytecode | [hello-gas-x86-64.s](languages/g/hello-gas-x86-64.s) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/GNU_Assembler) | |
| Assembly x86-64 (NASM, Linux) | Assembly and bytecode | [hello-nasm-x86-64.asm](languages/n/hello-nasm-x86-64.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/NASM_%28informatica%29) | [en](https://en.wikipedia.org/wiki/Netwide_Assembler) | |
| Assembly x86-64 (YASM) | Assembly and bytecode | [hello-yasm.asm](languages/y/hello-yasm.asm) | Yes | Yes | No | | | |
| Assembly Z80 (CP/M) | Assembly and bytecode | [hello-z80.z80](languages/z/hello-z80.z80) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Zilog_Z80) | [en](https://en.wikipedia.org/wiki/Zilog_Z80) | |
| Assembly Z80 (ZX Spectrum) | Assembly and bytecode | [hello-z80-spectrum.asm](languages/z/hello-z80-spectrum.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/ZX_Spectrum) | [en](https://en.wikipedia.org/wiki/ZX_Spectrum) | |
| AssemblyScript | General-purpose | [hello-assemblyscript.ts](languages/a/hello-assemblyscript.ts) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/AssemblyScript) | |
| ASTLang | Stack-based | [hello-astlang.astlang](esolang/a/hello-astlang.astlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ASTLang) · adapted |
| Astridec | Cell-based | [hello-astridec.adec](esolang/a/hello-astridec.adec) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Astridec) · adapted |
| Astro | General-purpose | [hello-astro.astro](languages/a/hello-astro.astro) | No | Yes | No | | | |
| Asymptote | Graphics, audio and diagrams | [hello-asymptote.asy](languages/a/hello-asymptote.asy) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Asymptote) | [en](https://en.wikipedia.org/wiki/Asymptote_%28vector_graphics_language%29) | |
| Atari BASIC | BASIC | [hello-atari-basic.lst](languages/a/hello-atari-basic.lst) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Atari_BASIC) | [en](https://en.wikipedia.org/wiki/Atari_BASIC) | |
| ATS | General-purpose | [hello-ats.dats](languages/a/hello-ats.dats) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/ATS_%28programming_language%29) | |
| AttoASM | Low-level | [hello-attoasm.attoasm](esolang/a/hello-attoasm.attoasm) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/AttoASM) · adapted |
| Aubergine | Low-level | [hello-aubergine.aub](esolang/a/hello-aubergine.aub) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aubergine) · adapted |
| AuFI | Output only | [hello-aufi.aufi](esolang/a/hello-aufi.aufi) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/AuFI) · adapted |
| Autoconf | Build and configuration | [hello-autoconf.ac](languages/a/hello-autoconf.ac) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Autoconf) | [en](https://en.wikipedia.org/wiki/Autoconf) | |
| AutoGen | Template | [hello-autogen.tpl](languages/a/hello-autogen.tpl) | Yes | Yes | No | | | |
| AutoHotkey v2 | Shell | [hello-autohotkey.ahk](languages/a/hello-autohotkey.ahk) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AutoHotkey) | [en](https://en.wikipedia.org/wiki/AutoHotkey) | |
| AutoIt | Shell | [hello-autoit.au3](languages/a/hello-autoit.au3) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AutoIt) | [en](https://en.wikipedia.org/wiki/AutoIt) | |
| AutoLISP | Lisp | [hello-autolisp.lsp](languages/a/hello-autolisp.lsp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AutoLISP) | [en](https://en.wikipedia.org/wiki/AutoLISP) | |
| Avail | General-purpose | [hello-avail.avail](languages/a/hello-avail.avail) | No | Yes | No | | | |
| AWK | Text processing and editors | [hello-awk.awk](languages/a/hello-awk.awk) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Awk) | [en](https://en.wikipedia.org/wiki/AWK) | |
| Axe Parser (TI-83 Plus) | General-purpose | [hello-axe.txt](languages/a/hello-axe.txt) | No | Yes | No | | | |
| azureHeartC | Other esoteric | [hello-azureheartc.azhc](esolang/a/hello-azureheartc.azhc) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/AzureHeartC) · copied |
| <a name="letter-b"></a>B | General-purpose | [hello-b.b](languages/b/hello-b.b) | No | Yes | No | [it](https://it.wikipedia.org/wiki/B_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/B_%28programming_language%29) | |
| B)?A | Joke | [hello-b-paren-question-a.bqa](esolang/b/hello-b-paren-question-a.bqa) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/B%29%3FA) · adapted |
| B2C | Brainfuck family | [hello-b2c.b2c](esolang/b/hello-b2c.b2c) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/B2C) · adapted |
| B4X | BASIC | [hello-b4x.b4x](languages/b/hello-b4x.b4x) | No | Yes | No | | | |
| Baba is program | Other esoteric | [hello-baba-is-program.babaisprogram](esolang/b/hello-baba-is-program.babaisprogram) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Baba_is_program) · adapted |
| Babababble | Other esoteric | [hello-babababble.babababble](esolang/b/hello-babababble.babababble) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Babababble) · copied |
| Babalang | Themed | [hello-babalang.baba](esolang/b/hello-babalang.baba) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Babalang) · copied |
| Babel (Rosetta) | General-purpose | [hello-babel-lang.sp](languages/b/hello-babel-lang.sp) | No | Yes | No | | | |
| Back Alley | Themed | [hello-back-alley.backalley](esolang/b/hello-back-alley.backalley) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Back_Alley) · adapted |
| Background | Other esoteric | [hello-background.background](esolang/b/hello-background.background) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Background) · copied |
| Backhand | Stack-based | [hello-backhand.backhand](esolang/b/hello-backhand.backhand) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Backhand) · adapted |
| backpackr | Stack-based | [hello-backpackr.backpackr](esolang/b/hello-backpackr.backpackr) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Backpackr) · copied |
| backrooms | Cell-based | [hello-backrooms.brs](esolang/b/hello-backrooms.brs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Backrooms) · adapted |
| Backshar | Other esoteric | [hello-backshar.backshar](esolang/b/hello-backshar.backshar) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Backshar) · adapted |
| Backsharp | Other esoteric | [hello-backsharp.backsharp](esolang/b/hello-backsharp.backsharp) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Backsharp) · adapted |
| Backwords | Stack-based | [hello-backwords.backwords](esolang/b/hello-backwords.backwords) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Backwords) · copied |
| BaguaFuck | Brainfuck family | [hello-baguafuck.baguafuck](esolang/b/hello-baguafuck.baguafuck) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Brainfuck) | [Esolang](https://esolangs.org/wiki/BaguaFuck) · adapted |
| Baguette | Themed | [hello-baguette.baguette](esolang/b/hello-baguette.baguette) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Baguette) · adapted |
| Bait | General-purpose | [hello-bait.bt](languages/b/hello-bait.bt) | No | Yes | No | | | |
| Baller | Two-dimensional | [hello-baller.baller](esolang/b/hello-baller.baller) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Baller) · adapted |
| Ballerina | General-purpose | [hello-ballerina.bal](languages/b/hello-ballerina.bal) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Ballerina_%28programming_language%29) | |
| BAM128 | Cell-based | [hello-bam128.bam128](esolang/b/hello-bam128.bam128) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/BAM128) · adapted |
| Bantas | Stack-based | [hello-bantas.bantas](esolang/b/hello-bantas.bantas) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Bantas) · adapted |
| BaseX command script | Database | [hello-basex.bxs](languages/b/hello-basex.bxs) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/BaseX) | |
| Bash | Shell | [hello-bash.bash](languages/b/hello-bash.bash) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Bash) | [en](https://en.wikipedia.org/wiki/Bash_%28Unix_shell%29) | |
| Basic (esolang) | Pseudonatural | [hello-basic-esolang.basic](esolang/b/hello-basic-esolang.basic) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Basic) · copied |
| BASIC (QBasic, FreeBASIC) | BASIC | [hello-basic.bas](languages/b/hello-basic.bas) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/BASIC) | [en](https://en.wikipedia.org/wiki/BASIC) | [Esolang](https://esolangs.org/wiki/BASIC) |
| BASIC-256 | BASIC | [hello-basic256.kbs](languages/b/hello-basic256.kbs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Basic-256) | |
| BASIC-PLUS | BASIC | [hello-basic-plus.bas](languages/b/hello-basic-plus.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/BASIC-PLUS) | |
| Batch (DOS/Windows) | Shell | [hello-batch.bat](languages/b/hello-batch.bat) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/File_batch) | [en](https://en.wikipedia.org/wiki/Batch_file) | [Esolang](https://esolangs.org/wiki/Batch) · adapted |
| Battlestar | General-purpose | [hello-battlestar.bts](languages/b/hello-battlestar.bts) | No | Yes | No | | | |
| Bauberqueue | Queue-based | [hello-bauberqueue.bbq](esolang/b/hello-bauberqueue.bbq) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bauberqueue) · adapted |
| Bawkbawk | Themed | [hello-bawkbawk.bawkbawk](esolang/b/hello-bawkbawk.bawkbawk) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Bawkbawk) · adapted |
| BazzBasic | BASIC | [hello-bazzbasic.bas](languages/b/hello-bazzbasic.bas) | No | Yes | No | | | |
| BBC BASIC | BASIC | [hello-bbc-basic.bbc](languages/b/hello-bbc-basic.bbc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/BBC_BASIC) | [en](https://en.wikipedia.org/wiki/BBC_BASIC) | |
| bc (GNU) | Mathematics and statistics | [hello-bc.bc](languages/b/hello-bc.bc) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/BC_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Bc_%28programming_language%29) | |
| BCPL | General-purpose | [hello-bcpl.bcpl](languages/b/hello-bcpl.bcpl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/BCPL) | [en](https://en.wikipedia.org/wiki/BCPL) | |
| Beam | Two-dimensional | [hello-beam.beam](esolang/b/hello-beam.beam) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beam) · copied |
| BeanShell | General-purpose | [hello-beanshell.bsh](languages/b/hello-beanshell.bsh) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/BeanShell) | |
| Beatnik | Pseudonatural | [hello-beatnik.beatnik](languages/b/hello-beatnik.beatnik) | Yes | No | Yes | | [en](https://en.wikipedia.org/wiki/Beatnik_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Beatnik) · copied |
| Beditasm | Other esoteric | [hello-beditasm.beditasm](esolang/b/hello-beditasm.beditasm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beditasm) · adapted |
| Beef | General-purpose | [hello-beef.bf](languages/b/hello-beef.bf) | No | Yes | No | | | |
| Beefydie | Pseudonatural | [hello-beefydie.beefydie](esolang/b/hello-beefydie.beefydie) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beefydie) · adapted |
| BeeJazz | Joke | [hello-beejazz.beejazz](esolang/b/hello-beejazz.beejazz) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/BeeJazz) · adapted |
| BeeScript | Joke | [hello-beescript.beescript](esolang/b/hello-beescript.beescript) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BeeScript) · copied |
| beeswax | Two-dimensional | [hello-beeswax.beeswax](esolang/b/hello-beeswax.beeswax) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beeswax) · adapted |
| Beets | Other esoteric | [hello-beets.beets](esolang/b/hello-beets.beets) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beets) · adapted |
| Befreege | Stack-based | [hello-befreege.befreege](esolang/b/hello-befreege.befreege) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Befreege) · adapted |
| Befudge | Two-dimensional | [hello-befudge.bfg](esolang/b/hello-befudge.bfg) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Befudge) · adapted |
| Befunge-93 | Two-dimensional | [hello-befunge.befunge](languages/b/hello-befunge.befunge) | Yes | No | Yes | | [en](https://en.wikipedia.org/wiki/Befunge) | [Esolang](https://esolangs.org/wiki/Befunge) · adapted |
| Behaviour | Other esoteric | [hello-behaviour.bhv](esolang/b/hello-behaviour.bhv) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Behaviour) · adapted |
| Bell | Other esoteric | [hello-bell.bell](esolang/b/hello-bell.bell) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bell) · adapted |
| Beskew | Functional | [hello-beskew.beskew](esolang/b/hello-beskew.beskew) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beskew) · copied |
| BETA | General-purpose | [hello-beta.bet](languages/b/hello-beta.bet) | No | Yes | No | [it](https://it.wikipedia.org/wiki/BETA) | [en](https://en.wikipedia.org/wiki/BETA_%28programming_language%29) | |
| Betterave | Other esoteric | [hello-betterave.betterave](esolang/b/hello-betterave.betterave) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Betterave) · adapted |
| Between | Other esoteric | [hello-between.between](esolang/b/hello-between.between) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Between) · adapted |
| BF-RLE | Brainfuck family | [hello-bf-rle.bfrle](esolang/b/hello-bf-rle.bfrle) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BF-RLE) · adapted |
| BF++ | Other esoteric | [hello-bfplusplus.bfpp](esolang/b/hello-bfplusplus.bfpp) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/BF%2B%2B) · adapted |
| BFASM | Cell-based | [hello-bfasm.bfasm](esolang/b/hello-bfasm.bfasm) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/BFASM) · adapted |
| BibTeX style language | Markup and styling | [hello-bst.bst](languages/b/hello-bst.bst) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/BibTeX) | [en](https://en.wikipedia.org/wiki/BibTeX) | |
| Bicep | Build and configuration | [hello-bicep.bicep](languages/b/hello-bicep.bicep) | No | No | No | | | |
| Bidiroop | Other esoteric | [hello-bidiroop.bidiroop](esolang/b/hello-bidiroop.bidiroop) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bidiroop) · copied |
| Bigloo | Lisp | [hello-bigloo.bgl](languages/b/hello-bigloo.bgl) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Bigloo) | |
| BIITI | Stack-based | [hello-biiti.biiti](esolang/b/hello-biiti.biiti) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BIITI) · adapted |
| Bin-snake | High-level | [hello-bin-snake.binsnake](esolang/b/hello-bin-snake.binsnake) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bin-snake) · copied |
| Binary Brainfuck | Brainfuck family | [hello-binary-brainfuck.binarybrainfuck](esolang/b/hello-binary-brainfuck.binarybrainfuck) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Brainfuck) | [Esolang](https://esolangs.org/wiki/Binary_Brainfuck) · adapted |
| Binaryfuck | Brainfuck family | [hello-binaryfuck.binaryfuck](languages/b/hello-binaryfuck.binaryfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Binaryfuck) · adapted |
| BinaryLanguage | Other esoteric | [hello-binarylanguage.bl](esolang/b/hello-binarylanguage.bl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BinaryLanguage) · adapted |
| BinPython | High-level | [hello-binpython.binpython](esolang/b/hello-binpython.binpython) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BinPython) · adapted |
| BIO | Output only | [hello-bio.bio](esolang/b/hello-bio.bio) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BIO) · adapted |
| Bird | Two-dimensional | [hello-bird.bird](esolang/b/hello-bird.bird) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Bird) · adapted |
| Bison | Parser generator | [hello-bison.y](languages/b/hello-bison.y) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/GNU_Bison) | [en](https://en.wikipedia.org/wiki/GNU_Bison) | |
| BitBitJump | Low-level | [hello-bitbitjump.bitbitjump](esolang/b/hello-bitbitjump.bitbitjump) | No | No | Yes | [it](https://it.wikipedia.org/wiki/One_instruction_set_computer#BitBitJump) | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#BitBitJump) | [Esolang](https://esolangs.org/wiki/BitBitJump) · adapted |
| Bitbot | Cell-based | [hello-bitbot.bitbot](esolang/b/hello-bitbot.bitbot) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Bitbot) · copied |
| bitch | Low-level | [hello-bitch.bitch](esolang/b/hello-bitch.bitch) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bitch) · copied |
| Bitflipper | Low-level | [hello-bitflipper.bitflipper](esolang/b/hello-bitflipper.bitflipper) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Bitflipper) · adapted |
| Bitfuck | Brainfuck family | [hello-bitfuck.bitfuck](esolang/b/hello-bitfuck.bitfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bitfuck) · copied |
| BittyLang | Brainfuck family | [hello-bittylang.bittylang](esolang/b/hello-bittylang.bittylang) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/BittyLang) · adapted |
| Bitwise Trance | String rewriting | [hello-bitwise-trance.txt](esolang/b/hello-bitwise-trance.txt) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Bitwise_Trance) · adapted |
| BizOffers | Other esoteric | [hello-bizoffers.bizoffers](esolang/b/hello-bizoffers.bizoffers) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BizOffers) · adapted |
| Blablafuck | Brainfuck family | [hello-blablafuck.blablafuck](esolang/b/hello-blablafuck.blablafuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Blablafuck) · adapted |
| Blade | Template | [hello-blade.blade.php](languages/b/hello-blade.blade.php) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Laravel) | [en](https://en.wikipedia.org/wiki/Laravel) | |
| Blast | General-purpose | [hello-blast.blast](languages/b/hello-blast.blast) | No | Yes | No | | | |
| BLISS | General-purpose | [hello-bliss.b32](languages/b/hello-bliss.b32) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/BLISS) | |
| Blitz BASIC (Amiga) | BASIC | [hello-blitz-basic-2.bb2](languages/b/hello-blitz-basic-2.bb2) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Blitz_BASIC) | [en](https://en.wikipedia.org/wiki/Blitz_BASIC) | |
| blo | High-level | [hello-blo.blo](esolang/b/hello-blo.blo) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Blo) · adapted |
| Blub | Joke | [hello-blub.blub](languages/b/hello-blub.blub) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Blub) · adapted |
| Blue Hens | Output only | [hello-blue-hens.bluehens](esolang/b/hello-blue-hens.bluehens) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Blue_Hens) · adapted |
| Bluespec SystemVerilog | Hardware and GPU | [hello-bluespec.bsv](languages/b/hello-bluespec.bsv) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Bluespec) | |
| Blur | Other esoteric | [hello-blur.blur](esolang/b/hello-blur.blur) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Blur) · adapted |
| blz | General-purpose | [hello-blz.blz](languages/b/hello-blz.blz) | No | Yes | No | | | |
| BML | General-purpose | [hello-bml.bml](languages/b/hello-bml.bml) | No | Yes | No | | | |
| BogusForth | Stack-based | [hello-bogusforth.bogusforth](esolang/b/hello-bogusforth.bogusforth) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BogusForth) · copied |
| Boi | Other esoteric | [hello-boi.boi](esolang/b/hello-boi.boi) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Boi) · adapted |
| Boo | General-purpose | [hello-boo.boo](languages/b/hello-boo.boo) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Boo_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Boo_%28programming_language%29) | |
| Boolet | Stack-based | [hello-boolet.boolet](esolang/b/hello-boolet.boolet) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Boolet) · adapted |
| Boolfuck | Brainfuck family | [hello-boolfuck.boolfuck](languages/b/hello-boolfuck.boolfuck) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Esoteric_programming_language#Unique_data_representations) | [Esolang](https://esolangs.org/wiki/Boolfuck) · copied |
| BoolX | Queue-based | [hello-boolx.bx](esolang/b/hello-boolx.bx) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BoolX) · copied |
| Boomerlang | High-level | [hello-boomerlang.boomerlang](esolang/b/hello-boomerlang.boomerlang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Boomerlang) · copied |
| bootBASIC | BASIC | [hello-bootbasic.bas](languages/b/hello-bootbasic.bas) | No | Yes | No | | | |
| boxedLANG | High-level | [hello-boxedlang.bx](esolang/b/hello-boxedlang.bx) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/BoxedLANG) · adapted |
| Boxes | Stack-based | [hello-boxes.boxes](esolang/b/hello-boxes.boxes) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Boxes) · adapted |
| bpftrace | Text processing and editors | [hello-bpftrace.bt](languages/b/hello-bpftrace.bt) | Yes | | No | | | |
| BQN | Mathematics and statistics | [hello-bqn.bqn](languages/b/hello-bqn.bqn) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/BQN) |
| Brace | General-purpose | [hello-brace.b](languages/b/hello-brace.b) | No | Yes | No | | | |
| Bracmat | General-purpose | [hello-bracmat.bra](languages/b/hello-bracmat.bra) | No | Yes | No | | | |
| Brafunge | Two-dimensional | [hello-brafunge.brafunge](esolang/b/hello-brafunge.brafunge) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brafunge) · copied |
| Braimmental | Queue-based | [hello-braimmental.braimmental](esolang/b/hello-braimmental.braimmental) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Braimmental) · adapted |
| Brainchicken | Brainfuck family | [hello-brainchicken.brainchicken](esolang/b/hello-brainchicken.brainchicken) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainchicken) · adapted |
| BrainCurses | Brainfuck family | [hello-braincurses.braincurses](esolang/b/hello-braincurses.braincurses) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainCurses) · adapted |
| braindamage | Brainfuck family | [hello-braindamage.braindamage](esolang/b/hello-braindamage.braindamage) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Braindamage) · adapted |
| BrainDeque | Other esoteric | [hello-braindeque.braindeque](esolang/b/hello-braindeque.braindeque) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainDeque) |
| Brainf&#42;ck | Brainfuck family | [hello-brainf-ck.brainfck](esolang/b/hello-brainf-ck.brainfck) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Brainf_ck) · adapted |
| brainflop | Cell-based | [hello-brainflop.brainflop](esolang/b/hello-brainflop.brainflop) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainflop) · adapted |
| Brainfoctal | Brainfuck family | [hello-brainfoctal.brainfoctal](esolang/b/hello-brainfoctal.brainfoctal) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfoctal) · adapted |
| Brainfuck | Brainfuck family | [hello-brainfuck.bf](languages/b/hello-brainfuck.bf) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/Brainfuck) | [en](https://en.wikipedia.org/wiki/Brainfuck) | [Esolang](https://esolangs.org/wiki/Brainfuck) · adapted |
| brainfuck 4 humans | Brainfuck family | [hello-brainfuck-4-humans.brainfuck4humans](esolang/b/hello-brainfuck-4-humans.brainfuck4humans) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck_4_humans) · adapted |
| Brainfuck But With Buffer | Brainfuck family | [hello-brainfuck-but-with-buffer.bbwb](esolang/b/hello-brainfuck-but-with-buffer.bbwb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck_But_With_Buffer) · adapted |
| Brainfuck extended | Brainfuck family | [hello-brainfuck-extended.bx](esolang/b/hello-brainfuck-extended.bx) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck_extended) · adapted |
| Brainfuck-- | Brainfuck family | [hello-brainfuckminusminus.bfmm](esolang/b/hello-brainfuckminusminus.bfmm) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck--) · adapted |
| Brainfuck+ | Brainfuck family | [hello-brainfuckplus.bfp](esolang/b/hello-brainfuckplus.bfp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck%2B) · adapted |
| Brainfuck+3 | Brainfuck family | [hello-brainfuck-plus-3.bfp3](esolang/b/hello-brainfuck-plus-3.bfp3) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck%2B3) · adapted |
| Brainfuck+10 | Brainfuck family | [hello-brainfuck-plus-10.bfp10](esolang/b/hello-brainfuck-plus-10.bfp10) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck%2B10) · adapted |
| Brainfuck2 | Brainfuck family | [hello-brainfuck2.brainfuck2](esolang/b/hello-brainfuck2.brainfuck2) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck2) · adapted |
| Brainfunc | Brainfuck family | [hello-brainfunc.brainfunc](esolang/b/hello-brainfunc.brainfunc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfunc) · copied |
| BrainFunge2 | Other esoteric | [hello-brainfunge2.brainfunge2](esolang/b/hello-brainfunge2.brainfunge2) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainFunge2) · adapted |
| Braingolf | Golfing | [hello-braingolf.braingolf](esolang/b/hello-braingolf.braingolf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Braingolf) · adapted |
| BrainIf | Brainfuck family | [hello-brainif.brainif](esolang/b/hello-brainif.brainif) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainIf) · copied |
| Brainknot | Brainfuck family | [hello-brainknot.brainknot](esolang/b/hello-brainknot.brainknot) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainknot) · adapted |
| Brainlessfuck | Brainfuck family | [hello-brainlessfuck.brainlessfuck](esolang/b/hello-brainlessfuck.brainlessfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainlessfuck) · copied |
| Brainlisp | Other esoteric | [hello-brainlisp.txt](esolang/b/hello-brainlisp.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainlisp) · adapted |
| Brainloller | Brainfuck family | [hello-brainloller.png](languages/b/hello-brainloller.png) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainloller) · adapted |
| BrainSoup | Brainfuck family | [hello-brainsoup.bsou](esolang/b/hello-brainsoup.bsou) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainSoup) · adapted |
| BrainSplited | Brainfuck family | [hello-brainsplited.brainsplited](esolang/b/hello-brainsplited.brainsplited) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainSplited) · adapted |
| brainsymbol | Brainfuck family | [hello-brainsymbol.brainsymbol](esolang/b/hello-brainsymbol.brainsymbol) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainsymbol) · adapted |
| Brainterpart | Brainfuck family | [hello-brainterpart.brainterpart](esolang/b/hello-brainterpart.brainterpart) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainterpart) · adapted |
| Braintwo | Cell-based | [hello-braintwo.braintwo](esolang/b/hello-braintwo.braintwo) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Braintwo) · adapted |
| Branch | Other esoteric | [hello-branch.branch](esolang/b/hello-branch.branch) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Branch) · adapted |
| BRASCA | Stack-based | [hello-brasca.brasca](esolang/b/hello-brasca.brasca) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BRASCA) · copied |
| Brat | General-purpose | [hello-brat.brat](languages/b/hello-brat.brat) | No | Yes | No | | | |
| BRB | Other esoteric | [hello-brb.brb](esolang/b/hello-brb.brb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BRB) · adapted |
| Brian &#38; Chuck | Brainfuck family | [hello-brian-and-chuck.brianandchuck](esolang/b/hello-brian-and-chuck.brianandchuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brian_%26_Chuck) · adapted |
| Broccoli | Stack-based | [hello-broccoli.broccoli](esolang/b/hello-broccoli.broccoli) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Broccoli) · adapted |
| Broccosprout | Brainfuck family | [hello-broccosprout.broccosprout](esolang/b/hello-broccosprout.broccosprout) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Broccosprout) · adapted |
| Broken Gdy Brainfuck | Brainfuck family | [hello-broken-gdy-brainfuck.bgb](esolang/b/hello-broken-gdy-brainfuck.bgb) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Broken_Gdy_Brainfuck) · adapted |
| bruh()&#58;bruh() | Functional | [hello-bruh-bruh.bruhbruh](esolang/b/hello-bruh-bruh.bruhbruh) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bruh%28%29:bruh%28%29) · copied |
| Bruijn | General-purpose | [hello-bruijn.bruijn](languages/b/hello-bruijn.bruijn) | No | Yes | No | | | |
| BSD Make | Build and configuration | [hello-bsd-make.mk](languages/b/hello-bsd-make.mk) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Make) | [en](https://en.wikipedia.org/wiki/Make_%28software%29) | |
| BubbleLang | High-level | [hello-bubblelang.bubblelang](esolang/b/hello-bubblelang.bubblelang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BubbleLang) · copied |
| Bundle | Other esoteric | [hello-bundle.bundle](esolang/b/hello-bundle.bundle) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bundle) · copied |
| BunnyBell | Other esoteric | [hello-bunnybell.bbe](esolang/b/hello-bunnybell.bbe) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/BunnyBell) · adapted |
| Bur | Output only | [hello-bur.bur](esolang/b/hello-bur.bur) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Bur) · adapted |
| Bussin X | Pseudonatural | [hello-bussin-x.bs](esolang/b/hello-bussin-x.bs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bussin_X) · copied |
| Butterbrain | Other esoteric | [hello-butterbrain.butterbrain](esolang/b/hello-butterbrain.butterbrain) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Butterbrain) · copied |
| ByT | Stack-based | [hello-byt.byt](esolang/b/hello-byt.byt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ByT) · adapted |
| Byte-based Instruction Jumping | Cell-based | [hello-byte-based-instruction-jumping.bbij](esolang/b/hello-byte-based-instruction-jumping.bbij) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Byte-based_Instruction_Jumping) · adapted |
| Bytemap | Two-dimensional | [hello-bytemap.bytemap](esolang/b/hello-bytemap.bytemap) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Bytemap) · adapted |
| Bywater BASIC | BASIC | [hello-bwbasic.bas](languages/b/hello-bwbasic.bas) | Yes | Yes | No | | | |
| <a name="letter-c"></a>C | General-purpose | [hello-c.c](languages/c/hello-c.c) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/C_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/C) |
| C (K&#38;R) | General-purpose | [hello-c-knr.c](languages/c/hello-c-knr.c) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/C_%28programming_language%29) | |
| C (Plan 9) | General-purpose | [hello-c-plan9.c](languages/c/hello-c-plan9.c) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Plan_9) | [en](https://en.wikipedia.org/wiki/Plan_9_from_Bell_Labs) | |
| C flat -- | Other esoteric | [hello-c-flat-minusminus.cflatmm](esolang/c/hello-c-flat-minusminus.cflatmm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/C_flat_--) · adapted |
| C preprocessor | Template | [hello-c-preprocessor.h](languages/c/hello-c-preprocessor.h) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/C_preprocessor) | |
| C shell | Shell | [hello-csh.csh](languages/c/hello-csh.csh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C_shell) | [en](https://en.wikipedia.org/wiki/C_shell) | |
| C-Shop | Pseudonatural | [hello-c-shop.cshop](esolang/c/hello-c-shop.cshop) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/C-Shop) · adapted |
| C! | High-level | [hello-c-bang.cbang](esolang/c/hello-c-bang.cbang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/C%21) · adapted |
| C&#64;++ | Stack-based | [hello-c-at-plusplus.catpp](esolang/c/hello-c-at-plusplus.catpp) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/C%40%2B%2B) · copied |
| C/AL (Navision) | General-purpose | [hello-c-al.cal](languages/c/hello-c-al.cal) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/C/AL) | |
| C# | General-purpose | [hello-csharp.cs](languages/c/hello-csharp.cs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C_sharp) | [en](https://en.wikipedia.org/wiki/C_Sharp_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/C%E2%99%AF) |
| C+ | Joke | [hello-cplus.cpl](esolang/c/hello-cplus.cpl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/C%2B) · adapted |
| C++ | General-purpose | [hello-cpp.cpp](languages/c/hello-cpp.cpp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C%2B%2B) | [en](https://en.wikipedia.org/wiki/C%2B%2B) | [Esolang](https://esolangs.org/wiki/C%2B%2B) |
| C++/CLI | General-purpose | [hello-cpp-cli.cpp](languages/c/hello-cpp-cli.cpp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C%2B%2B/CLI) | [en](https://en.wikipedia.org/wiki/C%2B%2B/CLI) | |
| C+++ | Other esoteric | [hello-cplusplusplus.cppp](esolang/c/hello-cplusplusplus.cppp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/C%2B%2B%2B) · copied |
| C++++ | High-level | [hello-cplusplusplusplus.cpppp](esolang/c/hello-cplusplusplusplus.cpppp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/C%2B%2B%2B%2B) · copied |
| C2 | General-purpose | [hello-c2.c2](languages/c/hello-c2.c2) | No | Yes | No | | | |
| C3 | General-purpose | [hello-c3.c3](languages/c/hello-c3.c3) | Yes | Yes | No | | | |
| Caca | Joke | [hello-caca.caca](esolang/c/hello-caca.caca) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Caca) · adapted |
| Caeos | Other esoteric | [hello-caeos.caeos](esolang/c/hello-caeos.caeos) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Caeos) · adapted |
| Cairo | General-purpose | [hello-cairo.cairo](languages/c/hello-cairo.cairo) | No | Yes | No | | | |
| calc (apcalc) | Mathematics and statistics | [hello-calc.cal](languages/c/hello-calc.cal) | Yes | Yes | No | | | |
| Calculator | Stack-based | [hello-calculator.calculator](esolang/c/hello-calculator.calculator) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Calculator) · adapted |
| Calcutape | Stack-based | [hello-calcutape.calcutape](esolang/c/hello-calcutape.calcutape) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Calcutape) · adapted |
| Calibre (scripting) | General-purpose | [hello-calibre-lang.cal](languages/c/hello-calibre-lang.cal) | No | Yes | No | | | |
| Callable | Other esoteric | [hello-callable.callable](esolang/c/hello-callable.callable) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Callable) · copied |
| CalScript | Stack-based | [hello-calscript.calscript](esolang/c/hello-calscript.calscript) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/CalScript) · adapted |
| Can | Functional | [hello-can.can](esolang/c/hello-can.can) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Can) · adapted |
| Cantonese | Pseudonatural | [hello-cantonese.cantonese](esolang/c/hello-cantonese.cantonese) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cantonese) · adapted |
| Caps | Cell-based | [hello-caps.cps](esolang/c/hello-caps.cps) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Caps) · adapted |
| CAPscript | Other esoteric | [hello-capscript.capscript](esolang/c/hello-capscript.capscript) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/CAPscript) · adapted |
| Capuirequiem | Other esoteric | [hello-capuirequiem.capuirequiem](esolang/c/hello-capuirequiem.capuirequiem) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Capuirequiem) · adapted |
| CAR# | Cell-based | [hello-car-sharp.car#](esolang/c/hello-car-sharp.car%23) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CAR_sharp) · adapted |
| Carbon | General-purpose | [hello-carbon.carbon](languages/c/hello-carbon.carbon) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Carbon_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Carbon_%28programming_language%29) | |
| Cardinal | Two-dimensional | [hello-cardinal.cardinal](esolang/c/hello-cardinal.cardinal) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cardinal) · copied |
| Carp | Lisp | [hello-carp.carp](languages/c/hello-carp.carp) | No | Yes | No | | | |
| Casio BASIC | BASIC | [hello-casio-basic.cat](languages/c/hello-casio-basic.cat) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Casio_BASIC) | |
| Cat | General-purpose | [hello-cat.cat](languages/c/hello-cat.cat) | No | Yes | No | | | |
| Catch | Other esoteric | [hello-catch.catch](esolang/c/hello-catch.catch) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Catch) · adapted |
| CBASIC | BASIC | [hello-cbasic.bas](languages/c/hello-cbasic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/CBASIC) | |
| cbrain | Brainfuck family | [hello-cbrain.cb](esolang/c/hello-cbrain.cb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cbrain) |
| CDuce | General-purpose | [hello-cduce.cd](languages/c/hello-cduce.cd) | No | Yes | No | | | |
| Cells | Output only | [hello-cells.cells](esolang/c/hello-cells.cells) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Cells) · adapted |
| Celltail | Other esoteric | [hello-celltail.celltail](esolang/c/hello-celltail.celltail) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Celltail) · adapted |
| Celum | Other esoteric | [hello-celum.celum](esolang/c/hello-celum.celum) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Celum) · copied |
| Ceylon | General-purpose | [hello-ceylon.ceylon](languages/c/hello-ceylon.ceylon) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Ceylon_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Ceylon_%28programming_language%29) | |
| CFEngine | Build and configuration | [hello-cfengine.cf](languages/c/hello-cfengine.cf) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/CFEngine) | |
| CG | Two-dimensional | [hello-cg.cg](esolang/c/hello-cg.cg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/CG) · adapted |
| Chair | Themed | [hello-chair.chair](esolang/c/hello-chair.chair) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Chair) · adapted |
| ChaiScript | General-purpose | [hello-chaiscript.chai](languages/c/hello-chaiscript.chai) | Yes | Yes | No | | | |
| Channeler | Other esoteric | [hello-channeler.channeler](esolang/c/hello-channeler.channeler) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Channeler) · adapted |
| Chapel | General-purpose | [hello-chapel.chpl](languages/c/hello-chapel.chpl) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Chapel_%28programming_language%29) | |
| Charcoal | Other esoteric | [hello-charcoal.cl](esolang/c/hello-charcoal.cl) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/Charcoal) · adapted |
| Cheat | Brainfuck family | [hello-cheat.cheat](esolang/c/hello-cheat.cheat) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cheat) |
| Cheetah | Template | [hello-cheetah.cheetah](languages/c/hello-cheetah.cheetah) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/CheetahTemplate) | |
| Chef | Pseudonatural | [hello-chef.chef](languages/c/hello-chef.chef) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Esoteric_programming_language#Chef) | [Esolang](https://esolangs.org/wiki/Chef) · adapted |
| Chefs Kiss | Output only | [hello-chefs-kiss.chefskiss](esolang/c/hello-chefs-kiss.chefskiss) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Chefs_Kiss) · adapted |
| Chicken | Joke | [hello-chicken.chn](languages/c/hello-chicken.chn) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Chicken) · adapted |
| Chicken you too beautiful | Brainfuck family | [hello-chicken-you-too-beautiful.cytb](esolang/c/hello-chicken-you-too-beautiful.cytb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Chicken_you_too_beautiful) · adapted |
| ChinaScript | Pseudonatural | [hello-chinascript.chinascript](esolang/c/hello-chinascript.chinascript) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ChinaScript) · copied |
| Chipmunk Basic | BASIC | [hello-chipmunk-basic.bas](languages/c/hello-chipmunk-basic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Chipmunk_Basic) | |
| CHIQRSX9+ | Joke | [hello-chiqrsx9plus.chiqrsx9p](languages/c/hello-chiqrsx9plus.chiqrsx9p) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CHIQRSX9%2B) |
| ChoiceScript | Games and interactive fiction | [hello-choicescript.txt](languages/c/hello-choicescript.txt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Choice_of_Games) | |
| CHR | Logic and proofs | [hello-chr.chr](languages/c/hello-chr.chr) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Constraint_Handling_Rules) | |
| Chronos | Two-dimensional | [hello-chronos.chronos](esolang/c/hello-chronos.chronos) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Chronos) · adapted |
| ChucK | Graphics, audio and diagrams | [hello-chuck.ck](languages/c/hello-chuck.ck) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/ChucK) | [en](https://en.wikipedia.org/wiki/ChucK) | |
| ChuckScript | Joke | [hello-chuckscript.cnpl](esolang/c/hello-chuckscript.cnpl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ChuckScript) · adapted |
| Cind | General-purpose | [hello-cind.cind](languages/c/hello-cind.cind) | No | Yes | No | | | |
| Cíonom | Stack-based | [hello-cionom.cio](esolang/c/hello-cionom.cio) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/C%C3%ADonom) · copied |
| Circle of Life | Other esoteric | [hello-circle-of-life.circleoflife](esolang/c/hello-circle-of-life.circleoflife) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Circle_of_Life) · adapted |
| Circuit | Other esoteric | [hello-circuit.circuit](esolang/c/hello-circuit.circuit) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Circuit) · adapted |
| Civet | General-purpose | [hello-civet.civet](languages/c/hello-civet.civet) | No | Yes | No | | | |
| CJam | Golfing | [hello-cjam.cjam](languages/c/hello-cjam.cjam) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/CJam) · copied |
| CJProg | High-level | [hello-cjprog.cjprog](esolang/c/hello-cjprog.cjprog) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CJProg) · copied |
| CL (IBM i) | Shell | [hello-cl.clle](languages/c/hello-cl.clle) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Control_Language) | |
| Clarion | Database | [hello-clarion.clw](languages/c/hello-clarion.clw) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Clarion_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Clarion_%28programming_language%29) | |
| Classtennis | Other esoteric | [hello-classtennis.clstns](esolang/c/hello-classtennis.clstns) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Classtennis) · adapted |
| Clay | General-purpose | [hello-clay.clay](languages/c/hello-clay.clay) | No | Yes | No | | | |
| Clean | General-purpose | [hello-clean.icl](languages/c/hello-clean.icl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Clean_%28programming_language%29) | |
| CLFCE | Other esoteric | [hello-clfce.clfce](esolang/c/hello-clfce.clfce) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CLFCE) · copied |
| Clio | General-purpose | [hello-clio.clio](languages/c/hello-clio.clio) | No | Yes | No | | | |
| Clipper | Database | [hello-clipper.prg](languages/c/hello-clipper.prg) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Clipper_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Clipper_%28programming_language%29) | |
| CLIPS | Logic and proofs | [hello-clips.clp](languages/c/hello-clips.clp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/CLIPS) | [en](https://en.wikipedia.org/wiki/CLIPS) | |
| CLIST (TSO) | Shell | [hello-clist.clist](languages/c/hello-clist.clist) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/CLIST) | |
| Clojure | Lisp | [hello-clojure.clj](languages/c/hello-clojure.clj) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Clojure) | [en](https://en.wikipedia.org/wiki/Clojure) | |
| ClojureScript | Lisp | [hello-clojurescript.cljs](languages/c/hello-clojurescript.cljs) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Clojure) | [en](https://en.wikipedia.org/wiki/Clojure) | |
| CLooP | Other esoteric | [hello-cloop.cloop](esolang/c/hello-cloop.cloop) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/CLooP) · adapted |
| CLU | General-purpose | [hello-clu.clu](languages/c/hello-clu.clu) | No | Yes | No | [it](https://it.wikipedia.org/wiki/CLU_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/CLU_%28programming_language%29) | |
| ㎠ | Brainfuck family | [hello-cm2.cm2](esolang/c/hello-cm2.cm2) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E3%8E%A0) · copied |
| CMake | Build and configuration | [hello-cmake.cmake](languages/c/hello-cmake.cmake) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/CMake) | [en](https://en.wikipedia.org/wiki/CMake) | |
| COBOL | General-purpose | [hello-cobol.cob](languages/c/hello-cobol.cob) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/COBOL) | [en](https://en.wikipedia.org/wiki/COBOL) | |
| Cobra | General-purpose | [hello-cobra.cobra](languages/c/hello-cobra.cobra) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Cobra_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Cobra_%28programming_language%29) | |
| Coconut | General-purpose | [hello-coconut.coco](languages/c/hello-coconut.coco) | Yes | Yes | No | | | |
| CodemaoC++ | Other esoteric | [hello-codemao-cpp.codemaocpp](esolang/c/hello-codemao-cpp.codemaocpp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CodemaoC%2B%2B) · adapted |
| Codescript | Joke | [hello-codescript.code](esolang/c/hello-codescript.code) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Codescript) · adapted |
| Codesick | String rewriting | [hello-codesick.codesick](esolang/c/hello-codesick.codesick) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Codesick) · copied |
| CoffeeScript | General-purpose | [hello-coffeescript.coffee](languages/c/hello-coffeescript.coffee) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/CoffeeScript) | [en](https://en.wikipedia.org/wiki/CoffeeScript) | |
| Cog | Template | [hello-cog.cog](languages/c/hello-cog.cog) | Yes | Yes | No | | | |
| Cognate | General-purpose | [hello-cognate.cog](languages/c/hello-cognate.cog) | No | Yes | No | | | |
| Coin | Other esoteric | [hello-coin.coin](esolang/c/hello-coin.coin) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Coin) · copied |
| ColdFusion | General-purpose | [hello-coldfusion.cfm](languages/c/hello-coldfusion.cfm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Adobe_ColdFusion) | [en](https://en.wikipedia.org/wiki/Adobe_ColdFusion) | |
| Column | Other esoteric | [hello-column.column](esolang/c/hello-column.column) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Column) · adapted |
| COMAL | General-purpose | [hello-comal.cml](languages/c/hello-comal.cml) | No | Yes | No | [it](https://it.wikipedia.org/wiki/COMAL) | [en](https://en.wikipedia.org/wiki/COMAL) | |
| Come Here | Other esoteric | [hello-come-here.comehere](esolang/c/hello-come-here.comehere) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Come_Here) · adapted |
| Comefrom0x10 | High-level | [hello-comefrom0x10.cf0x10](esolang/c/hello-comefrom0x10.cf0x10) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Comefrom0x10) · copied |
| Comet | Logic and proofs | [hello-comet.co](languages/c/hello-comet.co) | No | Yes | No | | | |
| Commercial | Pseudonatural | [hello-commercial.commercial](esolang/c/hello-commercial.commercial) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Commercial) · copied |
| Commodore 64 BASIC | BASIC | [hello-c64-basic.bas](languages/c/hello-c64-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Commodore_BASIC) | [en](https://en.wikipedia.org/wiki/Commodore_BASIC) | |
| Common Lisp | Lisp | [hello-common-lisp.lisp](languages/c/hello-common-lisp.lisp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Common_LISP) | [en](https://en.wikipedia.org/wiki/Common_Lisp) | [Esolang](https://esolangs.org/wiki/Lisp) |
| Common-S3C | Other esoteric | [hello-common-s3c.commons3c](esolang/c/hello-common-s3c.commons3c) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Common-S3C) · copied |
| Comp | Golfing | [hello-comp.comp](esolang/c/hello-comp.comp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Comp) · adapted |
| Complack | Stack-based | [hello-complack.complack](esolang/c/hello-complack.complack) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Complack) · adapted |
| Component Pascal | General-purpose | [hello-component-pascal.cp](languages/c/hello-component-pascal.cp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Component_Pascal) | [en](https://en.wikipedia.org/wiki/Component_Pascal) | |
| Computerdeutsch | Pseudonatural | [hello-computerdeutsch.computerdeutsch](esolang/c/hello-computerdeutsch.computerdeutsch) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Computerdeutsch) · adapted |
| Comun | Stack-based | [hello-comun.comun](esolang/c/hello-comun.comun) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Comun) · adapted |
| Concurrent Euclid | General-purpose | [hello-concurrent-euclid.e](languages/c/hello-concurrent-euclid.e) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Euclid_%28programming_language%29) | |
| Condit | Other esoteric | [hello-condit.condit](esolang/c/hello-condit.condit) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Condit) · copied |
| Config+ | Other esoteric | [hello-configplus.configp](esolang/c/hello-configplus.configp) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Config%2B) · adapted |
| Connery | Themed | [hello-connery.connery](esolang/c/hello-connery.connery) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Connery) · adapted |
| ContinuousEquation | Other esoteric | [hello-continuousequation.continuousequation](esolang/c/hello-continuousequation.continuousequation) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/ContinuousEquation) · copied |
| Cood | Brainfuck family | [hello-cood.cood](languages/c/hello-cood.cood) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Cood) · adapted |
| COOL | General-purpose | [hello-cool.cl](languages/c/hello-cool.cl) | No | Yes | No | | | |
| Cool Cell | Cell-based | [hello-cool-cell.coolcell](esolang/c/hello-cool-cell.coolcell) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Cool_Cell) · adapted |
| CopyPasta Language | Themed | [hello-copypasta-language.cl](esolang/c/hello-copypasta-language.cl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CopyPasta_Language) · adapted |
| Coq / Rocq | Logic and proofs | [hello-coq.v](languages/c/hello-coq.v) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Rocq) | |
| Core Erlang | General-purpose | [hello-core-erlang.core](languages/c/hello-core-erlang.core) | Yes | Yes | No | | | |
| Corescript | General-purpose | [hello-corescript.core](languages/c/hello-corescript.core) | No | Yes | No | | | |
| COSOL | Stack-based | [hello-cosol.cos](esolang/c/hello-cosol.cos) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/COSOL) · adapted |
| COW | Brainfuck family | [hello-cow.cow](languages/c/hello-cow.cow) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/COW_%28linguaggio_di_programmazione%29) | | [Esolang](https://esolangs.org/wiki/COW) · adapted |
| Cowgol | General-purpose | [hello-cowgol.cow](languages/c/hello-cowgol.cow) | No | Yes | No | | | |
| Crack | General-purpose | [hello-crack.crk](languages/c/hello-crack.crk) | No | Yes | No | | | |
| Craft Basic | BASIC | [hello-craft-basic.bas](languages/c/hello-craft-basic.bas) | No | Yes | No | | | |
| Cratefuck | Brainfuck family | [hello-cratefuck.cratefuck](esolang/c/hello-cratefuck.cratefuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cratefuck) · copied |
| Crawssembly | Cell-based | [hello-crawssembly.craw](esolang/c/hello-crawssembly.craw) | Yes | Yes | No | | | [Esolang](https://esolangs.org/wiki/Crawssembly) · adapted |
| Creative Basic | BASIC | [hello-creative-basic.cba](languages/c/hello-creative-basic.cba) | No | Yes | No | | | |
| CreativeScript | Output only | [hello-creativescript.creativescript](esolang/c/hello-creativescript.creativescript) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/CreativeScript) · copied |
| Creole | Markup and styling | [hello-creole.creole](languages/c/hello-creole.creole) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Creole_%28markup%29) | |
| Crow | General-purpose | [hello-crow.crow](languages/c/hello-crow.crow) | No | Yes | No | | | |
| CRTL | Other esoteric | [hello-crtl.crtl](esolang/c/hello-crtl.crtl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CRTL) · copied |
| Crupe | Joke | [hello-crupe.crupe](esolang/c/hello-crupe.crupe) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Crupe) · adapted |
| Cryn | Other esoteric | [hello-cryn.cryn](esolang/c/hello-cryn.cryn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cryn) · copied |
| Crystal | General-purpose | [hello-crystal.cr](languages/c/hello-crystal.cr) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Crystal_%28programming_language%29) | |
| Cscalls | Pseudonatural | [hello-cscalls.cscalls](esolang/c/hello-cscalls.cscalls) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Cscalls) · adapted |
| Csound | Graphics, audio and diagrams | [hello-csound.csd](languages/c/hello-csound.csd) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Csound) | [en](https://en.wikipedia.org/wiki/Csound) | |
| CSS | Markup and styling | [hello-css.css](languages/c/hello-css.css) | Yes | | No | [it](https://it.wikipedia.org/wiki/CSS) | [en](https://en.wikipedia.org/wiki/CSS) | |
| CTFuck | Queue-based | [hello-ctfuck.ctfuck](esolang/c/hello-ctfuck.ctfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CTFuck) · copied |
| Ctonia | Stack-based | [hello-ctonia.ctonia](esolang/c/hello-ctonia.ctonia) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ctonia) · adapted |
| Cubix | Two-dimensional | [hello-cubix.cubix](esolang/c/hello-cubix.cubix) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cubix) · adapted |
| CUDA | Hardware and GPU | [hello-cuda.cu](languages/c/hello-cuda.cu) | No | Yes | No | [it](https://it.wikipedia.org/wiki/CUDA) | [en](https://en.wikipedia.org/wiki/CUDA) | |
| CUE | Build and configuration | [hello-cue.cue](languages/c/hello-cue.cue) | Yes | No | No | | | |
| Cufrab | Brainfuck family | [hello-cufrab.cufrab](esolang/c/hello-cufrab.cufrab) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Cufrab) · adapted |
| Curlyfrick | Other esoteric | [hello-curlyfrick.curlyfrick](esolang/c/hello-curlyfrick.curlyfrick) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Curlyfrick) · adapted |
| Curry | General-purpose | [hello-curry.curry](languages/c/hello-curry.curry) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Curry_%28informatica%29) | [en](https://en.wikipedia.org/wiki/Curry_%28programming_language%29) | |
| CWEB | Text processing and editors | [hello-cweb.w](languages/c/hello-cweb.w) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/WEB_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Web_%28programming_system%29) | |
| Cxc | General-purpose | [hello-cxc.cxc](languages/c/hello-cxc.cxc) | No | Yes | No | | | |
| Cyclic Clockwise Rotating Contraption | Cell-based | [hello-cyclic-clockwise-rotating-contraption.ccrc](esolang/c/hello-cyclic-clockwise-rotating-contraption.ccrc) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Cyclic_Clockwise_Rotating_Contraption) · copied |
| Cyclical | Other esoteric | [hello-cyclical.cyclical](esolang/c/hello-cyclical.cyclical) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Cyclical) · adapted |
| Cypher (Neo4j) | Database | [hello-cypher.cypher](languages/c/hello-cypher.cypher) | Yes | | No | | [en](https://en.wikipedia.org/wiki/Cypher_%28query_language%29) | |
| Cython | General-purpose | [hello-cython.pyx](languages/c/hello-cython.pyx) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Cython) | |
| <a name="letter-d"></a>D | General-purpose | [hello-d.d](languages/d/hello-d.d) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/D_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/D_%28programming_language%29) | |
| D.U.C.K. | Other esoteric | [hello-d-u-c-k.duck](esolang/d/hello-d-u-c-k.duck) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/D.U.C.K.) · adapted |
| D2 | Graphics, audio and diagrams | [hello-d2.d2](languages/d/hello-d2.d2) | Yes | No | No | | | |
| Dafny | Logic and proofs | [hello-dafny.dfy](languages/d/hello-dafny.dfy) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Dafny) | |
| Dan | Other esoteric | [hello-dan.dan](esolang/d/hello-dan.dan) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dan) · copied |
| Dango | Themed | [hello-dango.dango](esolang/d/hello-dango.dango) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Dango) · copied |
| Dao | General-purpose | [hello-dao.dao](languages/d/hello-dao.dao) | No | Yes | No | | | |
| Dark | Themed | [hello-dark.dark](esolang/d/hello-dark.dark) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dark) · copied |
| Dart | General-purpose | [hello-dart.dart](languages/d/hello-dart.dart) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Dart_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Dart_%28programming_language%29) | |
| Dartmouth BASIC | BASIC | [hello-dartmouth-basic.bas](languages/d/hello-dartmouth-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Dartmouth_BASIC) | [en](https://en.wikipedia.org/wiki/Dartmouth_BASIC) | |
| DataFlex | Database | [hello-dataflex.src](languages/d/hello-dataflex.src) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/DataFlex) | |
| Datalog | Database | [hello-datalog.rkt](languages/d/hello-datalog.rkt) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Datalog) | [en](https://en.wikipedia.org/wiki/Datalog) | |
| DataWeave | Database | [hello-dataweave.dwl](languages/d/hello-dataweave.dwl) | No | Yes | No | | | |
| DateTri | Other esoteric | [hello-datetri.datetri](esolang/d/hello-datetri.datetri) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DateTri) · adapted |
| Datums | Other esoteric | [hello-datums.datums](esolang/d/hello-datums.datums) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Datums) · copied |
| dBase, Clipper, FoxPro | Database | [hello-dbase.prg](languages/d/hello-dbase.prg) | No | Yes | No | [it](https://it.wikipedia.org/wiki/DBase) | [en](https://en.wikipedia.org/wiki/DBase) | |
| Dbondb | Other esoteric | [hello-dbondb.dbondb](esolang/d/hello-dbondb.dbondb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dbondb) · adapted |
| dc | Mathematics and statistics | [hello-dc.dc](languages/d/hello-dc.dc) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Dc_%28computer_program%29) | [Esolang](https://esolangs.org/wiki/Dc) |
| DCL | Shell | [hello-dcl.com](languages/d/hello-dcl.com) | No | Yes | No | [it](https://it.wikipedia.org/wiki/DIGITAL_Command_Language) | [en](https://en.wikipedia.org/wiki/DIGITAL_Command_Language) | |
| dd/dd | Other esoteric | [hello-dd-dd.dddd](esolang/d/hello-dd-dd.dddd) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Dd/dd) · adapted |
| DDR | Brainfuck family | [hello-ddr.ddr](esolang/d/hello-ddr.ddr) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/DDR) · adapted |
| Deadfish-33 | Other esoteric | [hello-deadfish-33.deadfish33](esolang/d/hello-deadfish-33.deadfish33) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Deadfish-33) · copied |
| Deadfish++ | Cell-based | [hello-deadfishplusplus.dfp](esolang/d/hello-deadfishplusplus.dfp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Deadfish%2B%2B) · copied |
| Deadfish&#126; | Other esoteric | [hello-deadfish-tilde.deadfish](languages/d/hello-deadfish-tilde.deadfish) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Deadfish~) · copied |
| DeadSimple | Output only | [hello-deadsimple.deadsimple](esolang/d/hello-deadsimple.deadsimple) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/DeadSimple) · copied |
| DeBruijn | Functional | [hello-debruijn.txt](esolang/d/hello-debruijn.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DeBruijn) · adapted |
| Decimal | Stack-based | [hello-decimal.decimal](esolang/d/hello-decimal.decimal) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Decimal) · adapted |
| Deep🕳️ | Joke | [hello-deep-hole.deephole](esolang/d/hello-deep-hole.deephole) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Deep%F0%9F%95%B3%EF%B8%8F) · copied |
| DefLang | Brainfuck family | [hello-deflang.deflang](esolang/d/hello-deflang.deflang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DefLang) · adapted |
| Déjà Vu | General-purpose | [hello-deja-vu.deja](languages/d/hello-deja-vu.deja) | No | Yes | No | | | |
| Deletion log | Low-level | [hello-deletion-log.deletionlog](esolang/d/hello-deletion-log.deletionlog) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Deletion_log) · copied |
| Delphi | General-purpose | [hello-delphi.dpr](languages/d/hello-delphi.dpr) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Embarcadero_Delphi) | [en](https://en.wikipedia.org/wiki/Delphi_%28software%29) | |
| DeltaLang | Other esoteric | [hello-deltalang.deltalang](esolang/d/hello-deltalang.deltalang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DeltaLang) · copied |
| derplang | Other esoteric | [hello-derplang.derplang](esolang/d/hello-derplang.derplang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Derplang) · adapted |
| Deskin | Other esoteric | [hello-deskin.deskin](esolang/d/hello-deskin.deskin) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Deskin) · copied |
| DFA-er | Other esoteric | [hello-dfa-er.dfaer](esolang/d/hello-dfa-er.dfaer) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/DFA-er) · copied |
| DFS | Other esoteric | [hello-dfs.dfs](esolang/d/hello-dfs.dfs) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/DFS) · copied |
| Dhall | Build and configuration | [hello-dhall.dhall](languages/d/hello-dhall.dhall) | Yes | No | No | | | |
| Dialog (interactive fiction) | Games and interactive fiction | [hello-dialog-if.dg](languages/d/hello-dialog-if.dg) | No | Yes | No | | | |
| DIBOL | General-purpose | [hello-dibol.dbl](languages/d/hello-dibol.dbl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/DIBOL) | |
| Dig | Two-dimensional | [hello-dig.dig](esolang/d/hello-dig.dig) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Dig) · adapted |
| DigFill | Cell-based | [hello-digfill.digfill](esolang/d/hello-digfill.digfill) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DigFill) · adapted |
| Dimensions | Brainfuck family | [hello-dimensions.dimensions](esolang/d/hello-dimensions.dimensions) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dimensions) · adapted |
| DINAC | Other esoteric | [hello-dinac.dinac](esolang/d/hello-dinac.dinac) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/DINAC) · adapted |
| Dionysus | Brainfuck family | [hello-dionysus.dionysus](esolang/d/hello-dionysus.dionysus) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dionysus) · adapted |
| Dis | Cell-based | [hello-dis.dis](esolang/d/hello-dis.dis) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Dis) · copied |
| Ditch | Stack-based | [hello-ditch.ditch](esolang/d/hello-ditch.ditch) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ditch) · adapted |
| Divmeq | Other esoteric | [hello-divmeq.divmeq](esolang/d/hello-divmeq.divmeq) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Divmeq) · adapted |
| Divzeros | Other esoteric | [hello-divzeros.divzeros](esolang/d/hello-divzeros.divzeros) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Divzeros) · adapted |
| Django template | Template | [hello-django.djhtml](languages/d/hello-django.djhtml) | Yes | | No | [it](https://it.wikipedia.org/wiki/Django_%28informatica%29) | [en](https://en.wikipedia.org/wiki/Django_%28web_framework%29) | |
| DL | High-level | [hello-dl.dl](esolang/d/hello-dl.dl) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/DL) · adapted |
| DM (BYOND) | Games and interactive fiction | [hello-dm.dm](languages/d/hello-dm.dm) | No | Yes | No | | | |
| DNA# | Other esoteric | [hello-dna-sharp.dna](languages/d/hello-dna-sharp.dna) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DNA-Sharp) · adapted |
| Do while true | Stack-based | [hello-do-while-true.dowhiletrue](esolang/d/hello-do-while-true.dowhiletrue) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Do_while_true) · adapted |
| DocBook | Markup and styling | [hello-docbook.dbk](languages/d/hello-docbook.dbk) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/DocBook) | |
| Dockerfile | Build and configuration | [hello-dockerfile.dockerfile](languages/d/hello-dockerfile.dockerfile) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Docker_%28software%29#Components) | |
| DODO | High-level | [hello-dodo.dodo](esolang/d/hello-dodo.dodo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DODO) · adapted |
| Dog | Themed | [hello-dog-day.dog](esolang/d/hello-dog-day.dog) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Dog) · adapted |
| DOG | Pseudonatural | [hello-dog.dog](esolang/d/hello-dog.dog) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DOG) · adapted |
| Dogescript | Joke | [hello-dogescript.djs](languages/d/hello-dogescript.djs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dogescript) |
| DokuWiki syntax | Markup and styling | [hello-dokuwiki.dokuwiki](languages/d/hello-dokuwiki.dokuwiki) | Yes | No | No | [it](https://it.wikipedia.org/wiki/DokuWiki) | [en](https://en.wikipedia.org/wiki/DokuWiki) | |
| dolfins grace | Two-dimensional | [hello-dolfins-grace.dolfinsgrace](esolang/d/hello-dolfins-grace.dolfinsgrace) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dolfins_grace) · adapted |
| Don Giovanni | Other esoteric | [hello-don-giovanni.dongiovanni](esolang/d/hello-don-giovanni.dongiovanni) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Don_Giovanni) · adapted |
| dongbei | High-level | [hello-dongbei.dongbei](esolang/d/hello-dongbei.dongbei) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dongbei) · adapted |
| Doorspace | Themed | [hello-doorspace.doorspace](esolang/d/hello-doorspace.doorspace) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Doorspace) · copied |
| Dotlang | Two-dimensional | [hello-dotlang.dotlang](esolang/d/hello-dotlang.dotlang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Dotlang) · copied |
| DotNetOISC | Other esoteric | [hello-dotnetoisc.dotnetoisc](esolang/d/hello-dotnetoisc.dotnetoisc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DotNetOISC) · copied |
| Dotter | Output only | [hello-dotter.dotter](esolang/d/hello-dotter.dotter) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Dotter) · adapted |
| Double | Cell-based | [hello-double.txt](esolang/d/hello-double.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Double) · copied |
| Draco | General-purpose | [hello-draco.drc](languages/d/hello-draco.drc) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Draco_%28programming_language%29) | |
| Dragon | General-purpose | [hello-dragon.dgn](languages/d/hello-dragon.dgn) | No | Yes | No | | | |
| Dragonstone | General-purpose | [hello-dragonstone.ds](languages/d/hello-dragonstone.ds) | No | Yes | No | | | |
| Drift | Stack-based | [hello-drift.df](esolang/d/hello-drift.df) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Drift) · adapted |
| DriftLang | Functional | [hello-driftlang.txt](esolang/d/hello-driftlang.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DriftLang) · adapted |
| DROL | Other esoteric | [hello-drol.drol](esolang/d/hello-drol.drol) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/DROL) · adapted |
| DStack | Stack-based | [hello-dstack.dstack](esolang/d/hello-dstack.dstack) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DStack) · copied |
| dt | General-purpose | [hello-dt.dt](languages/d/hello-dt.dt) | No | Yes | No | | | |
| dual tape | Cell-based | [hello-dual-tape.dualtape](esolang/d/hello-dual-tape.dualtape) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dual_tape) · adapted |
| dual tape ez | Cell-based | [hello-dual-tape-ez.dualtapeez](esolang/d/hello-dual-tape-ez.dualtapeez) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dual_tape_ez) · adapted |
| Duck Duck Goose | Themed | [hello-duck-duck-goose.duckduckgoose](esolang/d/hello-duck-duck-goose.duckduckgoose) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Duck_Duck_Goose) · adapted |
| DuckDB SQL | Database | [hello-duckdb.sql](languages/d/hello-duckdb.sql) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/DuckDB) | |
| duckscript | Shell | [hello-duckscript.ds](languages/d/hello-duckscript.ds) | Yes | Yes | No | | | |
| DukkTap | Output only | [hello-dukktap.dukktap](esolang/d/hello-dukktap.dukktap) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/DukkTap) · copied |
| Dunka! | Other esoteric | [hello-dunka.dunka](esolang/d/hello-dunka.dunka) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Dunka%21) · adapted |
| Duzitdo? | Other esoteric | [hello-duzitdo.duzitdo](esolang/d/hello-duzitdo.duzitdo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Duzitdo%3F) · adapted |
| DWScript | General-purpose | [hello-dwscript.dws](languages/d/hello-dwscript.dws) | No | Yes | No | | | |
| Dyalect | General-purpose | [hello-dyalect.dy](languages/d/hello-dyalect.dy) | No | Yes | No | | | |
| Dylan | General-purpose | [hello-dylan.dylan](languages/d/hello-dylan.dylan) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Dylan_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Dylan_%28programming_language%29) | |
| Dylan.NET | General-purpose | [hello-dylan-net.dyl](languages/d/hello-dylan-net.dyl) | No | Yes | No | | | |
| <a name="letter-e"></a>E | General-purpose | [hello-e.e](languages/e/hello-e.e) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/E_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/E) |
| Easy | Brainfuck family | [hello-easy.easy](esolang/e/hello-easy.easy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Easy) · copied |
| EasyLang | General-purpose | [hello-easylang.el](languages/e/hello-easylang.el) | No | Yes | No | | | |
| Easytrieve | Database | [hello-easytrieve.ezt](languages/e/hello-easytrieve.ezt) | No | Yes | No | | | |
| Ebur | Joke | [hello-ebur.ebur](esolang/e/hello-ebur.ebur) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Ebur) · adapted |
| Ebur+ | Joke | [hello-eburplus.eburp](esolang/e/hello-eburplus.eburp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ebur%2B) · adapted |
| eC (Ecere) | General-purpose | [hello-ec.ec](languages/e/hello-ec.ec) | No | Yes | No | | | |
| Echo | High-level | [hello-echo.echo](esolang/e/hello-echo.echo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Echo) · copied |
| EchoLisp | Lisp | [hello-echolisp.glisp](languages/e/hello-echolisp.glisp) | No | Yes | No | | | |
| ECL (HPCC Systems) | Database | [hello-ecl.ecl](languages/e/hello-ecl.ecl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ECL_%28data-centric_programming_language%29) | |
| Ecstasy | General-purpose | [hello-ecstasy.x](languages/e/hello-ecstasy.x) | No | Yes | No | | | |
| ed | Text processing and editors | [hello-ed.ed](languages/e/hello-ed.ed) | Yes | | No | [it](https://it.wikipedia.org/wiki/Ed_%28Unix%29) | [en](https://en.wikipedia.org/wiki/Ed_%28text_editor%29) | |
| EEx | Template | [hello-eex.eex](languages/e/hello-eex.eex) | Yes | Yes | No | | | |
| Egel | General-purpose | [hello-egel.eg](languages/e/hello-egel.eg) | No | Yes | No | | | |
| Egison | General-purpose | [hello-egison.egi](languages/e/hello-egison.egi) | No | Yes | No | | | |
| EGL | General-purpose | [hello-egl.egl](languages/e/hello-egl.egl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/EGL_%28programming_language%29) | |
| EGSHEL | Golfing | [hello-egshel.egshel](esolang/e/hello-egshel.egshel) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/EGSHEL) · adapted |
| EHTML | High-level | [hello-ehtml.ehtml](esolang/e/hello-ehtml.ehtml) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EHTML) · adapted |
| Eiffel | General-purpose | [hello-eiffel.e](languages/e/hello-eiffel.e) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Eiffel_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Eiffel_%28programming_language%29) | |
| EIsor | Output only | [hello-eisor.eisor](esolang/e/hello-eisor.eisor) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/EIsor) · adapted |
| EJS | Template | [hello-ejs.ejs](languages/e/hello-ejs.ejs) | Yes | Yes | No | | | |
| Ela | General-purpose | [hello-ela.ela](languages/e/hello-ela.ela) | No | Yes | No | | | |
| ELAN | General-purpose | [hello-elan.elan](languages/e/hello-elan.elan) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ELAN_%28programming_language%29) | |
| elastiC | General-purpose | [hello-elastic.ec](languages/e/hello-elastic.ec) | No | Yes | No | | | |
| Element | Golfing | [hello-element.element](esolang/e/hello-element.element) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Element) · adapted |
| ElemScript | Themed | [hello-elemscript.elemscript](esolang/e/hello-elemscript.elemscript) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/ElemScript) · copied |
| Elena | General-purpose | [hello-elena.l](languages/e/hello-elena.l) | No | Yes | No | | | |
| Elisa | General-purpose | [hello-elisa.elisa](languages/e/hello-elisa.elisa) | No | Yes | No | | | |
| Elixir | General-purpose | [hello-elixir.exs](languages/e/hello-elixir.exs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Elixir_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Elixir_%28programming_language%29) | |
| Elm | General-purpose | [hello-elm.elm](languages/e/hello-elm.elm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Elm_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Elm_%28programming_language%29) | |
| Elvish | Shell | [hello-elvish.elv](languages/e/hello-elvish.elv) | Yes | Yes | No | | | |
| Emacs Lisp | Lisp | [hello-emacs-lisp.el](languages/e/hello-emacs-lisp.el) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Emacs_Lisp) | |
| Emacs Muse | Markup and styling | [hello-muse.muse](languages/m/hello-muse.muse) | Yes | No | No | | | |
| EMal | General-purpose | [hello-emal.emal](languages/e/hello-emal.emal) | No | Yes | No | | | |
| Emmental | Stack-based | [hello-emmental.emmental](languages/e/hello-emmental.emmental) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Emmental) · adapted |
| Emo | Brainfuck family | [hello-emo.emo](esolang/e/hello-emo.emo) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Emo) · adapted |
| Emojicode | Joke | [hello-emojicode.emojic](languages/e/hello-emojicode.emojic) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_symbols_instead_of_keywords) | [Esolang](https://esolangs.org/wiki/Emojicode) · adapted |
| EmojiLang (Mihai Popa) | High-level | [hello-emojilang.emojilang](esolang/e/hello-emojilang.emojilang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EmojiLang_%28Mihai_Popa%29) · copied |
| EmojiLang in Chinese | Other esoteric | [hello-emojilang-in-chinese.eic](esolang/e/hello-emojilang-in-chinese.eic) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EmojiLang_in_Chinese) · adapted |
| EmojiWee | Other esoteric | [hello-emojiwee.emojiwee](esolang/e/hello-emojiwee.emojiwee) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/EmojiWee) · adapted |
| Emoticon | Themed | [hello-emoticon.emoticon](esolang/e/hello-emoticon.emoticon) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Emoticon) · adapted |
| EmPy | Template | [hello-empy.em](languages/e/hello-empy.em) | Yes | Yes | No | | | |
| Ende | Queue-based | [hello-ende.ende](esolang/e/hello-ende.ende) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ende) · copied |
| enGLish | Pseudonatural | [hello-english-gl.englishgl](esolang/e/hello-english-gl.englishgl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EnGLish) · adapted |
| English | Joke | [hello-english.english](esolang/e/hello-english.english) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/English) · copied |
| Enrtopy | Other esoteric | [hello-enrtopy.enrtopy](esolang/e/hello-enrtopy.enrtopy) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Enrtopy) · adapted |
| Enrtopy++ | Other esoteric | [hello-enrtopyplusplus.enrtopypp](esolang/e/hello-enrtopyplusplus.enrtopypp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Enrtopy%2B%2B) · adapted |
| EntropyAssembler | Other esoteric | [hello-entropyassembler.entropyassembler](esolang/e/hello-entropyassembler.entropyassembler) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/EntropyAssembler) · adapted |
| Eof | Other esoteric | [hello-eof.eof](esolang/e/hello-eof.eof) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Eof) · adapted |
| EPL Main | Other esoteric | [hello-epl-main.eplmain](esolang/e/hello-epl-main.eplmain) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/EPL_Main) · adapted |
| eqn | Markup and styling | [hello-eqn.eqn](languages/e/hello-eqn.eqn) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Eqn_%28software%29) | |
| ERB | Template | [hello-erb.erb](languages/e/hello-erb.erb) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/ERuby) | |
| Erg | General-purpose | [hello-erg.er](languages/e/hello-erg.er) | No | Yes | No | | | |
| Erlang | General-purpose | [hello-erlang.erl](languages/e/hello-erlang.erl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Erlang_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Erlang_%28programming_language%29) | |
| Ero | Other esoteric | [hello-ero.ero](esolang/e/hello-ero.ero) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ero) · adapted |
| ERRE | BASIC | [hello-erre.r](languages/e/hello-erre.r) | No | Yes | No | | | |
| Error messages appear when you have an &#34;Error messages appear when you have an &#34;Error messages appear when you have an&#34; error.&#34; error. | Other esoteric | [hello-error-messages-appear.ema](esolang/e/hello-error-messages-appear.ema) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Error_messages_appear_when_you_have_an_%22Error_messages_appear_when_you_have_an_%22Error_messages_appear_when_you_have_an%22_error.%22_error.) · copied |
| es (shell) | Shell | [hello-es-shell.es](languages/e/hello-es-shell.es) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Rc_%28shell%29) | [en](https://en.wikipedia.org/wiki/Rc_%28Unix_shell%29) | |
| EsoFmt | Other esoteric | [hello-esofmt.esofmt](esolang/e/hello-esofmt.esofmt) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/EsoFmt) · adapted |
| Esolang spec | Pseudonatural | [hello-esolang-spec.esolangspec](esolang/e/hello-esolang-spec.esolangspec) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Esolang_spec) · copied |
| Esomath | Other esoteric | [hello-esomath.esomath](esolang/e/hello-esomath.esomath) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Esomath) · adapted |
| EsoPy Framework | Other esoteric | [hello-esopy-framework.esopyframework](esolang/e/hello-esopy-framework.esopyframework) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EsoPy_Framework) · adapted |
| Estrita | High-level | [hello-estrita.est](esolang/e/hello-estrita.est) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/User:Aadenboy/Estrita) |
| ETA | Stack-based | [hello-eta.eta](esolang/e/hello-eta.eta) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ETA) · adapted |
| eTalk | Pseudonatural | [hello-etalk.etalk](esolang/e/hello-etalk.etalk) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ETalk) · adapted |
| Ételp moc gniruttéy gnitir wérgnirts | String rewriting | [hello-etelp-moc-gniruttey-gnitir-wergnirts.emggw](esolang/e/hello-etelp-moc-gniruttey-gnitir-wergnirts.emggw) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%C3%89telp_moc_gnirutt%C3%A9y_gnitir_w%C3%A9rgnirts) · adapted |
| EternalGolf | Golfing | [hello-eternalgolf.eternalgolf](esolang/e/hello-eternalgolf.eternalgolf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EternalGolf) · copied |
| Eul | Other esoteric | [hello-eul.eul](esolang/e/hello-eul.eul) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Eul) · adapted |
| EuLisp | Lisp | [hello-eulisp.em](languages/e/hello-eulisp.em) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/EuLisp) | |
| Euphoria | General-purpose | [hello-euphoria.ex](languages/e/hello-euphoria.ex) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Euphoria_%28programming_language%29) | |
| Eval | Stack-based | [hello-eval.eval](esolang/e/hello-eval.eval) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Eval) · adapted |
| Everyonelang | Other esoteric | [hello-everyonelang.evry](esolang/e/hello-everyonelang.evry) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Everyonelang) · copied |
| evil | Brainfuck family | [hello-evil.evil](languages/e/hello-evil.evil) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Evil) · adapted |
| Evinocu | Joke | [hello-evinocu.evinocu](esolang/e/hello-evinocu.evinocu) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Evinocu) · adapted |
| eWagon | Queue-based | [hello-ewagon.ewagon](esolang/e/hello-ewagon.ewagon) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/EWagon) · copied |
| ewpl | Output only | [hello-ewpl.ewpl](esolang/e/hello-ewpl.ewpl) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Ewpl) · adapted |
| ExampleFuck | Brainfuck family | [hello-examplefuck.examplefuck](esolang/e/hello-examplefuck.examplefuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ExampleFuck) · adapted |
| Excellerated Short-Term Memory Loss | Two-dimensional | [hello-excellerated-short-term-memory-loss.estml](esolang/e/hello-excellerated-short-term-memory-loss.estml) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Excellerated_Short-Term_Memory_Loss) · adapted |
| EXCON | Output only | [hello-excon.excon](esolang/e/hello-excon.excon) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/EXCON) · adapted |
| EXDotSF | Stack-based | [hello-exdotsf.exdotsf](esolang/e/hello-exdotsf.exdotsf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EXDotSF) · adapted |
| EXEC 2 | Shell | [hello-exec-2.exec](languages/e/hello-exec-2.exec) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/EXEC_2) | |
| execline | Shell | [hello-execline.execline](languages/e/hello-execline.execline) | Yes | | No | | | |
| Execode | Functional | [hello-execode.ec](esolang/e/hello-execode.ec) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Execode) · adapted |
| Exp | Other esoteric | [hello-exp.exp](esolang/e/hello-exp.exp) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Exp) · adapted |
| Expansion | Output only | [hello-expansion.expansion](esolang/e/hello-expansion.expansion) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Expansion) · adapted |
| Expect | Shell | [hello-expect.exp](languages/e/hello-expect.exp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Expect) | [en](https://en.wikipedia.org/wiki/Expect) | |
| Expressions | High-level | [hello-expressions.expressions](esolang/e/hello-expressions.expressions) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Expressions) · copied |
| ExtendedPig | Cell-based | [hello-extendedpig.epig](esolang/e/hello-extendedpig.epig) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ExtendedPig) · adapted |
| <a name="letter-f"></a>F-PULSE | Brainfuck family | [hello-f-pulse.fpulse](esolang/f/hello-f-pulse.fpulse) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/F-PULSE) · adapted |
| F! | Output only | [hello-f-bang.fbang](esolang/f/hello-f-bang.fbang) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/F%21) · copied |
| F! U! C! K! What do we appreciate! | Brainfuck family | [hello-f-u-c-k-what-do-we-appreciate.fuckwdwa](esolang/f/hello-f-u-c-k-what-do-we-appreciate.fuckwdwa) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/F%21_U%21_C%21_K%21_What_do_we_appreciate%21) · adapted |
| F&#42; | Logic and proofs | [hello-fstar.fst](languages/f/hello-fstar.fst) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/F%2A_%28programming_language%29) | |
| F# | General-purpose | [hello-fsharp.fs](languages/f/hello-fsharp.fs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/F_Sharp) | [en](https://en.wikipedia.org/wiki/F_Sharp_%28programming_language%29) | |
| F# Script | General-purpose | [hello-fsharp-script.fsx](languages/f/hello-fsharp-script.fsx) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/F_Sharp) | [en](https://en.wikipedia.org/wiki/F_Sharp_%28programming_language%29) | |
| Face | Themed | [hello-face.face](esolang/f/hello-face.face) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Face) · adapted |
| Fackward | Stack-based | [hello-fackward.fackward](esolang/f/hello-fackward.fackward) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Fackward) · copied |
| Fact | Other esoteric | [hello-fact.fact](esolang/f/hello-fact.fact) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fact) · copied |
| Factor | General-purpose | [hello-factor.factor](languages/f/hello-factor.factor) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Factor_%28programming_language%29) | |
| Factor (esolang) | Brainfuck family | [hello-factor-esolang.fact](esolang/f/hello-factor-esolang.fact) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Factor) · adapted |
| Factory | Stack-based | [hello-factory.claw](esolang/f/hello-factory.claw) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Factory) · copied |
| Fairytale | Other esoteric | [hello-fairytale.fairytale](esolang/f/hello-fairytale.fairytale) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fairytale) · adapted |
| FakeASM | Other esoteric | [hello-fakeasm.asm](esolang/f/hello-fakeasm.asm) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/FakeASM) · copied |
| FakeC | Brainfuck family | [hello-fakec.fakec](esolang/f/hello-fakec.fakec) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FakeC) · adapted |
| Falcon | General-purpose | [hello-falcon.fal](languages/f/hello-falcon.fal) | No | Yes | No | | | |
| FALSE | Stack-based | [hello-false.f](languages/f/hello-false.f) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/FALSE) | [en](https://en.wikipedia.org/wiki/Esoteric_programming_language#History) | [Esolang](https://esolangs.org/wiki/FALSE) · adapted |
| Fantom | General-purpose | [hello-fantom.fan](languages/f/hello-fantom.fan) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Fantom_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Fantom_%28programming_language%29) | |
| Far | Other esoteric | [hello-far.far](esolang/f/hello-far.far) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Far) · adapted |
| FAR | Stack-based | [hello-far-float-array.far](esolang/f/hello-far-float-array.far) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FAR) · copied |
| Fastlane | Other esoteric | [hello-fastlane.fastlane](esolang/f/hello-fastlane.fastlane) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fastlane) · adapted |
| FatFinger | Other esoteric | [hello-fatfinger.js](esolang/f/hello-fatfinger.js) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FatFinger) · adapted |
| Fe | Lisp | [hello-fe.fe](languages/f/hello-fe.fe) | No | Yes | No | | | |
| Fear | Other esoteric | [hello-fear.fear](esolang/f/hello-fear.fear) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Fear) · adapted |
| Fennel | Lisp | [hello-fennel.fnl](languages/f/hello-fennel.fnl) | Yes | Yes | No | | | |
| ferite | General-purpose | [hello-ferite.fe](languages/f/hello-ferite.fe) | No | Yes | No | | | |
| Fermat | Mathematics and statistics | [hello-fermat.fer](languages/f/hello-fermat.fer) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Fermat_%28computer_algebra_system%29) | |
| ferNANDo | Other esoteric | [hello-fernando.fernando](esolang/f/hello-fernando.fernando) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/FerNANDo) · copied |
| Ferntape | Queue-based | [hello-ferntape.ferntape](esolang/f/hello-ferntape.ferntape) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ferntape) · adapted |
| Fexl | General-purpose | [hello-fexl.fxl](languages/f/hello-fexl.fxl) | No | Yes | No | | | |
| FFM/FFB | Cell-based | [hello-ffm-ffb.ffm](esolang/f/hello-ffm-ffb.ffm) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/FFM/FFB) · adapted |
| Fhidwfe | General-purpose | [hello-fhidwfe.fwf](languages/f/hello-fhidwfe.fwf) | No | Yes | No | | | |
| FictionBook | Markup and styling | [hello-fictionbook.fb2](languages/f/hello-fictionbook.fb2) | Yes | No | No | [it](https://it.wikipedia.org/wiki/FictionBook) | [en](https://en.wikipedia.org/wiki/FictionBook) | |
| Fid | General-purpose | [hello-fid.fid](languages/f/hello-fid.fid) | No | Yes | No | | | |
| FILO | Functional | [hello-filo.filo](esolang/f/hello-filo.filo) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FILO) · adapted |
| FiM++ | Themed | [hello-fimplusplus.fimpp](esolang/f/hello-fimplusplus.fimpp) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/FiM%2B%2B) · adapted |
| Finite Groups | Functional | [hello-finite-groups.finitegroups](esolang/f/hello-finite-groups.finitegroups) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Finite_Groups) · adapted |
| Finite-state mach... wait, WHAT!? | Brainfuck family | [hello-finite-state-mach-wait-what.txt](esolang/f/hello-finite-state-mach-wait-what.txt) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Finite-state_mach..._wait,_WHAT%21%3F) · adapted |
| Finity | Other esoteric | [hello-finity.finity](esolang/f/hello-finity.finity) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Finity) · adapted |
| Firebird PSQL | Database | [hello-firebird.sql](languages/f/hello-firebird.sql) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Firebird_SQL) | [en](https://en.wikipedia.org/wiki/Firebird_%28database_server%29) | |
| First | Other esoteric | [hello-first.first](esolang/f/hello-first.first) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/First) · copied |
| Fish | Shell | [hello-fish.fish](languages/f/hello-fish.fish) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Fish_%28Unix_shell%29) | |
| Fish Code | Stack-based | [hello-fish-code.fishcode](esolang/f/hello-fish-code.fishcode) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fish_Code) · adapted |
| Fishing | Two-dimensional | [hello-fishing.fishing](esolang/f/hello-fishing.fishing) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fishing) · adapted |
| Fission | Two-dimensional | [hello-fission.fission](esolang/f/hello-fission.fission) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Fission) · copied |
| Fit | Cell-based | [hello-fit.fit](esolang/f/hello-fit.fit) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fit) · copied |
| FizzLang | Output only | [hello-fizzlang.fizzlang](esolang/f/hello-fizzlang.fizzlang) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/FizzLang) · copied |
| FJ | Brainfuck family | [hello-fj.fj](esolang/f/hello-fj.fj) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FJ) · adapted |
| flag | Brainfuck family | [hello-flag.flag](esolang/f/hello-flag.flag) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Flag) · adapted |
| Flex (lexer) | Parser generator | [hello-flex.l](languages/f/hello-flex.l) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Flex_%28software%29) | [en](https://en.wikipedia.org/wiki/Flex_%28lexical_analyzer_generator%29) | |
| FlinnScrip | Stack-based | [hello-flinnscrip.flinnscrip](esolang/f/hello-flinnscrip.flinnscrip) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FlinnScrip) · adapted |
| FlinnStack | Stack-based | [hello-flinnstack.flinnstack](esolang/f/hello-flinnstack.flinnstack) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FlinnStack) · adapted |
| FlipJump | Cell-based | [hello-flipjump.fj](esolang/f/hello-flipjump.fj) | No | No | Yes | | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#FlipJump) | [Esolang](https://esolangs.org/wiki/FlipJump) · adapted |
| Flix | General-purpose | [hello-flix.flix](languages/f/hello-flix.flix) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Flix_%28programming_language%29) | |
| Flkl | Other esoteric | [hello-flkl.flkl](esolang/f/hello-flkl.flkl) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Flkl) · adapted |
| FLOLCODE | Pseudonatural | [hello-flolcode.flolcode](esolang/f/hello-flolcode.flolcode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FLOLCODE) · copied |
| Floor | Functional | [hello-floor.floor](esolang/f/hello-floor.floor) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Floor) · adapted |
| Flow | General-purpose | [hello-flow.js.flow](languages/f/hello-flow.js.flow) | Yes | Yes | No | | | |
| Flow Uncontrolled | Other esoteric | [hello-flow-uncontrolled.flowuncontrolled](esolang/f/hello-flow-uncontrolled.flowuncontrolled) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Flow_Uncontrolled) · adapted |
| Flowchart | Two-dimensional | [hello-flowchart.flowchart](esolang/f/hello-flowchart.flowchart) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Flowchart) · copied |
| Fluffle Puff | Brainfuck family | [hello-fluffle-puff.flufflepuff](esolang/f/hello-fluffle-puff.flufflepuff) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fluffle_Puff) · adapted |
| Fn | Other esoteric | [hello-fn.fn](esolang/f/hello-fn.fn) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fn) · copied |
| Fob | Stack-based | [hello-fob.fob](esolang/f/hello-fob.fob) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Fob) · adapted |
| FOCAL | General-purpose | [hello-focal.fc](languages/f/hello-focal.fc) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/FOCAL_%28programming_language%29) | |
| FOCUS | Database | [hello-focus.fex](languages/f/hello-focus.fex) | No | Yes | No | | | |
| Folat | Low-level | [hello-folat.f](esolang/f/hello-folat.f) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Folat) · adapted |
| FolderCode | Other esoteric | [hello-foldercode.foldercode](esolang/f/hello-foldercode.foldercode) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/FolderCode) · adapted |
| Foldy | Two-dimensional | [hello-foldy.foldy](esolang/f/hello-foldy.foldy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Foldy) · adapted |
| Foma (xfst) | Text processing and editors | [hello-foma.foma](languages/f/hello-foma.foma) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Foma_%28software%29) | |
| Foo | Output only | [hello-foo.foo](esolang/f/hello-foo.foo) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Foo) · adapted |
| For The Worthy | Other esoteric | [hello-for-the-worthy.fortheworthy](esolang/f/hello-for-the-worthy.fortheworthy) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/For_The_Worthy) · adapted |
| Forbin | Other esoteric | [hello-forbin.forbin](esolang/f/hello-forbin.forbin) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Forbin) · adapted |
| Foreach | Other esoteric | [hello-foreach.forx](esolang/f/hello-foreach.forx) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Foreach) · adapted |
| Forget | Stack-based | [hello-forget.forget](esolang/f/hello-forget.forget) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Forget) · adapted |
| FORM | Mathematics and statistics | [hello-form.frm](languages/f/hello-form.frm) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/FORM_%28symbolic_manipulation_system%29) | |
| Formin | Other esoteric | [hello-formin.fmn](esolang/f/hello-formin.fmn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Formin) · adapted |
| Forobj | Stack-based | [hello-forobj.forobj](esolang/f/hello-forobj.forobj) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Forobj) · adapted |
| Forth | General-purpose | [hello-forth.fth](languages/f/hello-forth.fth) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Forth_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Forth_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Forth) |
| Fortob | Stack-based | [hello-fortob.fortob](esolang/f/hello-fortob.fortob) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Fortob) · adapted |
| Fortran 77 | General-purpose | [hello-fortran77.f](languages/f/hello-fortran77.f) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Fortran) | [en](https://en.wikipedia.org/wiki/Fortran) | |
| Fortran 90 | General-purpose | [hello-fortran90.f90](languages/f/hello-fortran90.f90) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Fortran) | [en](https://en.wikipedia.org/wiki/Fortran) | |
| FORTRAN IV | General-purpose | [hello-fortran-iv.for](languages/f/hello-fortran-iv.for) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Fortran) | [en](https://en.wikipedia.org/wiki/Fortran) | |
| Fortress | General-purpose | [hello-fortress.fss](languages/f/hello-fortress.fss) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Fortress_%28programming_language%29) | |
| ForWhile | Stack-based | [hello-forwhile.forwhile](esolang/f/hello-forwhile.forwhile) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/ForWhile) · adapted |
| Forþ | Functional | [hello-forth-thorn.forththorn](esolang/f/hello-forth-thorn.forththorn) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/For%C3%BE) · copied |
| FOSCode | Queue-based | [hello-foscode.foscode](esolang/f/hello-foscode.foscode) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/FOSCode) · adapted |
| FRAK | Brainfuck family | [hello-frak.frak](esolang/f/hello-frak.frak) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/FRAK) · adapted |
| Franz Lisp | Lisp | [hello-franz-lisp.l](languages/f/hello-franz-lisp.l) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Franz_Lisp) | |
| Free Esolang | Other esoteric | [hello-free-esolang.free.fe.freso.big.crazy](esolang/f/hello-free-esolang.free.fe.freso.big.crazy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Free_Esolang) · copied |
| FreeFEM | Mathematics and statistics | [hello-freefem.edp](languages/f/hello-freefem.edp) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/FreeFem%2B%2B) | |
| FreeMarker | Template | [hello-freemarker.ftl](languages/f/hello-freemarker.ftl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/FreeMarker) | [en](https://en.wikipedia.org/wiki/FreeMarker) | |
| FreeMat | Mathematics and statistics | [hello-freemat.m](languages/f/hello-freemat.m) | No | Yes | No | [it](https://it.wikipedia.org/wiki/FreeMat) | [en](https://en.wikipedia.org/wiki/FreeMat) | |
| Freestajlo | Stack-based | [hello-freestajlo.freestajlo](esolang/f/hello-freestajlo.freestajlo) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Freestajlo) · adapted |
| Frege | General-purpose | [hello-frege.fr](languages/f/hello-frege.fr) | Yes | Yes | No | | | |
| FriCAS | Mathematics and statistics | [hello-fricas.input](languages/f/hello-fricas.input) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/FriCAS) | |
| Frink | Mathematics and statistics | [hello-frink.frink](languages/f/hello-frink.frink) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Frink_%28programming_language%29) | |
| Frog | Themed | [hello-frog.frgp](esolang/f/hello-frog.frgp) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Frog) · adapted |
| FROM HERE TO THERE | Other esoteric | [hello-from-here-to-there.fromheretothere](esolang/f/hello-from-here-to-there.fromheretothere) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/FROM_HERE_TO_THERE) · adapted |
| Fromage | Other esoteric | [hello-fromage.fromage](esolang/f/hello-fromage.fromage) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fromage) · adapted |
| FTCBASIC | BASIC | [hello-ftcbasic.bas](languages/f/hello-ftcbasic.bas) | No | Yes | No | | | |
| FThue | String rewriting | [hello-fthue.fthue](esolang/f/hello-fthue.fthue) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FThue) · copied |
| FU | Cell-based | [hello-fu.fu](esolang/f/hello-fu.fu) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/FU) · adapted |
| Fuck4 | Brainfuck family | [hello-fuck4.fuck4](esolang/f/hello-fuck4.fuck4) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Fuck4) · copied |
| Fuckfuck | Brainfuck family | [hello-fuckfuck.ff](languages/f/hello-fuckfuck.ff) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fuckfuck) · adapted |
| Fueue | Queue-based | [hello-fueue.fueue](esolang/f/hello-fueue.fueue) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fueue) · copied |
| Full 0 | Other esoteric | [hello-full-0.full0](esolang/f/hello-full-0.full0) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Full_0) · copied |
| Fumble | Stack-based | [hello-fumble.fumble](esolang/f/hello-fumble.fumble) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Fumble) · adapted |
| Func | Other esoteric | [hello-func.func](esolang/f/hello-func.func) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Func) · adapted |
| Func++ | Other esoteric | [hello-funcplusplus.funcpp](esolang/f/hello-funcplusplus.funcpp) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Func%2B%2B) · adapted |
| FuncSug | General-purpose | [hello-funcsug.fs](languages/f/hello-funcsug.fs) | No | Yes | No | | | |
| function x(y) | Other esoteric | [hello-function-x-y.functionxy](esolang/f/hello-function-x-y.functionxy) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Function_x%28y%29) · adapted |
| Functionable | Other esoteric | [hello-functionable.functionable](esolang/f/hello-functionable.functionable) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Functionable) · copied |
| Functional() | Functional | [hello-functional.txt](esolang/f/hello-functional.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Functional%28%29) · adapted |
| Functionality | Other esoteric | [hello-functionality.functionality](esolang/f/hello-functionality.functionality) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Functionality) · adapted |
| FunctionsFTW | High-level | [hello-functionsftw.fftw](esolang/f/hello-functionsftw.fftw) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/FunctionsFTW) · copied |
| Funge-98 | Two-dimensional | [hello-funge-98.b98](languages/f/hello-funge-98.b98) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Befunge) | [Esolang](https://esolangs.org/wiki/Funge-98) · copied |
| Fungeball | Two-dimensional | [hello-fungeball.bft](esolang/f/hello-fungeball.bft) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Fungeball) · adapted |
| Funky | Other esoteric | [hello-funky.funky](esolang/f/hello-funky.funky) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Funky) · adapted |
| FunL | General-purpose | [hello-funl.lf](languages/f/hello-funl.lf) | No | Yes | No | | | |
| Furor | General-purpose | [hello-furor.upu](languages/f/hello-furor.upu) | No | Yes | No | | | |
| FutureBasic | BASIC | [hello-futurebasic.bas](languages/f/hello-futurebasic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/FutureBASIC) | |
| FUZE BASIC | BASIC | [hello-fuze-basic.fuze](languages/f/hello-fuze-basic.fuze) | No | Yes | No | | | |
| Fypp | Template | [hello-fypp.fypp](languages/f/hello-fypp.fypp) | Yes | Yes | No | | | |
| <a name="letter-g"></a>G-code (LinuxCNC) | Industrial and robotics | [hello-g-code.ngc](languages/g/hello-g-code.ngc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Codice_G) | [en](https://en.wikipedia.org/wiki/G-code) | |
| G'MIC | Graphics, audio and diagrams | [hello-gmic.gmic](languages/g/hello-gmic.gmic) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/G'MIC) | |
| G&#42; | Golfing | [hello-g-star.gstar](esolang/g/hello-g-star.gstar) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/G%2A) · copied |
| Gabuzomeu | Other esoteric | [hello-gabuzomeu.gabuzomeu](esolang/g/hello-gabuzomeu.gabuzomeu) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gabuzomeu) · adapted |
| Galang!! | Stack-based | [hello-galang.galang](esolang/g/hello-galang.galang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Galang%21%21) · adapted |
| Gambas | BASIC | [hello-gambas.gbs](languages/g/hello-gambas.gbs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Gambas) | [en](https://en.wikipedia.org/wiki/Gambas) | |
| GameMaker Language | Games and interactive fiction | [hello-gml.gml](languages/g/hello-gml.gml) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Game_Maker) | [en](https://en.wikipedia.org/wiki/GameMaker) | |
| GAMS | Logic and proofs | [hello-gams.gms](languages/g/hello-gams.gms) | No | | No | | [en](https://en.wikipedia.org/wiki/General_algebraic_modeling_system) | |
| Gaot++ | Themed | [hello-gaotplusplus.gaotpp](esolang/g/hello-gaotplusplus.gaotpp) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Gaot%2B%2B) · adapted |
| GAP | Mathematics and statistics | [hello-gap.g](languages/g/hello-gap.g) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/GAP_%28computer_algebra_system%29) | |
| GASOIL | Stack-based | [hello-gasoil.gasoil](esolang/g/hello-gasoil.gasoil) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GASOIL) · adapted |
| GAUSS | Mathematics and statistics | [hello-gauss.gss](languages/g/hello-gauss.gss) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/GAUSS_%28software%29) | |
| GAXT | Stack-based | [hello-gaxt.gaxt](esolang/g/hello-gaxt.gaxt) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/GAXT) · copied |
| GB BASIC | BASIC | [hello-gb-basic.gbb](languages/g/hello-gb-basic.gbb) | No | Yes | No | | | |
| Gbagbo | Other esoteric | [hello-gbagbo.gbagbo](esolang/g/hello-gbagbo.gbagbo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Gbagbo) · adapted |
| GDScript | Games and interactive fiction | [hello-gdscript.gd](languages/g/hello-gdscript.gd) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Godot_%28game_engine%29#GDScript) | |
| Gdy Brainfuck | Brainfuck family | [hello-gdy-brainfuck.gdybrainfuck](esolang/g/hello-gdy-brainfuck.gdybrainfuck) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Gdy_Brainfuck) · adapted |
| gecho | Stack-based | [hello-gecho.gecho](esolang/g/hello-gecho.gecho) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Gecho) · copied |
| Gema | Template | [hello-gema.gema](languages/g/hello-gema.gema) | No | Yes | No | | | |
| Generic 2D Brainfuck | Brainfuck family | [hello-generic-2d-brainfuck.2b](esolang/g/hello-generic-2d-brainfuck.2b) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Generic_2D_Brainfuck) · adapted |
| Genewrath | Other esoteric | [hello-genewrath.genewrath](esolang/g/hello-genewrath.genewrath) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Genewrath) · adapted |
| Genie | General-purpose | [hello-genie.gs](languages/g/hello-genie.gs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Vala_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Vala_%28programming_language%29) | |
| Genius (GEL) | Mathematics and statistics | [hello-genius.gel](languages/g/hello-genius.gel) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Genius_%28mathematics_software%29) | |
| Genshi | Template | [hello-genshi.genshi](languages/g/hello-genshi.genshi) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Genshi_%28templating_language%29) | |
| Genstat | Mathematics and statistics | [hello-genstat.gen](languages/g/hello-genstat.gen) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Genstat) | |
| Gentee | General-purpose | [hello-gentee.g](languages/g/hello-gentee.g) | No | Yes | No | | | |
| Geometry | Two-dimensional | [hello-geometry.geometry](esolang/g/hello-geometry.geometry) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Geometry) · adapted |
| Ger | Stack-based | [hello-ger.ger](esolang/g/hello-ger.ger) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ger) · adapted |
| Gerbil Scheme | Lisp | [hello-gerbil.ss](languages/g/hello-gerbil.ss) | Yes | Yes | No | | | |
| GFA BASIC | BASIC | [hello-gfa-basic.lst](languages/g/hello-gfa-basic.lst) | No | Yes | No | [it](https://it.wikipedia.org/wiki/GFA-BASIC) | [en](https://en.wikipedia.org/wiki/GFA_BASIC) | |
| ghul | General-purpose | [hello-ghul.ghul](languages/g/hello-ghul.ghul) | No | Yes | No | | | |
| Giac | Mathematics and statistics | [hello-giac.giac](languages/g/hello-giac.giac) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Xcas) | [en](https://en.wikipedia.org/wiki/Xcas) | |
| Gibberish | Stack-based | [hello-gibberish.gib](languages/g/hello-gibberish.gib) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gibberish_%28programming_language%29) · copied |
| Gibberish/JavaScript | Other esoteric | [hello-gibberish-javascript.gj](esolang/g/hello-gibberish-javascript.gj) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gibberish/JavaScript) · adapted |
| GibMeRol | Brainfuck family | [hello-gibmerol.gibmerol](esolang/g/hello-gibmerol.gibmerol) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GibMeRol) · adapted |
| Glass | Stack-based | [hello-glass.glass](esolang/g/hello-glass.glass) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Glass) · adapted |
| Glava | Golfing | [hello-glava.glava](esolang/g/hello-glava.glava) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Glava) · adapted |
| GLBasic | BASIC | [hello-glbasic.gbas](languages/g/hello-glbasic.gbas) | No | Yes | No | | | |
| Gleam | General-purpose | [hello-gleam.gleam](languages/g/hello-gleam.gleam) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Gleam_%28programming_language%29) | |
| Glee | General-purpose | [hello-glee.glee](languages/g/hello-glee.glee) | No | Yes | No | | | |
| Global Script | General-purpose | [hello-global-script.gs](languages/g/hello-global-script.gs) | No | Yes | No | | | |
| GlovePIE | Graphics, audio and diagrams | [hello-glovepie.pie](languages/g/hello-glovepie.pie) | No | Yes | No | | | |
| Gluon | General-purpose | [hello-gluon.glu](languages/g/hello-gluon.glu) | Yes | Yes | No | | | |
| Gmsh | Mathematics and statistics | [hello-gmsh.geo](languages/g/hello-gmsh.geo) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Gmsh) | [en](https://en.wikipedia.org/wiki/Gmsh) | |
| GN (Generate Ninja) | Build and configuration | [hello-gn.gn](languages/g/hello-gn.gn) | Yes | | No | | | |
| gnuplot | Mathematics and statistics | [hello-gnuplot.gnuplot](languages/g/hello-gnuplot.gnuplot) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Gnuplot) | [en](https://en.wikipedia.org/wiki/Gnuplot) | |
| Go | General-purpose | [hello-go.go](languages/g/hello-go.go) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Go_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Go_%28programming_language%29) | |
| Go back | Joke | [hello-go-back.goback](esolang/g/hello-go-back.goback) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Go_back) · adapted |
| Go template | Template | [hello-go-template.tmpl](languages/g/hello-go-template.tmpl) | Yes | | No | | | |
| Gofe | Golfing | [hello-gofe.gofe](esolang/g/hello-gofe.gofe) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gofe) · adapted |
| Golden sunrise | Other esoteric | [hello-golden-sunrise.txt](esolang/g/hello-golden-sunrise.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Golden_sunrise) · adapted |
| Goldfish | Other esoteric | [hello-goldfish.gfi](esolang/g/hello-goldfish.gfi) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Goldfish) · adapted |
| Golfed! | Golfing | [hello-golfed.golfed](esolang/g/hello-golfed.golfed) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Golfed%21) · copied |
| GolfScript | Golfing | [hello-golfscript.gs](languages/g/hello-golfscript.gs) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/GolfScript) |
| Golo | General-purpose | [hello-golo.golo](languages/g/hello-golo.golo) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Golo_%28programming_language%29) | |
| Goofy Ahh Esolang | Stack-based | [hello-goofy-ahh-esolang.goofyahhesolang](esolang/g/hello-goofy-ahh-esolang.goofyahhesolang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Goofy_Ahh_Esolang) · adapted |
| Goog | Other esoteric | [hello-goog.goog](esolang/g/hello-goog.goog) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Goog) · adapted |
| GORBITSA | Cell-based | [hello-gorbitsa.gbt](esolang/g/hello-gorbitsa.gbt) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/GORBITSA) · adapted |
| Gosu | General-purpose | [hello-gosu.gsp](languages/g/hello-gosu.gsp) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Gosu_%28programming_language%29) | |
| Goto machine | Other esoteric | [hello-goto-machine.gotomachine](esolang/g/hello-goto-machine.gotomachine) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Goto_machine) · copied |
| GOTO++ | Other esoteric | [hello-gotoplusplus.gpp](esolang/g/hello-gotoplusplus.gpp) | No | | Yes | [it](https://it.wikipedia.org/wiki/Linguaggi_di_programmazione_non_basati_sull%27inglese#Linguaggi_di_programmazione_basati_su_lingue_diverse_dall%27inglese) | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_non-English_languages) | [Esolang](https://esolangs.org/wiki/GOTO%2B%2B) · adapted |
| GotoFuck | Brainfuck family | [hello-gotofuck.gotofuck](esolang/g/hello-gotofuck.gotofuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GotoFuck) · copied |
| Gotolang | Low-level | [hello-gotolang.gotolang](esolang/g/hello-gotolang.gotolang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gotolang) · adapted |
| GPP | Template | [hello-gpp.gpp](languages/g/hello-gpp.gpp) | Yes | Yes | No | | | |
| GPRX 3000 | Low-level | [hello-gprx-3000.gprx3000](esolang/g/hello-gprx-3000.gprx3000) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GPRX_3000) · copied |
| Gradle | Build and configuration | [hello-gradle.gradle](languages/g/hello-gradle.gradle) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Gradle) | [en](https://en.wikipedia.org/wiki/Gradle) | |
| GrADS | Mathematics and statistics | [hello-grads.gs](languages/g/hello-grads.gs) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/GrADS) | |
| Grain | General-purpose | [hello-grain.gr](languages/g/hello-grain.gr) | No | Yes | No | | | |
| grammar | String rewriting | [hello-grammar.gram](esolang/g/hello-grammar.gram) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Grammar) · copied |
| Grap | Graphics, audio and diagrams | [hello-grap.grap](languages/g/hello-grap.grap) | Yes | Yes | No | | | |
| Graphviz DOT | Graphics, audio and diagrams | [hello-graphviz.dot](languages/g/hello-graphviz.dot) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/DOT_%28graph_description_language%29) | |
| Grass | Functional | [hello-grass.grass](languages/g/hello-grass.grass) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Grass) · adapted |
| Gravity | General-purpose | [hello-gravity.gravity](languages/g/hello-gravity.gravity) | Yes | Yes | No | | | |
| Grawlix | Brainfuck family | [hello-grawlix.grawlix](esolang/g/hello-grawlix.grawlix) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Grawlix) · adapted |
| Gray Snail | Other esoteric | [hello-gray-snail.graysnail](esolang/g/hello-gray-snail.graysnail) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gray_Snail) · adapted |
| Gri | Graphics, audio and diagrams | [hello-gri.gri](languages/g/hello-gri.gri) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Gri_graphical_language) | |
| GridScript | Two-dimensional | [hello-gridscript.gridscript](esolang/g/hello-gridscript.gridscript) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GridScript) · adapted |
| Grin | Brainfuck family | [hello-grin.grin](esolang/g/hello-grin.grin) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Grin) · copied |
| Grok | Two-dimensional | [hello-grok.grok](esolang/g/hello-grok.grok) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Grok) · adapted |
| Groovy | General-purpose | [hello-groovy.groovy](languages/g/hello-groovy.groovy) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Apache_Groovy) | [en](https://en.wikipedia.org/wiki/Apache_Groovy) | |
| GRUBBY | Other esoteric | [hello-grubby.grubby](esolang/g/hello-grubby.grubby) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/GRUBBY) · copied |
| Grue | String rewriting | [hello-grue.grue](esolang/g/hello-grue.grue) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Grue) · adapted |
| Guesolang | Other esoteric | [hello-guesolang.guesolang](esolang/g/hello-guesolang.guesolang) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Guesolang) · adapted |
| Guess | Other esoteric | [hello-guess.guess](esolang/g/hello-guess.guess) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Guess) · copied |
| Guessing | Other esoteric | [hello-guessing.guessing](esolang/g/hello-guessing.guessing) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Guessing) · adapted |
| GuLang | Cell-based | [hello-gulang.gulang](esolang/g/hello-gulang.gulang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GuLang) · adapted |
| Gupta SAL (Team Developer) | Database | [hello-gupta-sal.apt](languages/g/hello-gupta-sal.apt) | No | Yes | No | | | |
| gvpr | Graphics, audio and diagrams | [hello-gvpr.gvpr](languages/g/hello-gvpr.gvpr) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Graphviz) | [en](https://en.wikipedia.org/wiki/Graphviz) | |
| GW-BASIC | BASIC | [hello-gw-basic.bas](languages/g/hello-gw-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/GW-BASIC) | [en](https://en.wikipedia.org/wiki/GW-BASIC) | |
| <a name="letter-h"></a>Hack | General-purpose | [hello-hack.hack](languages/h/hello-hack.hack) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Hack_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Hack_%28programming_language%29) | |
| Haddock markup | Markup and styling | [hello-haddock.haddock](languages/h/hello-haddock.haddock) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Haddock_%28software%29) | |
| Half-Broken Car in Heavy Traffic | Two-dimensional | [hello-half-broken-car-in-heavy-traffic.hbciht](esolang/h/hello-half-broken-car-in-heavy-traffic.hbciht) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Half-Broken_Car_in_Heavy_Traffic) · copied |
| Halibut | Markup and styling | [hello-halibut.but](languages/h/hello-halibut.but) | Yes | No | No | | | |
| Halon | General-purpose | [hello-halon.hsl](languages/h/hello-halon.hsl) | No | Yes | No | | | |
| HALT | Other esoteric | [hello-halt.halt](esolang/h/hello-halt.halt) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/HALT) · adapted |
| HaltJS | High-level | [hello-haltjs.haltjs](esolang/h/hello-haltjs.haltjs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HaltJS) · adapted |
| Haml | Template | [hello-haml.haml](languages/h/hello-haml.haml) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Haml) | |
| HAN | Output only | [hello-han.han](esolang/h/hello-han.han) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HAN) · copied |
| Hansl (gretl) | Mathematics and statistics | [hello-hansl.inp](languages/h/hello-hansl.inp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Gretl) | [en](https://en.wikipedia.org/wiki/Gretl) | |
| Hanzifuck | Brainfuck family | [hello-hanzifuck.hanzifuck](esolang/h/hello-hanzifuck.hanzifuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hanzifuck) · adapted |
| HAPPA | Two-dimensional | [hello-happa.hpa](esolang/h/hello-happa.hpa) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/HAPPA) · copied |
| Happy | Joke | [hello-happy.happy](esolang/h/hello-happy.happy) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Happy) · adapted |
| Happy (parser) | Parser generator | [hello-happy-parser.y](languages/h/hello-happy-parser.y) | Yes | Yes | No | | | |
| Harbour | Database | [hello-harbour.prg](languages/h/hello-harbour.prg) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Harbour) | [en](https://en.wikipedia.org/wiki/Harbour_%28programming_language%29) | |
| Hare | General-purpose | [hello-hare.ha](languages/h/hello-hare.ha) | No | Yes | No | | | |
| Harmonii | Stack-based | [hello-harmonii.harmonii](esolang/h/hello-harmonii.harmonii) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Harmonii) · adapted |
| HARSH | Stack-based | [hello-harsh.harsh](esolang/h/hello-harsh.harsh) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HARSH) · adapted |
| Haskell | General-purpose | [hello-haskell.hs](languages/h/hello-haskell.hs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Haskell_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Haskell) | [Esolang](https://esolangs.org/wiki/Haskell) |
| Haxe | General-purpose | [hello-haxe.hx](languages/h/hello-haxe.hx) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Haxe) | [en](https://en.wikipedia.org/wiki/Haxe) | |
| HeacunQ9+× | Other esoteric | [hello-heacunq9plus-times.heacunq9px](esolang/h/hello-heacunq9plus-times.heacunq9px) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/HeacunQ9%2B%C3%97) |
| Headsecks | Brainfuck family | [hello-headsecks.headsecks](esolang/h/hello-headsecks.headsecks) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Headsecks) · adapted |
| Heck | Stack-based | [hello-heck.heck](esolang/h/hello-heck.heck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Heck) · adapted |
| Hell.js | Other esoteric | [hello-hell-js.helljs](esolang/h/hello-hell-js.helljs) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hell.js) · adapted |
| HelloWorld-Cat-A+B-Quine-SelfInterpr… | Other esoteric | [hello-helloworld-cat-a-b-quine.hwcabqsi99bob](esolang/h/hello-helloworld-cat-a-b-quine.hwcabqsi99bob) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HelloWorld-Cat-A%2BB-Quine-SelfInterpreter-99BottlesOfBeer) · copied |
| Help. | Other esoteric | [hello-help.help](esolang/h/hello-help.help) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Help.) · adapted |
| Here's to the crazy ones | Other esoteric | [hello-heres-to-the-crazy-ones.httco](esolang/h/hello-heres-to-the-crazy-ones.httco) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Here%27s_to_the_crazy_ones) · copied |
| HEX | Other esoteric | [hello-hex.hex](esolang/h/hello-hex.hex) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/HEX) · adapted |
| Hexadecimal Stacking Pseudo-Assembly Language | Stack-based | [hello-hexadecimal-stacking-pseudo-assembly-language.hspal](esolang/h/hello-hexadecimal-stacking-pseudo-assembly-language.hspal) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hexadecimal_Stacking_Pseudo-Assembly_Language) · adapted |
| Hexagony | Two-dimensional | [hello-hexagony.hexagony](esolang/h/hello-hexagony.hexagony) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hexagony) · adapted |
| Hexar | Cell-based | [hello-hexar.hexar](esolang/h/hello-hexar.hexar) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Hexar) · adapted |
| Hexdump | Output only | [hello-hexdump.hexdump](esolang/h/hello-hexdump.hexdump) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Hexdump) · adapted |
| hexiscript | General-purpose | [hello-hexiscript.hexi](languages/h/hello-hexiscript.hexi) | No | Yes | No | | | |
| Hexssembly | Low-level | [hello-hexssembly.hexssembly](esolang/h/hello-hexssembly.hexssembly) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Hexssembly) · adapted |
| HI35 | Stack-based | [hello-hi35.hi35](esolang/h/hello-hi35.hi35) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HI35) · adapted |
| HicEst | Mathematics and statistics | [hello-hicest.hic](languages/h/hello-hicest.hic) | No | Yes | No | | | |
| Higher Subleq | High-level | [hello-higher-subleq.highersubleq](esolang/h/hello-higher-subleq.highersubleq) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#Compilation) | [Esolang](https://esolangs.org/wiki/Higher_Subleq) · adapted |
| Hive | Two-dimensional | [hello-hive.hive](esolang/h/hello-hive.hive) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Hive) · adapted |
| Hixgred | Joke | [hello-hixgred.hixgred](esolang/h/hello-hixgred.hixgred) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hixgred) · adapted |
| HLA | Assembly and bytecode | [hello-hla.hla](languages/h/hello-hla.hla) | No | Yes | No | [it](https://it.wikipedia.org/wiki/High_Level_Assembly) | [en](https://en.wikipedia.org/wiki/High_Level_Assembly) | |
| HLASM (IBM z) | Assembly and bytecode | [hello-hlasm.hlasm](languages/h/hello-hlasm.hlasm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/IBM_Basic_assembly_language_and_successors#High_Level_Assembler) | |
| Hobbes | General-purpose | [hello-hobbes.hob](languages/h/hello-hobbes.hob) | No | Yes | No | | | |
| HolyC (TempleOS) | General-purpose | [hello-holyc.HC](languages/h/hello-holyc.HC) | No | Yes | No | [it](https://it.wikipedia.org/wiki/TempleOS) | [en](https://en.wikipedia.org/wiki/TempleOS) | |
| HolyFuck | Other esoteric | [hello-holyfuck.hf](esolang/h/hello-holyfuck.hf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HolyFuck) · adapted |
| Home Row | Cell-based | [hello-home-row.homerow](esolang/h/hello-home-row.homerow) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Home_Row) · adapted |
| Hoon | General-purpose | [hello-hoon.hoon](languages/h/hello-hoon.hoon) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Urbit) | |
| hoverfly | Other esoteric | [hello-hoverfly.hoverfly](esolang/h/hello-hoverfly.hoverfly) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hoverfly) · adapted |
| HP PPL (HP Prime) | Mathematics and statistics | [hello-hpppl.hpprgm](languages/h/hello-hpppl.hpprgm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/HP_Prime) | |
| HQ9+ | Joke | [hello-hq9plus.hq9p](languages/h/hello-hq9plus.hq9p) | Yes | No | Yes | [it](https://it.wikipedia.org/wiki/HQ9%2B) | | [Esolang](https://esolangs.org/wiki/HQ9%2B) · copied |
| HQ9+ with headers | Other esoteric | [hello-hq9plus-with-headers.hq9ph](esolang/h/hello-hq9plus-with-headers.hq9ph) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/HQ9%2B_with_headers) · adapted |
| HQ9+- | Joke | [hello-hq9plusminus.hq9pm](languages/h/hello-hq9plusminus.hq9pm) | Yes | No | Yes | [it](https://it.wikipedia.org/wiki/HQ9%2B) | | [Esolang](https://esolangs.org/wiki/HQ9%2B-) |
| HQ9++ | Joke | [hello-hq9plusplus.hq9pp](languages/h/hello-hq9plusplus.hq9pp) | Yes | No | Yes | [it](https://it.wikipedia.org/wiki/HQ9%2B%2B) | | [Esolang](https://esolangs.org/wiki/HQ9%2B%2B) |
| HQ9+2D | Joke | [hello-hq9plus-2d.hq9p2d](languages/h/hello-hq9plus-2d.hq9p2d) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/HQ9%2B2D) |
| HQ9+B | Joke | [hello-hq9plus-b.hq9pb](languages/h/hello-hq9plus-b.hq9pb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HQ9%2BB) |
| HTML | Markup and styling | [hello-html.html](languages/h/hello-html.html) | Yes | No | No | [it](https://it.wikipedia.org/wiki/HTML) | [en](https://en.wikipedia.org/wiki/HTML) | |
| HTML&#58;&#58;Template (Perl) | Markup and styling | [hello-html-template.tmpl](languages/h/hello-html-template.tmpl) | Yes | No | No | | | |
| https&#58;//esolangs.org | Other esoteric | [hello-https-esolangs-org.esolangs](esolang/h/hello-https-esolangs-org.esolangs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Https://esolangs.org) · adapted |
| Huginn | General-purpose | [hello-huginn.hgn](languages/h/hello-huginn.hgn) | No | Yes | No | | | |
| Hugo (interactive fiction) | Games and interactive fiction | [hello-hugo-if.hug](languages/h/hello-hugo-if.hug) | No | Yes | No | | | |
| Huit | Queue-based | [hello-huit.huit](esolang/h/hello-huit.huit) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Huit) · adapted |
| Human Words | Joke | [hello-human-words.humanwords](esolang/h/hello-human-words.humanwords) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Human_Words) · copied |
| Hy | Lisp | [hello-hy.hy](languages/h/hello-hy.hy) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Hy_%28programming_language%29) | |
| Hydrogen | Joke | [hello-hydrogen.hydrogen](esolang/h/hello-hydrogen.hydrogen) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hydrogen) · adapted |
| Hyperheptefunge-98 | Two-dimensional | [hello-hyperheptefunge-98.hh98](esolang/h/hello-hyperheptefunge-98.hh98) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hyperheptefunge-98) · adapted |
| HyperTalk | General-purpose | [hello-hypertalk.hypertalk](languages/h/hello-hypertalk.hypertalk) | No | Yes | No | [it](https://it.wikipedia.org/wiki/HyperTalk) | [en](https://en.wikipedia.org/wiki/HyperTalk) | |
| HZCode | Two-dimensional | [hello-hzcode.hzcode](esolang/h/hello-hzcode.hzcode) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HZCode) · adapted |
| <a name="letter-i"></a>i | General-purpose | [hello-i-lang.i](languages/i/hello-i-lang.i) | No | Yes | No | | | |
| I'm lime | Joke | [hello-im-lime.imlime](esolang/i/hello-im-lime.imlime) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/I%27m_lime) · adapted |
| Ice box | Two-dimensional | [hello-ice-box.icebox](esolang/i/hello-ice-box.icebox) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/User:AnotherUser05/Archive/Ice_box) · adapted |
| Icea | Joke | [hello-icea.icea](esolang/i/hello-icea.icea) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Icea) · adapted |
| IcedCoffeeScript | General-purpose | [hello-iced-coffeescript.iced](languages/i/hello-iced-coffeescript.iced) | No | Yes | No | | | |
| Icon | Text processing and editors | [hello-icon.icn](languages/i/hello-icon.icn) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Icon_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Icon_%28programming_language%29) | |
| IDL | Mathematics and statistics | [hello-idl.pro](languages/i/hello-idl.pro) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Interactive_Data_Language) | [en](https://en.wikipedia.org/wiki/IDL_%28programming_language%29) | |
| Idris | Logic and proofs | [hello-idris.idr](languages/i/hello-idris.idr) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Idris_%28programming_language%29) | |
| Ignition | Other esoteric | [hello-ignition.ignition](esolang/i/hello-ignition.ignition) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ignition) · adapted |
| Igor Pro | Mathematics and statistics | [hello-igor-pro.ipf](languages/i/hello-igor-pro.ipf) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/IGOR_Pro) | |
| Imba | General-purpose | [hello-imba.imba](languages/i/hello-imba.imba) | No | Yes | No | | | |
| Immi | Themed | [hello-immi.immi](esolang/i/hello-immi.immi) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Immi) · copied |
| Immutable Brainfuck | Brainfuck family | [hello-immutable-brainfuck.ib](esolang/i/hello-immutable-brainfuck.ib) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Immutable_Brainfuck) · adapted |
| Imperator | Other esoteric | [hello-imperator.impr](esolang/i/hello-imperator.impr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Imperator) · adapted |
| INCAL | Low-level | [hello-incal.incal](esolang/i/hello-incal.incal) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/INCAL) · adapted |
| Indicode | Other esoteric | [hello-indicode.indicode](esolang/i/hello-indicode.indicode) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Indicode) · copied |
| Indirect Regular Gobbledegook | High-level | [hello-indirect-regular-gobbledegook.irg](esolang/i/hello-indirect-regular-gobbledegook.irg) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Indirect_Regular_Gobbledegook) · adapted |
| InfiniTick | Cell-based | [hello-infinitick.infinitick](esolang/i/hello-infinitick.infinitick) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/InfiniTick) · adapted |
| Inflexión | Other esoteric | [hello-inflexion.infl](esolang/i/hello-inflexion.infl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Inflexi%C3%B3n) · adapted |
| Inform 6 | Games and interactive fiction | [hello-inform6.inf](languages/i/hello-inform6.inf) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Inform) | [en](https://en.wikipedia.org/wiki/Inform) | |
| Inform 7 | Games and interactive fiction | [hello-inform7.ni](languages/i/hello-inform7.ni) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Inform) | [en](https://en.wikipedia.org/wiki/Inform) | |
| Informal | Pseudonatural | [hello-informal.informal](esolang/i/hello-informal.informal) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Informal) · copied |
| Informix 4GL | Database | [hello-informix-4gl.4gl](languages/i/hello-informix-4gl.4gl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Informix-4GL) | |
| Inject | Other esoteric | [hello-inject.inject](esolang/i/hello-inject.inject) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Inject) · copied |
| Ink | Games and interactive fiction | [hello-ink.ink](languages/i/hello-ink.ink) | No | | No | | | |
| Inko | General-purpose | [hello-inko.inko](languages/i/hello-inko.inko) | Yes | Yes | No | | | |
| Inline | Cell-based | [hello-inline.inline](esolang/i/hello-inline.inline) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Inline) · adapted |
| Inno Setup | Build and configuration | [hello-inno-setup.iss](languages/i/hello-inno-setup.iss) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Inno_Setup) | |
| Insitux | Lisp | [hello-insitux.ix](languages/i/hello-insitux.ix) | No | Yes | No | | | |
| Integ | Cell-based | [hello-integ.int](esolang/i/hello-integ.int) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Integ) · adapted |
| Integer BASIC | BASIC | [hello-integer-basic.bas](languages/i/hello-integer-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Integer_BASIC) | [en](https://en.wikipedia.org/wiki/Integer_BASIC) | |
| Integral | Brainfuck family | [hello-integral.integral](esolang/i/hello-integral.integral) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Integral) · adapted |
| INTERCAL | Joke | [hello-intercal.i](languages/i/hello-intercal.i) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/INTERCAL) | [en](https://en.wikipedia.org/wiki/INTERCAL) | [Esolang](https://esolangs.org/wiki/INTERCAL) |
| Interlisp | Lisp | [hello-interlisp.lisp](languages/i/hello-interlisp.lisp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Interlisp) | |
| Interlude | Two-dimensional | [hello-interlude.interlude](esolang/i/hello-interlude.interlude) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Interlude) · copied |
| International Phonetic Esoteric Language | Stack-based | [hello-international-phonetic-esoteric-language.ipel](esolang/i/hello-international-phonetic-esoteric-language.ipel) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/International_Phonetic_Esoteric_Language) · adapted |
| Interpriterlol | Other esoteric | [hello-interpriterlol.interpriterlol](esolang/i/hello-interpriterlol.interpriterlol) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Interpriterlol) · copied |
| Interrobang | Cell-based | [hello-interrobang.itr](esolang/i/hello-interrobang.itr) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Interrobang) · adapted |
| Interstack | Stack-based | [hello-interstack.interstack](esolang/i/hello-interstack.interstack) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Interstack) · copied |
| InterWater | Other esoteric | [hello-interwater.interwater](esolang/i/hello-interwater.interwater) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/InterWater) · adapted |
| Introduce yourself | Pseudonatural | [hello-introduce-yourself.iy](esolang/i/hello-introduce-yourself.iy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Introduce_yourself) · adapted |
| Inuktitut | Joke | [hello-inuktitut.inuktitut](esolang/i/hello-inuktitut.inuktitut) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Inuktitut) · copied |
| Inverted Logic | Output only | [hello-inverted-logic.invertedlogic](esolang/i/hello-inverted-logic.invertedlogic) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Inverted_Logic) · adapted |
| Io | General-purpose | [hello-io.io](languages/i/hello-io.io) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Io_%28programming_language%29) | |
| Ioke | General-purpose | [hello-ioke.ik](languages/i/hello-ioke.ik) | No | Yes | No | | | |
| IPAfuck | Joke | [hello-ipafuck.ipafuck](esolang/i/hello-ipafuck.ipafuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/IPAfuck) · copied |
| IRCIS | Two-dimensional | [hello-ircis.ircis](esolang/i/hello-ircis.ircis) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/IRCIS) · adapted |
| IS-BASIC (Enterprise) | BASIC | [hello-is-basic.bas](languages/i/hello-is-basic.bas) | No | Yes | No | | | |
| Isabelle | Logic and proofs | [hello-isabelle.thy](languages/i/hello-isabelle.thy) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Isabelle_%28proof_assistant%29) | |
| ISCOM | Cell-based | [hello-iscom.iscom](esolang/i/hello-iscom.iscom) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ISCOM) · copied |
| ISLISP | Lisp | [hello-islisp.lsp](languages/i/hello-islisp.lsp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ISLISP) | |
| Isomorphism | Pseudonatural | [hello-isomorphism.ism](esolang/i/hello-isomorphism.ism) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Isomorphism) · copied |
| ISPC | Hardware and GPU | [hello-ispc.ispc](languages/i/hello-ispc.ispc) | Yes | Yes | No | | | |
| Iterate | Low-level | [hello-iterate.it](esolang/i/hello-iterate.it) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Iterate) · copied |
| Ivory | Brainfuck family | [hello-ivory.ivory](esolang/i/hello-ivory.ivory) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ivory) · adapted |
| Ivy | General-purpose | [hello-ivy.ivy](languages/i/hello-ivy.ivy) | No | Yes | No | | | |
| IWBASIC | BASIC | [hello-iwbasic.iwb](languages/i/hello-iwbasic.iwb) | No | Yes | No | | | |
| ix | Other esoteric | [hello-ix.ix](esolang/i/hello-ix.ix) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ix) · adapted |
| Ixux | Other esoteric | [hello-ixux.ixux](esolang/i/hello-ixux.ixux) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Ixux) · copied |
| <a name="letter-j"></a>J | Mathematics and statistics | [hello-j.ijs](languages/j/hello-j.ijs) | No | Yes | No | [it](https://it.wikipedia.org/wiki/J_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/J_%28programming_language%29) | |
| J-- | Other esoteric | [hello-jminusminus.jmm](esolang/j/hello-jminusminus.jmm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/J--) · adapted |
| J-why | Functional | [hello-j-why.jwhy](esolang/j/hello-j-why.jwhy) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/J-why) · adapted |
| J.A.V.A. | Joke | [hello-j-a-v-a.java](esolang/j/hello-j-a-v-a.java) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/J.A.V.A.) · adapted |
| Jack (nand2tetris) | General-purpose | [hello-jack.jack](languages/j/hello-jack.jack) | No | Yes | No | | | |
| Jactl | General-purpose | [hello-jactl.jactl](languages/j/hello-jactl.jactl) | No | Yes | No | | | |
| Jai | General-purpose | [hello-jai.jai](languages/j/hello-jai.jai) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Jonathan_Blow#2017%E2%80%93present%3A_Jai_programming_language%2C_Order_of_the_Sinking_Star%2C_and_Braid%2C_Anniversary_Edition) | |
| Jakt | General-purpose | [hello-jakt.jakt](languages/j/hello-jakt.jakt) | No | Yes | No | | | |
| Jam | Build and configuration | [hello-jam.jam](languages/j/hello-jam.jam) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Perforce_Jam) | |
| JamogusLamogusAmogus | Joke | [hello-jamoguslamogusamogus.jamoguslamogusamogus](esolang/j/hello-jamoguslamogusamogus.jamoguslamogusamogus) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/JamogusLamogusAmogus) · adapted |
| Janet | Lisp | [hello-janet.janet](languages/j/hello-janet.janet) | Yes | Yes | No | | | |
| Jasmin (JVM bytecode) | Assembly and bytecode | [hello-jasmin.j](languages/j/hello-jasmin.j) | Yes | Yes | No | | | |
| JASS (Warcraft III) | Games and interactive fiction | [hello-jass.j](languages/j/hello-jass.j) | No | Yes | No | | | |
| JATS | Markup and styling | [hello-jats.jats](languages/j/hello-jats.jats) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Journal_Article_Tag_Suite) | |
| Jav | Output only | [hello-jav.jav](esolang/j/hello-jav.jav) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Jav) · adapted |
| Java | General-purpose | [hello-java.java](languages/j/hello-java.java) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Java_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Java_%28programming_language%29) | |
| JavaCC | Parser generator | [hello-javacc.jj](languages/j/hello-javacc.jj) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/JavaCC) | [en](https://en.wikipedia.org/wiki/JavaCC) | |
| JavaScript | General-purpose | [hello-javascript.js](languages/j/hello-javascript.js) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/JavaScript) | [en](https://en.wikipedia.org/wiki/JavaScript) | |
| JCL | Shell | [hello-jcl.jcl](languages/j/hello-jcl.jcl) | No | No | No | [it](https://it.wikipedia.org/wiki/Job_Control_Language) | [en](https://en.wikipedia.org/wiki/Job_Control_Language) | |
| Jelly | Golfing | [hello-jelly.jelly](languages/j/hello-jelly.jelly) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/Jelly) |
| Jenl | Other esoteric | [hello-jenl.jenl](esolang/j/hello-jenl.jenl) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Jenl) · adapted |
| Jennifer | General-purpose | [hello-jennifer.j](languages/j/hello-jennifer.j) | No | Yes | No | | | |
| JFlex | Parser generator | [hello-jflex.flex](languages/j/hello-jflex.flex) | Yes | Yes | No | | | |
| JHYY | General-purpose | [hello-jhyy.jhyy](languages/j/hello-jhyy.jhyy) | No | Yes | No | | | |
| Jim Tcl | General-purpose | [hello-jim-tcl.jim](languages/j/hello-jim-tcl.jim) | Yes | Yes | No | | | |
| Jinja | Template | [hello-jinja.j2](languages/j/hello-jinja.j2) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Jinja_%28software%29) | [en](https://en.wikipedia.org/wiki/Jinja_%28template_engine%29) | |
| Jira wiki markup | Markup and styling | [hello-jira.jira](languages/j/hello-jira.jira) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Jira) | [en](https://en.wikipedia.org/wiki/Jira_%28software%29) | |
| jLOS | Two-dimensional | [hello-jlos.jlos](esolang/j/hello-jlos.jlos) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/JLOS) · adapted |
| JMESPath | Database | [hello-jmespath.jmespath](languages/j/hello-jmespath.jmespath) | Yes | No | No | | | |
| JMP Scripting Language | Mathematics and statistics | [hello-jsl.jsl](languages/j/hello-jsl.jsl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/JMP_%28statistical_software%29) | |
| Joker | Lisp | [hello-joker.joke](languages/j/hello-joker.joke) | Yes | Yes | No | | | |
| Jolie | General-purpose | [hello-jolie.ol](languages/j/hello-jolie.ol) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Jolie_%28programming_language%29) | |
| Joy | General-purpose | [hello-joy.joy](languages/j/hello-joy.joy) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Joy_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Joy) |
| jq | Database | [hello-jq.jq](languages/j/hello-jq.jq) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Jq_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Jq) |
| JScript .NET | General-purpose | [hello-jscript-net.js](languages/j/hello-jscript-net.js) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/JScript_.NET) | |
| JScript (Windows Script Host) | Shell | [hello-jscript.js](languages/j/hello-jscript.js) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/JScript) | [en](https://en.wikipedia.org/wiki/JScript) | |
| JSE | General-purpose | [hello-jse.jse](languages/j/hello-jse.jse) | No | Yes | No | | | |
| JSFuck | Other esoteric | [hello-jsfuck.js](languages/j/hello-jsfuck.js) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/JSFuck) | [Esolang](https://esolangs.org/wiki/JSFuck) |
| JSInstruction | Other esoteric | [hello-jsinstruction.jsinstruction](esolang/j/hello-jsinstruction.jsinstruction) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/JSInstruction) · adapted |
| Jsish | General-purpose | [hello-jsish.jsi](languages/j/hello-jsish.jsi) | No | Yes | No | | | |
| JSMeth | Brainfuck family | [hello-jsmeth.jsmeth](esolang/j/hello-jsmeth.jsmeth) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/JSMeth) · adapted |
| JSONata | Database | [hello-jsonata.jsonata](languages/j/hello-jsonata.jsonata) | No | Yes | No | | | |
| Jsonnet | Build and configuration | [hello-jsonnet.jsonnet](languages/j/hello-jsonnet.jsonnet) | Yes | Yes | No | | | |
| JSONseq | Other esoteric | [hello-jsonseq.json](esolang/j/hello-jsonseq.json) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/JSONseq) · adapted |
| JSP | Template | [hello-jsp.jsp](languages/j/hello-jsp.jsp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/JavaServer_Pages) | [en](https://en.wikipedia.org/wiki/Jakarta_Server_Pages) | |
| JSX (React) | Template | [hello-jsx.jsx](languages/j/hello-jsx.jsx) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/JSX_%28programming%29) | |
| Jug | Other esoteric | [hello-jug.jug](esolang/j/hello-jug.jug) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Jug) · copied |
| JUICE | Other esoteric | [hello-juice.juice](esolang/j/hello-juice.juice) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/JUICE) · adapted |
| Julia | Mathematics and statistics | [hello-julia.jl](languages/j/hello-julia.jl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Julia_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Julia_%28programming_language%29) | |
| Jumping True | Other esoteric | [hello-jumping-true.jumpingtrue](esolang/j/hello-jumping-true.jumpingtrue) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Jumping_True) · adapted |
| Jungle | Low-level | [hello-jungle.jungle](esolang/j/hello-jungle.jungle) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Jungle) · adapted |
| Just | Build and configuration | [hello-just.just](languages/j/hello-just.just) | Yes | | No | | | |
| Just Another Verybad esolAng | Joke | [hello-just-another-verybad-esolang.jave](esolang/j/hello-just-another-verybad-esolang.jave) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Just_Another_Verybad_esolAng) · adapted |
| JUSTIF | Other esoteric | [hello-justif.justif](esolang/j/hello-justif.justif) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/JUSTIF) · adapted |
| <a name="letter-k"></a>K | Mathematics and statistics | [hello-k.k](languages/k/hello-k.k) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/K_%28programming_language%29) | |
| Kaikai | General-purpose | [hello-kaikai.kk](languages/k/hello-kaikai.kk) | No | Yes | No | | | |
| Kalgarn | Other esoteric | [hello-kalgarn.kalgarn](esolang/k/hello-kalgarn.kalgarn) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Kalgarn) · adapted |
| KanjiCode | Other esoteric | [hello-kanjicode.kanjicode](esolang/k/hello-kanjicode.kanjicode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/KanjiCode) · copied |
| Karel (FANUC) | Industrial and robotics | [hello-karel-fanuc.kl](languages/k/hello-karel-fanuc.kl) | No | Yes | No | | | |
| Kava | Other esoteric | [hello-kava.kava](esolang/k/hello-kava.kava) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Kava) · copied |
| Keg | Golfing | [hello-keg.keg](esolang/k/hello-keg.keg) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Keg) · adapted |
| KEMURI | Output only | [hello-kemuri.kemuri](esolang/k/hello-kemuri.kemuri) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/KEMURI) · copied |
| Kepler | Golfing | [hello-kepler.kepler](esolang/k/hello-kepler.kepler) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Kepler) · adapted |
| KerfScript | General-purpose | [hello-kerfscript.kerf](languages/k/hello-kerfscript.kerf) | No | Yes | No | | | |
| Kex | General-purpose | [hello-kex.kex](languages/k/hello-kex.kex) | No | Yes | No | | | |
| KeyStar | Low-level | [hello-keystar.ksr](esolang/k/hello-keystar.ksr) | No | No | No | | | [Esolang](https://esolangs.org/wiki/KeyStar) · adapted |
| KimL | Other esoteric | [hello-kiml.kiml](esolang/k/hello-kiml.kiml) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/KimL) · adapted |
| Kipple | Stack-based | [hello-kipple.kipple](languages/k/hello-kipple.kipple) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Kipple) · adapted |
| Kiste | General-purpose | [hello-kiste.kiste](languages/k/hello-kiste.kiste) | No | Yes | No | | | |
| Kitanai | Other esoteric | [hello-kitanai.kitanai](esolang/k/hello-kitanai.kitanai) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Kitanai) · adapted |
| Kite | General-purpose | [hello-kite.kt](languages/k/hello-kite.kt) | No | Yes | No | | | |
| Kitten | General-purpose | [hello-kitten.ktn](languages/k/hello-kitten.ktn) | No | Yes | No | | | |
| KiXtart | Shell | [hello-kixtart.kix](languages/k/hello-kixtart.kix) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/KiXtart) | |
| Kkipple | Stack-based | [hello-kkipple.kkipple](esolang/k/hello-kkipple.kkipple) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Kkipple) · adapted |
| KL1 | Logic and proofs | [hello-kl1.kl1](languages/k/hello-kl1.kl1) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/KL1) | |
| Klaus | High-level | [hello-klaus.klaus](esolang/k/hello-klaus.klaus) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Klaus) · copied |
| Knight | Other esoteric | [hello-knight.knight](esolang/k/hello-knight.knight) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Knight) · adapted |
| KofThatChickonBonkHeadAndEatITAfterD… | Joke | [hello-kofthatchickonbonkhead.kof](esolang/k/hello-kofthatchickonbonkhead.kof) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/KofThatChickonBonkHeadAndEatITAfterDinnerWithTHeKids0rElseWEwIllDiE,S0PleseDoITForUSWhiLeWestillAreALIVEPLEASE%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21) · copied |
| Koji | General-purpose | [hello-koji.kj](languages/k/hello-koji.kj) | No | Yes | No | | | |
| Koka | General-purpose | [hello-koka.kk](languages/k/hello-koka.kk) | Yes | Yes | No | | | |
| Komodo | General-purpose | [hello-komodo.kmd](languages/k/hello-komodo.kmd) | No | Yes | No | | | |
| KonamiCode | Brainfuck family | [hello-konamicode.kc](esolang/k/hello-konamicode.kc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/KonamiCode) · adapted |
| KonsolScript | General-purpose | [hello-konsolscript.ks](languages/k/hello-konsolscript.ks) | No | Yes | No | | | |
| KornShell | Shell | [hello-ksh.ksh](languages/k/hello-ksh.ksh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Korn_shell) | [en](https://en.wikipedia.org/wiki/KornShell) | |
| Kotlin | General-purpose | [hello-kotlin.kt](languages/k/hello-kotlin.kt) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Kotlin_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Kotlin) | |
| Kotlin Script | General-purpose | [hello-kotlin-script.kts](languages/k/hello-kotlin-script.kts) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Kotlin_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Kotlin) | |
| Kpcaaeths | Other esoteric | [hello-kpcaaeths.kpcaaeths](esolang/k/hello-kpcaaeths.kpcaaeths) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Kpcaaeths) · adapted |
| KRL (KUKA) | Industrial and robotics | [hello-krl.src](languages/k/hello-krl.src) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/KUKA_Robot_Language) | |
| kS | Other esoteric | [hello-ks.ks](esolang/k/hello-ks.ks) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/KS) · adapted |
| KSI | General-purpose | [hello-ksi.ksi](languages/k/hello-ksi.ksi) | No | Yes | No | | | |
| Kusto (KQL) | Database | [hello-kql.kql](languages/k/hello-kql.kql) | No | No | No | | [en](https://en.wikipedia.org/wiki/Azure_Data_Explorer) | |
| <a name="letter-l"></a>l33t | Joke | [hello-l33t.l33t](languages/l/hello-l33t.l33t) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Leet_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/L33t) |
| La Weá | Pseudonatural | [hello-la-wea.lawea](esolang/l/hello-la-wea.lawea) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/La_We%C3%A1) · adapted |
| LabTalk (Origin) | Mathematics and statistics | [hello-labtalk.ogs](languages/l/hello-labtalk.ogs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Origin_%28data_analysis_software%29) | |
| Labubu | Themed | [hello-labubu.labubu](esolang/l/hello-labubu.labubu) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Labubu) · adapted |
| Labyrinth | Two-dimensional | [hello-labyrinth.lab](languages/l/hello-labyrinth.lab) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Labyrinth) · adapted |
| LAIN | Other esoteric | [hello-lain.lain](esolang/l/hello-lain.lain) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LAIN) · adapted |
| Laiyes | Low-level | [hello-laiyes.txt](esolang/l/hello-laiyes.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Laiyes) · adapted |
| Lakshayati | Output only | [hello-lakshayati.lakshayati](esolang/l/hello-lakshayati.lakshayati) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lakshayati) · adapted |
| Lamb | Functional | [hello-lamb.lamb](esolang/l/hello-lamb.lamb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lamb) · adapted |
| Lambdatalk | General-purpose | [hello-lambdatalk.lt](languages/l/hello-lambdatalk.lt) | No | Yes | No | | | |
| LAMPA | Other esoteric | [hello-lampa.lampa](esolang/l/hello-lampa.lampa) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/LAMPA) · adapted |
| Lang5 | General-purpose | [hello-lang5.5](languages/l/hello-lang5.5) | No | Yes | No | | | |
| langur | General-purpose | [hello-langur.langur](languages/l/hello-langur.langur) | No | Yes | No | | | |
| Lasso | General-purpose | [hello-lasso.lasso](languages/l/hello-lasso.lasso) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Lasso_%28programming_language%29) | |
| LaTeX | Markup and styling | [hello-latex.tex](languages/l/hello-latex.tex) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/LaTeX) | [en](https://en.wikipedia.org/wiki/LaTeX) | |
| Latino | General-purpose | [hello-latino.lat](languages/l/hello-latino.lat) | Yes | Yes | No | | | |
| Latitude | General-purpose | [hello-latitude.lats](languages/l/hello-latitude.lats) | No | Yes | No | | | |
| LayerUpon | Stack-based | [hello-layerupon.layerupon](esolang/l/hello-layerupon.layerupon) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/LayerUpon) · adapted |
| Lazy Bird | Functional | [hello-lazy-bird.lazybird](esolang/l/hello-lazy-bird.lazybird) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lazy_Bird) · adapted |
| Lazy K | Functional | [hello-lazy-k.lazyk](esolang/l/hello-lazy-k.lazyk) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lazy_K) · copied |
| Lazy Racket | Lisp | [hello-lazy-racket.rkt](languages/l/hello-lazy-racket.rkt) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Racket_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Racket_%28programming_language%29) | |
| LCCBED | Brainfuck family | [hello-lccbed.lccbed](esolang/l/hello-lccbed.lccbed) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LCCBED) · adapted |
| LDPL | Other esoteric | [hello-ldpl.ldpl](esolang/l/hello-ldpl.ldpl) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/LDPL) · adapted |
| Le Lisp | Lisp | [hello-le-lisp.ll](languages/l/hello-le-lisp.ll) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Le_Lisp) | |
| Leafuck | Output only | [hello-leafuck.leafuck](esolang/l/hello-leafuck.leafuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Leafuck) · adapted |
| Lean 4 | Logic and proofs | [hello-lean.lean](languages/l/hello-lean.lean) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Lean_%28assistente_di_prova%29) | [en](https://en.wikipedia.org/wiki/Lean_%28proof_assistant%29) | |
| Left-Right March | Cell-based | [hello-left-right-march.lrm](esolang/l/hello-left-right-march.lrm) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Left-Right_March) · copied |
| leg (parser) | Parser generator | [hello-leg.leg](languages/l/hello-leg.leg) | Yes | Yes | No | | | |
| Lemon | Parser generator | [hello-lemon.lemon](languages/l/hello-lemon.lemon) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Lemon_%28parser_generator%29) | |
| Length | Stack-based | [hello-length.length](esolang/l/hello-length.length) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Length) · copied |
| Lenta | Two-dimensional | [hello-lenta.lenta](esolang/l/hello-lenta.lenta) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Lenta) · adapted |
| Less | Markup and styling | [hello-less.less](languages/l/hello-less.less) | Yes | | No | [it](https://it.wikipedia.org/wiki/LESS) | [en](https://en.wikipedia.org/wiki/Less_%28style_sheet_language%29) | |
| Leszek | String rewriting | [hello-leszek.leszek](esolang/l/hello-leszek.leszek) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Leszek) · adapted |
| Letterbox | Other esoteric | [hello-letterbox.letterbox](esolang/l/hello-letterbox.letterbox) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Letterbox) · adapted |
| Letterfuck | Stack-based | [hello-letterfuck.letterfuck](esolang/l/hello-letterfuck.letterfuck) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Letterfuck) · adapted |
| LFE (Lisp Flavoured Erlang) | Lisp | [hello-lfe.lfe](languages/l/hello-lfe.lfe) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/LFE_%28programming_language%29) | |
| Libertas | Other esoteric | [hello-libertas.libertas](esolang/l/hello-libertas.libertas) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Libertas) · adapted |
| Liberty BASIC | BASIC | [hello-liberty-basic.bas](languages/l/hello-liberty-basic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Liberty_BASIC) | |
| LibreOffice Basic | BASIC | [hello-libreoffice-basic.bas](languages/l/hello-libreoffice-basic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/OpenOffice_Basic) | |
| librep | Lisp | [hello-librep.jl](languages/l/hello-librep.jl) | Yes | Yes | No | | | |
| LICE | Other esoteric | [hello-lice.lice](esolang/l/hello-lice.lice) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LICE) · copied |
| Lii | Output only | [hello-lii.lii](esolang/l/hello-lii.lii) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lii) · copied |
| LIL | General-purpose | [hello-lil.lil](languages/l/hello-lil.lil) | No | Yes | No | | | |
| Lily | General-purpose | [hello-lily.lily](languages/l/hello-lily.lily) | No | Yes | No | | | |
| LilyPond | Graphics, audio and diagrams | [hello-lilypond.ly](languages/l/hello-lilypond.ly) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/GNU_LilyPond) | [en](https://en.wikipedia.org/wiki/LilyPond) | |
| Limbo | General-purpose | [hello-limbo.b](languages/l/hello-limbo.b) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Limbo_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Limbo_%28programming_language%29) | |
| LIMITED | Other esoteric | [hello-limited.limited](esolang/l/hello-limited.limited) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LIMITED) · copied |
| Lingo | General-purpose | [hello-lingo.lingo](languages/l/hello-lingo.lingo) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Lingo_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Lingo_%28programming_language%29) | |
| LINGO (LINDO) | Logic and proofs | [hello-lingo-solver.lng](languages/l/hello-lingo-solver.lng) | No | Yes | No | | | |
| Linguine | Other esoteric | [hello-linguine.linguine](esolang/l/hello-linguine.linguine) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Linguine) · adapted |
| LinuxDoc | Markup and styling | [hello-linuxdoc.sgml](languages/l/hello-linuxdoc.sgml) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/LinuxDoc) | |
| Liquid | Template | [hello-liquid.liquid](languages/l/hello-liquid.liquid) | Yes | | No | | | |
| Liquidsoap | Graphics, audio and diagrams | [hello-liquidsoap.liq](languages/l/hello-liquidsoap.liq) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Liquidsoap) | |
| Lisaac | General-purpose | [hello-lisaac.li](languages/l/hello-lisaac.li) | No | Yes | No | | | |
| Lisette | General-purpose | [hello-lisette.lis](languages/l/hello-lisette.lis) | Yes | Yes | No | | | |
| Lisp Machine Lisp (Zetalisp) | Lisp | [hello-zetalisp.lisp](languages/z/hello-zetalisp.lisp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Lisp_Machine_Lisp) | |
| LISPS | Joke | [hello-lisps.lisps](esolang/l/hello-lisps.lisps) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LISPS) · adapted |
| ListLang | Stack-based | [hello-listlang.ll](esolang/l/hello-listlang.ll) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/ListLang) · adapted |
| Literate Haskell | General-purpose | [hello-literate-haskell.lhs](languages/l/hello-literate-haskell.lhs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Haskell_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Haskell) | |
| Little | General-purpose | [hello-little.l](languages/l/hello-little.l) | No | Yes | No | | | |
| LiveCode | General-purpose | [hello-livecode.lc](languages/l/hello-livecode.lc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Livecode) | [en](https://en.wikipedia.org/wiki/LiveCode) | |
| LiveScript | General-purpose | [hello-livescript.ls](languages/l/hello-livescript.ls) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/LiveScript_%28programming_language%29) | |
| LLL | Two-dimensional | [hello-lll.lll](esolang/l/hello-lll.lll) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/LLL) · adapted |
| LLVM IR | Assembly and bytecode | [hello-llvm-ir.ll](languages/l/hello-llvm-ir.ll) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/LLVM) | [en](https://en.wikipedia.org/wiki/LLVM) | |
| Lo'reran | Other esoteric | [hello-loreran.loreran](esolang/l/hello-loreran.loreran) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Lo%27reran) · adapted |
| Loadstring | Cell-based | [hello-loadstring.loadstring](esolang/l/hello-loadstring.loadstring) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Loadstring) · adapted |
| Lobster | General-purpose | [hello-lobster.lobster](languages/l/hello-lobster.lobster) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Lobster) |
| LOCK | Other esoteric | [hello-lock.lock](esolang/l/hello-lock.lock) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LOCK) · copied |
| Locomotive BASIC | BASIC | [hello-locomotive-basic.bas](languages/l/hello-locomotive-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Locomotive_BASIC) | [en](https://en.wikipedia.org/wiki/Locomotive_BASIC) | |
| LogicGate | Other esoteric | [hello-logicgate.lgeso](esolang/l/hello-logicgate.lgeso) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/LogicGate) · adapted |
| Loglan '82 | General-purpose | [hello-loglan-82.log](languages/l/hello-loglan-82.log) | No | Yes | No | | | |
| Logo | General-purpose | [hello-logo.logo](languages/l/hello-logo.logo) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Logo_%28informatica%29) | [en](https://en.wikipedia.org/wiki/Logo_%28programming_language%29) | |
| logOS | Pseudonatural | [hello-logos.logos](esolang/l/hello-logos.logos) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LogOS) · copied |
| Logtalk | Logic and proofs | [hello-logtalk.lgt](languages/l/hello-logtalk.lgt) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Logtalk) | |
| LOLCODE | Joke | [hello-lolcode.lol](languages/l/hello-lolcode.lol) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/LOLCODE) | [en](https://en.wikipedia.org/wiki/LOLCODE) | [Esolang](https://esolangs.org/wiki/LOLCODE) · adapted |
| LOLGraphics | Joke | [hello-lolgraphics.lulz](esolang/l/hello-lolgraphics.lulz) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/LOLGraphics) · adapted |
| Loli | Other esoteric | [hello-loli.loli](esolang/l/hello-loli.loli) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Loli) · adapted |
| LOLSUS | Other esoteric | [hello-lolsus.lolsus](esolang/l/hello-lolsus.lolsus) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LOLSUS) · adapted |
| LOLZ | Other esoteric | [hello-lolz.lolz](esolang/l/hello-lolz.lolz) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/LOLZ) · adapted |
| Long2 | Joke | [hello-long2.long2](esolang/l/hello-long2.long2) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Long2) · adapted |
| Lost | Two-dimensional | [hello-lost.lost](esolang/l/hello-lost.lost) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lost) · adapted |
| LotusScript | General-purpose | [hello-lotusscript.lss](languages/l/hello-lotusscript.lss) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/LotusScript) | |
| Loup | General-purpose | [hello-loup.loup](languages/l/hello-loup.loup) | No | Yes | No | | | |
| Lout | Markup and styling | [hello-lout.lt](languages/l/hello-lout.lt) | Yes | Yes | No | | | |
| Lox | General-purpose | [hello-lox.lox](languages/l/hello-lox.lox) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Lox) · copied |
| LS Basic | Other esoteric | [hello-ls-basic.lsbasic](esolang/l/hello-ls-basic.lsbasic) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LS_Basic) · adapted |
| LSE | General-purpose | [hello-lse.lse](languages/l/hello-lse.lse) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/LSE_%28programming_language%29) | |
| LSE64 | General-purpose | [hello-lse64.lse](languages/l/hello-lse64.lse) | No | Yes | No | | | |
| LSL (Second Life) | Games and interactive fiction | [hello-lsl.lsl](languages/l/hello-lsl.lsl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Second_Life#Content) | |
| Lua | General-purpose | [hello-lua.lua](languages/l/hello-lua.lua) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Lua) | [en](https://en.wikipedia.org/wiki/Lua) | [Esolang](https://esolangs.org/wiki/Lua) |
| LuaTeX | Markup and styling | [hello-luatex.tex](languages/l/hello-luatex.tex) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/LuaTeX) | [en](https://en.wikipedia.org/wiki/LuaTeX) | |
| Luau | General-purpose | [hello-luau.luau](languages/l/hello-luau.luau) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Luau_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Luau) |
| Luna | General-purpose | [hello-luna.luna](languages/l/hello-luna.luna) | No | Yes | No | | | |
| Ly | Stack-based | [hello-ly.ly](esolang/l/hello-ly.ly) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ly) · copied |
| λProlog | Logic and proofs | [hello-lambda-prolog.elpi](languages/l/hello-lambda-prolog.elpi) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/%CE%9BProlog) | |
| <a name="letter-m"></a>M-Code | Cell-based | [hello-m-code.mcode](esolang/m/hello-m-code.mcode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/M-Code) · adapted |
| M2000 Interpreter | BASIC | [hello-m2000.gsb](languages/m/hello-m2000.gsb) | No | Yes | No | | | |
| m4 | Template | [hello-m4.m4](languages/m/hello-m4.m4) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/M4_%28computer_language%29) | |
| Macaulay2 | Mathematics and statistics | [hello-macaulay2.m2](languages/m/hello-macaulay2.m2) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Macaulay2) | |
| Maclisp | Lisp | [hello-maclisp.lisp](languages/m/hello-maclisp.lisp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Maclisp) | |
| Macmac | Functional | [hello-macmac.macmac](esolang/m/hello-macmac.macmac) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Macmac) · copied |
| Magick Scripting Language | Graphics, audio and diagrams | [hello-msl.msl](languages/m/hello-msl.msl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ImageMagick) | [en](https://en.wikipedia.org/wiki/ImageMagick) | |
| Magik | General-purpose | [hello-magik.magik](languages/m/hello-magik.magik) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Magik_%28programming_language%29) | |
| MagiStack | Stack-based | [hello-magistack.magistack](esolang/m/hello-magistack.magistack) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/MagiStack) · copied |
| Magma | Mathematics and statistics | [hello-magma.magma](languages/m/hello-magma.magma) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Magma_%28computer_algebra_system%29) | |
| Magnesium | Golfing | [hello-magnesium.mg](esolang/m/hello-magnesium.mg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Magnesium) · copied |
| MailBox | Themed | [hello-mailbox.mailbox](esolang/m/hello-mailbox.mailbox) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MailBox) · copied |
| Make | Build and configuration | [hello-make.mk](languages/m/hello-make.mk) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Make) | [en](https://en.wikipedia.org/wiki/Make_%28software%29) | |
| Mako | Template | [hello-mako.mako](languages/m/hello-mako.mako) | Yes | Yes | No | | | |
| Malbolge | Other esoteric | [hello-malbolge.mal](languages/m/hello-malbolge.mal) | Yes | No | Yes | [it](https://it.wikipedia.org/wiki/Malbolge) | [en](https://en.wikipedia.org/wiki/Malbolge) | [Esolang](https://esolangs.org/wiki/Malbolge) |
| Malfunge | Two-dimensional | [hello-malfunge.malfunge](esolang/m/hello-malfunge.malfunge) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Malfunge) · adapted |
| Mang | Other esoteric | [hello-mang.mang](esolang/m/hello-mang.mang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mang) · adapted |
| MangularJS | High-level | [hello-mangularjs.mangularjs](esolang/m/hello-mangularjs.mangularjs) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/MangularJS) · adapted |
| MANOOL | General-purpose | [hello-manool.mnl](languages/m/hello-manool.mnl) | No | Yes | No | | | |
| Manufactoria | Two-dimensional | [hello-manufactoria.manufactoria](esolang/m/hello-manufactoria.manufactoria) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Manufactoria) · adapted |
| MapBasic | BASIC | [hello-mapbasic.mb](languages/m/hello-mapbasic.mb) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/MapBasic) | |
| Maple | Mathematics and statistics | [hello-maple.mpl](languages/m/hello-maple.mpl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Maple) | [en](https://en.wikipedia.org/wiki/Maple_%28software%29) | |
| Marbelous | Two-dimensional | [hello-marbelous.mbl](esolang/m/hello-marbelous.mbl) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Marbelous) · adapted |
| MariaDB | Database | [hello-mariadb.sql](languages/m/hello-mariadb.sql) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/MariaDB) | [en](https://en.wikipedia.org/wiki/MariaDB) | |
| Mariofuck | Brainfuck family | [hello-mariofuck.mariofuck](esolang/m/hello-mariofuck.mariofuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mariofuck) · adapted |
| Mark | Two-dimensional | [hello-mark.mark](esolang/m/hello-mark.mark) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mark) · adapted |
| Markdown | Markup and styling | [hello-markdown.md](languages/m/hello-markdown.md) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Markdown) | [en](https://en.wikipedia.org/wiki/Markdown) | |
| Mascarpone | Stack-based | [hello-mascarpone.mascarpone](esolang/m/hello-mascarpone.mascarpone) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mascarpone) · adapted |
| Mash | Low-level | [hello-mash.mash](esolang/m/hello-mash.mash) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Mash) · adapted |
| MASL | Other esoteric | [hello-masl.masl](esolang/m/hello-masl.masl) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/MASL) · adapted |
| Mason | Template | [hello-mason.mas](languages/m/hello-mason.mas) | Yes | Yes | No | | | |
| Masqualia | Brainfuck family | [hello-masqualia.masqualia](esolang/m/hello-masqualia.masqualia) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Masqualia) · copied |
| Matag | Queue-based | [hello-matag.matag](esolang/m/hello-matag.matag) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Matag) · adapted |
| match | Functional | [hello-match.match](esolang/m/hello-match.match) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Match) · copied |
| Mathcad | Mathematics and statistics | [hello-mathcad.txt](languages/m/hello-mathcad.txt) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Mathcad) | [en](https://en.wikipedia.org/wiki/Mathcad) | |
| Mathlang | Stack-based | [hello-mathlang.mathlang](esolang/m/hello-mathlang.mathlang) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Mathlang) · adapted |
| MathProg | Logic and proofs | [hello-mathprog.mod](languages/m/hello-mathprog.mod) | Yes | No | No | [it](https://it.wikipedia.org/wiki/GLPK) | [en](https://en.wikipedia.org/wiki/GNU_Linear_Programming_Kit) | |
| MATL | Golfing | [hello-matl.matl](esolang/m/hello-matl.matl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MATL) · copied |
| MATLAB / Octave | Mathematics and statistics | [hello-matlab.m](languages/m/hello-matlab.m) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/MATLAB) | [en](https://en.wikipedia.org/wiki/MATLAB) | |
| Matrexp | Other esoteric | [hello-matrexp.matrexp](esolang/m/hello-matrexp.matrexp) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Matrexp) · adapted |
| Maude | Logic and proofs | [hello-maude.maude](languages/m/hello-maude.maude) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Maude_system) | |
| MAWP | Stack-based | [hello-mawp.mawp](esolang/m/hello-mawp.mawp) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/MAWP) · adapted |
| Maxima | Mathematics and statistics | [hello-maxima.mac](languages/m/hello-maxima.mac) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Maxima_%28software%29) | [en](https://en.wikipedia.org/wiki/Maxima_%28software%29) | |
| MAXScript (3ds Max) | Graphics, audio and diagrams | [hello-maxscript.ms](languages/m/hello-maxscript.ms) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Autodesk_3ds_Max#Features) | |
| Maybe Later | High-level | [hello-maybe-later.maybelater](esolang/m/hello-maybe-later.maybelater) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Maybe_Later) · adapted |
| Maze | Two-dimensional | [hello-maze.maze](esolang/m/hello-maze.maze) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Maze) · adapted |
| MDL | Lisp | [hello-mdl.mud](languages/m/hello-mdl.mud) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/MDL_%28programming_language%29) | |
| Mechanicum | Themed | [hello-mechanicum.mechanicum](esolang/m/hello-mechanicum.mechanicum) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mechanicum) · adapted |
| MEL (Maya) | Graphics, audio and diagrams | [hello-mel.mel](languages/m/hello-mel.mel) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Maya_Embedded_Language) | |
| MelonBasic | BASIC | [hello-melonbasic.mlb](languages/m/hello-melonbasic.mlb) | No | Yes | No | | | |
| Memfuck | Brainfuck family | [hello-memfuck.memfuck](esolang/m/hello-memfuck.memfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Memfuck) · adapted |
| MEMORYLEEK | Low-level | [hello-memoryleek.meml](esolang/m/hello-memoryleek.meml) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MEMORYLEEK) · adapted |
| Mendeleev | Pseudonatural | [hello-mendeleev.mendeleev](esolang/m/hello-mendeleev.mendeleev) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Mendeleev) · adapted |
| Menhir | Parser generator | [hello-menhir.mly](languages/m/hello-menhir.mly) | Yes | Yes | No | | | |
| Mention | Low-level | [hello-mention.mention](esolang/m/hello-mention.mention) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mention) · adapted |
| Meow (Martsadas) | Joke | [hello-meow-martsadas.meowmartsadas](esolang/m/hello-meow-martsadas.meowmartsadas) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Meow_%28Martsadas%29) · adapted |
| Meow (None1) | High-level | [hello-meow-none1.meownone1](esolang/m/hello-meow-none1.meownone1) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Meow_%28None1%29) · adapted |
| Meowlang | Pseudonatural | [hello-meowlang.meow](esolang/m/hello-meowlang.meow) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Meowlang) · adapted |
| mep | Stack-based | [hello-mep.mep](esolang/m/hello-mep.mep) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Mep) · adapted |
| Meq | Other esoteric | [hello-meq.meq](esolang/m/hello-meq.meq) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Meq) · adapted |
| Mercury | Logic and proofs | [hello-mercury.m](languages/m/hello-mercury.m) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Mercury_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Mercury_%28programming_language%29) | |
| Mesa | General-purpose | [hello-mesa.mesa](languages/m/hello-mesa.mesa) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Mesa_%28programming_language%29) | |
| Mesgjs | General-purpose | [hello-mesgjs.msjs](languages/m/hello-mesgjs.msjs) | No | Yes | No | | | |
| Mesmerizer | Themed | [hello-mesmerizer.mesmerizer](esolang/m/hello-mesmerizer.mesmerizer) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mesmerizer) · adapted |
| Meson | Build and configuration | [hello-meson.build](languages/m/hello-meson.build) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Meson_%28software%29) | |
| Metafont | Graphics, audio and diagrams | [hello-metafont.mf](languages/m/hello-metafont.mf) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/METAFONT) | [en](https://en.wikipedia.org/wiki/Metafont) | |
| MetaGlow | Other esoteric | [hello-metaglow.metaglow](esolang/m/hello-metaglow.metaglow) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/MetaGlow) · adapted |
| MetaPost | Graphics, audio and diagrams | [hello-metapost.mp](languages/m/hello-metapost.mp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/MetaPost) | [en](https://en.wikipedia.org/wiki/MetaPost) | |
| Metatape | Two-dimensional | [hello-metatape.mt](esolang/m/hello-metatape.mt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Metatape) · adapted |
| Methemetics | Other esoteric | [hello-methemetics.methemetics](esolang/m/hello-methemetics.methemetics) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Methemetics) · copied |
| MewMew | Other esoteric | [hello-mewmew.mewmew](esolang/m/hello-mewmew.mewmew) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MewMew) · adapted |
| Mice in a maze | Two-dimensional | [hello-mice-in-a-maze.miceinamaze](esolang/m/hello-mice-in-a-maze.miceinamaze) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mice_in_a_maze) · adapted |
| Micro | Functional | [hello-micro.micro](esolang/m/hello-micro.micro) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Micro) · adapted |
| Microscript | Golfing | [hello-microscript.microscript](esolang/m/hello-microscript.microscript) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Microscript) · copied |
| Middle Manager | Joke | [hello-middle-manager.middlemanager](esolang/m/hello-middle-manager.middlemanager) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Middle_Manager) · adapted |
| Mierda | Brainfuck family | [hello-mierda.mierda](esolang/m/hello-mierda.mierda) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mierda) · adapted |
| Migol 11 | Other esoteric | [hello-migol-11.migol11](esolang/m/hello-migol-11.migol11) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Migol_11) · adapted |
| MiLambda | Two-dimensional | [hello-milambda.milambda](esolang/m/hello-milambda.milambda) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MiLambda) · copied |
| Milk before Cereal | Other esoteric | [hello-milk-before-cereal.milkbeforecereal](esolang/m/hello-milk-before-cereal.milkbeforecereal) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Milk_before_Cereal) · adapted |
| Miller | Database | [hello-miller.mlr](languages/m/hello-miller.mlr) | Yes | Yes | No | | | |
| MimerCode | General-purpose | [hello-mimercode.mimer](languages/m/hello-mimercode.mimer) | No | Yes | No | | | |
| Mimsy | Cell-based | [hello-mimsy.mimsy](esolang/m/hello-mimsy.mimsy) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Mimsy) · copied |
| min | General-purpose | [hello-min.min](languages/m/hello-min.min) | Yes | Yes | No | | | |
| Minaac | Cell-based | [hello-minaac.minaac](esolang/m/hello-minaac.minaac) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Minaac) · adapted |
| Mindblow | Other esoteric | [hello-mindblow.mindblow](esolang/m/hello-mindblow.mindblow) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mindblow) · adapted |
| MineFriff | Two-dimensional | [hello-minefriff.mf](esolang/m/hello-minefriff.mf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MineFriff) · adapted |
| Mineso | Cell-based | [hello-mineso.mineso](esolang/m/hello-mineso.mineso) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Mineso) · adapted |
| Minez | Other esoteric | [hello-minez.minez](esolang/m/hello-minez.minez) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Minez) · adapted |
| minicode | Other esoteric | [hello-minicode.mc](esolang/m/hello-minicode.mc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Minicode) · adapted |
| Minimal-2D | Brainfuck family | [hello-minimal-2d.minimal2d](esolang/m/hello-minimal-2d.minimal2d) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Minimal-2D) · adapted |
| Minimalbf | Output only | [hello-minimalbf.mbf](esolang/m/hello-minimalbf.mbf) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Minimalbf) · adapted |
| Minimialized Programming Language | Other esoteric | [hello-minimialized-programming-language.mpl](esolang/m/hello-minimialized-programming-language.mpl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Minimialized_Programming_Language) · adapted |
| Minimized BF | Brainfuck family | [hello-minimized-bf.minimizedbf](esolang/m/hello-minimized-bf.minimizedbf) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Minimized_BF) · adapted |
| Minimized Binary | Other esoteric | [hello-minimized-binary.minbin](esolang/m/hello-minimized-binary.minbin) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Minimized_Binary) · adapted |
| MiniScript | General-purpose | [hello-miniscript.ms](languages/m/hello-miniscript.ms) | No | Yes | No | | | |
| MiniStringFuck | Brainfuck family | [hello-ministringfuck.ministringfuck](esolang/m/hello-ministringfuck.ministringfuck) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/MiniStringFuck) · adapted |
| Minitab | Mathematics and statistics | [hello-minitab.mtb](languages/m/hello-minitab.mtb) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Minitab) | |
| Minitable | Output only | [hello-minitable.minitable](esolang/m/hello-minitable.minitable) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Minitable) · adapted |
| miniUSPL | Other esoteric | [hello-miniuspl.miniuspl](esolang/m/hello-miniuspl.miniuspl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MiniUSPL) · adapted |
| MiniZinc | Logic and proofs | [hello-minizinc.mzn](languages/m/hello-minizinc.mzn) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/MiniZinc) | |
| Miranda | General-purpose | [hello-miranda.m](languages/m/hello-miranda.m) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Miranda_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Miranda_%28programming_language%29) | |
| MirBSD Korn Shell | Shell | [hello-mksh.mksh](languages/m/hello-mksh.mksh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Korn_shell) | [en](https://en.wikipedia.org/wiki/KornShell) | |
| mIRC scripting | Games and interactive fiction | [hello-mirc.mrc](languages/m/hello-mirc.mrc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/MIRC_scripting) | [en](https://en.wikipedia.org/wiki/MIRC_scripting_language) | |
| MIRROR | Two-dimensional | [hello-mirror.mirror](esolang/m/hello-mirror.mirror) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/MIRROR) · adapted |
| ML/I | Template | [hello-ml-i.mli](languages/m/hello-ml-i.mli) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ML/I) | |
| mLang (Mihai Popa) | Output only | [hello-mlang.mlang](esolang/m/hello-mlang.mlang) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/MLang_%28Mihai_Popa%29) · copied |
| mn | General-purpose | [hello-mn.mn](languages/m/hello-mn.mn) | No | Yes | No | | | |
| MNNBFSL | Brainfuck family | [hello-mnnbfsl.mnnbfsl](esolang/m/hello-mnnbfsl.mnnbfsl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MNNBFSL) · adapted |
| Moaiscript | Stack-based | [hello-moaiscript.moaiscript](esolang/m/hello-moaiscript.moaiscript) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Moaiscript) · adapted |
| Model 204 User Language | Database | [hello-model-204.m204](languages/m/hello-model-204.m204) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Model_204) | |
| Modula-2 | General-purpose | [hello-modula-2.mod](languages/m/hello-modula-2.mod) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Modula-2) | [en](https://en.wikipedia.org/wiki/Modula-2) | |
| Modula-3 | General-purpose | [hello-modula-3.m3](languages/m/hello-modula-3.m3) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Modula-3) | [en](https://en.wikipedia.org/wiki/Modula-3) | |
| Modulous | Other esoteric | [hello-modulous.modulous](esolang/m/hello-modulous.modulous) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Modulous) · adapted |
| Mojo | General-purpose | [hello-mojo.mojo](languages/m/hello-mojo.mojo) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Mojo_%28programming_language%29) | |
| Mojolicious template | Template | [hello-mojolicious.ep](languages/m/hello-mojolicious.ep) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Mojolicious) | |
| Monicelli | Other esoteric | [hello-monicelli.monicelli](esolang/m/hello-monicelli.monicelli) | Yes | | Yes | [it](https://it.wikipedia.org/wiki/Linguaggi_di_programmazione_non_basati_sull%27inglese#Linguaggi_di_programmazione_basati_su_lingue_diverse_dall%27inglese) | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_non-English_languages) | [Esolang](https://esolangs.org/wiki/Monicelli) · adapted |
| Monolog | Other esoteric | [hello-monolog.monolog](esolang/m/hello-monolog.monolog) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Monolog) · adapted |
| Monotonic Boolfuck | Brainfuck family | [hello-monotonic-boolfuck.mb](esolang/m/hello-monotonic-boolfuck.mb) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Monotonic_Boolfuck) · adapted |
| MontiLang | General-purpose | [hello-montilang.mt](languages/m/hello-montilang.mt) | No | Yes | No | | | |
| MoonBit | General-purpose | [hello-moonbit.mbt](languages/m/hello-moonbit.mbt) | No | Yes | No | | | |
| Moonli | General-purpose | [hello-moonli.moonli](languages/m/hello-moonli.moonli) | No | Yes | No | | | |
| MoonScript | General-purpose | [hello-moonscript.moon](languages/m/hello-moonscript.moon) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Lua#Languages_that_compile_to_Lua) | |
| MoreMathRPN | Stack-based | [hello-moremathrpn.moremathrpn](esolang/m/hello-moremathrpn.moremathrpn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MoreMathRPN) · adapted |
| Morsefuck | Brainfuck family | [hello-morsefuck.morsefuck](languages/m/hello-morsefuck.morsefuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Morsefuck) · adapted |
| Mosaic | General-purpose | [hello-mosaic-lang.mosaic](languages/m/hello-mosaic-lang.mosaic) | No | Yes | No | | | |
| Mosel (FICO Xpress) | Logic and proofs | [hello-mosel.mos](languages/m/hello-mosel.mos) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/FICO_Xpress) | |
| MØSS | Other esoteric | [hello-moss.moss](esolang/m/hello-moss.moss) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/M%C3%98SS) · adapted |
| Mostawesomeprogramminglanguage | Stack-based | [hello-mostawesomeprogramminglanguage.mapl](esolang/m/hello-mostawesomeprogramminglanguage.mapl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mostawesomeprogramminglanguage) · adapted |
| Mouse | Stack-based | [hello-mouse.mouse](esolang/m/hello-mouse.mouse) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Mouse_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Mouse) · adapted |
| Move (Sui) | General-purpose | [hello-move.move](languages/m/hello-move.move) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Diem_%28digital_currency%29#Move) | |
| MoveIt | Other esoteric | [hello-moveit.moveit](esolang/m/hello-moveit.moveit) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/MoveIt) · adapted |
| MPE command file | Shell | [hello-mpe.cmdfile](languages/m/hello-mpe.cmdfile) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/HP_Multi-Programming_Executive) | |
| MSBuild | Build and configuration | [hello-msbuild.proj](languages/m/hello-msbuild.proj) | Yes | | No | | [en](https://en.wikipedia.org/wiki/MSBuild) | |
| MscGen | Graphics, audio and diagrams | [hello-mscgen.msc](languages/m/hello-mscgen.msc) | Yes | No | No | | | |
| MSG | Other esoteric | [hello-msg.msg](esolang/m/hello-msg.msg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/MSG) · copied |
| MSX BASIC | BASIC | [hello-msx-basic.asc](languages/m/hello-msx-basic.asc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/MSX_BASIC) | [en](https://en.wikipedia.org/wiki/MSX_BASIC) | |
| MUF (Multi-User Forth) | Games and interactive fiction | [hello-muf.muf](languages/m/hello-muf.muf) | No | Yes | No | | | |
| MultiStacker | Stack-based | [hello-multistacker.stkr](esolang/m/hello-multistacker.stkr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MultiStacker) · adapted |
| MUMPS | General-purpose | [hello-mumps.m](languages/m/hello-mumps.m) | No | Yes | No | [it](https://it.wikipedia.org/wiki/MUMPS) | [en](https://en.wikipedia.org/wiki/MUMPS) | |
| MuPAD | Mathematics and statistics | [hello-mupad.mu](languages/m/hello-mupad.mu) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/MuPAD) | |
| Muppp | Stack-based | [hello-muppp.muppp](esolang/m/hello-muppp.muppp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Muppp) · adapted |
| Murex | Shell | [hello-murex.mx](languages/m/hello-murex.mx) | Yes | Yes | No | | | |
| Muriel | String rewriting | [hello-muriel.muriel](esolang/m/hello-muriel.muriel) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Muriel) · copied |
| Mustache | Template | [hello-mustache.mustache](languages/m/hello-mustache.mustache) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Mustache_%28template_system%29) | |
| Mutzerium | High-level | [hello-mutzerium.mutzerium](esolang/m/hello-mutzerium.mutzerium) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mutzerium) · copied |
| MyDef | General-purpose | [hello-mydef.def](languages/m/hello-mydef.def) | No | Yes | No | | | |
| MyrtleScript | General-purpose | [hello-myrtlescript.myrtle](languages/m/hello-myrtlescript.myrtle) | No | Yes | No | | | |
| MyScript | Other esoteric | [hello-myscript.myscript](esolang/m/hello-myscript.myscript) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MyScript) · adapted |
| MySQL | Database | [hello-mysql.sql](languages/m/hello-mysql.sql) | Yes | | No | [it](https://it.wikipedia.org/wiki/MySQL) | [en](https://en.wikipedia.org/wiki/MySQL) | |
| Mystery | Other esoteric | [hello-mystery.mystery](esolang/m/hello-mystery.mystery) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mystery) · copied |
| Myth | String rewriting | [hello-myth.myth](esolang/m/hello-myth.myth) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Myth) · adapted |
| Mythryl | General-purpose | [hello-mythryl.my](languages/m/hello-mythryl.my) | No | Yes | No | | | |
| Mеmоrу | Pseudonatural | [hello-memory.memory](esolang/m/hello-memory.memory) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/M%D0%B5m%D0%BEr%D1%83) · adapted |
| <a name="letter-n"></a>Nabd | Functional | [hello-nabd.nabd](esolang/n/hello-nabd.nabd) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nabd) · copied |
| Nanoquery | General-purpose | [hello-nanoquery.nq](languages/n/hello-nanoquery.nq) | No | Yes | No | | | |
| Natural | Database | [hello-natural.nsp](languages/n/hello-natural.nsp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ADABAS) | |
| naz | Other esoteric | [hello-naz.naz](esolang/n/hello-naz.naz) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Naz) · adapted |
| NB | Other esoteric | [hello-nb.nb](esolang/n/hello-nb.nb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NB) · adapted |
| NCL | Mathematics and statistics | [hello-ncl.ncl](languages/n/hello-ncl.ncl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Centro_nazionale_per_gli_studi_atmosferici_degli_Stati_Uniti_d'America) | [en](https://en.wikipedia.org/wiki/National_Center_for_Atmospheric_Research) | |
| Neat | General-purpose | [hello-neat.nt](languages/n/hello-neat.nt) | No | Yes | No | | | |
| Nebulang | Other esoteric | [hello-nebulang.nebulang](esolang/n/hello-nebulang.nebulang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nebulang) · copied |
| Neko | General-purpose | [hello-neko.neko](languages/n/hello-neko.neko) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/NekoVM) | |
| Nemerle | General-purpose | [hello-nemerle.n](languages/n/hello-nemerle.n) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Nemerle) | |
| NetRexx | General-purpose | [hello-netrexx.nrx](languages/n/hello-netrexx.nrx) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/NetRexx) | |
| Neurosis | Other esoteric | [hello-neurosis.neurosis](esolang/n/hello-neurosis.neurosis) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Neurosis) · adapted |
| Never | General-purpose | [hello-never.nev](languages/n/hello-never.nev) | Yes | Yes | No | | | |
| NeverGonna | Pseudonatural | [hello-nevergonna.nevergonna](esolang/n/hello-nevergonna.nevergonna) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NeverGonna) · adapted |
| Nevermind | Other esoteric | [hello-nevermind.neverm](esolang/n/hello-nevermind.neverm) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Nevermind) · adapted |
| newLISP | Lisp | [hello-newlisp.nl](languages/n/hello-newlisp.nl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/NewLISP) | [en](https://en.wikipedia.org/wiki/NewLISP) | |
| NEWS | Pseudonatural | [hello-news.news](esolang/n/hello-news.news) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NEWS) · adapted |
| NewtonScript | General-purpose | [hello-newtonscript.nwt](languages/n/hello-newtonscript.nwt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/NewtonScript) | |
| nginx configuration | Build and configuration | [hello-nginx.conf](languages/n/hello-nginx.conf) | Yes | | No | [it](https://it.wikipedia.org/wiki/Nginx) | [en](https://en.wikipedia.org/wiki/Nginx) | |
| NGS (Next Generation Shell) | Shell | [hello-ngs.ngs](languages/n/hello-ngs.ngs) | Yes | Yes | No | | | |
| Ni | Brainfuck family | [hello-ni.nic](esolang/n/hello-ni.nic) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ni) · adapted |
| Nial | Mathematics and statistics | [hello-nial.ndf](languages/n/hello-nial.ndf) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Nial) | |
| Nickel | Build and configuration | [hello-nickel.ncl](languages/n/hello-nickel.ncl) | Yes | Yes | No | | | |
| Nickle | Mathematics and statistics | [hello-nickle.5c](languages/n/hello-nickle.5c) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Keith_Packard) | |
| Niflheim | High-level | [hello-niflheim.niflheim](esolang/n/hello-niflheim.niflheim) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Niflheim) · adapted |
| Nim | General-purpose | [hello-nim.nim](languages/n/hello-nim.nim) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Nim_%28programming_language%29) | |
| Nine | Other esoteric | [hello-nine.nine](esolang/n/hello-nine.nine) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nine) · adapted |
| Ninja | Build and configuration | [hello-ninja.ninja](languages/n/hello-ninja.ninja) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Ninja_%28build_system%29) | |
| Nit | General-purpose | [hello-nit.nit](languages/n/hello-nit.nit) | No | Yes | No | | | |
| Nix | Build and configuration | [hello-nix.nix](languages/n/hello-nix.nix) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Nix_%28package_manager%29) | |
| NLP++ | Text processing and editors | [hello-nlp-plus-plus.nlp](languages/n/hello-nlp-plus-plus.nlp) | No | Yes | No | | | |
| NO WAY? NO WAY! | Pseudonatural | [hello-no-way.noway](esolang/n/hello-no-way.noway) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NO_WAY%3F_NO_WAY%21) · copied |
| №28 | Output only | [hello-numero-28.numero28](esolang/n/hello-numero-28.numero28) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%84%9628) · adapted |
| noCap | Output only | [hello-nocap.nocap](esolang/n/hello-nocap.nocap) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NoCap) · adapted |
| NoComment | Stack-based | [hello-nocomment.noc](esolang/n/hello-nocomment.noc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NoComment) · adapted |
| NoError | Stack-based | [hello-noerror.noerror](esolang/n/hello-noerror.noerror) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/NoError) · adapted |
| Nom | Text processing and editors | [hello-nom.nom](languages/n/hello-nom.nom) | No | Yes | No | | | |
| Nomad | Functional | [hello-nomad.nomad](esolang/n/hello-nomad.nomad) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Nomad) · adapted |
| Nondescript | Stack-based | [hello-nondescript.ndsc](esolang/n/hello-nondescript.ndsc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nondescript) · adapted |
| Nonstraightforward | High-level | [hello-nonstraightforward.nstrfwd](esolang/n/hello-nonstraightforward.nstrfwd) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nonstraightforward) · copied |
| nope | Output only | [hello-nope.nope](esolang/n/hello-nope.nope) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nope) · adapted |
| Nope! | Brainfuck family | [hello-nope-bang.nopebang](esolang/n/hello-nope-bang.nopebang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nope%21) · adapted |
| Nor-Graf | Joke | [hello-nor-graf.norgraf](esolang/n/hello-nor-graf.norgraf) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Nor-Graf) · adapted |
| NoRAL | Low-level | [hello-noral.noral](esolang/n/hello-noral.noral) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/NoRAL) · adapted |
| Not Python | Other esoteric | [hello-not-python.notpython](esolang/n/hello-not-python.notpython) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Not_Python) · copied |
| NOTE | Other esoteric | [hello-note.note](esolang/n/hello-note.note) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NOTE) · copied |
| noweb | Text processing and editors | [hello-noweb.nw](languages/n/hello-noweb.nw) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Noweb) | |
| NQP | General-purpose | [hello-nqp.nqp](languages/n/hello-nqp.nqp) | Yes | Yes | No | | | |
| Nqubl | Queue-based | [hello-nqubl.nqubl](esolang/n/hello-nqubl.nqubl) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Nqubl) · copied |
| NSE (Nmap Scripting Engine) | Text processing and editors | [hello-nse.nse](languages/n/hello-nse.nse) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Nmap) | [en](https://en.wikipedia.org/wiki/Nmap) | |
| NSIS | Build and configuration | [hello-nsis.nsi](languages/n/hello-nsis.nsi) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Nullsoft#Nullsoft_Scriptable_Install_System) | |
| NTCM | Cell-based | [hello-ntcm.ntcm](esolang/n/hello-ntcm.ntcm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NTCM) · copied |
| Nu (Objective-C Lisp) | Lisp | [hello-nu-lisp.nu](languages/n/hello-nu-lisp.nu) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Nu_%28programming_language%29) | |
| NULL-NONE NOTHING | Brainfuck family | [hello-null-none-nothing.nullnonenothing](esolang/n/hello-null-none-nothing.nullnonenothing) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/NULL-NONE_NOTHING) · adapted |
| Numbat | Mathematics and statistics | [hello-numbat.nbt](languages/n/hello-numbat.nbt) | Yes | Yes | No | | | |
| Numberfuck | Brainfuck family | [hello-numberfuck.numberfuck](esolang/n/hello-numberfuck.numberfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Numberfuck) · adapted |
| Numberix | Two-dimensional | [hello-numberix.numberix](esolang/n/hello-numberix.numberix) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Numberix) · adapted |
| Numbers | Stack-based | [hello-numbers.nums](esolang/n/hello-numbers.nums) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Numbers) · adapted |
| Numeric | Other esoteric | [hello-numeric.numeric](esolang/n/hello-numeric.numeric) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Numeric) · adapted |
| Numeric Batch | String rewriting | [hello-numeric-batch.bat](esolang/n/hello-numeric-batch.bat) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Numeric_Batch) · adapted |
| Numflow | Low-level | [hello-numflow.nf](esolang/n/hello-numflow.nf) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Numflow) · adapted |
| NumSym | Stack-based | [hello-numsym.numsym](esolang/n/hello-numsym.numsym) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/NumSym) · adapted |
| Nunjucks | Template | [hello-nunjucks.njk](languages/n/hello-nunjucks.njk) | Yes | Yes | No | | | |
| Nushell | Shell | [hello-nushell.nu](languages/n/hello-nushell.nu) | Yes | Yes | No | | | |
| Nutmeg (ngspice) | Hardware and GPU | [hello-nutmeg.cir](languages/n/hello-nutmeg.cir) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Ngspice) | |
| Nutt | General-purpose | [hello-nutt.nutt](languages/n/hello-nutt.nutt) | No | Yes | No | | | |
| nya&#126; | Output only | [hello-nya.nya](esolang/n/hello-nya.nya) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Nya%7E) · copied |
| Nya&#126;&#42;kwrgsfish+-HQ9&#96;&#58;'&#34;rbtAzxdi8 | High-level | [hello-nya-kwrgsfish-hq9.nyatc](esolang/n/hello-nya-kwrgsfish-hq9.nyatc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nya%7E%2Akwrgsfish%2B-HQ9%60:%27%22rbtAzxdi8) · copied |
| nya&#126;rgs | Other esoteric | [hello-nyargs.nyargs](esolang/n/hello-nyargs.nyargs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nya%7Ergs) · adapted |
| NyaScript | Brainfuck family | [hello-nyascript.nyascript](esolang/n/hello-nyascript.nyascript) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NyaScript) · adapted |
| Nybbleist | Other esoteric | [hello-nybbleist.nybbleist](esolang/n/hello-nybbleist.nybbleist) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nybbleist) · adapted |
| Nymal | Joke | [hello-nymal.nymal](esolang/n/hello-nymal.nymal) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nymal) · adapted |
| Nyquist | Lisp | [hello-nyquist.lsp](languages/n/hello-nyquist.lsp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Nyquist_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Nyquist_%28programming_language%29) | |
| <a name="letter-o"></a>O | Other esoteric | [hello-o.ogc](esolang/o/hello-o.ogc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/O) · adapted |
| O(א₀) | Stack-based | [hello-o-aleph-null.oalephnull](esolang/o/hello-o-aleph-null.oalephnull) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/O%28%D7%90%E2%82%80%29) · adapted |
| Oak | High-level | [hello-oak.oak](esolang/o/hello-oak.oak) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Oak) · adapted |
| Oak (oaklang.org) | General-purpose | [hello-oaklang.oak](languages/o/hello-oaklang.oak) | Yes | Yes | No | | | |
| Oberon-07 | General-purpose | [hello-oberon-07.obn](languages/o/hello-oberon-07.obn) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Oberon_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Oberon_%28programming_language%29) | |
| Oberon-2 | General-purpose | [hello-oberon-2.ob2](languages/o/hello-oberon-2.ob2) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Oberon-2) | |
| Objeck | General-purpose | [hello-objeck.obs](languages/o/hello-objeck.obs) | No | Yes | No | | | |
| Object (programming language) | Other esoteric | [hello-object.object](esolang/o/hello-object.object) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Object_%28programming_language%29) · adapted |
| Object Icon | General-purpose | [hello-object-icon.icn](languages/o/hello-object-icon.icn) | No | Yes | No | | | |
| Object oriented Thue | String rewriting | [hello-object-oriented-thue.oot](esolang/o/hello-object-oriented-thue.oot) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Object_oriented_Thue) · adapted |
| Objective-C | General-purpose | [hello-objective-c.m](languages/o/hello-objective-c.m) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Objective-C) | [en](https://en.wikipedia.org/wiki/Objective-C) | |
| Objective-C++ | General-purpose | [hello-objective-cpp.mm](languages/o/hello-objective-cpp.mm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Objective-C) | [en](https://en.wikipedia.org/wiki/Objective-C) | |
| ObjLang | Functional | [hello-objlang.objlang](esolang/o/hello-objlang.objlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ObjLang) · adapted |
| OCaml | General-purpose | [hello-ocaml.ml](languages/o/hello-ocaml.ml) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/OCaml) | [en](https://en.wikipedia.org/wiki/OCaml) | |
| ocamllex | Parser generator | [hello-ocamllex.mll](languages/o/hello-ocamllex.mll) | Yes | Yes | No | | | |
| ocamlyacc | Parser generator | [hello-ocamlyacc.mly](languages/o/hello-ocamlyacc.mly) | Yes | Yes | No | | | |
| occam | General-purpose | [hello-occam.occ](languages/o/hello-occam.occ) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Occam_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Occam_%28programming_language%29) | |
| Odin | General-purpose | [hello-odin.odin](languages/o/hello-odin.odin) | Yes | Yes | No | | | |
| Offset | Output only | [hello-offset.offset](esolang/o/hello-offset.offset) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Offset) · adapted |
| Oforth | General-purpose | [hello-oforth.of](languages/o/hello-oforth.of) | No | Yes | No | | | |
| Ogú | Other esoteric | [hello-ogu.ogu](esolang/o/hello-ogu.ogu) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Og%C3%BA) · adapted |
| Oh, fuck! | Brainfuck family | [hello-oh-fuck.ohfuck](esolang/o/hello-oh-fuck.ohfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Oh,_fuck%21) · copied |
| OIL | Cell-based | [hello-oil.oil](esolang/o/hello-oil.oil) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/OIL) · adapted |
| oksh | Shell | [hello-oksh.ksh](languages/o/hello-oksh.ksh) | Yes | Yes | No | | | |
| Ol (Otus Lisp) | Lisp | [hello-ol.ol](languages/o/hello-ol.ol) | Yes | Yes | No | | | |
| Oli | General-purpose | [hello-oli.oli](languages/o/hello-oli.oli) | No | Yes | No | | | |
| OLNMLN | Other esoteric | [hello-olnmln.olnmln](esolang/o/hello-olnmln.olnmln) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/OLNMLN) · adapted |
| Omegaplex | Two-dimensional | [hello-omegaplex.omegaplex](esolang/o/hello-omegaplex.omegaplex) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Omegaplex) · adapted |
| Omgrofl | Joke | [hello-omgrofl.omgrofl](languages/o/hello-omgrofl.omgrofl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Omgrofl) · adapted |
| Omicron | Cell-based | [hello-omicron.omi](esolang/o/hello-omicron.omi) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Omicron) · adapted |
| One Command Programming Language(OCPL) | Other esoteric | [hello-one-command-programming-language.ocpl](esolang/o/hello-one-command-programming-language.ocpl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/One_Command_Programming_Language%28OCPL%29) · adapted |
| OneFuck | Brainfuck family | [hello-onefuck.onefuck](esolang/o/hello-onefuck.onefuck) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/OneFuck) · adapted |
| Onyx (PostScript family) | General-purpose | [hello-onyx-stack.nx](languages/o/hello-onyx-stack.nx) | No | Yes | No | | | |
| Onyx (WebAssembly) | General-purpose | [hello-onyx.onyx](languages/o/hello-onyx.onyx) | No | Yes | No | | | |
| ooc | General-purpose | [hello-ooc.ooc](languages/o/hello-ooc.ooc) | No | Yes | No | | | |
| ooh | Output only | [hello-ooh.ooh](esolang/o/hello-ooh.ooh) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Ooh) · adapted |
| Ook! | Brainfuck family | [hello-ook.ook](languages/o/hello-ook.ook) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Esoteric_programming_language#Parody_and_spoof) | [Esolang](https://esolangs.org/wiki/Ook%21) · adapted |
| OOLANG | Stack-based | [hello-oolang.oolang](esolang/o/hello-oolang.oolang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/OOLANG) · adapted |
| OOTPL | High-level | [hello-ootpl.ootpl](esolang/o/hello-ootpl.ootpl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/OOTPL) · adapted |
| Op | Low-level | [hello-op.op](esolang/o/hello-op.op) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Op) · adapted |
| Opcode | Brainfuck family | [hello-opcode.opcode](esolang/o/hello-opcode.opcode) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Opcode) · adapted |
| Open Object Rexx | General-purpose | [hello-oorexx.rex](languages/o/hello-oorexx.rex) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Object_REXX) | [en](https://en.wikipedia.org/wiki/Object_REXX) | |
| OpenCL C | Hardware and GPU | [hello-opencl.cl](languages/o/hello-opencl.cl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/OpenCL) | [en](https://en.wikipedia.org/wiki/OpenCL) | |
| OpenEdge ABL (Progress) | Database | [hello-openedge-abl.p](languages/o/hello-openedge-abl.p) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/OpenEdge_Advanced_Business_Language) | |
| OpenLisp | Lisp | [hello-openlisp.lsp](languages/o/hello-openlisp.lsp) | No | Yes | No | | | |
| OpenSCAD | Graphics, audio and diagrams | [hello-openscad.scad](languages/o/hello-openscad.scad) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/OpenSCAD) | [en](https://en.wikipedia.org/wiki/OpenSCAD) | |
| OPL | General-purpose | [hello-opl.opl](languages/o/hello-opl.opl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Open_Programming_Language) | |
| OPL (CPLEX) | Logic and proofs | [hello-opl-cplex.mod](languages/o/hello-opl-cplex.mod) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Optimization_Programming_Language) | |
| OPML | Markup and styling | [hello-opml.opml](languages/o/hello-opml.opml) | Yes | No | No | [it](https://it.wikipedia.org/wiki/OPML) | [en](https://en.wikipedia.org/wiki/OPML) | |
| OPS5 | Logic and proofs | [hello-ops5.ops](languages/o/hello-ops5.ops) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/OPS5) | |
| Org mode | Markup and styling | [hello-org-mode.org](languages/o/hello-org-mode.org) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Org-mode) | |
| ORK | Pseudonatural | [hello-ork.ork](esolang/o/hello-ork.ork) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ORK) · copied |
| Orthagonal | Two-dimensional | [hello-orthagonal.orthagonal](esolang/o/hello-orthagonal.orthagonal) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Orthagonal) · adapted |
| OSE | Other esoteric | [hello-ose.ose](esolang/o/hello-ose.ose) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/OSE) · adapted |
| OUI | Other esoteric | [hello-oui.oui](esolang/o/hello-oui.oui) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/OUI) · adapted |
| Ouroboros | Two-dimensional | [hello-ouroboros.ouroboros](esolang/o/hello-ouroboros.ouroboros) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Ouroboros) · adapted |
| Output | Pseudonatural | [hello-output.output](esolang/o/hello-output.output) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Output) · adapted |
| Owl Lisp | Lisp | [hello-owl-lisp.scm](languages/o/hello-owl-lisp.scm) | No | Yes | No | | | |
| Ox | Mathematics and statistics | [hello-ox.ox](languages/o/hello-ox.ox) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Ox_%28programming_language%29) | |
| OxygenBasic | BASIC | [hello-oxygenbasic.o2bas](languages/o/hello-oxygenbasic.o2bas) | No | Yes | No | | | |
| Oxygene | General-purpose | [hello-oxygene.pas](languages/o/hello-oxygene.pas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Oxygene_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Oxygene_%28programming_language%29) | |
| Oz (Mozart) | General-purpose | [hello-oz.oz](languages/o/hello-oz.oz) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Oz_%28programming_language%29) | |
| Ozone | Stack-based | [hello-ozone.ozone](esolang/o/hello-ozone.ozone) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ozone) · adapted |
| <a name="letter-p"></a>P | Stack-based | [hello-p.p](esolang/p/hello-p.p) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/P) · adapted |
| P1eq | Other esoteric | [hello-p1eq.p1eq](esolang/p/hello-p1eq.p1eq) | Yes | | Yes | | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#Arithmetic-based_Turing-complete_machines) | [Esolang](https://esolangs.org/wiki/P1eq) · adapted |
| Pab | Joke | [hello-pab.pab](esolang/p/hello-pab.pab) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Pab) · adapted |
| PAC | Other esoteric | [hello-pac.pac](esolang/p/hello-pac.pac) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PAC) · adapted |
| Packlang | Other esoteric | [hello-packlang.packlang](esolang/p/hello-packlang.packlang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Packlang) · adapted |
| Pain | Queue-based | [hello-pain.pain](esolang/p/hello-pain.pain) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pain) · adapted |
| Pair | Functional | [hello-pair.txt](esolang/p/hello-pair.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pair) · adapted |
| Pairpointing | Low-level | [hello-pairpointing.pairpointing](esolang/p/hello-pairpointing.pairpointing) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pairpointing) · copied |
| Palette | Other esoteric | [hello-palette.palette](esolang/p/hello-palette.palette) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Palette) · adapted |
| Palindrome (language) | Joke | [hello-palindrome.palindrome](esolang/p/hello-palindrome.palindrome) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Palindrome_%28language%29) · adapted |
| Pancake | Themed | [hello-pancake.pancake](esolang/p/hello-pancake.pancake) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Pancake) · adapted |
| Pancake Stack | Pseudonatural | [hello-pancake-stack.pancakestack](esolang/p/hello-pancake-stack.pancakestack) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pancake_Stack) · adapted |
| Pancode | Stack-based | [hello-pancode.pancode](esolang/p/hello-pancode.pancode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pancode) · copied |
| Papyrus (Skyrim) | Games and interactive fiction | [hello-papyrus.psc](languages/p/hello-papyrus.psc) | No | Yes | No | | | |
| Parenthesis Hell | Other esoteric | [hello-parenthesis-hell.parenthesishell](esolang/p/hello-parenthesis-hell.parenthesishell) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Parenthesis_Hell) · adapted |
| Parenthesys | Functional | [hello-parenthesys.parenthesys](esolang/p/hello-parenthesys.parenthesys) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Parenthesys) · copied |
| Parenthetic | Functional | [hello-parenthetic.p](esolang/p/hello-parenthetic.p) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Parenthetic) · adapted |
| PARI/GP | Mathematics and statistics | [hello-pari-gp.gp](languages/p/hello-pari-gp.gp) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/PARI%2FGP) | |
| Parnassus | Other esoteric | [hello-parnassus.parnassus](esolang/p/hello-parnassus.parnassus) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Parnassus) · adapted |
| Parrot PIR | Assembly and bytecode | [hello-parrot-pir.pir](languages/p/hello-parrot-pir.pir) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Parrot_intermediate_representation) | |
| Partitioned | Golfing | [hello-partitioned.partitioned](esolang/p/hello-partitioned.partitioned) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Partitioned) · adapted |
| Pascal | General-purpose | [hello-pascal.pas](languages/p/hello-pascal.pas) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Pascal_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Pascal_%28programming_language%29) | |
| PascalABC.NET | General-purpose | [hello-pascalabc-net.pas](languages/p/hello-pascalabc-net.pas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PascalABC.NET) | |
| PASM (Parrot assembly) | Assembly and bytecode | [hello-pasm.pasm](languages/p/hello-pasm.pasm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Parrot_assembly_language) | |
| Past Tense | Other esoteric | [hello-past-tense.pasttense](esolang/p/hello-past-tense.pasttense) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Past_Tense) · adapted |
| Path | Two-dimensional | [hello-path.path](esolang/p/hello-path.path) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Path) · adapted |
| Pawn | General-purpose | [hello-pawn.pwn](languages/p/hello-pawn.pwn) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Pawn_%28linguaggio%29) | | |
| pbrain | Brainfuck family | [hello-pbrain.pbrain](esolang/p/hello-pbrain.pbrain) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pbrain) |
| PDA-er | Stack-based | [hello-pda-er.pdaer](esolang/p/hello-pda-er.pdaer) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/PDA-er) · copied |
| PDAsephone | Stack-based | [hello-pdasephone.pdasephone](esolang/p/hello-pdasephone.pdasephone) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PDAsephone) · adapted |
| PDF | Markup and styling | [hello-pdf.pdf](languages/p/hello-pdf.pdf) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Portable_Document_Format) | [en](https://en.wikipedia.org/wiki/PDF) | |
| Pebble | General-purpose | [hello-pebble.peb](languages/p/hello-pebble.peb) | No | Yes | No | | | |
| Peggy | Parser generator | [hello-peggy.peggy](languages/p/hello-peggy.peggy) | No | Yes | No | | | |
| PeopleCode | General-purpose | [hello-peoplecode.ppl](languages/p/hello-peoplecode.ppl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PeopleCode) | |
| Pep &#38; Chz | Brainfuck family | [hello-pep-and-chz.pepandchz](esolang/p/hello-pep-and-chz.pepandchz) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pep_%26_Chz) · adapted |
| Pepe | Themed | [hello-pepe.pepe](esolang/p/hello-pepe.pepe) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pepe) · adapted |
| Pepsi in a Coca-Cola Glass | Other esoteric | [hello-pepsi-in-a-coca-cola-glass.piaccg](esolang/p/hello-pepsi-in-a-coca-cola-glass.piaccg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Pepsi_in_a_Coca-Cola_Glass) · adapted |
| PepsiScript | General-purpose | [hello-pepsiscript.pepsi](languages/p/hello-pepsiscript.pepsi) | No | Yes | No | | | |
| Peri | General-purpose | [hello-peri.upu](languages/p/hello-peri.upu) | No | Yes | No | | | |
| Perl | General-purpose | [hello-perl.pl](languages/p/hello-perl.pl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Perl) | [en](https://en.wikipedia.org/wiki/Perl) | [Esolang](https://esolangs.org/wiki/Perl) |
| Pewlang | Brainfuck family | [hello-pewlang.pewlang](esolang/p/hello-pewlang.pewlang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pewlang) · adapted |
| Peylang | General-purpose | [hello-peylang.pey](languages/p/hello-peylang.pey) | No | Yes | No | | | |
| PhantomPL | Other esoteric | [hello-phantompl.phantompl](esolang/p/hello-phantompl.phantompl) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/PhantomPL) · adapted |
| Pharo | General-purpose | [hello-pharo.st](languages/p/hello-pharo.st) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Pharo) | |
| PhD | Other esoteric | [hello-phd.txt](esolang/p/hello-phd.txt) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/PhD) · adapted |
| Phel | Lisp | [hello-phel.phel](languages/p/hello-phel.phel) | No | Yes | No | | | |
| Phi | Brainfuck family | [hello-phi.phi](esolang/p/hello-phi.phi) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Phi) · adapted |
| Phile | Other esoteric | [hello-phile.phile](esolang/p/hello-phile.phile) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Phile) · adapted |
| Phix | General-purpose | [hello-phix.exw](languages/p/hello-phix.exw) | No | Yes | No | | | |
| PHL | General-purpose | [hello-phl.phl](languages/p/hello-phl.phl) | No | Yes | No | | | |
| PHL 1.0 | Other esoteric | [hello-phl-1-0.phl](esolang/p/hello-phl-1-0.phl) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/PHL_1.0) · adapted |
| PHP | General-purpose | [hello-php.php](languages/p/hello-php.php) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PHP) | [en](https://en.wikipedia.org/wiki/PHP) | |
| Phurb | Joke | [hello-phurb.phurb](esolang/p/hello-phurb.phurb) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Phurb) · adapted |
| PIC | Graphics, audio and diagrams | [hello-pic.pic](languages/p/hello-pic.pic) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/PIC_%28markup_language%29) | |
| Picat | Logic and proofs | [hello-picat.pi](languages/p/hello-picat.pi) | Yes | Yes | No | | | |
| Pick BASIC | Database | [hello-pick-basic.bp](languages/p/hello-pick-basic.bp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Pick_operating_system) | |
| Pico | Brainfuck family | [hello-pico.pico](esolang/p/hello-pico.pico) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pico) · adapted |
| PICO-8 | Games and interactive fiction | [hello-pico-8.p8](languages/p/hello-pico-8.p8) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PICO-8) | |
| PicoLisp | Lisp | [hello-picolisp.l](languages/p/hello-picolisp.l) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/PicoLisp) | |
| Pict | General-purpose | [hello-pict.pi](languages/p/hello-pict.pi) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Pict_%28programming_language%29) | |
| Pieces | Brainfuck family | [hello-pieces.pieces](esolang/p/hello-pieces.pieces) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pieces) · adapted |
| Piet | Two-dimensional | [hello-piet.png](languages/p/hello-piet.png) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Esoteric_programming_language#Piet) | [Esolang](https://esolangs.org/wiki/Piet) |
| pigs | Output only | [hello-pigs-warzokernst135.pigs](esolang/p/hello-pigs-warzokernst135.pigs) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Pigs) · adapted |
| PIGS | Other esoteric | [hello-pigs.pigs](esolang/p/hello-pigs.pigs) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PIGS) · copied |
| Pikalang | Brainfuck family | [hello-pikalang.pokeball](languages/p/hello-pikalang.pokeball) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pikalang) · adapted |
| Pike | General-purpose | [hello-pike.pike](languages/p/hello-pike.pike) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Pike_%28programming_language%29) | |
| Pile | Stack-based | [hello-pile.pile](esolang/p/hello-pile.pile) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Pile) · adapted |
| PILOT | General-purpose | [hello-pilot.pilot](languages/p/hello-pilot.pilot) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PILOT) | |
| Pineapple on Pizza | Other esoteric | [hello-pineapple-on-pizza.pineappleonpizza](esolang/p/hello-pineapple-on-pizza.pineappleonpizza) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pineapple_on_Pizza) · adapted |
| PingPong | Two-dimensional | [hello-pingpong.pingpong](esolang/p/hello-pingpong.pingpong) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PingPong) · adapted |
| Pip | Golfing | [hello-pip.pip](languages/p/hello-pip.pip) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pip) |
| Piping | Other esoteric | [hello-piping.piping](esolang/p/hello-piping.piping) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Piping) · adapted |
| Piquant | Other esoteric | [hello-piquant.piquant](esolang/p/hello-piquant.piquant) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Piquant) · adapted |
| Pit | Low-level | [hello-pit.pit](esolang/p/hello-pit.pit) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pit) · copied |
| pith | Stack-based | [hello-pith.ph](esolang/p/hello-pith.ph) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pith) · adapted |
| Pixilang | Graphics, audio and diagrams | [hello-pixilang.pixi](languages/p/hello-pixilang.pixi) | No | Yes | No | | | |
| Pizza Delivery | Themed | [hello-pizza-delivery.pizzadelivery](esolang/p/hello-pizza-delivery.pizzadelivery) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Pizza_Delivery) · adapted |
| Pkl | Build and configuration | [hello-pkl.pkl](languages/p/hello-pkl.pkl) | Yes | Yes | No | | | |
| PL/I | General-purpose | [hello-pli.pli](languages/p/hello-pli.pli) | No | Yes | No | [it](https://it.wikipedia.org/wiki/PL%2FI) | [en](https://en.wikipedia.org/wiki/PL%2FI) | |
| PL/M | General-purpose | [hello-pl-m.plm](languages/p/hello-pl-m.plm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/PL/M) | [en](https://en.wikipedia.org/wiki/PL/M) | |
| PL/Perl | Database | [hello-plperl.sql](languages/p/hello-plperl.sql) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PL/Perl) | |
| PL/pgSQL | Database | [hello-plpgsql.sql](languages/p/hello-plpgsql.sql) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PL/pgSQL) | [en](https://en.wikipedia.org/wiki/PL/pgSQL) | |
| PL/Python | Database | [hello-plpython.sql](languages/p/hello-plpython.sql) | No | Yes | No | | | |
| PL/SQL | Database | [hello-plsql.pls](languages/p/hello-plsql.pls) | No | Yes | No | [it](https://it.wikipedia.org/wiki/PL%2FSQL) | [en](https://en.wikipedia.org/wiki/PL%2FSQL) | |
| PL/Tcl | Database | [hello-pltcl.sql](languages/p/hello-pltcl.sql) | No | Yes | No | | | |
| Plain English | General-purpose | [hello-plain-english.txt](languages/p/hello-plain-english.txt) | No | Yes | No | | | |
| Planes | Two-dimensional | [hello-planes.planes](esolang/p/hello-planes.planes) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Planes) · adapted |
| PlantUML | Graphics, audio and diagrams | [hello-plantuml.puml](languages/p/hello-plantuml.puml) | Yes | | No | | [en](https://en.wikipedia.org/wiki/PlantUML) | |
| Platts | Low-level | [hello-platts.platts](esolang/p/hello-platts.platts) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Platts) · adapted |
| Playerlang | Two-dimensional | [hello-playerlang.playerlang](esolang/p/hello-playerlang.playerlang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Playerlang) · adapted |
| Plea | High-level | [hello-plea.plea](esolang/p/hello-plea.plea) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Plea) · adapted |
| plts | Output only | [hello-plts.plts](esolang/p/hello-plts.plts) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Plts) · adapted |
| Plumlang | General-purpose | [hello-plumlang.plum](languages/p/hello-plumlang.plum) | No | Yes | No | | | |
| PlusOrOutput | Output only | [hello-plusoroutput.plusoroutput](esolang/p/hello-plusoroutput.plusoroutput) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/PlusOrOutput) · adapted |
| Pluto | General-purpose | [hello-pluto.pluto](languages/p/hello-pluto.pluto) | No | Yes | No | | | |
| PNID | Brainfuck family | [hello-pnid.pnid](esolang/p/hello-pnid.pnid) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PNID) · adapted |
| Pod | Markup and styling | [hello-pod.pod](languages/p/hello-pod.pod) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Plain_Old_Documentation) | |
| POGAACK | Brainfuck family | [hello-pogaack.pogaack](languages/p/hello-pogaack.pogaack) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/POGAACK) |
| PoGo | Two-dimensional | [hello-pogo.pogo](esolang/p/hello-pogo.pogo) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PoGo) · copied |
| Point | Stack-based | [hello-point.pnt](esolang/p/hello-point.pnt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Point) · adapted |
| PointerB | Other esoteric | [hello-pointerb.pointerb](esolang/p/hello-pointerb.pointerb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PointerB) · adapted |
| PointerTape | Cell-based | [hello-pointertape.pointertape](esolang/p/hello-pointertape.pointertape) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/PointerTape) · copied |
| Pointing | Low-level | [hello-pointing.pointing](esolang/p/hello-pointing.pointing) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pointing) · copied |
| Pointless. | Other esoteric | [hello-pointless.pointless](esolang/p/hello-pointless.pointless) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pointless.) · adapted |
| Pointstack | Stack-based | [hello-pointstack.pointstack](esolang/p/hello-pointstack.pointstack) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Pointstack) · adapted |
| Pointy | Low-level | [hello-pointy.pointy](esolang/p/hello-pointy.pointy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pointy) · copied |
| Poison | Other esoteric | [hello-poison.poison](esolang/p/hello-poison.poison) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Poison) · adapted |
| Polynomix | High-level | [hello-polynomix.plx](esolang/p/hello-polynomix.plx) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Polynomix) · copied |
| Pony | General-purpose | [hello-pony.pony](languages/p/hello-pony.pony) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Pony_%28programming_language%29) | |
| Poohbear | Cell-based | [hello-poohbear.pb](esolang/p/hello-poohbear.pb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Poohbear) · adapted |
| POP-11 | General-purpose | [hello-pop-11.p](languages/p/hello-pop-11.p) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/POP-11) | |
| PopFuck | Brainfuck family | [hello-popfuck.popfuck](esolang/p/hello-popfuck.popfuck) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/PopFuck) · copied |
| Pops Are Overrated | Stack-based | [hello-pops-are-overrated.popsareoverrated](esolang/p/hello-pops-are-overrated.popsareoverrated) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pops_Are_Overrated) · adapted |
| Portable Standard Lisp | Lisp | [hello-psl.sl](languages/p/hello-psl.sl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Portable_Standard_Lisp) | |
| Ports | Other esoteric | [hello-ports.ports](esolang/p/hello-ports.ports) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ports) · adapted |
| Portugol | General-purpose | [hello-portugol.por](languages/p/hello-portugol.por) | No | Yes | No | | | |
| POSIX shell | Shell | [hello-sh.sh](languages/s/hello-sh.sh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Bourne_shell) | [en](https://en.wikipedia.org/wiki/Bourne_shell) | |
| Posthumousfuck | Brainfuck family | [hello-posthumousfuck.posthumousfuck](esolang/p/hello-posthumousfuck.posthumousfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Posthumousfuck) · adapted |
| PostScript | Graphics, audio and diagrams | [hello-postscript.ps](languages/p/hello-postscript.ps) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PostScript) | [en](https://en.wikipedia.org/wiki/PostScript) | |
| PostScriptum | Pseudonatural | [hello-postscriptum.postscriptum](esolang/p/hello-postscriptum.postscriptum) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PostScriptum) · adapted |
| Potato salad | Joke | [hello-potato-salad.sps](esolang/p/hello-potato-salad.sps) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Potato_salad) · adapted |
| potatoscript | Other esoteric | [hello-potatoscript.potatoscript](esolang/p/hello-potatoscript.potatoscript) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Potatoscript) · adapted |
| Potion | General-purpose | [hello-potion.pn](languages/p/hello-potion.pn) | No | Yes | No | | | |
| POV-Ray | Graphics, audio and diagrams | [hello-pov-ray.pov](languages/p/hello-pov-ray.pov) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/POV-Ray) | [en](https://en.wikipedia.org/wiki/POV-Ray) | |
| Power Query M | Database | [hello-power-query.pq](languages/p/hello-power-query.pq) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Power_Query) | [en](https://en.wikipedia.org/wiki/Power_Query) | |
| PowerBASIC | BASIC | [hello-powerbasic.bas](languages/p/hello-powerbasic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PowerBASIC) | |
| Powerlist | Functional | [hello-powerlist.powerlist](esolang/p/hello-powerlist.powerlist) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Powerlist) · adapted |
| PowerScript (PowerBuilder) | General-purpose | [hello-powerscript.srs](languages/p/hello-powerscript.srs) | No | Yes | No | [it](https://it.wikipedia.org/wiki/PowerBuilder) | [en](https://en.wikipedia.org/wiki/PowerBuilder) | |
| PowerShell | Shell | [hello-powershell.ps1](languages/p/hello-powershell.ps1) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PowerShell) | [en](https://en.wikipedia.org/wiki/PowerShell) | |
| Poy | Joke | [hello-poy.poy](esolang/p/hello-poy.poy) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Poy) · adapted |
| Praat | Mathematics and statistics | [hello-praat.praat](languages/p/hello-praat.praat) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Praat) | [en](https://en.wikipedia.org/wiki/Praat) | |
| Premake | Build and configuration | [hello-premake.lua](languages/p/hello-premake.lua) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Premake) | |
| Preproc | Themed | [hello-preproc.preproc](esolang/p/hello-preproc.preproc) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Preproc) · copied |
| PRG | High-level | [hello-prg.prg](esolang/p/hello-prg.prg) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/PRG) · adapted |
| PriLogic | Queue-based | [hello-prilogic.prilogic](esolang/p/hello-prilogic.prilogic) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/PriLogic) · copied |
| Print | Other esoteric | [hello-print.print](esolang/p/hello-print.print) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Print) · adapted |
| Print Function Deluxe | Other esoteric | [hello-print-function-deluxe.pfd](esolang/p/hello-print-function-deluxe.pfd) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Print_Function_Deluxe) · adapted |
| Problemang Sikat | Golfing | [hello-problemang-sikat.problemangsikat](esolang/p/hello-problemang-sikat.problemangsikat) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Problemang_Sikat) · copied |
| Procedural Footnote Language | String rewriting | [hello-procedural-footnote-language.pfl](esolang/p/hello-procedural-footnote-language.pfl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Procedural_Footnote_Language) · copied |
| Procedure | Pseudonatural | [hello-procedure.procedure](esolang/p/hello-procedure.procedure) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Procedure) · adapted |
| Processing | Graphics, audio and diagrams | [hello-processing.pde](languages/p/hello-processing.pde) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Processing) | [en](https://en.wikipedia.org/wiki/Processing) | |
| ProDOS | Shell | [hello-prodos.pdos](languages/p/hello-prodos.pdos) | No | Yes | No | | | |
| Prolix | Other esoteric | [hello-prolix.prlx](esolang/p/hello-prolix.prlx) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Prolix) · adapted |
| Prolog | Logic and proofs | [hello-prolog.pro](languages/p/hello-prolog.pro) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Prolog) | [en](https://en.wikipedia.org/wiki/Prolog) | |
| PROMAL | General-purpose | [hello-promal.s](languages/p/hello-promal.s) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PROMAL) | |
| Promela | Logic and proofs | [hello-promela.pml](languages/p/hello-promela.pml) | Yes | No | No | [it](https://it.wikipedia.org/wiki/PROMELA) | [en](https://en.wikipedia.org/wiki/Promela) | |
| Protogen | Low-level | [hello-protogen.protogen](esolang/p/hello-protogen.protogen) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Protogen) · adapted |
| PSTF | Other esoteric | [hello-pstf.pstf](esolang/p/hello-pstf.pstf) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/PSTF) · adapted |
| PTSL | Stack-based | [hello-ptsl.ptsl](esolang/p/hello-ptsl.ptsl) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/PTSL) · adapted |
| Pug | Template | [hello-pug.pug](languages/p/hello-pug.pug) | No | Yes | No | | | |
| Punctuation | Other esoteric | [hello-punctuation.punctuation](esolang/p/hello-punctuation.punctuation) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Punctuation) · adapted |
| Punktuation | Two-dimensional | [hello-punktuation.punktuation](esolang/p/hello-punktuation.punktuation) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Punktuation) · adapted |
| Puppet | Build and configuration | [hello-puppet.pp](languages/p/hello-puppet.pp) | Yes | | No | | [en](https://en.wikipedia.org/wiki/Puppet_%28software%29) | |
| Pure | General-purpose | [hello-pure.pure](languages/p/hello-pure.pure) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Pure_%28programming_language%29) | |
| Pure (esolang) | Pseudonatural | [hello-pure-esolang.pure](esolang/p/hello-pure-esolang.pure) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pure) · adapted |
| Pure Data | Graphics, audio and diagrams | [hello-pure-data.pd](languages/p/hello-pure-data.pd) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Pure_Data) | [en](https://en.wikipedia.org/wiki/Pure_Data) | |
| PureBasic | BASIC | [hello-purebasic.pb](languages/p/hello-purebasic.pb) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PureBasic) | |
| PureScript | General-purpose | [hello-purescript.purs](languages/p/hello-purescript.purs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PureScript) | |
| PureStack | Stack-based | [hello-purestack.purestack](esolang/p/hello-purestack.purestack) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/PureStack) · adapted |
| Purl | Themed | [hello-purl.purl](esolang/p/hello-purl.purl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Purl) · copied |
| PUSH | Stack-based | [hello-push.txt](esolang/p/hello-push.txt) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/PUSH) · adapted |
| PuzzleScript | Games and interactive fiction | [hello-puzzlescript.pzs](languages/p/hello-puzzlescript.pzs) | No | Yes | No | | | |
| PyChr | Other esoteric | [hello-pychr.pychr](esolang/p/hello-pychr.pychr) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PyChr) · adapted |
| PyFuck (shirAko) | Other esoteric | [hello-pyfuck.pyfuck](esolang/p/hello-pyfuck.pyfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PyFuck_%28shirAko%29) · adapted |
| Pysembly | Low-level | [hello-pysembly.psmb](esolang/p/hello-pysembly.psmb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pysembly) · adapted |
| Pyth | Golfing | [hello-pyth.pyth](languages/p/hello-pyth.pyth) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/Pyth) · adapted |
| PythBrSc | High-level | [hello-pythbrsc.pythbrsc](esolang/p/hello-pythbrsc.pythbrsc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PythBrSc) · copied |
| PythJS | High-level | [hello-pythjs.pythjs](esolang/p/hello-pythjs.pythjs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PythJS) · adapted |
| Python | General-purpose | [hello-python.py](languages/p/hello-python.py) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Python) | [en](https://en.wikipedia.org/wiki/Python_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Python) |
| Python but even worse | Other esoteric | [hello-python-but-even-worse.pbew](esolang/p/hello-python-but-even-worse.pbew) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Python_but_even_worse) · adapted |
| pythOwO | Themed | [hello-pythowo.pyowo](esolang/p/hello-pythowo.pyowo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PythOwO) · adapted |
| PZAB | Cell-based | [hello-pzab.pzab](esolang/p/hello-pzab.pzab) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/PZAB) · adapted |
| <a name="letter-q"></a>Q (esolang) | Other esoteric | [hello-q-esolang.q](esolang/q/hello-q-esolang.q) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Q) · adapted |
| q (kdb+) | Mathematics and statistics | [hello-q.q](languages/q/hello-q.q) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Q_%28programming_language_from_Kx_Systems%29) | |
| Q Ternary | Joke | [hello-q-ternary.qternary](esolang/q/hello-q-ternary.qternary) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Q_Ternary) · copied |
| Q# | General-purpose | [hello-q-sharp.qs](languages/q/hello-q-sharp.qs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Q_Sharp) | |
| QB64 | BASIC | [hello-qb64.bas](languages/q/hello-qb64.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/QB64) | [en](https://en.wikipedia.org/wiki/QB64) | |
| QBE IL | Assembly and bytecode | [hello-qbe.ssa](languages/q/hello-qbe.ssa) | Yes | Yes | No | | | |
| qmake | Build and configuration | [hello-qmake.pro](languages/q/hello-qmake.pro) | Yes | | No | [it](https://it.wikipedia.org/wiki/Qt_%28toolkit%29) | [en](https://en.wikipedia.org/wiki/Qt_%28software%29) | |
| QML | Markup and styling | [hello-qml.qml](languages/q/hello-qml.qml) | No | Yes | No | [it](https://it.wikipedia.org/wiki/QML_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/QML) | |
| Qoibl | Low-level | [hello-qoibl.qoibl](esolang/q/hello-qoibl.qoibl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Qoibl) · copied |
| QoLfuck | Brainfuck family | [hello-qolfuck.qolfuck](esolang/q/hello-qolfuck.qolfuck) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/QoLfuck) · copied |
| Quackery | General-purpose | [hello-quackery.qky](languages/q/hello-quackery.qky) | No | Yes | No | | | |
| QuakeC | Games and interactive fiction | [hello-quakec.qc](languages/q/hello-quakec.qc) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/QuakeC) | |
| qualm | Cell-based | [hello-qualm.qualm](esolang/q/hello-qualm.qualm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Qualm) · copied |
| Quassaunt | Stack-based | [hello-quassaunt.quassaunt](esolang/q/hello-quassaunt.quassaunt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Quassaunt) · adapted |
| Queen | Queue-based | [hello-queen.queen](esolang/q/hello-queen.queen) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Queen) · copied |
| Quendë | Other esoteric | [hello-quende.quende](esolang/q/hello-quende.quende) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Quend%C3%AB) · adapted |
| Queueue | Queue-based | [hello-queueue.queueue](esolang/q/hello-queueue.queueue) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Queueue) · copied |
| Quill | General-purpose | [hello-quill.quill](languages/q/hello-quill.quill) | No | Yes | No | | | |
| QuineFuck | Brainfuck family | [hello-quinefuck.quinefuck](esolang/q/hello-quinefuck.quinefuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/QuineFuck) |
| Quiner | Queue-based | [hello-quiner.quiner](esolang/q/hello-quiner.quiner) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Quiner) · adapted |
| Quipu | Two-dimensional | [hello-quipu.quipu](esolang/q/hello-quipu.quipu) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Quipu) · adapted |
| Quite | Other esoteric | [hello-quite.quite](esolang/q/hello-quite.quite) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Quite) · adapted |
| Quite BASIC | BASIC | [hello-quite-basic.bas](languages/q/hello-quite-basic.bas) | No | Yes | No | | | |
| Qwerty | Stack-based | [hello-qwerty.qwertyp](esolang/q/hello-qwerty.qwertyp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Qwerty) · adapted |
| Qwertycode | Other esoteric | [hello-qwertycode.qwertycode](esolang/q/hello-qwertycode.qwertycode) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Qwertycode) · adapted |
| QWERTYUIOP | Other esoteric | [hello-qwertyuiop.qwertyuiop](esolang/q/hello-qwertyuiop.qwertyuiop) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/QWERTYUIOP) · adapted |
| QWOP | Other esoteric | [hello-qwop.qwop](esolang/q/hello-qwop.qwop) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/QWOP) · adapted |
| <a name="letter-r"></a>R | Mathematics and statistics | [hello-r.R](languages/r/hello-r.R) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/R_%28software%29) | [en](https://en.wikipedia.org/wiki/R_%28programming_language%29) | |
| r3forth | General-purpose | [hello-r3forth.r3](languages/r/hello-r3forth.r3) | No | Yes | No | | | |
| Ra | General-purpose | [hello-ra.ra](languages/r/hello-ra.ra) | No | Yes | No | | | |
| Racc | Parser generator | [hello-racc.racc](languages/r/hello-racc.racc) | Yes | Yes | No | | | |
| Racket | Lisp | [hello-racket.rkt](languages/r/hello-racket.rkt) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Racket_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Racket_%28programming_language%29) | |
| radare2 | Text processing and editors | [hello-radare2.r2](languages/r/hello-radare2.r2) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Radare2) | |
| RAGE!!! | Other esoteric | [hello-rage.rage](esolang/r/hello-rage.rage) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RAGE%21%21%21) · adapted |
| Ragel | Parser generator | [hello-ragel.rl](languages/r/hello-ragel.rl) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Ragel) | |
| Rail | Two-dimensional | [hello-rail.rail](languages/r/hello-rail.rail) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rail) · adapted |
| Rain | Two-dimensional | [hello-rain.rf](esolang/r/hello-rain.rf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rain) · adapted |
| RaiseAfloppaFan's Stupid Idea 0 | Two-dimensional | [hello-raiseafloppafans-stupid-idea-0.rsi0](esolang/r/hello-raiseafloppafans-stupid-idea-0.rsi0) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/RaiseAfloppaFan%27s_Stupid_Idea_0) · copied |
| Rake | Build and configuration | [hello-rake.rake](languages/r/hello-rake.rake) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Rake_%28software%29) | |
| Raku | General-purpose | [hello-raku.raku](languages/r/hello-raku.raku) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Raku_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Raku_%28programming_language%29) | |
| RAMDISP | Functional | [hello-ramdisp.ramdisp](esolang/r/hello-ramdisp.ramdisp) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/RAMDISP) · adapted |
| Random | String rewriting | [hello-random.random](esolang/r/hello-random.random) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Random) · adapted |
| Random-ass Turing Complete Language | Stack-based | [hello-random-ass-turing-complete-language.ratcl](esolang/r/hello-random-ass-turing-complete-language.ratcl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Random-ass_Turing_Complete_Language) · copied |
| RAPID (ABB) | Industrial and robotics | [hello-rapid.mod](languages/r/hello-rapid.mod) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/RAPID) | |
| RASEL | Two-dimensional | [hello-rasel.rasel](esolang/r/hello-rasel.rasel) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RASEL) · copied |
| Rasen | Other esoteric | [hello-rasen.rasen](esolang/r/hello-rasen.rasen) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Rasen) · adapted |
| Ratfor | General-purpose | [hello-ratfor.r](languages/r/hello-ratfor.r) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Ratfor) | [en](https://en.wikipedia.org/wiki/Ratfor) | |
| RATS | Mathematics and statistics | [hello-rats.rpf](languages/r/hello-rats.rpf) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/RATS_%28software%29) | |
| Rattle | General-purpose | [hello-rattle.rt](languages/r/hello-rattle.rt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Rattle_%28programming_language%29) | |
| Razor | Template | [hello-razor.cshtml](languages/r/hello-razor.cshtml) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ASP.NET_Razor) | [en](https://en.wikipedia.org/wiki/ASP.NET_Razor) | |
| rc (Plan 9) | Shell | [hello-rc.rc](languages/r/hello-rc.rc) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Rc_%28Unix_shell%29) | |
| Re&#58;direction | Two-dimensional | [hello-redirection.redirection](esolang/r/hello-redirection.redirection) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Re:direction) · copied |
| re2c | Parser generator | [hello-re2c.re](languages/r/hello-re2c.re) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Re2c) | |
| Readable | Cell-based | [hello-readable.rdb](esolang/r/hello-readable.rdb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Readable) · copied |
| ReadWrite | Other esoteric | [hello-readwrite.readwrite](esolang/r/hello-readwrite.readwrite) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ReadWrite) · adapted |
| REALbasic / Xojo | BASIC | [hello-xojo.xojo_code](languages/x/hello-xojo.xojo_code) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Xojo) | [en](https://en.wikipedia.org/wiki/Xojo) | |
| Reason | General-purpose | [hello-reason.re](languages/r/hello-reason.re) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Reason_%28programming_language%29) | |
| Rebol | General-purpose | [hello-rebol.r3](languages/r/hello-rebol.r3) | No | Yes | No | [it](https://it.wikipedia.org/wiki/REBOL) | [en](https://en.wikipedia.org/wiki/Rebol) | |
| Record | Other esoteric | [hello-record.record](esolang/r/hello-record.record) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Record) · adapted |
| Recurse | Two-dimensional | [hello-recurse.recurse](esolang/r/hello-recurse.recurse) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Recurse) · adapted |
| Red | General-purpose | [hello-red.red](languages/r/hello-red.red) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Red_%28programming_language%29) | |
| Red (esolang) | Joke | [hello-red-esolang.red](esolang/r/hello-red-esolang.red) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Red) · adapted |
| Redcode | Low-level | [hello-redcode.red](esolang/r/hello-redcode.red) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Core_War#Redcode) | [Esolang](https://esolangs.org/wiki/Redcode) · adapted |
| REDUCE | Mathematics and statistics | [hello-reduce.red](languages/r/hello-reduce.red) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Reduce_%28computer_algebra_system%29) | |
| Refal-5 | General-purpose | [hello-refal.ref](languages/r/hello-refal.ref) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Refal) | |
| Reference | Output only | [hello-reference.reference](esolang/r/hello-reference.reference) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Reference) · adapted |
| Referencement | Other esoteric | [hello-referencement.txt](esolang/r/hello-referencement.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Referencement) · adapted |
| Reflecto | Two-dimensional | [hello-reflecto.reflecto](esolang/r/hello-reflecto.reflecto) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Reflecto) · adapted |
| refract | Two-dimensional | [hello-refract.r](esolang/r/hello-refract.r) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Refract) · adapted |
| REG.TYPE = STR TRUE | String rewriting | [hello-reg-type-str-true.regtypestrtrue](esolang/r/hello-reg-type-str-true.regtypestrtrue) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/REG.TYPE_%3D_STR_TRUE) · copied |
| Regards, | Pseudonatural | [hello-regards.rgrd](esolang/r/hello-regards.rgrd) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Regards,) · adapted |
| RegexPL | String rewriting | [hello-regexpl.regexpl](esolang/r/hello-regexpl.regexpl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RegexPL) · adapted |
| RegLike | Other esoteric | [hello-reglike.rglk](esolang/r/hello-reglike.rglk) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RegLike) · adapted |
| Rego | Build and configuration | [hello-rego.rego](languages/r/hello-rego.rego) | Yes | No | No | | | |
| RegRep | String rewriting | [hello-regrep.regrep](esolang/r/hello-regrep.regrep) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RegRep) · copied |
| Ren'Py | Games and interactive fiction | [hello-renpy.rpy](languages/r/hello-renpy.rpy) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Ren%27Py) | [en](https://en.wikipedia.org/wiki/Ren%27Py) | |
| Renumbering | Other esoteric | [hello-renumbering.renumbering](esolang/r/hello-renumbering.renumbering) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Renumbering) · copied |
| Replace | Other esoteric | [hello-replace.replace](esolang/r/hello-replace.replace) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Replace) · adapted |
| ReScript | General-purpose | [hello-rescript.res](languages/r/hello-rescript.res) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ReScript) | |
| ResPlicate | Queue-based | [hello-resplicate.res](esolang/r/hello-resplicate.res) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ResPlicate) · adapted |
| Restricted batch | Output only | [hello-restricted-batch.restrictedbatch](esolang/r/hello-restricted-batch.restrictedbatch) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Restricted_batch) · adapted |
| reStructuredText | Markup and styling | [hello-rst.rst](languages/r/hello-rst.rst) | Yes | No | No | [it](https://it.wikipedia.org/wiki/ReStructuredText) | [en](https://en.wikipedia.org/wiki/ReStructuredText) | |
| Retina | String rewriting | [hello-retina.ret](languages/r/hello-retina.ret) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Retina) |
| return()-&#62;0 (Return()zero) | Other esoteric | [hello-return-zero.returnzero](esolang/r/hello-return-zero.returnzero) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Return%28%29zero) · adapted |
| ReverseFuck | Brainfuck family | [hello-reversefuck.rf](languages/r/hello-reversefuck.rf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ReverseFuck) · adapted |
| Reversible-2D | Two-dimensional | [hello-reversible-2d.reversible2d](esolang/r/hello-reversible-2d.reversible2d) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Reversible-2D) · adapted |
| Rewind | Other esoteric | [hello-rewind.rewind](esolang/r/hello-rewind.rewind) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rewind) · adapted |
| REXX | General-purpose | [hello-rexx.rexx](languages/r/hello-rexx.rexx) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/REXX) | [en](https://en.wikipedia.org/wiki/Rexx) | |
| rflct | Two-dimensional | [hello-rflct.rflct](esolang/r/hello-rflct.rflct) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Rflct) · adapted |
| Rhai | General-purpose | [hello-rhai.rhai](languages/r/hello-rhai.rhai) | Yes | Yes | No | | | |
| rhokell | Functional | [hello-rhokell.rhk](esolang/r/hello-rhokell.rhk) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rhokell) · copied |
| Rhombus | General-purpose | [hello-rhombus.rhm](languages/r/hello-rhombus.rhm) | No | Yes | No | | | |
| Rhovas | General-purpose | [hello-rhovas.rhovas](languages/r/hello-rhovas.rhovas) | No | Yes | No | | | |
| RHOVL | Other esoteric | [hello-rhovl.txt](esolang/r/hello-rhovl.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RHOVL) · adapted |
| RifL | Two-dimensional | [hello-rifl.rkt](esolang/r/hello-rifl.rkt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RifL) · adapted |
| 𝔯𝔦𝔊𝔤𝔈𝔇 𝔩𝔒𝔱𝔗𝔢𝔯𝔜 | Low-level | [hello-rigged-lottery.riggedlottery](esolang/r/hello-rigged-lottery.riggedlottery) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%F0%9D%94%AF%F0%9D%94%A6%F0%9D%94%8A%F0%9D%94%A4%F0%9D%94%88%F0%9D%94%87_%F0%9D%94%A9%F0%9D%94%92%F0%9D%94%B1%F0%9D%94%97%F0%9D%94%A2%F0%9D%94%AF%F0%9D%94%9C) · adapted |
| Ring | General-purpose | [hello-ring.ring](languages/r/hello-ring.ring) | No | Yes | No | | | |
| Ring-around-the-Rosie | Two-dimensional | [hello-ring-around-the-rosie.ratr](esolang/r/hello-ring-around-the-rosie.ratr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ring-around-the-Rosie) · adapted |
| Ringfuck | Brainfuck family | [hello-ringfuck.ringfuck](esolang/r/hello-ringfuck.ringfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ringfuck) · adapted |
| RinGy | Output only | [hello-ringy.ry](esolang/r/hello-ringy.ry) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/RinGy) · copied |
| Roadrunner | Brainfuck family | [hello-roadrunner.roadrunner](languages/r/hello-roadrunner.roadrunner) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Roadrunner) · adapted |
| Robot Framework | General-purpose | [hello-robot-framework.robot](languages/r/hello-robot-framework.robot) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Robot_Framework) | |
| Rockstar | Pseudonatural | [hello-rockstar.rock](languages/r/hello-rockstar.rock) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rockstar) · adapted |
| Roco | Other esoteric | [hello-roco.roco](esolang/r/hello-roco.roco) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Roco) · adapted |
| Rogex | Cell-based | [hello-rogex.rogex](esolang/r/hello-rogex.rogex) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Rogex) · copied |
| Rollover | Cell-based | [hello-rollover.rollover](esolang/r/hello-rollover.rollover) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Rollover) · adapted |
| ROOP | Two-dimensional | [hello-roop.roop](esolang/r/hello-roop.roop) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ROOP) · adapted |
| Rozpach | Stack-based | [hello-rozpach.roz](esolang/r/hello-rozpach.roz) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rozpach) · adapted |
| Rpg (esolang) | Themed | [hello-rpg-esolang.rpg](esolang/r/hello-rpg-esolang.rpg) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Rpg) · adapted |
| RPG IV | General-purpose | [hello-rpg.rpgle](languages/r/hello-rpg.rpgle) | No | Yes | No | [it](https://it.wikipedia.org/wiki/RPG_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/IBM_RPG) | |
| RPL | Mathematics and statistics | [hello-rpl.rpl](languages/r/hello-rpl.rpl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/RPL_%28programming_language%29) | |
| rrreplace | Functional | [hello-rrreplace.rrreplace](esolang/r/hello-rrreplace.rrreplace) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rrreplace) · adapted |
| RSSB | Low-level | [hello-rssb.rssb](esolang/r/hello-rssb.rssb) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/One_instruction_set_computer#Sottrai_e_salta_se_c%27%C3%A8_riporto_%28RSSB%29) | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#Reverse_subtract_and_skip_if_borrow) | [Esolang](https://esolangs.org/wiki/RSSB) · adapted |
| RTF | Markup and styling | [hello-rtf.rtf](languages/r/hello-rtf.rtf) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Rich_Text_Format) | [en](https://en.wikipedia.org/wiki/Rich_Text_Format) | |
| RTFM | Other esoteric | [hello-rtfm.rtfm](esolang/r/hello-rtfm.rtfm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RTFM) · copied |
| RTL/2 | General-purpose | [hello-rtl-2.rtl](languages/r/hello-rtl-2.rtl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/RTL/2) | |
| Ruby | General-purpose | [hello-ruby.rb](languages/r/hello-ruby.rb) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Ruby_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Ruby_%28programming_language%29) | |
| Ruck | Brainfuck family | [hello-ruck.ruck](esolang/r/hello-ruck.ruck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ruck) · adapted |
| Ruckfish | Brainfuck family | [hello-ruckfish.ruckfish](esolang/r/hello-ruckfish.ruckfish) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ruckfish) · adapted |
| RUM | Brainfuck family | [hello-rum.rum](esolang/r/hello-rum.rum) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RUM) · copied |
| Run BASIC | BASIC | [hello-run-basic.bas](languages/r/hello-run-basic.bas) | No | Yes | No | | | |
| Rune | General-purpose | [hello-rune.rn](languages/r/hello-rune.rn) | No | Yes | No | | | |
| Rust | General-purpose | [hello-rust.rs](languages/r/hello-rust.rs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Rust_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Rust_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Rust) |
| Rye | General-purpose | [hello-rye.rye](languages/r/hello-rye.rye) | Yes | Yes | No | | | |
| <a name="letter-s"></a>S-Lang | General-purpose | [hello-s-lang.sl](languages/s/hello-s-lang.sl) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/S-Lang) | |
| S.B.M.F.B | Brainfuck family | [hello-s-b-m-f-b.sbmfb](esolang/s/hello-s-b-m-f-b.sbmfb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/S.B.M.F.B) · adapted |
| S&#42;n | Joke | [hello-s-star-n.sstarn](esolang/s/hello-s-star-n.sstarn) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/S%2An) · adapted |
| S3C (sssc) | Other esoteric | [hello-s3c.s3c](esolang/s/hello-s3c.s3c) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/S3C_%28sssc%29) · copied |
| Sabdt | Other esoteric | [hello-sabdt.sabdt](esolang/s/hello-sabdt.sabdt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sabdt) · adapted |
| SADOL | Functional | [hello-sadol.sadol](esolang/s/hello-sadol.sadol) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SADOL) · adapted |
| SageMath | Mathematics and statistics | [hello-sagemath.sage](languages/s/hello-sagemath.sage) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Sage_%28software%29) | [en](https://en.wikipedia.org/wiki/SageMath) | |
| SAIL | General-purpose | [hello-sail.sai](languages/s/hello-sail.sai) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SAIL_%28programming_language%29) | |
| Salmon | General-purpose | [hello-salmon.salm](languages/s/hello-salmon.salm) | No | Yes | No | | | |
| SANTA | Joke | [hello-santa.santa](esolang/s/hello-santa.santa) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/SANTA) · adapted |
| SAS | Database | [hello-sas.sas](languages/s/hello-sas.sas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SAS_language) | |
| SAS (esolang) | Other esoteric | [hello-sas-esolang.sas](esolang/s/hello-sas-esolang.sas) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SAS) · adapted |
| sash (Stand-alone shell) | Shell | [hello-sash.sash](languages/s/hello-sash.sash) | Yes | | No | | [en](https://en.wikipedia.org/wiki/Stand-alone_shell) | |
| Sashleyfuck | Brainfuck family | [hello-sashleyfuck.sashleyfuck](esolang/s/hello-sashleyfuck.sashleyfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sashleyfuck) · adapted |
| SASL | General-purpose | [hello-sasl.sasl](languages/s/hello-sasl.sasl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SASL_%28programming_language%29) | |
| Sass (indented syntax) | Markup and styling | [hello-sass.sass](languages/s/hello-sass.sass) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Sass) | [en](https://en.wikipedia.org/wiki/Sass_%28style_sheet_language%29) | |
| Sather | General-purpose | [hello-sather.sa](languages/s/hello-sather.sa) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Sather) | [en](https://en.wikipedia.org/wiki/Sather) | |
| SATire | Other esoteric | [hello-satire.satire](esolang/s/hello-satire.satire) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SATire) · adapted |
| Saturnus | High-level | [hello-saturnus.saturnus](esolang/s/hello-saturnus.saturnus) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Saturnus) · adapted |
| Sayonara | Other esoteric | [hello-sayonara.txt](esolang/s/hello-sayonara.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sayonara) · adapted |
| sb | Stack-based | [hello-sb.sb](esolang/s/hello-sb.sb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sb) · copied |
| SBL | Stack-based | [hello-sbl.sbl](esolang/s/hello-sbl.sbl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SBL) · copied |
| Scala | General-purpose | [hello-scala.scala](languages/s/hello-scala.scala) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Scala_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Scala_%28programming_language%29) | |
| Sceql | Queue-based | [hello-sceql.sceql](languages/s/hello-sceql.sceql) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sceql) · copied |
| Schacalic | Other esoteric | [hello-schacalic.schacalic](esolang/s/hello-schacalic.schacalic) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Schacalic) · copied |
| Schaftenstein | Other esoteric | [hello-schaftenstein.schaftenstein](esolang/s/hello-schaftenstein.schaftenstein) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Schaftenstein) · adapted |
| Scheme | Lisp | [hello-scheme.scm](languages/s/hello-scheme.scm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Scheme) | [en](https://en.wikipedia.org/wiki/Scheme_%28programming_language%29) | |
| Schmuu | Pseudonatural | [hello-schmuu.sch](esolang/s/hello-schmuu.sch) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Schmuu) · copied |
| School | Other esoteric | [hello-school.school](esolang/s/hello-school.school) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/School) · copied |
| Scilab | Mathematics and statistics | [hello-scilab.sci](languages/s/hello-scilab.sci) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Scilab) | [en](https://en.wikipedia.org/wiki/Scilab) | |
| Sclipting | Golfing | [hello-sclipting.sclipting](esolang/s/hello-sclipting.sclipting) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sclipting) · adapted |
| SCons | Build and configuration | [hello-scons.scons](languages/s/hello-scons.scons) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/SCons) | |
| SCOOP | High-level | [hello-scoop.scoop](esolang/s/hello-scoop.scoop) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SCOOP) · adapted |
| Scratch is dumb | Brainfuck family | [hello-scratch-is-dumb.scratchisdumb](esolang/s/hello-scratch-is-dumb.scratchisdumb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Scratch_is_dumb) · adapted |
| ScratchScript | General-purpose | [hello-scratchscript.scrs](languages/s/hello-scratchscript.scrs) | No | Yes | No | | | |
| SCREAMCODE | Brainfuck family | [hello-screamcode.AUGH](esolang/s/hello-screamcode.AUGH) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SCREAMCODE) · adapted |
| Screw | Brainfuck family | [hello-screw.scw](esolang/s/hello-screw.scw) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Screw) · adapted |
| Scribble | Markup and styling | [hello-scribble.scrbl](languages/s/hello-scribble.scrbl) | Yes | Yes | No | | | |
| Scrip7 | Other esoteric | [hello-scrip7.scrip7](esolang/s/hello-scrip7.scrip7) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Scrip7) · adapted |
| Script-Fu (GIMP) | Lisp | [hello-script-fu.scm](languages/s/hello-script-fu.scm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/GIMP) | [en](https://en.wikipedia.org/wiki/GIMP) | |
| ScripTur | Other esoteric | [hello-scriptur.scriptur](esolang/s/hello-scriptur.scriptur) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ScripTur) · adapted |
| SCRUBS4U | Other esoteric | [hello-scrubs4u.cyka](esolang/s/hello-scrubs4u.cyka) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SCRUBS4U) · adapted |
| Scrum | Pseudonatural | [hello-scrum.scrum](esolang/s/hello-scrum.scrum) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Scrum) · adapted |
| SCSS | Markup and styling | [hello-scss.scss](languages/s/hello-scss.scss) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Sass) | [en](https://en.wikipedia.org/wiki/Sass_%28style_sheet_language%29) | |
| SDOTOS | Other esoteric | [hello-sdotos.sdotos](esolang/s/hello-sdotos.sdotos) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SDOTOS) · adapted |
| Seclusion | Other esoteric | [hello-seclusion.txt](esolang/s/hello-seclusion.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Seclusion) · adapted |
| SecretLang | Other esoteric | [hello-secretlang.secretlang](esolang/s/hello-secretlang.secretlang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/SecretLang) · adapted |
| sed | Text processing and editors | [hello-sed.sed](languages/s/hello-sed.sed) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Sed_%28Unix%29) | [en](https://en.wikipedia.org/wiki/Sed) | [Esolang](https://esolangs.org/wiki/Sed) · adapted |
| Seed7 | General-purpose | [hello-seed7.sd7](languages/s/hello-seed7.sd7) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Seed7) | [en](https://en.wikipedia.org/wiki/Seed7) | |
| Seeker | High-level | [hello-seeker.seeker](esolang/s/hello-seeker.seeker) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Seeker) · adapted |
| SeeLlash | Other esoteric | [hello-seellash.seellash](esolang/s/hello-seellash.seellash) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SeeLlash) · adapted |
| Self | General-purpose | [hello-self.self](languages/s/hello-self.self) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Self_%28programming_language%29) | |
| Self-modifying Brainfuck | Brainfuck family | [hello-self-modifying-brainfuck.smbf](esolang/s/hello-self-modifying-brainfuck.smbf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Self-modifying_Brainfuck) |
| Self-modifying Brainfuck# | Brainfuck family | [hello-self-modifying-brainfuck-sharp.smbfsharp](esolang/s/hello-self-modifying-brainfuck-sharp.smbfsharp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Self-modifying_Brainfuck_Sharp) · adapted |
| Self-Recursive Brainfuck | Brainfuck family | [hello-self-recursive-brainfuck.srb](esolang/s/hello-self-recursive-brainfuck.srb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Self-Recursive_Brainfuck) · adapted |
| Selt | Other esoteric | [hello-selt.selt](esolang/s/hello-selt.selt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Selt) · adapted |
| Semiconkéfalos | Brainfuck family | [hello-semiconkefalos.semiconkefalos](esolang/s/hello-semiconkefalos.semiconkefalos) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Semiconk%C3%A9falos) · adapted |
| SendStuff | Other esoteric | [hello-sendstuff.sendstuff](esolang/s/hello-sendstuff.sendstuff) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SendStuff) · adapted |
| SenseTalk | Shell | [hello-sensetalk.script](languages/s/hello-sensetalk.script) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SenseTalk) | |
| Septem Lingua | Other esoteric | [hello-septem-lingua.septemlingua](esolang/s/hello-septem-lingua.septemlingua) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Septem_Lingua) · copied |
| ser2 | Other esoteric | [hello-ser2.ser2](esolang/s/hello-ser2.ser2) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ser2) · adapted |
| Serenity | Other esoteric | [hello-serenity.txt](esolang/s/hello-serenity.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Serenity) · adapted |
| Seriously | Golfing | [hello-seriously.srs](esolang/s/hello-seriously.srs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Seriously) · adapted |
| Set | Other esoteric | [hello-set.set](esolang/s/hello-set.set) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Set) · adapted |
| SETL | General-purpose | [hello-setl.setl](languages/s/hello-setl.setl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SETL) | |
| SETL4 | General-purpose | [hello-setl4.set](languages/s/hello-setl4.set) | No | Yes | No | | | |
| Setlang | Joke | [hello-setlang.setlang](esolang/s/hello-setlang.setlang) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Setlang) · adapted |
| Sey | Joke | [hello-sey.sey](esolang/s/hello-sey.sey) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sey) · adapted |
| Shakespeare | Pseudonatural | [hello-shakespeare.spl](languages/s/hello-shakespeare.spl) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/Shakespeare_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Shakespeare_Programming_Language) | [Esolang](https://esolangs.org/wiki/Shakespeare) · adapted |
| Shen | Lisp | [hello-shen.shen](languages/s/hello-shen.shen) | No | Yes | No | | | |
| ShiftbB | Cell-based | [hello-shiftbb.shiftbb](esolang/s/hello-shiftbb.shiftbb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ShiftbB) · adapted |
| ShiftEso | Other esoteric | [hello-shifteso.shifteso](esolang/s/hello-shifteso.shifteso) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/ShiftEso) · adapted |
| Shinda Sakana | Output only | [hello-shinda-sakana.shindasakana](esolang/s/hello-shinda-sakana.shindasakana) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Shinda_Sakana) · copied |
| Shiny | General-purpose | [hello-shiny.shiny](languages/s/hello-shiny.shiny) | No | Yes | No | | | |
| ShortO | Stack-based | [hello-shorto.sho](esolang/s/hello-shorto.sho) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/ShortO) · adapted |
| Shove | Two-dimensional | [hello-shove.shove](esolang/s/hello-shove.shove) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Shove) · adapted |
| Shuffle | Two-dimensional | [hello-shuffle.deck](esolang/s/hello-shuffle.deck) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Shuffle) · adapted |
| Sickfrog | Themed | [hello-sickfrog.sfrgp](esolang/s/hello-sickfrog.sfrgp) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Sickfrog) · adapted |
| Sidef | General-purpose | [hello-sidef.sf](languages/s/hello-sidef.sf) | No | Yes | No | | | |
| Sidex | Other esoteric | [hello-sidex.sidex](esolang/s/hello-sidex.sidex) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Sidex) · copied |
| SIL (Rosetta) | General-purpose | [hello-sil-lang.sil](languages/s/hello-sil-lang.sil) | No | Yes | No | | | |
| SILE | Markup and styling | [hello-sile.sil](languages/s/hello-sile.sil) | Yes | Yes | No | | | |
| Simpl (Cordership) | High-level | [hello-simpl.spl](esolang/s/hello-simpl.spl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Simpl_%28Cordership%29) · adapted |
| SimpleCode | General-purpose | [hello-simplecode.simp](languages/s/hello-simplecode.simp) | No | Yes | No | | | |
| Simplify | High-level | [hello-simplify.simplify](esolang/s/hello-simplify.simplify) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Simplify) · copied |
| SIMPOL | General-purpose | [hello-simpol.sma](languages/s/hello-simpol.sma) | No | Yes | No | | | |
| Simula | General-purpose | [hello-simula.sim](languages/s/hello-simula.sim) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Simula) | [en](https://en.wikipedia.org/wiki/Simula) | |
| Sing | General-purpose | [hello-sing.sing](languages/s/hello-sing.sing) | No | Yes | No | | | |
| Singular | Mathematics and statistics | [hello-singular.sing](languages/s/hello-singular.sing) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Singular_%28software%29) | |
| Sipes | Other esoteric | [hello-sipes.sipes](esolang/s/hello-sipes.sipes) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Sipes) · adapted |
| SISAL | General-purpose | [hello-sisal.sis](languages/s/hello-sisal.sis) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SISAL) | |
| SkookumScript | Games and interactive fiction | [hello-skookumscript.sk](languages/s/hello-skookumscript.sk) | No | Yes | No | | | |
| Skript+ | High-level | [hello-skriptplus.skriptp](esolang/s/hello-skriptplus.skriptp) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Skript%2B) · copied |
| Skull | Other esoteric | [hello-skull.skull](esolang/s/hello-skull.skull) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Skull) · adapted |
| Skull+ | Cell-based | [hello-skullplus.skullp](esolang/s/hello-skullplus.skullp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Skull%2B) · adapted |
| Slate | General-purpose | [hello-slate.slate](languages/s/hello-slate.slate) | No | Yes | No | | | |
| Slim | Stack-based | [hello-slim.slim](esolang/s/hello-slim.slim) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Slim) · adapted |
| Slim (template) | Template | [hello-slim-template.slim](languages/s/hello-slim-template.slim) | Yes | Yes | No | | | |
| Slope | Lisp | [hello-slope.slo](languages/s/hello-slope.slo) | No | Yes | No | | | |
| SlowLang | Joke | [hello-slowlang.slow](esolang/s/hello-slowlang.slow) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SlowLang) · copied |
| Slug | Other esoteric | [hello-slug.slug](esolang/s/hello-slug.slug) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Slug) · adapted |
| Small Basic | BASIC | [hello-small-basic.sb](languages/s/hello-small-basic.sb) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Microsoft_Small_Basic) | [en](https://en.wikipedia.org/wiki/Microsoft_Small_Basic) | |
| small s.c.r.i.p.t. | Brainfuck family | [hello-small-s-c-r-i-p-t.smallscript](esolang/s/hello-small-s-c-r-i-p-t.smallscript) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Small_s.c.r.i.p.t.) · adapted |
| SmallBASIC | BASIC | [hello-smallbasic.bas](languages/s/hello-smallbasic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SmallBASIC) | |
| Smalltalk | General-purpose | [hello-smalltalk.st](languages/s/hello-smalltalk.st) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Smalltalk) | [en](https://en.wikipedia.org/wiki/Smalltalk) | |
| smart BASIC (iOS) | BASIC | [hello-smart-basic.txt](languages/s/hello-smart-basic.txt) | No | Yes | No | | | |
| Smarty | Template | [hello-smarty.tpl](languages/s/hello-smarty.tpl) | Yes | | No | [it](https://it.wikipedia.org/wiki/Smarty) | [en](https://en.wikipedia.org/wiki/Smarty_%28template_engine%29) | |
| Smellcode | Stack-based | [hello-smellcode.smellcode](esolang/s/hello-smellcode.smellcode) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Smellcode) · adapted |
| SmileBASIC | BASIC | [hello-smilebasic.prg](languages/s/hello-smilebasic.prg) | No | Yes | No | | | |
| SMISC | Other esoteric | [hello-smisc.sm](esolang/s/hello-smisc.sm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SMISC) · adapted |
| SMITHb | Stack-based | [hello-smithb.smithb](esolang/s/hello-smithb.smithb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SMITHb) · adapted |
| SML (esolang) | Stack-based | [hello-sml-esolang.sml](esolang/s/hello-sml-esolang.sml) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SML) · copied |
| smotslang | Cell-based | [hello-smotslang.smotslang](esolang/s/hello-smotslang.smotslang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Smotslang) · adapted |
| SmPL (Coccinelle) | Text processing and editors | [hello-smpl.cocci](languages/s/hello-smpl.cocci) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Coccinelle_%28software%29) | |
| SMT-LIB | Logic and proofs | [hello-smt-lib.smt2](languages/s/hello-smt-lib.smt2) | Yes | | No | | [en](https://en.wikipedia.org/wiki/Satisfiability_modulo_theories) | |
| Snake Script | Other esoteric | [hello-snake-script.snakescript](esolang/s/hello-snake-script.snakescript) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Snake_Script) · copied |
| Snake Shit | Two-dimensional | [hello-snake-shit.snakeshit](esolang/s/hello-snake-shit.snakeshit) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Snake_Shit) · adapted |
| SNOBOL4 | Text processing and editors | [hello-snobol4.sno](languages/s/hello-snobol4.sno) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/SNOBOL#SNOBOL4) | [Esolang](https://esolangs.org/wiki/SNOBOL5) |
| Snowman | Other esoteric | [hello-snowman.snowman](esolang/s/hello-snowman.snowman) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Snowman) · adapted |
| Snub | Other esoteric | [hello-snub.snub](esolang/s/hello-snub.snub) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Snub) · adapted |
| SNUSP | Two-dimensional | [hello-snusp.snusp](languages/s/hello-snusp.snusp) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/Brainfuck#Linguaggi_di_programmazione_simili) | | [Esolang](https://esolangs.org/wiki/SNUSP) · copied |
| So is your face. | Output only | [hello-so-is-your-face.soisyourface](esolang/s/hello-so-is-your-face.soisyourface) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/So_is_your_face.) · adapted |
| Soallang | Stack-based | [hello-soallang.sl](esolang/s/hello-soallang.sl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Soallang) · copied |
| SOAP | Other esoteric | [hello-soap.soap](esolang/s/hello-soap.soap) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SOAP) · adapted |
| Soda | General-purpose | [hello-soda.soda](languages/s/hello-soda.soda) | No | Yes | No | | | |
| Sokolang | Stack-based | [hello-sokolang.sokolang](esolang/s/hello-sokolang.sokolang) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Sokolang) · copied |
| Solidity | General-purpose | [hello-solidity.sol](languages/s/hello-solidity.sol) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Solidity) | [en](https://en.wikipedia.org/wiki/Solidity) | |
| Something | Cell-based | [hello-something.some](esolang/s/hello-something.some) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Something) · adapted |
| Somp | Other esoteric | [hello-somp.somp](esolang/s/hello-somp.somp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Somp) · adapted |
| SoneKing Assembly | Assembly and bytecode | [hello-soneking.ska](languages/s/hello-soneking.ska) | No | Yes | No | | | |
| Sortle | Output only | [hello-sortle.sortle](esolang/s/hello-sortle.sortle) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sortle) · adapted |
| SOS | Stack-based | [hello-sos.sos](esolang/s/hello-sos.sos) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SOS) · adapted |
| Soufflé | Database | [hello-souffle.dl](languages/s/hello-souffle.dl) | Yes | | No | | | |
| SourcePawn | Games and interactive fiction | [hello-sourcepawn.sp](languages/s/hello-sourcepawn.sp) | No | Yes | No | | | |
| Spam | Pseudonatural | [hello-spam.spam](esolang/s/hello-spam.spam) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Spam) · adapted |
| SPARCs Fly | Stack-based | [hello-sparcs-fly.sparcsfly](esolang/s/hello-sparcs-fly.sparcsfly) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SPARCs_Fly) · adapted |
| Sparkling | General-purpose | [hello-sparkling.spn](languages/s/hello-sparkling.spn) | No | Yes | No | | | |
| SPARQL | Database | [hello-sparql.rq](languages/s/hello-sparql.rq) | Yes | No | No | [it](https://it.wikipedia.org/wiki/SPARQL) | [en](https://en.wikipedia.org/wiki/SPARQL) | |
| Spice | Output only | [hello-spice.spice](esolang/s/hello-spice.spice) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Spice) · adapted |
| SPL | Brainfuck family | [hello-spl.spl](esolang/s/hello-spl.spl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SPL) · adapted |
| Splaytime | Low-level | [hello-splaytime.txt](esolang/s/hello-splaytime.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Splaytime) · adapted |
| Spoon | Brainfuck family | [hello-spoon.spoon](languages/s/hello-spoon.spoon) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Spoon) · adapted |
| Springboard | Brainfuck family | [hello-springboard.springboard](esolang/s/hello-springboard.springboard) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Springboard) |
| SPSS | Mathematics and statistics | [hello-spss.sps](languages/s/hello-spss.sps) | No | Yes | No | [it](https://it.wikipedia.org/wiki/SPSS) | [en](https://en.wikipedia.org/wiki/SPSS) | |
| SQF (Arma) | Games and interactive fiction | [hello-sqf.sqf](languages/s/hello-sqf.sqf) | No | Yes | No | | | |
| SQL | Database | [hello-sql.sql](languages/s/hello-sql.sql) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Structured_Query_Language) | [en](https://en.wikipedia.org/wiki/SQL) | |
| SQL PL (Db2) | Database | [hello-sql-pl.sql](languages/s/hello-sql-pl.sql) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SQL_PL) | |
| SQRT | Other esoteric | [hello-sqrt.sqrt](esolang/s/hello-sqrt.sqrt) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SQRT) · adapted |
| Squint | Lisp | [hello-squint.cljs](languages/s/hello-squint.cljs) | No | Yes | No | | | |
| Squirrel | General-purpose | [hello-squirrel.nut](languages/s/hello-squirrel.nut) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Squirrel_%28programming_language%29) | |
| SRlang | Themed | [hello-srlang.srlang](esolang/s/hello-srlang.srlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SRlang) · adapted |
| SSBPL | Other esoteric | [hello-ssbpl.ssbpl](esolang/s/hello-ssbpl.ssbpl) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SSBPL) · copied |
| Stack-based | Stack-based | [hello-stack-based.stb](esolang/s/hello-stack-based.stb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stack-based) · adapted |
| Stack-based+ | Stack-based | [hello-stack-basedplus.stackbasedp](esolang/s/hello-stack-basedplus.stackbasedp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stack-based%2B) · adapted |
| StackCell | Stack-based | [hello-stackcell.cel](esolang/s/hello-stackcell.cel) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/StackCell) · adapted |
| Stacker | Other esoteric | [hello-stacker.stacker](esolang/s/hello-stacker.stacker) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stacker) · adapted |
| Stackfuck | Stack-based | [hello-stackfuck.stackfuck](esolang/s/hello-stackfuck.stackfuck) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Stackfuck) · adapted |
| Stacking | Stack-based | [hello-stacking.stacking](esolang/s/hello-stacking.stacking) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stacking) · adapted |
| Stackish | Stack-based | [hello-stackish.stk](esolang/s/hello-stackish.stk) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stackish) · adapted |
| StackLang | Stack-based | [hello-stacklang.stacklang](esolang/s/hello-stacklang.stacklang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/StackLang) · adapted |
| Stackstack | Stack-based | [hello-stackstack.stackstack](esolang/s/hello-stackstack.stackstack) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stackstack) · copied |
| StackStacks | Stack-based | [hello-stackstacks.stackstacks](esolang/s/hello-stackstacks.stackstacks) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/StackStacks) · adapted |
| Stæck | Stack-based | [hello-staeck.staeck](esolang/s/hello-staeck.staeck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/St%C3%A6ck) · adapted |
| Stan | Mathematics and statistics | [hello-stan.stan](languages/s/hello-stan.stan) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Stan_%28software%29) | |
| Standard ML | General-purpose | [hello-standard-ml.sml](languages/s/hello-standard-ml.sml) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Standard_ML) | [en](https://en.wikipedia.org/wiki/Standard_ML) | |
| StaPLe | Stack-based | [hello-staple.staple](esolang/s/hello-staple.staple) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/StaPLe) · adapted |
| Staples | Other esoteric | [hello-staples.staples](esolang/s/hello-staples.staples) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Staples) · adapted |
| Staq | Stack-based | [hello-staq.staq](esolang/s/hello-staq.staq) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Staq) · copied |
| StarC | General-purpose | [hello-starc.starc](languages/s/hello-starc.starc) | No | Yes | No | | | |
| Starlark | Build and configuration | [hello-starlark.star](languages/s/hello-starlark.star) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Starlark) | |
| StarPL | Other esoteric | [hello-starpl.starpl](esolang/s/hello-starpl.starpl) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/StarPL) · copied |
| Starry | Stack-based | [hello-starry.starry](esolang/s/hello-starry.starry) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Starry) · copied |
| Stata | Mathematics and statistics | [hello-stata.do](languages/s/hello-stata.do) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Stata) | |
| sTBF | Brainfuck family | [hello-stbf.sc](esolang/s/hello-stbf.sc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/STBF) · adapted |
| Stck | Stack-based | [hello-stck.stck](esolang/s/hello-stck.stck) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stck) · adapted |
| Stlang | Stack-based | [hello-stlang.stlang](esolang/s/hello-stlang.stlang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stlang) · adapted |
| Stlisp | Other esoteric | [hello-stlisp.stlisp](esolang/s/hello-stlisp.stlisp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stlisp) · adapted |
| STOD | Brainfuck family | [hello-stod.stod](esolang/s/hello-stod.stod) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/STOD) · copied |
| StormLang | High-level | [hello-stormlang.stormlang](esolang/s/hello-stormlang.stormlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/StormLang) · copied |
| Streamix | Brainfuck family | [hello-streamix.streamix](esolang/s/hello-streamix.streamix) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Streamix) · adapted |
| Streamlang | Other esoteric | [hello-streamlang.streamlang](esolang/s/hello-streamlang.streamlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Streamlang) · adapted |
| Strelnokoff | Other esoteric | [hello-strelnokoff.strelnokoff](esolang/s/hello-strelnokoff.strelnokoff) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Strelnokoff) · adapted |
| Stringle | Other esoteric | [hello-stringle.stringle](esolang/s/hello-stringle.stringle) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stringle) · adapted |
| STRong | String rewriting | [hello-strong.strong](esolang/s/hello-strong.strong) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/STRong) · adapted |
| Structured Text (IEC 61131-3) | Industrial and robotics | [hello-structured-text.st](languages/s/hello-structured-text.st) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Structured_text) | |
| Strvar | Output only | [hello-strvar.strvar](esolang/s/hello-strvar.strvar) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Strvar) · adapted |
| Stu | Pseudonatural | [hello-stu.stu](esolang/s/hello-stu.stu) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Stu) · adapted |
| StuLa | Other esoteric | [hello-stula.stula](esolang/s/hello-stula.stula) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/StuLa) · adapted |
| StupidStackLanguage | Stack-based | [hello-stupidstacklanguage.stupidstacklanguage](esolang/s/hello-stupidstacklanguage.stupidstacklanguage) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/StupidStackLanguage) · adapted |
| STXTRM | Stack-based | [hello-stxtrm.stxtrm](esolang/s/hello-stxtrm.stxtrm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/STXTRM) · copied |
| Stylus | Markup and styling | [hello-stylus.styl](languages/s/hello-stylus.styl) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Stylus_%28style_sheet_language%29) | |
| Subleq | Cell-based | [hello-subleq.subleq](esolang/s/hello-subleq.subleq) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/One_instruction_set_computer#Sottrai_e_salta_se...) | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#Subtract_and_branch_if_less_than_or_equal_to_zero) | [Esolang](https://esolangs.org/wiki/Subleq) · adapted |
| Subskin | Low-level | [hello-subskin.subskin](esolang/s/hello-subskin.subskin) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Subskin) · copied |
| Subterra | Stack-based | [hello-subterra.subterra](esolang/s/hello-subterra.subterra) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Subterra) · adapted |
| Suffolk | Other esoteric | [hello-suffolk.suffolk](esolang/s/hello-suffolk.suffolk) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Suffolk) · adapted |
| Suich | Two-dimensional | [hello-suich.suich](esolang/s/hello-suich.suich) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Suich) · adapted |
| SUL | Functional | [hello-sul.sul](esolang/s/hello-sul.sul) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SUL) · adapted |
| Suneido | General-purpose | [hello-suneido.ss](languages/s/hello-suneido.ss) | No | Yes | No | | | |
| SunnyShell | Low-level | [hello-sunnyshell.sunnyshell](esolang/s/hello-sunnyshell.sunnyshell) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SunnyShell) · adapted |
| Super Stack! | Stack-based | [hello-super-stack.superstack](esolang/s/hello-super-stack.superstack) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Super_Stack%21) · adapted |
| SuperCollider | Graphics, audio and diagrams | [hello-supercollider.scd](languages/s/hello-supercollider.scd) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SuperCollider) | [en](https://en.wikipedia.org/wiki/SuperCollider) | |
| Suptiftam | Cell-based | [hello-suptiftam.suptiftam](esolang/s/hello-suptiftam.suptiftam) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Suptiftam) · copied |
| Surtic | Cell-based | [hello-surtic.surtic](esolang/s/hello-surtic.surtic) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Surtic) · copied |
| Sus | Brainfuck family | [hello-sus-igottic.sus](esolang/s/hello-sus-igottic.sus) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sus) · adapted |
| SusLang | Output only | [hello-suslang.suslang](esolang/s/hello-suslang.suslang) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/SusLang) · adapted |
| Svelte | Template | [hello-svelte.svelte](languages/s/hello-svelte.svelte) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Svelte) | |
| SVG | Markup and styling | [hello-svg.svg](languages/s/hello-svg.svg) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Scalable_Vector_Graphics) | [en](https://en.wikipedia.org/wiki/SVG) | |
| Swahili | General-purpose | [hello-swahili.swh](languages/s/hello-swahili.swh) | No | Yes | No | | | |
| Swift | General-purpose | [hello-swift.swift](languages/s/hello-swift.swift) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Swift_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Swift_%28programming_language%29) | |
| SWIG | Build and configuration | [hello-swig.i](languages/s/hello-swig.i) | Yes | No | No | [it](https://it.wikipedia.org/wiki/SWIG) | [en](https://en.wikipedia.org/wiki/SWIG) | |
| SwitchCase | Other esoteric | [hello-switchcase.switchcase](esolang/s/hello-switchcase.switchcase) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SwitchCase) · adapted |
| Symball | Other esoteric | [hello-symball.symball](esolang/s/hello-symball.symball) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Symball) · adapted |
| Symblicity | Stack-based | [hello-symblicity.sym](esolang/s/hello-symblicity.sym) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Symblicity) · adapted |
| Symbol+Lang | Two-dimensional | [hello-symbol-plus-lang.symbolpluslang](esolang/s/hello-symbol-plus-lang.symbolpluslang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Symbol%2BLang) · copied |
| Symch&#42;r!c | Other esoteric | [hello-symch-r-c.symchrc](esolang/s/hello-symch-r-c.symchrc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Symch%2Ar%21c) · adapted |
| Symesol | Other esoteric | [hello-symesol.symesol](esolang/s/hello-symesol.symesol) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Symesol) · copied |
| Symple-X | Other esoteric | [hello-symple-x.symplex](esolang/s/hello-symple-x.symplex) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Symple-X) · copied |
| Symsyn | General-purpose | [hello-symsyn.sym](languages/s/hello-symsyn.sym) | No | Yes | No | | | |
| Synced | Cell-based | [hello-synced.sync](esolang/s/hello-synced.sync) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Synced) · adapted |
| syncin | Other esoteric | [hello-syncin.syncin](esolang/s/hello-syncin.syncin) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Syncin) · adapted |
| SystemC | Hardware and GPU | [hello-systemc.cpp](languages/s/hello-systemc.cpp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SystemC) | [en](https://en.wikipedia.org/wiki/SystemC) | |
| SystemVerilog | Hardware and GPU | [hello-systemverilog.sv](languages/s/hello-systemverilog.sv) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SystemVerilog) | [en](https://en.wikipedia.org/wiki/SystemVerilog) | |
| <a name="letter-t"></a>T (Scheme dialect) | Lisp | [hello-t-lisp.t](languages/t/hello-t-lisp.t) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/T_%28programming_language%29) | |
| T-SQL | Database | [hello-t-sql.sql](languages/t/hello-t-sql.sql) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Transact-SQL) | [en](https://en.wikipedia.org/wiki/Transact-SQL) | |
| TACL | Shell | [hello-tacl.tacl](languages/t/hello-tacl.tacl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Tandem_Computers) | |
| TADS 3 | Games and interactive fiction | [hello-tads3.t](languages/t/hello-tads3.t) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Text_Adventure_Development_System) | |
| Tag | Output only | [hello-tag.tag](esolang/t/hello-tag.tag) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tag) · adapted |
| Taglate | Queue-based | [hello-taglate.taglate](esolang/t/hello-taglate.taglate) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Taglate) · copied |
| TailDot | General-purpose | [hello-taildot.tdot](languages/t/hello-taildot.tdot) | No | Yes | No | | | |
| Tailor | High-level | [hello-tailor.tail](esolang/t/hello-tailor.tail) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tailor) · copied |
| Tailspin | General-purpose | [hello-tailspin.tt](languages/t/hello-tailspin.tt) | No | Yes | No | | | |
| Takeover | Other esoteric | [hello-takeover.takeover](esolang/t/hello-takeover.takeover) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Takeover) · copied |
| TAL (Zope, Chameleon) | Template | [hello-tal.pt](languages/t/hello-tal.pt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Template_Attribute_Language) | |
| TAML | Other esoteric | [hello-taml.taml](esolang/t/hello-taml.taml) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TAML) · adapted |
| Tampio | Pseudonatural | [hello-tampio.tampio](esolang/t/hello-tampio.tampio) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_non-English_languages) | [Esolang](https://esolangs.org/wiki/Tampio) · copied |
| Tandem | String rewriting | [hello-tandem.tandem](esolang/t/hello-tandem.tandem) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tandem) · copied |
| TAPASM | Cell-based | [hello-tapasm.tapasm](esolang/t/hello-tapasm.tapasm) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/TAPASM) · adapted |
| Tarski | Functional | [hello-tarski.tarski](esolang/t/hello-tarski.tarski) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tarski) · copied |
| Taskfile | Build and configuration | [hello-taskfile.yml](languages/t/hello-taskfile.yml) | Yes | | No | | | |
| Tau-Alpha-Upsilon | Other esoteric | [hello-tau-alpha-upsilon.taualphaupsilon](esolang/t/hello-tau-alpha-upsilon.taualphaupsilon) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Tau-Alpha-Upsilon) · copied |
| TAV | General-purpose | [hello-tav.tav](languages/t/hello-tav.tav) | No | Yes | No | | | |
| Taxi | Pseudonatural | [hello-taxi.taxi](languages/t/hello-taxi.taxi) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Taxi) · adapted |
| tbf | Brainfuck family | [hello-tbf.tbf](esolang/t/hello-tbf.tbf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tbf) · adapted |
| tbl | Markup and styling | [hello-tbl.tbl](languages/t/hello-tbl.tbl) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Troff) | |
| Tcl | General-purpose | [hello-tcl.tcl](languages/t/hello-tcl.tcl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Tcl) | [en](https://en.wikipedia.org/wiki/Tcl_%28programming_language%29) | |
| tcsh | Shell | [hello-tcsh.tcsh](languages/t/hello-tcsh.tcsh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Tcsh) | [en](https://en.wikipedia.org/wiki/Tcsh) | |
| Tech Support Scam | Joke | [hello-tech-support-scam.techsupportscam](esolang/t/hello-tech-support-scam.techsupportscam) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tech_Support_Scam) · adapted |
| TECO | Text processing and editors | [hello-teco.tec](languages/t/hello-teco.tec) | No | Yes | No | [it](https://it.wikipedia.org/wiki/TECO) | [en](https://en.wikipedia.org/wiki/TECO_%28text_editor%29) | |
| Tedius | Low-level | [hello-tedius.tds](esolang/t/hello-tedius.tds) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tedius) · adapted |
| TEIJFOP | Two-dimensional | [hello-teijfop.teijfop](esolang/t/hello-teijfop.teijfop) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TEIJFOP) · adapted |
| Teleporto | Other esoteric | [hello-teleporto.teleporto](esolang/t/hello-teleporto.teleporto) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Teleporto) · adapted |
| Tellurium | Brainfuck family | [hello-tellurium.tl](esolang/t/hello-tellurium.tl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tellurium) · copied |
| Template Toolkit | Template | [hello-template-toolkit.tt](languages/t/hello-template-toolkit.tt) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Template_Toolkit) | |
| Tengo | General-purpose | [hello-tengo.tengo](languages/t/hello-tengo.tengo) | Yes | Yes | No | | | |
| Tenshi C | Low-level | [hello-tenshi-c.tenshic](esolang/t/hello-tenshi-c.tenshic) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tenshi_C) · adapted |
| TEPCS | Output only | [hello-tepcs.tepcs](esolang/t/hello-tepcs.tepcs) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/TEPCS) · adapted |
| Tercet | Cell-based | [hello-tercet.trc](esolang/t/hello-tercet.trc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tercet) · adapted |
| Tern | General-purpose | [hello-tern.tern](languages/t/hello-tern.tern) | No | Yes | No | | | |
| Ternary | Brainfuck family | [hello-ternary.ternary](languages/t/hello-ternary.ternary) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ternary) · adapted |
| Terra | General-purpose | [hello-terra.t](languages/t/hello-terra.t) | No | Yes | No | | | |
| Terraform (HCL) | Build and configuration | [hello-terraform.tf](languages/t/hello-terraform.tf) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Terraform_%28software%29) | [en](https://en.wikipedia.org/wiki/Terraform_%28software%29) | |
| tError | Stack-based | [hello-terror.terror](esolang/t/hello-terror.terror) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TError) · adapted |
| Terse | Other esoteric | [hello-terse.terse](esolang/t/hello-terse.terse) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Terse) · adapted |
| TestML | General-purpose | [hello-testml.tml](languages/t/hello-testml.tml) | No | Yes | No | | | |
| Tetanus | String rewriting | [hello-tetanus.tet](esolang/t/hello-tetanus.tet) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tetanus) · copied |
| TeX | Markup and styling | [hello-tex.tex](languages/t/hello-tex.tex) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/TeX) | [en](https://en.wikipedia.org/wiki/TeX) | |
| Texinfo | Markup and styling | [hello-texinfo.texi](languages/t/hello-texinfo.texi) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Texinfo) | [en](https://en.wikipedia.org/wiki/Texinfo) | |
| Text | Other esoteric | [hello-text.txt](languages/t/hello-text.txt) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Text) · adapted |
| Text&#58;&#58;Template (Perl) | Template | [hello-text-template.tmpl](languages/t/hello-text-template.tmpl) | Yes | Yes | No | | | |
| TextGarbage | Other esoteric | [hello-textgarbage.textgarbage](esolang/t/hello-textgarbage.textgarbage) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TextGarbage) · adapted |
| Textile | Markup and styling | [hello-textile.textile](languages/t/hello-textile.textile) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Textile_%28markup_language%29) | |
| Tg | Other esoteric | [hello-tg.tg](esolang/t/hello-tg.tg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Tg) · adapted |
| Th | Functional | [hello-th.th](esolang/t/hello-th.th) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Th) · adapted |
| thaM | Stack-based | [hello-tham.tham](esolang/t/hello-tham.tham) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/ThaM) · adapted |
| The Temporary Stack | Stack-based | [hello-the-temporary-stack.tts](esolang/t/hello-the-temporary-stack.tts) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/The_Temporary_Stack) · copied |
| Theoretica | Stack-based | [hello-theoretica.theoretica](esolang/t/hello-theoretica.theoretica) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Theoretica) · adapted |
| TheSingularity | Other esoteric | [hello-thesingularity.thesingularity](esolang/t/hello-thesingularity.thesingularity) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TheSingularity) · adapted |
| this | Two-dimensional | [hello-this.this](esolang/t/hello-this.this) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/This) · copied |
| This esolang is not a push-down automata | Other esoteric | [hello-this-esolang-is-not-a-push-down-automata.tei](esolang/t/hello-this-esolang-is-not-a-push-down-automata.tei) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/This_esolang_is_not_a_push-down_automata) · adapted |
| This=That | Other esoteric | [hello-this-equals-that.thisequalsthat](esolang/t/hello-this-equals-that.thisequalsthat) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/This%3DThat) · copied |
| ThreadFuck | Brainfuck family | [hello-threadfuck.threadfuck](esolang/t/hello-threadfuck.threadfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ThreadFuck) · adapted |
| Thrillodendron | Other esoteric | [hello-thrillodendron.thrillodendron](esolang/t/hello-thrillodendron.thrillodendron) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Thrillodendron) · adapted |
| THROW THIS TO THAT | Other esoteric | [hello-throw-this-to-that.throwthistothat](esolang/t/hello-throw-this-to-that.throwthistothat) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/THROW_THIS_TO_THAT) · adapted |
| Thue | String rewriting | [hello-thue.t](languages/t/hello-thue.t) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Thue) · adapted |
| TI Extended BASIC | BASIC | [hello-ti-extended-basic.xb](languages/t/hello-ti-extended-basic.xb) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/TI_BASIC_%28TI_99/4A%29) | |
| TI-BASIC | BASIC | [hello-ti-basic.txt](languages/t/hello-ti-basic.txt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/TI-BASIC) | |
| Tick | Cell-based | [hello-tick.tick](esolang/t/hello-tick.tick) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Tick) · adapted |
| Tier | Two-dimensional | [hello-tier.tier](esolang/t/hello-tier.tier) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tier) · adapted |
| TikiWiki syntax | Markup and styling | [hello-tikiwiki.tiki](languages/t/hello-tikiwiki.tiki) | Yes | No | No | [it](https://it.wikipedia.org/wiki/TikiWiki) | [en](https://en.wikipedia.org/wiki/Tiki_Wiki_CMS_Groupware) | |
| TikZ | Graphics, audio and diagrams | [hello-tikz.tex](languages/t/hello-tikz.tex) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PGF/TikZ) | [en](https://en.wikipedia.org/wiki/PGF/TikZ) | |
| Tiltedc | Low-level | [hello-tiltedc.tiltedc](esolang/t/hello-tiltedc.tiltedc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tiltedc) · adapted |
| Timers | Stack-based | [hello-timers.timers](esolang/t/hello-timers.timers) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Timers) · adapted |
| TimeWaste | Other esoteric | [hello-timewaste.timewaste](esolang/t/hello-timewaste.timewaste) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TimeWaste) · adapted |
| TinCan | Stack-based | [hello-tincan.tincan](esolang/t/hello-tincan.tincan) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TinCan) · adapted |
| Tiny BASIC | BASIC | [hello-tiny-basic.bas](languages/t/hello-tiny-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Tiny_BASIC) | [en](https://en.wikipedia.org/wiki/Tiny_BASIC) | |
| TISolang | Other esoteric | [hello-tisolang.tisolang](esolang/t/hello-tisolang.tisolang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TISolang) · adapted |
| TLA+ | Logic and proofs | [hello-tla.tla](languages/t/hello-tla.tla) | No | | No | | [en](https://en.wikipedia.org/wiki/TLA%2B) | |
| TLWNN | Stack-based | [hello-tlwnn.tlwnn](esolang/t/hello-tlwnn.tlwnn) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TLWNN) · copied |
| TMCB | Other esoteric | [hello-tmcb.tmcb](esolang/t/hello-tmcb.tmcb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TMCB) · adapted |
| TMG | Parser generator | [hello-tmg.t](languages/t/hello-tmg.t) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/TMG_%28language%29) | |
| ToFunction | String rewriting | [hello-tofunction.tofunction](esolang/t/hello-tofunction.tofunction) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/ToFunction) · adapted |
| Toit | General-purpose | [hello-toit.toit](languages/t/hello-toit.toit) | Yes | Yes | No | | | |
| Tome | Pseudonatural | [hello-tome.tome](esolang/t/hello-tome.tome) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tome) · adapted |
| Tonnyi | Cell-based | [hello-tonnyi.ton](esolang/t/hello-tonnyi.ton) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tonnyi) · adapted |
| Tonoco | Stack-based | [hello-tonoco.tonoco](esolang/t/hello-tonoco.tonoco) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Tonoco) · copied |
| Too Many Variables! | Other esoteric | [hello-too-many-variables.toomanyvariables](esolang/t/hello-too-many-variables.toomanyvariables) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Too_Many_Variables%21) · adapted |
| Topaz | Other esoteric | [hello-topaz.topaz](esolang/t/hello-topaz.topaz) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Topaz) · adapted |
| Topline | Other esoteric | [hello-topline.topline](esolang/t/hello-topline.topline) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Topline) · adapted |
| TopNote | Other esoteric | [hello-topnote.topnote](esolang/t/hello-topnote.topnote) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TopNote) · copied |
| Tornado template | Template | [hello-tornado.html](languages/t/hello-tornado.html) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Tornado_%28web_server%29) | |
| TorqueScript | Games and interactive fiction | [hello-torquescript.cs](languages/t/hello-torquescript.cs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Torque_%28game_engine%29) | |
| TPL | Other esoteric | [hello-tpl.tpl](esolang/t/hello-tpl.tpl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TPL) · adapted |
| TPP | Markup and styling | [hello-tpp.tpp](languages/t/hello-tpp.tpp) | No | No | No | | | |
| Trajedy | Two-dimensional | [hello-trajedy.trajedy](esolang/t/hello-trajedy.trajedy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Trajedy) · copied |
| Trampolines | Two-dimensional | [hello-trampolines.tramp](esolang/t/hello-trampolines.tramp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Trampolines) · adapted |
| Transd | General-purpose | [hello-transd.td](languages/t/hello-transd.td) | No | Yes | No | | | |
| TransFORTH | General-purpose | [hello-transforth.tf](languages/t/hello-transforth.tf) | No | Yes | No | | | |
| Transio | Queue-based | [hello-transio.transio](esolang/t/hello-transio.transio) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Transio) · adapted |
| Treadnil | Two-dimensional | [hello-treadnil.treadnil](esolang/t/hello-treadnil.treadnil) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Treadnil) · adapted |
| Tree | Two-dimensional | [hello-tree.tree](esolang/t/hello-tree.tree) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Tree) |
| Tri | Cell-based | [hello-tri.tri](esolang/t/hello-tri.tri) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tri) · adapted |
| Triangularity | Functional | [hello-triangularity.triangularity](esolang/t/hello-triangularity.triangularity) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Triangularity) · adapted |
| Trichotomy | Stack-based | [hello-trichotomy.trichotomy](esolang/t/hello-trichotomy.trichotomy) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Trichotomy) · adapted |
| Trickcode | Other esoteric | [hello-trickcode.trickcode](esolang/t/hello-trickcode.trickcode) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Trickcode) · adapted |
| Triforce | Brainfuck family | [hello-triforce.triforce](esolang/t/hello-triforce.triforce) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Triforce) · adapted |
| Trigbf | Brainfuck family | [hello-trigbf.tbf](esolang/t/hello-trigbf.tbf) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Trigbf) · copied |
| Trilangle | Two-dimensional | [hello-trilangle.trilangle](esolang/t/hello-trilangle.trilangle) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Trilangle) · adapted |
| Triplet | Brainfuck family | [hello-triplet.triplet](languages/t/hello-triplet.triplet) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Triplet) · adapted |
| Trith | General-purpose | [hello-trith.3th](languages/t/hello-trith.3th) | No | Yes | No | | | |
| troff (man) | Markup and styling | [hello-troff-man.man](languages/t/hello-troff-man.man) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Man_page) | |
| troff (mdoc) | Markup and styling | [hello-troff-mdoc.mdoc](languages/t/hello-troff-mdoc.mdoc) | Yes | Yes | No | | | |
| troff (me) | Markup and styling | [hello-troff-me.me](languages/t/hello-troff-me.me) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Troff) | |
| troff (mm) | Markup and styling | [hello-troff-mm.mm](languages/t/hello-troff-mm.mm) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Troff) | |
| troff (ms) | Markup and styling | [hello-troff.ms](languages/t/hello-troff.ms) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Troff) | |
| Tru | Stack-based | [hello-tru.tru](esolang/t/hello-tru.tru) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tru) · copied |
| Truck | Joke | [hello-truck.truck](esolang/t/hello-truck.truck) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Truck) · adapted |
| True BASIC | BASIC | [hello-true-basic.tru](languages/t/hello-true-basic.tru) | No | Yes | No | [it](https://it.wikipedia.org/wiki/True_BASIC) | [en](https://en.wikipedia.org/wiki/True_BASIC) | |
| TrumpScript | Joke | [hello-trumpscript.tr](languages/t/hello-trumpscript.tr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TrumpScript) |
| Tsb | Other esoteric | [hello-tsb.tsb](esolang/t/hello-tsb.tsb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tsb) · adapted |
| Tupilled | Functional | [hello-tupilled.tup](esolang/t/hello-tupilled.tup) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tupilled) · adapted |
| Turbo Pascal | General-purpose | [hello-turbo-pascal.pas](languages/t/hello-turbo-pascal.pas) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Turbo_Pascal) | [en](https://en.wikipedia.org/wiki/Turbo_Pascal) | |
| Turimg | Cell-based | [hello-turimg.turimg](esolang/t/hello-turimg.turimg) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Turimg) · adapted |
| Turina | Other esoteric | [hello-turina.turina](esolang/t/hello-turina.turina) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Turina) · adapted |
| Turing | General-purpose | [hello-turing.t](languages/t/hello-turing.t) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Turing_%28programming_language%29) | |
| Turing (Iamcalledbob) | Other esoteric | [hello-turing-iamcalledbob.ti](esolang/t/hello-turing-iamcalledbob.ti) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Turing_%28Iamcalledbob%29) · adapted |
| Turing Complete DOM Programming Language | Other esoteric | [hello-turing-complete-dom-programming-language.xml](esolang/t/hello-turing-complete-dom-programming-language.xml) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Turing_Complete_DOM_Programming_Language) · adapted |
| Turmin | Low-level | [hello-turmin.tm](esolang/t/hello-turmin.tm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Turmin) · adapted |
| TurtleScript | Other esoteric | [hello-turtlescript.ts](esolang/t/hello-turtlescript.ts) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/TurtleScript) · adapted |
| TUSCRIPT | General-purpose | [hello-tuscript.tus](languages/t/hello-tuscript.tus) | No | Yes | No | | | |
| TUTOR | General-purpose | [hello-tutor.tutor](languages/t/hello-tutor.tutor) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/TUTOR) | |
| Twee (Twine) | Games and interactive fiction | [hello-twee.twee](languages/t/hello-twee.twee) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Twine) | [en](https://en.wikipedia.org/wiki/Twine_%28software%29) | |
| Twig | Template | [hello-twig.twig](languages/t/hello-twig.twig) | Yes | | No | | [en](https://en.wikipedia.org/wiki/Twig_%28template_engine%29) | |
| TWiki markup | Markup and styling | [hello-twiki.twiki](languages/t/hello-twiki.twiki) | Yes | No | No | [it](https://it.wikipedia.org/wiki/TWiki) | [en](https://en.wikipedia.org/wiki/TWiki) | |
| Two variable language | Other esoteric | [hello-two-variable-language.tvl](esolang/t/hello-two-variable-language.tvl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Two_variable_language) · adapted |
| Twocode | Two-dimensional | [hello-twocode.dcode](esolang/t/hello-twocode.dcode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Twocode) · adapted |
| TwoFiftyFive | Other esoteric | [hello-twofiftyfive.twofiftyfive](esolang/t/hello-twofiftyfive.twofiftyfive) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/TwoFiftyFive) · adapted |
| TwoStep | Other esoteric | [hello-twostep.twostep](esolang/t/hello-twostep.twostep) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/TwoStep) · adapted |
| TXR Lisp | Lisp | [hello-txr.tl](languages/t/hello-txr.tl) | Yes | Yes | No | | | |
| txt2tags | Markup and styling | [hello-txt2tags.t2t](languages/t/hello-txt2tags.t2t) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Txt2tags) | |
| Typed Racket | Lisp | [hello-typed-racket.rkt](languages/t/hello-typed-racket.rkt) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Racket_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Racket_%28programming_language%29) | |
| Typefuck | Brainfuck family | [hello-typefuck.typefuck](esolang/t/hello-typefuck.typefuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Typefuck) · adapted |
| TypeScript | General-purpose | [hello-typescript.ts](languages/t/hello-typescript.ts) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/TypeScript) | [en](https://en.wikipedia.org/wiki/TypeScript) | |
| Typespam | Cell-based | [hello-typespam.typespam](esolang/t/hello-typespam.typespam) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Typespam) · adapted |
| Typst | Markup and styling | [hello-typst.typ](languages/t/hello-typst.typ) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Typst) | |
| <a name="letter-u"></a>uBasic/4tH | BASIC | [hello-ubasic-4th.bas](languages/u/hello-ubasic-4th.bas) | No | Yes | No | | | |
| UberGenes | Low-level | [hello-ubergenes.ug](esolang/u/hello-ubergenes.ug) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UberGenes) · adapted |
| UCanCode | Other esoteric | [hello-ucancode.ucancode](esolang/u/hello-ucancode.ucancode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UCanCode) · adapted |
| UCSD Pascal | General-purpose | [hello-ucsd-pascal.text](languages/u/hello-ucsd-pascal.text) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/UCSD_Pascal) | [en](https://en.wikipedia.org/wiki/UCSD_Pascal) | |
| Ueck | Other esoteric | [hello-ueck.ueck](esolang/u/hello-ueck.ueck) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Ueck) · adapted |
| UFSA | Other esoteric | [hello-ufsa.ufsa](esolang/u/hello-ufsa.ufsa) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/UFSA) · adapted |
| Uiua | Mathematics and statistics | [hello-uiua.ua](languages/u/hello-uiua.ua) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Uiua) |
| ULEX | Brainfuck family | [hello-ulex.txt](esolang/u/hello-ulex.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ULEX) · adapted |
| Umka | General-purpose | [hello-umka.um](languages/u/hello-umka.um) | Yes | Yes | No | | | |
| Umple | General-purpose | [hello-umple.ump](languages/u/hello-umple.ump) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Umple) | |
| Unasm | Joke | [hello-unasm.unasm](esolang/u/hello-unasm.unasm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Unasm) · adapted |
| UNBABTIZED | Output only | [hello-unbabtized.unbabtized](esolang/u/hello-unbabtized.unbabtized) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/UNBABTIZED) · adapted |
| unc | Low-level | [hello-unc.unc](esolang/u/hello-unc.unc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Unc) · adapted |
| Underload | Stack-based | [hello-underload.ul](languages/u/hello-underload.ul) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Underload) · copied |
| UndetailedFuck | Brainfuck family | [hello-undetailedfuck.udf](esolang/u/hello-undetailedfuck.udf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UndetailedFuck) · adapted |
| Uniface | Database | [hello-uniface.unf](languages/u/hello-uniface.unf) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Uniface_%28programming_language%29) | |
| Unifuck | Brainfuck family | [hello-unifuck.unifuck](esolang/u/hello-unifuck.unifuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Unifuck) · adapted |
| Unison | General-purpose | [hello-unison.u](languages/u/hello-unison.u) | No | Yes | No | | | |
| Unlambda | Functional | [hello-unlambda.unl](languages/u/hello-unlambda.unl) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Unlambda) | [Esolang](https://esolangs.org/wiki/Unlambda) · copied |
| UnnumericJS | Output only | [hello-unnumericjs.unnumericjs](esolang/u/hello-unnumericjs.unnumericjs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UnnumericJS) · adapted |
| UnnumericPy | High-level | [hello-unnumericpy.unnumericpy](esolang/u/hello-unnumericpy.unnumericpy) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UnnumericPy) · adapted |
| UnrealScript | Games and interactive fiction | [hello-unrealscript.uc](languages/u/hello-unrealscript.uc) | No | Yes | No | | | |
| Unsidue | Joke | [hello-unsidue.unsidue](esolang/u/hello-unsidue.unsidue) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Unsidue) · adapted |
| Ursa | General-purpose | [hello-ursa.u](languages/u/hello-ursa.u) | No | Yes | No | | | |
| Ursala | General-purpose | [hello-ursala.fun](languages/u/hello-ursala.fun) | No | Yes | No | | | |
| Ursalang | General-purpose | [hello-ursalang.ursa](languages/u/hello-ursalang.ursa) | No | Yes | No | | | |
| URScript (Universal Robots) | Industrial and robotics | [hello-urscript.script](languages/u/hello-urscript.script) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Universal_Robots) | [en](https://en.wikipedia.org/wiki/Universal_Robots) | |
| URSL | Queue-based | [hello-ursl.ursl](esolang/u/hello-ursl.ursl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/URSL) · copied |
| Use-after-free | Output only | [hello-use-after-free.useafterfree](esolang/u/hello-use-after-free.useafterfree) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Use-after-free) · copied |
| User&#58;A (USERA) | Output only | [hello-usera.usera](esolang/u/hello-usera.usera) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/USERA) · adapted |
| UTC+8 | Pseudonatural | [hello-utc-plus-8.utc8](esolang/u/hello-utc-plus-8.utc8) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UTC%2B8) · adapted |
| Uyjhmn n | High-level | [hello-uyjhmn-n.uyjhmnn](esolang/u/hello-uyjhmn-n.uyjhmnn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Uyjhmn_n) · copied |
| Uzumaki | Two-dimensional | [hello-uzumaki.uzu](esolang/u/hello-uzumaki.uzu) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Uzumaki) · adapted |
| <a name="letter-v"></a>V | General-purpose | [hello-v.v](languages/v/hello-v.v) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/V_%28programming_language%29) | |
| V++ | Functional | [hello-vplusplus.vpp](esolang/v/hello-vplusplus.vpp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/V%2B%2B) · adapted |
| V3i | Other esoteric | [hello-v3i.v3i](esolang/v/hello-v3i.v3i) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/V3i) · adapted |
| Vala | General-purpose | [hello-vala.vala](languages/v/hello-vala.vala) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Vala_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Vala_%28programming_language%29) | |
| Vale | General-purpose | [hello-vale.vale](languages/v/hello-vale.vale) | No | Yes | No | | | |
| var'aq | Pseudonatural | [hello-varaq.varaq](languages/v/hello-varaq.varaq) | No | | Yes | [it](https://it.wikipedia.org/wiki/Linguaggi_di_programmazione_non_basati_sull%27inglese#Linguaggi_di_programmazione_basati_su_lingue_diverse_dall%27inglese) | | [Esolang](https://esolangs.org/wiki/Var%27aq) · copied |
| Varnand | Other esoteric | [hello-varnand.varnand](esolang/v/hello-varnand.varnand) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Varnand) · copied |
| VaTery | Other esoteric | [hello-vatery.vatery](esolang/v/hello-vatery.vatery) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/VaTery) · adapted |
| VAX MACRO | Assembly and bytecode | [hello-vax-macro.mar](languages/v/hello-vax-macro.mar) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/VAX_MACRO) | |
| VBA | BASIC | [hello-vba.bas](languages/v/hello-vba.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Visual_Basic_for_Applications) | [en](https://en.wikipedia.org/wiki/Visual_Basic_for_Applications) | |
| VBScript | Shell | [hello-vbscript.vbs](languages/v/hello-vbscript.vbs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/VBScript) | [en](https://en.wikipedia.org/wiki/VBScript) | |
| VCL (Varnish) | Build and configuration | [hello-vcl.vcl](languages/v/hello-vcl.vcl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Vinyl_Cache) | |
| Vedit macro language | Text processing and editors | [hello-vedit.vdm](languages/v/hello-vedit.vdm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/VEDIT) | |
| Velocity | Template | [hello-velocity.vm](languages/v/hello-velocity.vm) | Yes | | No | [it](https://it.wikipedia.org/wiki/Apache_Velocity) | [en](https://en.wikipedia.org/wiki/Apache_Velocity) | |
| Verbexx | General-purpose | [hello-verbexx.verbexx](languages/v/hello-verbexx.verbexx) | No | Yes | No | | | |
| Verbose | Joke | [hello-verbose.verbose](esolang/v/hello-verbose.verbose) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Verbose) · copied |
| Verilog | Hardware and GPU | [hello-verilog.vl](languages/v/hello-verilog.vl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Verilog) | [en](https://en.wikipedia.org/wiki/Verilog) | |
| Versert | Two-dimensional | [hello-versert.versert](esolang/v/hello-versert.versert) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Versert) · adapted |
| Vessel | Queue-based | [hello-vessel.vssl](esolang/v/hello-vessel.vssl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Vessel) · adapted |
| vfl | Stack-based | [hello-vfl.vfl](esolang/v/hello-vfl.vfl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Vfl) · adapted |
| VHDL | Hardware and GPU | [hello-vhdl.vhdl](languages/v/hello-vhdl.vhdl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/VHDL) | [en](https://en.wikipedia.org/wiki/VHDL) | |
| Vibes | High-level | [hello-vibes.vibes](esolang/v/hello-vibes.vibes) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Vibes) · adapted |
| Vim script | Text processing and editors | [hello-vim.vim](languages/v/hello-vim.vim) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Vim_%28text_editor%29#Vim_script) | |
| Vim9 script | Text processing and editors | [hello-vim9.vim](languages/v/hello-vim9.vim) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Vim_%28editor_di_testo%29) | [en](https://en.wikipedia.org/wiki/Vim_%28text_editor%29) | |
| Vimwiki syntax | Markup and styling | [hello-vimwiki.vimwiki](languages/v/hello-vimwiki.vimwiki) | Yes | No | No | | | |
| VIOLET | Themed | [hello-violet.violet](esolang/v/hello-violet.violet) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/VIOLET) · adapted |
| Virgo | Other esoteric | [hello-virgo.virgo](esolang/v/hello-virgo.virgo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Virgo) · adapted |
| VirtualGameCard | Other esoteric | [hello-virtualgamecard.virtualgamecard](esolang/v/hello-virtualgamecard.virtualgamecard) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/VirtualGameCard) · adapted |
| Visual Basic .NET | BASIC | [hello-vbnet.vb](languages/v/hello-vbnet.vb) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Visual_Basic_.NET) | [en](https://en.wikipedia.org/wiki/Visual_Basic_%28.NET%29) | |
| Visual Basic 6 | BASIC | [hello-visual-basic-6.bas](languages/v/hello-visual-basic-6.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Visual_Basic) | [en](https://en.wikipedia.org/wiki/Visual_Basic_%28classic%29) | |
| Vitsy | Other esoteric | [hello-vitsy.vt](esolang/v/hello-vitsy.vt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Vitsy) · adapted |
| Viua VM assembly | Assembly and bytecode | [hello-viua.asm](languages/v/hello-viua.asm) | No | Yes | No | | | |
| VL | Other esoteric | [hello-vl.vl](esolang/v/hello-vl.vl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/VL) · adapted |
| Voclex | Functional | [hello-voclex.voclex](esolang/v/hello-voclex.voclex) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Voclex) · adapted |
| VoidPtr | Cell-based | [hello-voidptr.vptr](esolang/v/hello-voidptr.vptr) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/VoidPtr) · adapted |
| vowels | Other esoteric | [hello-vowels.vowels](esolang/v/hello-vowels.vowels) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Vowels) · copied |
| VTL-2 | BASIC | [hello-vtl-2.vtl](languages/v/hello-vtl-2.vtl) | No | Yes | No | | | |
| Vue | Template | [hello-vue.vue](languages/v/hello-vue.vue) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Vue.js) | [en](https://en.wikipedia.org/wiki/Vue.js) | |
| vurl | Other esoteric | [hello-vurl.vurl](esolang/v/hello-vurl.vurl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Vurl) · copied |
| Vyper | General-purpose | [hello-vyper.vy](languages/v/hello-vyper.vy) | No | No | No | | | |
| Vyxal | Golfing | [hello-vyxal.vy](languages/v/hello-vyxal.vy) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/Vyxal) · adapted |
| <a name="letter-w"></a>Waduzitdo | Low-level | [hello-waduzitdo.waduzitdo](esolang/w/hello-waduzitdo.waduzitdo) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Waduzitdo) · adapted |
| Waïdyoudoudat | High-level | [hello-waidyoudoudat.waidyoudoudat](esolang/w/hello-waidyoudoudat.waidyoudoudat) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wa%C3%AFdyoudoudat) · adapted |
| Walkson | Other esoteric | [hello-walkson.walkson](esolang/w/hello-walkson.walkson) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Walkson) · adapted |
| WARP | Other esoteric | [hello-warp.warp](esolang/w/hello-warp.warp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WARP) · adapted |
| Wart | General-purpose | [hello-wart.wart](languages/w/hello-wart.wart) | No | Yes | No | | | |
| Wasaya | High-level | [hello-wasaya.wasaya](esolang/w/hello-wasaya.wasaya) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wasaya) · copied |
| WASD | Brainfuck family | [hello-wasd.wasd](esolang/w/hello-wasd.wasd) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WASD) · adapted |
| Wasm | Brainfuck family | [hello-wasm.wasm](esolang/w/hello-wasm.wasm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wasm) · adapted |
| Wave | Other esoteric | [hello-wave.wave](esolang/w/hello-wave.wave) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Wave) · adapted |
| WCDA | Other esoteric | [hello-wcda.wcda](esolang/w/hello-wcda.wcda) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WCDA) · adapted |
| WDTE | General-purpose | [hello-wdte.wdte](languages/w/hello-wdte.wdte) | No | Yes | No | | | |
| WebAssembly Text | Assembly and bytecode | [hello-webassembly.wat](languages/w/hello-webassembly.wat) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/WebAssembly) | [en](https://en.wikipedia.org/wiki/WebAssembly) | |
| Wee Basic | BASIC | [hello-wee-basic.bas](languages/w/hello-wee-basic.bas) | No | Yes | No | | | |
| WeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeBasic | High-level | [hello-weee-basic.weeb](esolang/w/hello-weee-basic.weeb) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/WeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeBasic) · adapted |
| Wenyan | Pseudonatural | [hello-wenyan.wy](languages/w/hello-wenyan.wy) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_non-English_languages) | [Esolang](https://esolangs.org/wiki/Wenyan) · adapted |
| What!? | Cell-based | [hello-what.what](esolang/w/hello-what.what) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/What%21%3F) · adapted |
| WhatLang | Stack-based | [hello-whatlang.what](esolang/w/hello-whatlang.what) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WhatLang) · copied |
| Wheel | Queue-based | [hello-wheel.wlang](esolang/w/hello-wheel.wlang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wheel) · adapted |
| When The | Other esoteric | [hello-when-the.whenthe](esolang/w/hello-when-the.whenthe) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/When_The) · adapted |
| Whendo | Other esoteric | [hello-whendo.whendo](esolang/w/hello-whendo.whendo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Whendo) · adapted |
| Whenever | Other esoteric | [hello-whenever.whenever](languages/w/hello-whenever.whenever) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Whenever) · copied |
| Whiley | General-purpose | [hello-whiley.whiley](languages/w/hello-whiley.whiley) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Whiley_%28programming_language%29) | |
| Whitespace | Stack-based | [hello-whitespace.ws](languages/w/hello-whitespace.ws) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/Whitespace) | [en](https://en.wikipedia.org/wiki/Whitespace_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Whitespace) · adapted |
| Why? Why? Why? | Pseudonatural | [hello-why-why-why.whywhywhy](esolang/w/hello-why-why-why.whywhywhy) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Why%3F_Why%3F_Why%3F) · adapted |
| Wikitables | Other esoteric | [hello-wikitables.wikitables](esolang/w/hello-wikitables.wikitables) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Wikitables) · adapted |
| Wikitext | Markup and styling | [hello-wikitext.wiki](languages/w/hello-wikitext.wiki) | Yes | No | No | | | |
| Windows NT Command Script | Shell | [hello-cmd.cmd](languages/c/hello-cmd.cmd) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Cmd.exe) | [en](https://en.wikipedia.org/wiki/Command_Prompt_%28Windows%29) | [Esolang](https://esolangs.org/wiki/Batch) |
| Windows Script File | Shell | [hello-wsf.wsf](languages/w/hello-wsf.wsf) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Windows_Script_File) | |
| WinReg | Other esoteric | [hello-winreg.winreg](esolang/w/hello-winreg.winreg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/WinReg) · adapted |
| Wisp (SRFI 119) | Lisp | [hello-wisp-srfi.w](languages/w/hello-wisp-srfi.w) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Scheme_Requests_for_Implementation) | |
| WML (Wesnoth) | Games and interactive fiction | [hello-wesnoth-wml.cfg](languages/w/hello-wesnoth-wml.cfg) | No | No | No | [it](https://it.wikipedia.org/wiki/The_Battle_for_Wesnoth) | [en](https://en.wikipedia.org/wiki/The_Battle_for_Wesnoth) | |
| Wolfram Language | Mathematics and statistics | [hello-wolfram.wl](languages/w/hello-wolfram.wl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Linguaggio_Wolfram) | [en](https://en.wikipedia.org/wiki/Wolfram_Language) | |
| Word!CPU | Other esoteric | [hello-word-cpu.wordcpu](esolang/w/hello-word-cpu.wordcpu) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Word%21CPU) · adapted |
| WordBasic | BASIC | [hello-wordbasic.wbas](languages/w/hello-wordbasic.wbas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/WordBASIC) | |
| Wordfuck | Brainfuck family | [hello-wordfuck.wordfuck](esolang/w/hello-wordfuck.wordfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wordfuck) · adapted |
| Wordless | High-level | [hello-wordless.wordless](esolang/w/hello-wordless.wordless) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wordless) · copied |
| Wren | General-purpose | [hello-wren.wren](languages/w/hello-wren.wren) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Lightweight_programming_language#Wren) | |
| wsad | Brainfuck family | [hello-wsad.wsad](esolang/w/hello-wsad.wsad) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wsad) · adapted |
| WTFCode | High-level | [hello-wtfcode.wtfcode](esolang/w/hello-wtfcode.wtfcode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WTFCode) · adapted |
| WTFZOMFG | Cell-based | [hello-wtfzomfg.wtfzomfg](esolang/w/hello-wtfzomfg.wtfzomfg) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WTFZOMFG) · copied |
| Wudge | Other esoteric | [hello-wudge.wudge](esolang/w/hello-wudge.wudge) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wudge) · copied |
| <a name="letter-x"></a>X strike | Cell-based | [hello-x-strike.xstrike](esolang/x/hello-x-strike.xstrike) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/X_strike) · adapted |
| x-D | Other esoteric | [hello-x-d.xd](esolang/x/hello-x-d.xd) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/X-D) · adapted |
| X.so | Stack-based | [hello-x-so.xso](esolang/x/hello-x-so.xso) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/X.so) · copied |
| X++ | General-purpose | [hello-xpp.xpp](languages/x/hello-xpp.xpp) | No | Yes | No | | | |
| X10 | General-purpose | [hello-x10.x10](languages/x/hello-x10.x10) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/X10_%28programming_language%29) | |
| XAH | Other esoteric | [hello-xah.xah](esolang/x/hello-xah.xah) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/XAH) · adapted |
| XAML | Markup and styling | [hello-xaml.xaml](languages/x/hello-xaml.xaml) | Yes | No | No | [it](https://it.wikipedia.org/wiki/XAML) | [en](https://en.wikipedia.org/wiki/Extensible_Application_Markup_Language) | |
| XBasic | BASIC | [hello-xbasic.x](languages/x/hello-xbasic.x) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/XBasic) | |
| XDev | Database | [hello-xdev.prg](languages/x/hello-xdev.prg) | No | Yes | No | | | |
| XENBLN | Golfing | [hello-xenbln.xenbln](esolang/x/hello-xenbln.xenbln) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/XENBLN) |
| XGo (Go+) | General-purpose | [hello-xgo.xgo](languages/x/hello-xgo.xgo) | Yes | Yes | No | | | |
| XLISP | Lisp | [hello-xlisp.lsp](languages/x/hello-xlisp.lsp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/XLISP) | |
| XLISP-STAT | Lisp | [hello-xlisp-stat.lsp](languages/x/hello-xlisp-stat.lsp) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/XLispStat) | |
| xmake | Build and configuration | [hello-xmake.lua](languages/x/hello-xmake.lua) | Yes | Yes | No | | | |
| xⁿxₙ | Other esoteric | [hello-xnxn.xnxn](esolang/x/hello-xnxn.xnxn) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/X%E2%81%BFx%E2%82%99) · adapted |
| Xonsh | Shell | [hello-xonsh.xsh](languages/x/hello-xonsh.xsh) | Yes | Yes | No | | | |
| XOR | Other esoteric | [hello-xor.xor](esolang/x/hello-xor.xor) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/XOR) · adapted |
| XPath | Database | [hello-xpath.xpath](languages/x/hello-xpath.xpath) | Yes | No | No | [it](https://it.wikipedia.org/wiki/XPath) | [en](https://en.wikipedia.org/wiki/XPath) | |
| XPL | General-purpose | [hello-xpl.xpl](languages/x/hello-xpl.xpl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/XPL) | |
| XPL0 | General-purpose | [hello-xpl0.xpl](languages/x/hello-xpl0.xpl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/XPL0) | |
| XQuery | Database | [hello-xquery.xq](languages/x/hello-xquery.xq) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/XQuery) | [en](https://en.wikipedia.org/wiki/XQuery) | |
| XRay | High-level | [hello-xray.xray](esolang/x/hello-xray.xray) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/XRay) · copied |
| XSL-FO | Markup and styling | [hello-xsl-fo.fo](languages/x/hello-xsl-fo.fo) | Yes | No | No | [it](https://it.wikipedia.org/wiki/XSL-FO) | [en](https://en.wikipedia.org/wiki/XSL_Formatting_Objects) | |
| XSLT | Template | [hello-xslt.xsl](languages/x/hello-xslt.xsl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/XSL_Transformations) | [en](https://en.wikipedia.org/wiki/XSLT) | |
| Xtend | General-purpose | [hello-xtend.xtend](languages/x/hello-xtend.xtend) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Xtend) | |
| <a name="letter-y"></a>Yabasic | BASIC | [hello-yabasic.yab](languages/y/hello-yabasic.yab) | Yes | Yes | No | | | |
| Yacas | Mathematics and statistics | [hello-yacas.ys](languages/y/hello-yacas.ys) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Yacas) | [en](https://en.wikipedia.org/wiki/Yacas) | |
| YAMLScript | Build and configuration | [hello-yamlscript.ys](languages/y/hello-yamlscript.ys) | No | Yes | No | | | |
| Yappacino | High-level | [hello-yappacino.yap](esolang/y/hello-yappacino.yap) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Yappacino) · adapted |
| Yaren | Brainfuck family | [hello-yaren.yaren](esolang/y/hello-yaren.yaren) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Yaren) · copied |
| Yarn Spinner | Games and interactive fiction | [hello-yarn-spinner.yarn](languages/y/hello-yarn-spinner.yarn) | No | Yes | No | | | |
| YASBL | Stack-based | [hello-yasbl.yasbl](esolang/y/hello-yasbl.yasbl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/YASBL) · adapted |
| yash | Shell | [hello-yash.yash](languages/y/hello-yash.yash) | Yes | Yes | No | | | |
| YATDEL | Two-dimensional | [hello-yatdel.yatdel](esolang/y/hello-yatdel.yatdel) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/YATDEL) · adapted |
| Ybc | Other esoteric | [hello-ybc.ybc](esolang/y/hello-ybc.ybc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ybc) · adapted |
| YEOOIIOOIOA | Functional | [hello-yeooiiooioa.yeooiiooioa](esolang/y/hello-yeooiiooioa.yeooiiooioa) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/YEOOIIOOIOA) · copied |
| Yes/No | Other esoteric | [hello-yes-no.yesno](esolang/y/hello-yes-no.yesno) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Yes/No) · adapted |
| Yodl | Markup and styling | [hello-yodl.yo](languages/y/hello-yodl.yo) | Yes | Yes | No | | | |
| Yolo | Other esoteric | [hello-yolo.yolo](esolang/y/hello-yolo.yolo) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Yolo) · copied |
| Yorick | Mathematics and statistics | [hello-yorick.i](languages/y/hello-yorick.i) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Yorick_%28programming_language%29) | |
| Yosys script | Hardware and GPU | [hello-yosys.ys](languages/y/hello-yosys.ys) | Yes | | No | | | |
| yq | Database | [hello-yq.yq](languages/y/hello-yq.yq) | Yes | Yes | No | | | |
| YSH (Oils) | Shell | [hello-ysh.ysh](languages/y/hello-ysh.ysh) | Yes | Yes | No | | | |
| <a name="letter-z"></a>z++ | High-level | [hello-zplusplus.zpp](esolang/z/hello-zplusplus.zpp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Z%2B%2B) · copied |
| Zalgo | Stack-based | [hello-zalgo.zalgo](esolang/z/hello-zalgo.zalgo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Zalgo) · copied |
| Zeek | General-purpose | [hello-zeek.zeek](languages/z/hello-zeek.zeek) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Zeek) | |
| Zen C | General-purpose | [hello-zen-c.zc](languages/z/hello-zen-c.zc) | No | Yes | No | | | |
| Zetaplex | Two-dimensional | [hello-zetaplex.zetaplex](esolang/z/hello-zetaplex.zetaplex) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Zetaplex) · adapted |
| Zig | General-purpose | [hello-zig.zig](languages/z/hello-zig.zig) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Zig_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Zig_%28programming_language%29) | |
| ZIMPL | Logic and proofs | [hello-zimpl.zpl](languages/z/hello-zimpl.zpl) | No | Yes | No | | | |
| zkl | General-purpose | [hello-zkl.zkl](languages/z/hello-zkl.zkl) | No | Yes | No | | | |
| Zoea | General-purpose | [hello-zoea.zoea](languages/z/hello-zoea.zoea) | No | Yes | No | | | |
| Zoem | Template | [hello-zoem.azm](languages/z/hello-zoem.azm) | Yes | Yes | No | | | |
| ZOMBIE | Other esoteric | [hello-zombie.zombie](languages/z/hello-zombie.zombie) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/ZOMBIE) |
| Zonnon | General-purpose | [hello-zonnon.znn](languages/z/hello-zonnon.znn) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Zonnon) | |
| Zoomscript | General-purpose | [hello-zoomscript.zoom](languages/z/hello-zoomscript.zoom) | No | Yes | No | | | |
| Zsh | Shell | [hello-zsh.zsh](languages/z/hello-zsh.zsh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Zsh) | [en](https://en.wikipedia.org/wiki/Z_shell) | |
| ZX Spectrum BASIC | BASIC | [hello-zx-spectrum-basic.bas](languages/z/hello-zx-spectrum-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Sinclair_BASIC) | [en](https://en.wikipedia.org/wiki/Sinclair_BASIC) | |
| ZYXBasic | Other esoteric | [hello-zyxbasic.txt](esolang/z/hello-zyxbasic.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ZYXBasic) · copied |
| <a name="letter-other"></a>ʘ | Low-level | [hello-bilabial-click.bilabialclick](esolang/b/hello-bilabial-click.bilabialclick) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%CA%98) · adapted |
| Γιάαααααααααααααααααααααααααααα | Cell-based | [hello-gia.gia](esolang/g/hello-gia.gia) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%CE%93%CE%B9%CE%AC%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1) · adapted |
| ΙΧΘΥΣ | Output only | [hello-ichthys.ichthys](esolang/i/hello-ichthys.ichthys) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%CE%99%CE%A7%CE%98%CE%A5%CE%A3) · adapted |
| λιμπ | Functional | [hello-limp.limp](esolang/l/hello-limp.limp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%CE%9B%CE%B9%CE%BC%CF%80) · copied |
| Ο | Brainfuck family | [hello-greek-omicron.greekomicron](esolang/g/hello-greek-omicron.greekomicron) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%CE%9F) · adapted |
| Мне с тобою так повезло | Functional | [hello-mne-s-toboyu-tak-povezlo.txt](esolang/m/hello-mne-s-toboyu-tak-povezlo.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%D0%9C%D0%BD%D0%B5_%D1%81_%D1%82%D0%BE%D0%B1%D0%BE%D1%8E_%D1%82%D0%B0%D0%BA_%D0%BF%D0%BE%D0%B2%D0%B5%D0%B7%D0%BB%D0%BE) · adapted |
| Монгол хэл | Other esoteric | [hello-mongol-khel.mongolkhel](esolang/m/hello-mongol-khel.mongolkhel) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%D0%9C%D0%BE%D0%BD%D0%B3%D0%BE%D0%BB_%D1%85%D1%8D%D0%BB) · copied |
| Юᓂ곧⎔ | Other esoteric | [hello-unicode-obfuscated.uo](esolang/u/hello-unicode-obfuscated.uo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%D0%AE%E1%93%82%EA%B3%A7%E2%8E%94) · copied |
| ערימה | Stack-based | [hello-aremah.aremah](esolang/a/hello-aremah.aremah) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%D7%A2%D7%A8%D7%99%D7%9E%D7%94) · copied |
| قلب | Functional | [hello-qalb.qalb](esolang/q/hello-qalb.qalb) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Qalb_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/%D9%82%D9%84%D8%A8) · adapted |
| 한국어 | Pseudonatural | [hello-hangugeo.hangugeo](esolang/h/hello-hangugeo.hangugeo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%ED%95%9C%EA%B5%AD%EC%96%B4) · adapted |
| ㄅㄆㄇㄈㄉㄊㄋㄌ | Brainfuck family | [hello-bopomofodetelene.bopomofodetelene](esolang/b/hello-bopomofodetelene.bopomofodetelene) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E3%84%85%E3%84%86%E3%84%87%E3%84%88%E3%84%89%E3%84%8A%E3%84%8B%E3%84%8C) · adapted |
| 一丁丂七丄丅丆万丈三上下丌不与丏丐丑丒专且丕世丗丘丙业丛东丝丞丟丠両丢丣… | Joke | [hello-yi-ding-kao-qi.ydkqsxhwzssxpbymgcczq](esolang/y/hello-yi-ding-kao-qi.ydkqsxhwzssxpbymgcczq) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%E4%B8%80%E4%B8%81%E4%B8%82%E4%B8%83%E4%B8%84%E4%B8%85%E4%B8%86%E4%B8%87%E4%B8%88%E4%B8%89%E4%B8%8A%E4%B8%8B%E4%B8%8C%E4%B8%8D%E4%B8%8E%E4%B8%8F%E4%B8%90%E4%B8%91%E4%B8%92%E4%B8%93%E4%B8%94%E4%B8%95%E4%B8%96%E4%B8%97%E4%B8%98%E4%B8%99%E4%B8%9A%E4%B8%9B%E4%B8%9C%E4%B8%9D%E4%B8%9E%E4%B8%9F%E4%B8%A0%E4%B8%A1%E4%B8%A2%E4%B8%A3%E4%B8%A4%E4%B8%A5%E4%B8%A6%E4%B8%A7%E4%B8%A8%E4%B8%A9%E4%B8%AA%E4%B8%AB%E4%B8%AC%E4%B8%AD%E4%B8%AE%E4%B8%AF%E4%B8%B0%E4%B8%B1%E4%B8%B2%E4%B8%B3%E4%B8%B4%E4%B8%B5%E4%B8%B6%E4%B8%B7%E4%B8%B8%E4%B8%B9%E4%B8%BA%E4%B8%BB%E4%B8%BC%E4%B8%BD%E4%B8%BE%E4%B8%BF%E4%B9%80%E4%B9%81%E4%B9%82%E4%B9%83%E4%B9%84%E4%B9%85%E4%B9%86%E4%B9%87%E4%B9%88%E4%B9%89%E4%B9%8A%E4%B9%8B%E4%B9%8C%E4%B9%8D%E4%B9%8E%E4%B9%8F) · copied |
| 中文 | Pseudonatural | [hello-zhongwen.zhongwen](esolang/z/hello-zhongwen.zhongwen) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E4%B8%AD%E6%96%87) · copied |
| 中文（简体，中国大陆） | Pseudonatural | [hello-zhongwen-jianti.zhongwenjianti](esolang/z/hello-zhongwen-jianti.zhongwenjianti) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E4%B8%AD%E6%96%87%EF%BC%88%E7%AE%80%E4%BD%93%EF%BC%8C%E4%B8%AD%E5%9B%BD%E5%A4%A7%E9%99%86%EF%BC%89) · copied |
| 元旦 | High-level | [hello-yuandan.yuandan](esolang/y/hello-yuandan.yuandan) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%85%83%E6%97%A6) · adapted |
| 只因你太美 | Brainfuck family | [hello-zhiyin-ni-taimei.zhiyinnitaimei](esolang/z/hello-zhiyin-ni-taimei.zhiyinnitaimei) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%8F%AA%E5%9B%A0%E4%BD%A0%E5%A4%AA%E7%BE%8E) · copied |
| 哈基米 | Other esoteric | [hello-hajimi.hajimi](esolang/h/hello-hajimi.hajimi) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%93%88%E5%9F%BA%E7%B1%B3) · adapted |
| 哮 | Other esoteric | [hello-xiao.xiao](esolang/x/hello-xiao.xiao) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%93%AE) · copied |
| 啊！ | Brainfuck family | [hello-ah.ah](esolang/a/hello-ah.ah) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%95%8A%EF%BC%81) · copied |
| 啊！++ | Brainfuck family | [hello-ah-plusplus.ahpp](esolang/a/hello-ah-plusplus.ahpp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%95%8A%EF%BC%81%2B%2B) · adapted |
| 喵谕 Meaoiu | Themed | [hello-meaoiu.meaoiu](esolang/m/hello-meaoiu.meaoiu) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%96%B5%E8%B0%95_Meaoiu) · adapted |
| 嘭！哐！叮！呲！咣！+ | Other esoteric | [hello-peng-kuang-ding-ci-guang-plus.pkdcg](esolang/p/hello-peng-kuang-ding-ci-guang-plus.pkdcg) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%98%AD%EF%BC%81%E5%93%90%EF%BC%81%E5%8F%AE%EF%BC%81%E5%91%B2%EF%BC%81%E5%92%A3%EF%BC%81%2B) · copied |
| 坑 | Joke | [hello-keng.keng](esolang/k/hello-keng.keng) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%9D%91) · adapted |
| 填字 | Other esoteric | [hello-tianzi.tianzi](esolang/t/hello-tianzi.tianzi) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/%E5%A1%AB%E5%AD%97) · adapted |
| 大白话 | High-level | [hello-dabaihua.dabaihua](esolang/d/hello-dabaihua.dabaihua) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%A4%A7%E7%99%BD%E8%AF%9D) · adapted |
| 大香蕉 | Brainfuck family | [hello-daxiangjiao.daxiangjiao](esolang/d/hello-daxiangjiao.daxiangjiao) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%A4%A7%E9%A6%99%E8%95%89) · copied |
| 字 | Golfing | [hello-zi.zi](esolang/z/hello-zi.zi) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%AD%97) · copied |
| 彳亍 | Other esoteric | [hello-chichu.chichu](esolang/c/hello-chichu.chichu) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%BD%B3%E4%BA%8D) · copied |
| 思 | Other esoteric | [hello-si.si](esolang/s/hello-si.si) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%80%9D) · copied |
| 操脑 | Brainfuck family | [hello-caonao.caonao](esolang/c/hello-caonao.caonao) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%93%8D%E8%84%91) · adapted |
| 日本語 | Pseudonatural | [hello-nihongo.nihongo](esolang/n/hello-nihongo.nihongo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%97%A5%E6%9C%AC%E8%AA%9E) · copied |
| 欢声笑语 | Pseudonatural | [hello-llolcode.llolcode](esolang/l/hello-llolcode.llolcode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%AC%A2%E5%A3%B0%E7%AC%91%E8%AF%AD) · copied |
| 死鱼……吗？ | Joke | [hello-siyu-ma.siyuma](esolang/s/hello-siyu-ma.siyuma) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%AD%BB%E9%B1%BC%E2%80%A6%E2%80%A6%E5%90%97%EF%BC%9F) · copied |
| 汐撅撅 | Pseudonatural | [hello-xijuejue.xijuejue](esolang/x/hello-xijuejue.xijuejue) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%B1%90%E6%92%85%E6%92%85) · copied |
| 硕鼠 | Stack-based | [hello-shuoshu.shuoshu](esolang/s/hello-shuoshu.shuoshu) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%E7%A1%95%E9%BC%A0) · adapted |
| 脑子爆掉 | Brainfuck family | [hello-naozi-baodiao.naozibaodiao](esolang/n/hello-naozi-baodiao.naozibaodiao) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E8%84%91%E5%AD%90%E7%88%86%E6%8E%89) · copied |
| 脑操 | Brainfuck family | [hello-naocao.naocao](esolang/n/hello-naocao.naocao) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E8%84%91%E6%93%8D) · adapted |
| 脑蛇 | Output only | [hello-naoshe.naoshe](esolang/n/hello-naoshe.naoshe) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%E8%84%91%E8%9B%87) · adapted |
| 菜就多练 | Joke | [hello-cai-jiu-duolian.caijiuduolian](esolang/c/hello-cai-jiu-duolian.caijiuduolian) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%E8%8F%9C%E5%B0%B1%E5%A4%9A%E7%BB%83) · copied |
| 这不是编程语言！ | Brainfuck family | [hello-zhe-bushi-biancheng-yuyan.zbby](esolang/z/hello-zhe-bushi-biancheng-yuyan.zbby) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E8%BF%99%E4%B8%8D%E6%98%AF%E7%BC%96%E7%A8%8B%E8%AF%AD%E8%A8%80%EF%BC%81) · adapted |
| 退！退！退！ | Stack-based | [hello-tui-tui-tui.tuituitui](esolang/t/hello-tui-tui-tui.tuituitui) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E9%80%80%EF%BC%81%E9%80%80%EF%BC%81%E9%80%80%EF%BC%81) · adapted |
| 锟斤拷烫烫烫fuck | Brainfuck family | [hello-kunjinkao-tangtangtang-fuck.ktf](esolang/k/hello-kunjinkao-tangtangtang-fuck.ktf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E9%94%9F%E6%96%A4%E6%8B%B7%E7%83%AB%E7%83%AB%E7%83%ABfuck) · copied |
| 靈符 | Brainfuck family | [hello-lingfu.lingfu](esolang/l/hello-lingfu.lingfu) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E9%9D%88%E7%AC%A6) · adapted |
| 驫鶭 | Brainfuck family | [hello-biaofang.biaofang](esolang/b/hello-biaofang.biaofang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E9%A9%AB%E9%B6%AD) · copied |

## License

[MIT](LICENSE), except for the programs marked "copied" or "adapted" in the table: they come from [Esolang](https://esolangs.org/wiki/Esolang:Copyrights) and stay in the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
