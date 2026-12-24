# hello-world

[![Verify](https://github.com/fosk/hello-world/actions/workflows/verify.yml/badge.svg)](https://github.com/fosk/hello-world/actions/workflows/verify.yml)

"Hello, world!" in 2,500 versions, each with the typical file extension of its language.

Files are named `hello-<language>.<extension>`, with the language in lowercase. They are in three places, because GitHub lists at most 1,000 files per folder:

- the main folder: 690, with the best-known languages
- `more/<initial>/`: 400 other languages, dialects, assemblers and formats
- `esolang/<initial>/`: 1,410 from the [Language list](https://esolangs.org/wiki/Language_list) of Esolang

Some tools don't accept a hyphen in the file name or want a specific name: for example Nim, Gleam, Haxe, Coq, MATLAB, Clean, TLA+ and ActionScript. In those cases, rename the file before using it.

## Verification

`verify/` holds the interpreters written to check the programs, and a script that needs only Node.js:

```
node verify/verify.js
```

It runs 768 programs and compares their output. It only makes sure that the others contain the text.

At each push, [GitHub Actions](.github/workflows/verify.yml) runs this script and also runs 404 programs with their real compilers and interpreters on Linux, macOS and Windows. See [verify/README.md](verify/README.md) for the details.

## How to read the table

- **Verified**: `Yes` if the output was checked, with the real tool or, for almost all the esoteric languages, with an interpreter in `verify/`. The other programs were not run, only reread.
- **Turing complete**: for esoteric languages this follows the classification on Esolang, when there is one. Otherwise it depends on the instructions: `Yes` if the language has conditional loops or recursion and memory without a stated limit, `No` if either is missing. The cell is empty when it is unclear.
- **Esoteric**: `Yes` for languages created as a joke or an experiment. Almost all of those from Esolang are: the 21 marked `No` are described by their own page as non-esoteric, educational, historical or general-purpose.
- **Wikipedia it** and **Wikipedia en**: the page about the language in Italian and in English. If it has no page of its own, the link may lead to a section or an article that mentions it.
- **Esolang**: the page on [Esolang](https://esolangs.org), the esoteric programming languages wiki, whose content is released under CC0. Programs marked "copied" (381) are identical to those on the wiki. Those marked "adapted" (1,074) were changed because the original prints a variant such as "Hello World!", prints something more or contains a mistake. Those without a mark were written from scratch. The cell is empty if the language has no page or if the page with the same name is about another language.

Special cases: the Piet (10-pixel codels) and Brainloller (1-pixel codels) programs are PNG images. A FolderCode program is a tree of folders, described here in a text file.

## Languages

[Symbols](#letter-symbols) · [0-9](#letter-digits) · [A](#letter-a) · [B](#letter-b) · [C](#letter-c) · [D](#letter-d) · [E](#letter-e) · [F](#letter-f) · [G](#letter-g) · [H](#letter-h) · [I](#letter-i) · [J](#letter-j) · [K](#letter-k) · [L](#letter-l) · [M](#letter-m) · [N](#letter-n) · [O](#letter-o) · [P](#letter-p) · [Q](#letter-q) · [R](#letter-r) · [S](#letter-s) · [T](#letter-t) · [U](#letter-u) · [V](#letter-v) · [W](#letter-w) · [X](#letter-x) · [Y](#letter-y) · [Z](#letter-z) · [Other scripts](#letter-other)

| Language | File | Verified | Turing complete | Esoteric | Wikipedia it | Wikipedia en | Esolang |
|---|---|---|---|---|---|---|---|
| <a name="letter-symbols"></a>--C-=C-C-- | [hello-minusminus-c-c-cminusminus.mccc](esolang/m/hello-minusminus-c-c-cminusminus.mccc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/--C-%3DC-C--) · adapted |
| --yay | [hello-minusminus-yay.minusminusyay](esolang/m/hello-minusminus-yay.minusminusyay) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/--yay) · adapted |
| -C++ | [hello-minus-cpp.mcpp](esolang/m/hello-minus-cpp.mcpp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/-C%2B%2B) · adapted |
| -Output | [hello-minus-output.poutput](esolang/m/hello-minus-output.poutput) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/-Output) · adapted |
| , | [hello-comma.comma](esolang/c/hello-comma.comma) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/,) · adapted |
| ,,, | [hello-commata.commata](esolang/c/hello-commata.commata) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/,,,) · adapted |
| ;) | [hello-wink.wink](esolang/w/hello-wink.wink) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%3B%29) · copied |
| &#58;) | [hello-smile.smile](esolang/s/hello-smile.smile) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%EF%B8%8F:%29) · adapted |
| &#58;&#93; (Robotic smiley face) | [hello-robotic-smiley-face.rsf](esolang/r/hello-robotic-smiley-face.rsf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Robotic_smiley_face) · adapted |
| &#58;g+&#42;^n | [hello-lusaste.lusaste](esolang/l/hello-lusaste.lusaste) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/G%2B%2A%5En) · adapted |
| ! | [hello-not.not](esolang/n/hello-not.not) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%21) · adapted |
| !!!Batch | [hello-triple-bang-batch.tbb](esolang/t/hello-triple-bang-batch.tbb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%21%21%21Batch) · adapted |
| !!brainfeed | [hello-double-bang-brainfeed.txt](esolang/d/hello-double-bang-brainfeed.txt) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%21%21brainfeed) · adapted |
| !!Fuck | [hello-double-bang-fuck.doublebangfuck](esolang/d/hello-double-bang-fuck.doublebangfuck) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Brainfuck) | [Esolang](https://esolangs.org/wiki/%21%21Fuck) · adapted |
| !&#64;#&#36;%^&#38;&#42;()&#95;+ | [hello-bang-at-sharp-dollar.basd](esolang/b/hello-bang-at-sharp-dollar.basd) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%21%40%24%25%5E%26%2A%28%29%2B) · adapted |
| !/&#42; | [hello-bang-slash-star.islst](esolang/b/hello-bang-slash-star.islst) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%21/%2A) · adapted |
| !aoQ&#62;&#58; | [hello-aoq.aoq](esolang/a/hello-aoq.aoq) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%21aoQ%29:) |
| !itoe | [hello-bang-itoe.bangitoe](esolang/b/hello-bang-itoe.bangitoe) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%21itoe) · copied |
| !Romanian | [hello-bang-romanian.bangromanian](esolang/b/hello-bang-romanian.bangromanian) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%21Romanian) · copied |
| ?! | [hello-question-bang.questionbang](esolang/q/hello-question-bang.questionbang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%3F%21) · adapted |
| ??? | [hello-three-question-marks.tqm](esolang/t/hello-three-question-marks.tqm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%3F%3F%3F) · adapted |
| ?Q? | [hello-qustjeon.qustjeon](esolang/q/hello-qustjeon.qustjeon) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%3FQ%3F) · adapted |
| .NET CIL | [hello-cil.il](hello-cil.il) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Common_Intermediate_Language) | [en](https://en.wikipedia.org/wiki/Common_Intermediate_Language) | |
| ( ͡° ͜ʖ ͡°)fuck | [hello-lennyfuck.lennyfuck](esolang/l/hello-lennyfuck.lennyfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%28_%CD%A1%C2%B0_%CD%9C%CA%96_%CD%A1%C2%B0%29fuck) · adapted |
| (?!) | [hello-paren-question-bang.pqb](esolang/p/hello-paren-question-bang.pqb) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%28%3F%21%29) · adapted |
| (...) IS 2D!! | [hello-bi2d.bi2d](esolang/b/hello-bi2d.bi2d) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%28...%29_IS_2D%21%21) · adapted |
| ()&#58;;+-#?! (Symbols) | [hello-symbols.symbols](esolang/s/hello-symbols.symbols) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Symbols) · copied |
| &#91; &#93; | [hello-praces.praces](esolang/p/hello-praces.praces) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%28_%29) · adapted |
| {}&#91;&#93;()1,0 | [hello-brackets-1-0.brackets10](esolang/b/hello-brackets-1-0.brackets10) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%28%291,0) · adapted |
| &#64;everyone | [hello-at-everyone.ateveryone](esolang/a/hello-at-everyone.ateveryone) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/%40everyone) · adapted |
| &#42;&#62;&#60;&#62; (Starfish) | [hello-starfish.starfish](esolang/s/hello-starfish.starfish) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Starfish) · copied |
| &#42;lang | [hello-pointerlang.pointerlang](esolang/p/hello-pointerlang.pointerlang) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%2Alang) · copied |
| /// | [hello-slashes.slashes](hello-slashes.slashes) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki////) · copied |
| &#92;&#92;&#92; | [hello-backslashes.bs](esolang/b/hello-backslashes.bs) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%5C%5C%5C) · adapted |
| &#92;ELLOWOS | [hello-ellowos.ellowos](esolang/e/hello-ellowos.ellowos) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%5CELLOWOS) · adapted |
| #b (Sharp flat) | [hello-sharp-flat.sharpflat](esolang/s/hello-sharp-flat.sharpflat) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sharp_flat) · adapted |
| #hell (HashHell) | [hello-hashhell.hashhell](esolang/h/hello-hashhell.hashhell) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HashHell) · adapted |
| &#96; | [hello-backtick.backtick](esolang/b/hello-backtick.backtick) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%60) · copied |
| ^^&#95;16h&#95;35014ng&#95;15&#95;th15 | [hello-16h-35014ng-15-th15.16h](esolang/0-9/hello-16h-35014ng-15-th15.16h) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%5E%5E_16h_35014ng_15_th15) · adapted |
| ^English | [hello-caret-english.english](esolang/c/hello-caret-english.english) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%5EEnglish) · copied |
| ^中文 | [hello-caret-zhongwen.caretzhongwen](esolang/c/hello-caret-zhongwen.caretzhongwen) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%5E%E4%B8%AD%E6%96%87) · copied |
| ++brainfuck++ | [hello-plusplus-brainfuck-plusplus.ppbfpp](esolang/p/hello-plusplus-brainfuck-plusplus.ppbfpp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%2B%2Bbrainfuck%2B%2B) · adapted |
| ++C | [hello-plusplus-c.ppc](esolang/p/hello-plusplus-c.ppc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%2B%2BC) · adapted |
| ++Ↄ | [hello-plusplus-reversed-c.pprc](esolang/p/hello-plusplus-reversed-c.pprc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%2B%2B%E2%86%83) · adapted |
| +Output | [hello-plus-output.poutput](esolang/p/hello-plus-output.poutput) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%2BOutput) · copied |
| ± | [hello-plus-minus.plusminus](esolang/p/hello-plus-minus.plusminus) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%C2%B1) · adapted |
| &#60;stack&#62; (LstackG) | [hello-lstackg.lsg](esolang/l/hello-lstackg.lsg) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/LstackG) · adapted |
| &#62;&#60;&#62; (Fish) | [hello-fish-esolang.fish](hello-fish-esolang.fish) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fish) · copied |
| &#62;&#60;x&#62; (Dead fish) | [hello-dead-fish.deadfish](esolang/d/hello-dead-fish.deadfish) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Dead_fish) · copied |
| &#126;-&#126;! | [hello-no-comment.ncmnt](esolang/n/hello-no-comment.ncmnt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%7E-%7E%21) · adapted |
| &#126;English | [hello-tilde-english.tildeenglish](esolang/t/hello-tilde-english.tildeenglish) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%7EEnglish) · adapted |
| √Befunge | [hello-sqrt-befunge.sqrtbefunge](esolang/s/hello-sqrt-befunge.sqrtbefunge) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%88%9ABefunge) · adapted |
| ⊗ | [hello-signs.signs](esolang/s/hello-signs.signs) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%8A%97) · copied |
| ▀▄█▌▐░▒▓ | [hello-shade.shade](esolang/s/hello-shade.shade) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%96%80%E2%96%84%E2%96%88%E2%96%8C%E2%96%90%E2%96%91%E2%96%92%E2%96%93) · adapted |
| ◀◀SYNTHESIZE▶▶ | [hello-synthesize.synthesize](esolang/s/hello-synthesize.synthesize) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%97%80%E2%97%80SYNTHESIZE%E2%96%B6%E2%96%B6) · adapted |
| ⫸fuck | [hello-triple-chevron-fuck.tcf](esolang/t/hello-triple-chevron-fuck.tcf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%AB%B8fuck) · adapted |
| 👀 | [hello-eyes.eyes](esolang/e/hello-eyes.eyes) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%F0%9F%91%80) · adapted |
| &#36; | [hello-dollar.dollar](esolang/d/hello-dollar.dollar) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%24) · adapted |
| <span>&#36;</span>&#95;<span>&#36;</span> | [hello-sus.sus](esolang/s/hello-sus.sus) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%24_%24) · adapted |
| &#36;+-? | [hello-dollar-plus-minus-question.dpmq](esolang/d/hello-dollar-plus-minus-question.dpmq) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%24%2B-%3F) · adapted |
| 11l | [hello-11l.11l](more/0-9/hello-11l.11l) | No | Yes | No | | | |
| 4DOS / Take Command | [hello-4dos.btm](more/0-9/hello-4dos.btm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/4DOS) | |
| 8th | [hello-8th.8th](more/0-9/hello-8th.8th) | No | Yes | No | | | |
| <a name="letter-digits"></a>0(nop^) | [hello-0-nop.0nop](esolang/0-9/hello-0-nop.0nop) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/0%28nop%5E%29) · adapted |
| 0bIN | [hello-0bin.bin](esolang/0-9/hello-0bin.bin) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/0bIN) · adapted |
| 1 | [hello-1.1](esolang/0-9/hello-1.1) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/1) · adapted |
| 01&#95; | [hello-01.01](esolang/0-9/hello-01.01) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/01) · adapted |
| 1+ | [hello-1plus.1p](esolang/0-9/hello-1plus.1p) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/1%2B) · adapted |
| 1=0 | [hello-1-equals-0.1equals0](esolang/0-9/hello-1-equals-0.1equals0) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/1%3D0) · adapted |
| 1&#62;&#60;&#62; (1Fish) | [hello-1fish.1fish](esolang/0-9/hello-1fish.1fish) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/1Fish) · copied |
| 1line | [hello-1line.1line](esolang/0-9/hello-1line.1line) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/1line) · adapted |
| 2dFish | [hello-2dfish.2dfish](esolang/0-9/hello-2dfish.2dfish) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/2dFish) · adapted |
| 2DFuck | [hello-2dfuck.2dfuck](esolang/0-9/hello-2dfuck.2dfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/2DFuck) · adapted |
| 2ds | [hello-2ds.2ds](esolang/0-9/hello-2ds.2ds) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/2ds) · adapted |
| 2KWLang | [hello-2kwlang.2kwlang](esolang/0-9/hello-2kwlang.2kwlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/2KWLang) · copied |
| 3 (AndrewBayly) | [hello-3.3](esolang/0-9/hello-3.3) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/3_%28AndrewBayly%29) · adapted |
| 3.725254969642999e-321 | [hello-3-725254969642999e-321.373](esolang/0-9/hello-3-725254969642999e-321.373) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/3.725254969642999e-321) · copied |
| 3D | [hello-3d.3d](esolang/0-9/hello-3d.3d) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/3D) · adapted |
| 3x | [hello-3x.3x](esolang/0-9/hello-3x.3x) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/3x) · copied |
| 4 | [hello-4.4](esolang/0-9/hello-4.4) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/4) · adapted |
| 4DChess | [hello-4dchess.4dchess](esolang/0-9/hello-4dchess.4dchess) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/4DChess) · adapted |
| 4ME | [hello-4me.4me](esolang/0-9/hello-4me.4me) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/4ME) · copied |
| 4RL | [hello-4rl.4rl](esolang/0-9/hello-4rl.4rl) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/4RL) · adapted |
| 5++ | [hello-5plusplus.5pp](esolang/0-9/hello-5plusplus.5pp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/5%2B%2B) · adapted |
| 05AB1E | [hello-05ab1e.05ab1e](hello-05ab1e.05ab1e) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/05AB1E) · adapted |
| 5MAT | [hello-5mat.5mat](esolang/0-9/hello-5mat.5mat) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/5MAT) · adapted |
| 6A | [hello-6a.6a](esolang/0-9/hello-6a.6a) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/6A) · adapted |
| 6ix | [hello-6ix.6ix](esolang/0-9/hello-6ix.6ix) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/6ix) · adapted |
| 7-8 | [hello-7-8.78](esolang/0-9/hello-7-8.78) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/7-8) · adapted |
| 7Basic | [hello-7basic.7basic](esolang/0-9/hello-7basic.7basic) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/7Basic) · adapted |
| 8 | [hello-8.8](esolang/0-9/hello-8.8) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/8) · adapted |
| 10 1 | [hello-10-1.101](esolang/0-9/hello-10-1.101) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/10_1) · adapted |
| 10 digits, 100 digytes | [hello-10-digits-100-digytes.1d1d](esolang/0-9/hello-10-digits-100-digytes.1d1d) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/10_digits,_100_digytes) · copied |
| 11CORTLANG | [hello-11cortlang.11cortlang](esolang/0-9/hello-11cortlang.11cortlang) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/11CORTLANG) · adapted |
| 14 | [hello-14.14](esolang/0-9/hello-14.14) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/14) · copied |
| 16 bits, 256 bytes | [hello-16-bits-256-bytes.pasm](esolang/0-9/hello-16-bits-256-bytes.pasm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/16_bits,_256_bytes) · adapted |
| 22 (None1) | [hello-22.22](esolang/0-9/hello-22.22) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/22_%28None1%29) · copied |
| 23 | [hello-23.23](esolang/0-9/hello-23.23) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/23) · adapted |
| 29 | [hello-29.29](esolang/0-9/hello-29.29) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/29) · adapted |
| 33 | [hello-33.33](esolang/0-9/hello-33.33) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/33) · adapted |
| 81 | [hello-81.81](esolang/0-9/hello-81.81) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/81) · adapted |
| 96 | [hello-96.96](esolang/0-9/hello-96.96) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/96) · copied |
| 100BF | [hello-100bf.100](esolang/0-9/hello-100bf.100) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Brainfuck) | [Esolang](https://esolangs.org/wiki/100BF) · adapted |
| 123 | [hello-123.123](esolang/0-9/hello-123.123) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/123) · adapted |
| 200 | [hello-200.200](esolang/0-9/hello-200.200) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/200) · adapted |
| 256 | [hello-256.256](esolang/0-9/hello-256.256) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/256) · copied |
| 512 | [hello-512.512s](esolang/0-9/hello-512.512s) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/512) · adapted |
| 0815 | [hello-0815.0815](esolang/0-9/hello-0815.0815) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/0815) |
| 2020 | [hello-2020.2020](esolang/0-9/hello-2020.2020) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/2020) · copied |
| 6969 Assembler | [hello-6969-assembler.6969assembler](esolang/0-9/hello-6969-assembler.6969assembler) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/6969_Assembler) · adapted |
| 12345678 | [hello-12345678.12345678](esolang/0-9/hello-12345678.12345678) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/12345678) · adapted |
| 6673846771 | [hello-6673846771.6673846771](esolang/0-9/hello-6673846771.6673846771) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/6673846771) · adapted |
| <a name="letter-a"></a>A IS B | [hello-a-is-b.aisb](esolang/a/hello-a-is-b.aisb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/A_IS_B) · copied |
| A Language Programmed While Listening to Godspeed You! Black Emperor | [hello-godspeed-you-black-emperor.gybe](esolang/g/hello-godspeed-you-black-emperor.gybe) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/A_Language_Programmed_While_Listening_to_Godspeed_You%21_Black_Emperor) · copied |
| a returns a | [hello-a-returns-a.areturnsa](esolang/a/hello-a-returns-a.areturnsa) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/A_returns_a) · adapted |
| A Slow Language | [hello-a-slow-language.aslowlanguage](esolang/a/hello-a-slow-language.aslowlanguage) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/A_Slow_Language) · adapted |
| A Triple Sharp | [hello-a-triple-sharp.atriplesharp](esolang/a/hello-a-triple-sharp.atriplesharp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/A_Triple_Sharp) · copied |
| A-DU | [hello-a-du.adu](esolang/a/hello-a-du.adu) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/A-DU) · adapted |
| a-gram | [hello-a-gram.agram](esolang/a/hello-a-gram.agram) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/A-gram) · copied |
| A&#58;; | [hello-a-colon-semicolon.acs](esolang/a/hello-a-colon-semicolon.acs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/A:%3B) · adapted |
| A?! | [hello-a-question-bang.aquestionbang](esolang/a/hello-a-question-bang.aquestionbang) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/A%3F%21) · adapted |
| A.T.A.L. | [hello-a-t-a-l.atal](esolang/a/hello-a-t-a-l.atal) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/A.T.A.L.) · adapted |
| A+ | [hello-a-plus.apl](hello-a-plus.apl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/A%2B_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/A%2B_%28programming_language%29) | |
| A0A0 | [hello-a0a0.a0a0](esolang/a/hello-a0a0.a0a0) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/A0A0) · copied |
| Aardvark | [hello-aardvark.aardvark](esolang/a/hello-aardvark.aardvark) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aardvark) · adapted |
| ABAP | [hello-abap.abap](hello-abap.abap) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ABAP) | [en](https://en.wikipedia.org/wiki/ABAP) | |
| ABC | [hello-abc.abc](hello-abc.abc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ABC_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/ABC_%28programming_language%29) | |
| ABC (esolang) | [hello-abc-esolang.abc](esolang/a/hello-abc-esolang.abc) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/ABC) · adapted |
| ABC notation | [hello-abc-notation.abc](more/a/hello-abc-notation.abc) | Yes | No | No | [it](https://it.wikipedia.org/wiki/ABC_%28notazione_musicale%29) | [en](https://en.wikipedia.org/wiki/ABC_notation) | |
| Abc!? | [hello-abc-bang-question.abcbq](esolang/a/hello-abc-bang-question.abcbq) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Abc%21%3F) · copied |
| ABCDE | [hello-abcde.abcde](esolang/a/hello-abcde.abcde) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ABCDE) · adapted |
| ABFC (Another BrainFuck Clone) | [hello-abfc.abfc](esolang/a/hello-abfc.abfc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ABFC_%28Another_BrainFuck_Clone%29) · adapted |
| ABPLWNL | [hello-abplwnl.abplwnl](esolang/a/hello-abplwnl.abplwnl) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/ABPLWNL) · adapted |
| Acc!! | [hello-acc-double-bang.accdoublebang](esolang/a/hello-acc-double-bang.accdoublebang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Acc%21%21) · adapted |
| ACCUMULATOR | [hello-accumulator.accumulator](esolang/a/hello-accumulator.accumulator) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/ACCUMULATOR) · copied |
| ACIDIC | [hello-acidic.acidic](esolang/a/hello-acidic.acidic) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/ACIDIC) · copied |
| ACL | [hello-acl.adcl](esolang/a/hello-acl.adcl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ACL) · adapted |
| ACL2 | [hello-acl2.lisp](hello-acl2.lisp) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/ACL2) | |
| ACS (ZDoom) | [hello-acs.acs](more/a/hello-acs.acs) | No | Yes | No | | | |
| Action! | [hello-action.act](hello-action.act) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Action!_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Action!_%28programming_language%29) | |
| ActionLang | [hello-actionlang.actionlang](esolang/a/hello-actionlang.actionlang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ActionLang) · adapted |
| ActionScript 3 | [hello-actionscript.as](hello-actionscript.as) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ActionScript) | [en](https://en.wikipedia.org/wiki/ActionScript) | |
| Ada | [hello-ada.adb](hello-ada.adb) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Ada_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Ada_%28programming_language%29) | |
| Addleq | [hello-addleq.addleq](esolang/a/hello-addleq.addleq) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#Arithmetic-based_Turing-complete_machines) | [Esolang](https://esolangs.org/wiki/Addleq) · adapted |
| AddSubJump | [hello-addsubjump.addsubjump](esolang/a/hello-addsubjump.addsubjump) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AddSubJump) · copied |
| Adina | [hello-adina.adina](more/a/hello-adina.adina) | No | Yes | No | | | |
| Ændʒirae | [hello-aendzirae.aendzirae](esolang/a/hello-aendzirae.aendzirae) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%C3%86nd%CA%92irae) · copied |
| Aeolbonn | [hello-aeolbonn.aeolbonn](esolang/a/hello-aeolbonn.aeolbonn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aeolbonn) · copied |
| Aeon | [hello-aeon.aeon](esolang/a/hello-aeon.aeon) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aeon) · adapted |
| Aetherc | [hello-aetherc.aetherc](esolang/a/hello-aetherc.aetherc) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Aetherc) · adapted |
| Afth64 | [hello-afth64.a64](esolang/a/hello-afth64.a64) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Afth64) · adapted |
| AFTL | [hello-aftl.aftl](esolang/a/hello-aftl.aftl) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/AFTL) · copied |
| Agda | [hello-agda.agda](hello-agda.agda) | No | No | No | | [en](https://en.wikipedia.org/wiki/Agda_%28programming_language%29) | |
| Agena | [hello-agena.agn](hello-agena.agn) | No | Yes | No | | | |
| Agony | [hello-agony.agony](esolang/a/hello-agony.agony) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Agony) · adapted |
| Ags | [hello-ags.ags](esolang/a/hello-ags.ags) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ags) · adapted |
| AGS Script | [hello-ags-script.asc](more/a/hello-ags-script.asc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Adventure_Game_Studio) | [en](https://en.wikipedia.org/wiki/Adventure_Game_Studio) | |
| AH'TALIQUAE ENGLISH | [hello-ahtaliquae-english.ae](esolang/a/hello-ahtaliquae-english.ae) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AH%27TALIQUAE_ENGLISH) · adapted |
| Aheui | [hello-aheui.aheui](esolang/a/hello-aheui.aheui) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/Linguaggi_di_programmazione_non_basati_sull%27inglese#Linguaggi_di_programmazione_basati_su_lingue_diverse_dall%27inglese) | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_non-English_languages) | [Esolang](https://esolangs.org/wiki/Aheui) · copied |
| AHQ9+- | [hello-ahq9plusminus.ahq9pm](esolang/a/hello-ahq9plusminus.ahq9pm) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/AHQ9%2B-) |
| Aime | [hello-aime.aime](more/a/hello-aime.aime) | No | Yes | No | | | |
| Airline Food | [hello-airline-food.airlinefood](esolang/a/hello-airline-food.airlinefood) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Airline_Food) · copied |
| Aivr | [hello-aivr.aivr](esolang/a/hello-aivr.aivr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aivr) · adapted |
| AL (Business Central) | [hello-al.al](more/a/hello-al.al) | No | Yes | No | | | |
| ALAGUF | [hello-alaguf.alaguf](esolang/a/hello-alaguf.alaguf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ALAGUF) · copied |
| Alef | [hello-alef.l](hello-alef.l) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Alef_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Alef_%28programming_language%29) | |
| ALEFL | [hello-alefl.alefl](esolang/a/hello-alefl.alefl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ALEFL) · copied |
| Aleph-ZERO | [hello-aleph-zero.alephzero](esolang/a/hello-aleph-zero.alephzero) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Aleph-ZERO) · copied |
| Alex | [hello-alex.alex](esolang/a/hello-alex.alex) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Alex) · adapted |
| Alex (lexer) | [hello-alex-lexer.x](hello-alex-lexer.x) | Yes | Yes | No | | | |
| AlexScript | [hello-alexscript.alxs](more/a/hello-alexscript.alxs) | No | Yes | No | | | |
| Algae | [hello-algae.A](more/a/hello-algae.A) | No | Yes | No | | | |
| ALGOL 60 | [hello-algol-60.alg](hello-algol-60.alg) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ALGOL_60) | |
| ALGOL 68 | [hello-algol-68.a68](hello-algol-68.a68) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/ALGOL_68) | |
| ALGOL W | [hello-algol-w.alw](hello-algol-w.alw) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ALGOL_W) | |
| ALGOL-M | [hello-algol-m.alg](hello-algol-m.alg) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ALGOL) | [en](https://en.wikipedia.org/wiki/ALGOL) | |
| ALIMBIHNN | [hello-alimbihnn.alimbihnn](esolang/a/hello-alimbihnn.alimbihnn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ALIMBIHNN) · adapted |
| Alisa⚛ | [hello-alisa.alisa](esolang/a/hello-alisa.alisa) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Alisa%E2%9A%9B) · adapted |
| ALLCAPS | [hello-allcaps.allcaps](esolang/a/hello-allcaps.allcaps) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ALLCAPS) · adapted |
| Alore | [hello-alore.alo](more/a/hello-alore.alo) | No | Yes | No | | | |
| Alphab | [hello-alphab.alphab](esolang/a/hello-alphab.alphab) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Alphab) · adapted |
| Alphaprint | [hello-alphaprint.alphaprint](esolang/a/hello-alphaprint.alphaprint) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Alphaprint) · adapted |
| Alphuck | [hello-alphuck.alphuck](hello-alphuck.alphuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Alphuck) · adapted |
| ALPL | [hello-alpl.alpl](esolang/a/hello-alpl.alpl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ALPL) · adapted |
| Amazing Hopper | [hello-amazing-hopper.hopper](more/a/hello-amazing-hopper.hopper) | No | Yes | No | | | |
| AmbientTalk | [hello-ambienttalk.at](more/a/hello-ambienttalk.at) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/AmbientTalk) | |
| Amethyst | [hello-amethyst.ame](esolang/a/hello-amethyst.ame) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Amethyst) · copied |
| Amiga BASIC | [hello-amiga-basic.bas](hello-amiga-basic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Amiga_Basic) | |
| Amiga E | [hello-amiga-e.e](hello-amiga-e.e) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Amiga_E) | |
| AmigaDOS | [hello-amigados.script](hello-amigados.script) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AmigaDOS) | [en](https://en.wikipedia.org/wiki/AmigaDOS) | |
| Amit | [hello-amit.amit](esolang/a/hello-amit.amit) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Amit) · adapted |
| AmogusScript | [hello-amogusscript.amogusscript](esolang/a/hello-amogusscript.amogusscript) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AmogusScript) · adapted |
| Among Us | [hello-among-us.amongus](esolang/a/hello-among-us.amongus) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Among_Us) · adapted |
| AMOS BASIC | [hello-amos.asc](hello-amos.asc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AMOS_BASIC) | [en](https://en.wikipedia.org/wiki/AMOS_%28programming_language%29) | |
| Ampell | [hello-ampell.ampell](esolang/a/hello-ampell.ampell) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ampell) · copied |
| AMPL | [hello-ampl.mod](hello-ampl.mod) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AMPL) | [en](https://en.wikipedia.org/wiki/AMPL) | |
| AMPscript | [hello-ampscript.amp](more/a/hello-ampscript.amp) | No | Yes | No | | | |
| an esolang made by yoshifan66 that probably no one will ever use or mention | [hello-yoshifan66.yfeso](esolang/y/hello-yoshifan66.yfeso) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/An_esolang_made_by_yoshifan66_that_probably_no_one_will_ever_use_or_mention) · copied |
| An unusable esolang made with an one-line interpreter and a long name | [hello-an-unusable-esolang.aue](esolang/a/hello-an-unusable-esolang.aue) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/An_unusable_esolang_made_with_an_one-line_interpreter_and_a_long_name) · copied |
| Analytical Engine Programming Cards | [hello-analytical-engine.ae](esolang/a/hello-analytical-engine.ae) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Macchina_analitica) | [en](https://en.wikipedia.org/wiki/Analytical_engine) | [Esolang](https://esolangs.org/wiki/Analytical_Engine_Programming_Cards) · adapted |
| And | [hello-and.and](esolang/a/hello-and.and) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/And) · adapted |
| Andrei Machine 9000 | [hello-andrei-machine-9000.am9](esolang/a/hello-andrei-machine-9000.am9) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Andrei_Machine_9000) · copied |
| AngelScript | [hello-angelscript.as](hello-angelscript.as) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AngelScript) | [en](https://en.wikipedia.org/wiki/AngelScript) | |
| Anko | [hello-anko.ank](hello-anko.ank) | No | Yes | No | | | |
| Ans | [hello-ans.ans](esolang/a/hello-ans.ans) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ans) · adapted |
| Ansible | [hello-ansible.yml](more/a/hello-ansible.yml) | Yes | | No | [it](https://it.wikipedia.org/wiki/Ansible_%28software%29) | [en](https://en.wikipedia.org/wiki/Ansible_%28software%29) | |
| Answer Set Programming (clingo) | [hello-clingo.lp](hello-clingo.lp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Answer_set_programming) | [en](https://en.wikipedia.org/wiki/Answer_set_programming) | |
| Ant | [hello-ant.xml](hello-ant.xml) | Yes | | No | [it](https://it.wikipedia.org/wiki/Apache_Ant) | [en](https://en.wikipedia.org/wiki/Apache_Ant) | |
| Ante | [hello-ante.ante](esolang/a/hello-ante.ante) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ante) · copied |
| AntLang | [hello-antlang.ant](more/a/hello-antlang.ant) | No | Yes | No | | | |
| ANTLR | [hello-antlr.g4](hello-antlr.g4) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/ANTLR) | [en](https://en.wikipedia.org/wiki/ANTLR) | |
| AnyGolf | [hello-anygolf.anygolf](esolang/a/hello-anygolf.anygolf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AnyGolf) · adapted |
| AoA | [hello-aoa.aoa](esolang/a/hello-aoa.aoa) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/AoA) · adapted |
| AOS/VS CLI | [hello-aos-vs-cli.cli](hello-aos-vs-cli.cli) | No | | No | | [en](https://en.wikipedia.org/wiki/Data_General_AOS) | |
| Apers Assembly | [hello-apers-assembly.apersassembly](esolang/a/hello-apers-assembly.apersassembly) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Apers_Assembly) · adapted |
| Apex (Salesforce) | [hello-apex.apex](hello-apex.apex) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Salesforce#Cloud_computing) | |
| APL | [hello-apl.apl](hello-apl.apl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/APL) | [en](https://en.wikipedia.org/wiki/APL_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/APL) |
| AppleScript | [hello-applescript.applescript](hello-applescript.applescript) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/AppleScript) | [en](https://en.wikipedia.org/wiki/AppleScript) | |
| Applesoft BASIC | [hello-applesoft-basic.bas](hello-applesoft-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Applesoft_BASIC) | [en](https://en.wikipedia.org/wiki/Applesoft_BASIC) | |
| Apricot | [hello-apricot.apr](more/a/hello-apricot.apr) | No | Yes | No | | | |
| Apsw | [hello-apsw.apsw](esolang/a/hello-apsw.apsw) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Apsw) · adapted |
| Aq Qoyunlu | [hello-aq-qoyunlu.aqqoyunlu](esolang/a/hello-aq-qoyunlu.aqqoyunlu) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aq_Qoyunlu) · copied |
| Aquas | [hello-aquas.aquas](esolang/a/hello-aquas.aquas) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Aquas) · adapted |
| Arc | [hello-arc.arc](hello-arc.arc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Arc_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Arc_%28programming_language%29) | |
| Arduino | [hello-arduino.ino](hello-arduino.ino) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Arduino_%28hardware%29) | [en](https://en.wikipedia.org/wiki/Arduino) | |
| Arendelle | [hello-arendelle.arendelle](more/a/hello-arendelle.arendelle) | No | Yes | No | | | |
| Arepo | [hello-arepo.arepo](esolang/a/hello-arepo.arepo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Arepo) · copied |
| Argh! | [hello-argh.argh](esolang/a/hello-argh.argh) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Argh%21) · adapted |
| Argile | [hello-argile.arg](more/a/hello-argile.arg) | No | Yes | No | | | |
| Aria | [hello-aria.aria](more/a/hello-aria.aria) | No | Yes | No | | | |
| ArkScript | [hello-arkscript.ark](hello-arkscript.ark) | No | Yes | No | | | |
| ARMLite | [hello-armlite.armlite](esolang/a/hello-armlite.armlite) | No | No | No | | | [Esolang](https://esolangs.org/wiki/ARMLite) · adapted |
| ArnoldC | [hello-arnoldc.arnoldc](hello-arnoldc.arnoldc) | No | | Yes | | [en](https://en.wikipedia.org/wiki/LOLCODE#Related_projects) | [Esolang](https://esolangs.org/wiki/ArnoldC) · copied |
| Arraything | [hello-arraything.arraything](esolang/a/hello-arraything.arraything) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Arraything) · copied |
| Arturo | [hello-arturo.art](hello-arturo.art) | Yes | Yes | No | | | |
| ASCII Code | [hello-ascii-code.asciicode](esolang/a/hello-ascii-code.asciicode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ASCII_Code) · copied |
| Ascii² | [hello-ascii2.ascii2](esolang/a/hello-ascii2.ascii2) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Ascii%C2%B2) · adapted |
| AsciiDoc | [hello-asciidoc.adoc](hello-asciidoc.adoc) | Yes | No | No | [it](https://it.wikipedia.org/wiki/AsciiDoc) | [en](https://en.wikipedia.org/wiki/AsciiDoc) | |
| AsciiDots | [hello-asciidots.asciidots](esolang/a/hello-asciidots.asciidots) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AsciiDots) · adapted |
| AsciiFunc | [hello-asciifunc.ascf](esolang/a/hello-asciifunc.ascf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AsciiFunc) · adapted |
| asdf | [hello-asdf.asdf](esolang/a/hello-asdf.asdf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Asdf) · copied |
| asm2bf | [hello-asm2bf.asm](esolang/a/hello-asm2bf.asm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Asm2bf) · copied |
| AsmFuck | [hello-asmfuck.asmfuck](esolang/a/hello-asmfuck.asmfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AsmFuck) · adapted |
| ASP (classic) | [hello-asp.asp](hello-asp.asp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Active_Server_Pages) | [en](https://en.wikipedia.org/wiki/Active_Server_Pages) | |
| AspectJ | [hello-aspectj.aj](hello-aspectj.aj) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/AspectJ) | [en](https://en.wikipedia.org/wiki/AspectJ) | |
| Assemble | [hello-assemble.assemble](esolang/a/hello-assemble.assemble) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Assemble) · copied |
| AssemblerFuck | [hello-assemblerfuck.assemblerfuck](esolang/a/hello-assemblerfuck.assemblerfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/AssemblerFuck) · adapted |
| Assembliera | [hello-assembliera.assembliera](esolang/a/hello-assembliera.assembliera) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Assembliera) · copied |
| Assembly | [hello-assembly.assembly](esolang/a/hello-assembly.assembly) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Assembly) · copied |
| Assembly 6502 (Apple II) | [hello-asm-6502-apple2.s](hello-asm-6502-apple2.s) | No | Yes | No | [it](https://it.wikipedia.org/wiki/MOS_6502) | [en](https://en.wikipedia.org/wiki/MOS_Technology_6502) | |
| Assembly 6502 (C64) | [hello-asm-6502.a65](hello-asm-6502.a65) | No | Yes | No | [it](https://it.wikipedia.org/wiki/MOS_6502) | [en](https://en.wikipedia.org/wiki/MOS_Technology_6502) | |
| Assembly 6502 (ca65, sim65) | [hello-ca65.s](more/c/hello-ca65.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/MOS_6502) | [en](https://en.wikipedia.org/wiki/MOS_Technology_6502) | |
| Assembly 68000 (Amiga) | [hello-asm-68000-amiga.asm](hello-asm-68000-amiga.asm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Motorola_68000) | [en](https://en.wikipedia.org/wiki/Motorola_68000) | |
| Assembly 68000 (Linux, GNU as) | [hello-gas-m68k.s](hello-gas-m68k.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Motorola_68000) | [en](https://en.wikipedia.org/wiki/Motorola_68000) | |
| Assembly 8080 (CP/M) | [hello-asm-8080.asm](hello-asm-8080.asm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Intel_8080) | [en](https://en.wikipedia.org/wiki/Intel_8080) | |
| Assembly 8086 (MASM, MS-DOS) | [hello-masm-dos.asm](hello-masm-dos.asm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Microsoft_Macro_Assembler) | |
| Assembly 8086 (NASM, MS-DOS) | [hello-nasm-dos.asm](hello-nasm-dos.asm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Assembly_x86) | [en](https://en.wikipedia.org/wiki/X86_assembly_language) | |
| Assembly 68000 (Atari ST) | [hello-m68k.68k](hello-m68k.68k) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Motorola_68000) | [en](https://en.wikipedia.org/wiki/Motorola_68000) | |
| Assembly Alpha (Linux, GNU as) | [hello-gas-alpha.s](hello-gas-alpha.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/DEC_Alpha) | [en](https://en.wikipedia.org/wiki/DEC_Alpha) | |
| Assembly ARM (RISC OS) | [hello-asm-arm-riscos.bbc](hello-asm-arm-riscos.bbc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_ARM) | [en](https://en.wikipedia.org/wiki/ARM_architecture_family) | |
| Assembly ARM 32-bit | [hello-gas-arm.s](hello-gas-arm.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_ARM) | [en](https://en.wikipedia.org/wiki/ARM_architecture_family) | |
| Assembly ARM Thumb-2 (Linux, GNU as) | [hello-gas-thumb2.s](more/g/hello-gas-thumb2.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_ARM) | [en](https://en.wikipedia.org/wiki/ARM_architecture_family) | |
| Assembly ARM64 | [hello-gas-arm64.s](hello-gas-arm64.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/AArch64) | [en](https://en.wikipedia.org/wiki/AArch64) | |
| Assembly AVR (ATmega328P) | [hello-gas-avr.s](more/g/hello-gas-avr.s) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Atmel_AVR_instruction_set) | |
| Assembly LC-3 | [hello-lc3.asm](more/l/hello-lc3.asm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Little_Computer_3) | |
| Assembly LoongArch (Linux, GNU as) | [hello-gas-loongarch64.s](hello-gas-loongarch64.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Loongson) | [en](https://en.wikipedia.org/wiki/Loongson) | |
| Assembly MIPS (SPIM, MARS) | [hello-mips.asm](hello-mips.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_MIPS) | [en](https://en.wikipedia.org/wiki/MIPS_architecture) | |
| Assembly MIPS (Ultrix) | [hello-mips-ultrix.s](hello-mips-ultrix.s) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/DECstation) | |
| Assembly MIPS big-endian (Linux, GNU as) | [hello-gas-mips-be.s](more/g/hello-gas-mips-be.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_MIPS) | [en](https://en.wikipedia.org/wiki/MIPS_architecture) | |
| Assembly MIPS64 (Linux, GNU as) | [hello-gas-mips64.s](hello-gas-mips64.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Architettura_MIPS) | [en](https://en.wikipedia.org/wiki/MIPS_architecture) | |
| Assembly Nova (RDOS) | [hello-asm-nova.sr](hello-asm-nova.sr) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Data_General_Nova) | |
| Assembly PA-RISC (Linux, GNU as) | [hello-gas-hppa.s](hello-gas-hppa.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PA-RISC) | [en](https://en.wikipedia.org/wiki/PA-RISC) | |
| Assembly PDP-10 (MACRO-10, TOPS-20) | [hello-macro-10.mac](hello-macro-10.mac) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/MACRO-10) | |
| Assembly PDP-11 (MACRO-11, RT-11) | [hello-pdp11.mac](hello-pdp11.mac) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/MACRO-11) | |
| Assembly PDP-11 (Unix as) | [hello-pdp11-unix.s](hello-pdp11-unix.s) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PDP-11_architecture) | |
| Assembly PDP-8 (PAL) | [hello-pdp8.pal](hello-pdp8.pal) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PDP-8) | [en](https://en.wikipedia.org/wiki/PDP-8) | |
| Assembly PowerPC 32 (Linux, GNU as) | [hello-gas-ppc.s](hello-gas-ppc.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PowerPC) | [en](https://en.wikipedia.org/wiki/PowerPC) | |
| Assembly PowerPC 64 | [hello-gas-ppc64le.s](hello-gas-ppc64le.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PowerPC) | [en](https://en.wikipedia.org/wiki/PowerPC) | |
| Assembly PowerPC 64 big-endian (Linux, GNU as) | [hello-gas-ppc64.s](more/g/hello-gas-ppc64.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PowerPC) | [en](https://en.wikipedia.org/wiki/PowerPC) | |
| Assembly RISC-V | [hello-gas-riscv64.s](hello-gas-riscv64.s) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/RISC-V_assembly_language) | |
| Assembly RISC-V 32-bit (Linux, GNU as) | [hello-gas-riscv32.s](more/g/hello-gas-riscv32.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/RISC-V) | [en](https://en.wikipedia.org/wiki/RISC-V) | |
| Assembly s390x | [hello-gas-s390x.s](hello-gas-s390x.s) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Z/Architecture) | |
| Assembly SPARC V8 (Linux, GNU as) | [hello-gas-sparc32.s](more/g/hello-gas-sparc32.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SPARC) | [en](https://en.wikipedia.org/wiki/SPARC) | |
| Assembly SPARC V9 | [hello-gas-sparc64.s](hello-gas-sparc64.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SPARC) | [en](https://en.wikipedia.org/wiki/SPARC) | |
| Assembly SuperH (Linux, GNU as) | [hello-gas-sh4.s](hello-gas-sh4.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SuperH) | [en](https://en.wikipedia.org/wiki/SuperH) | |
| Assembly VAX (Ultrix) | [hello-vax-ultrix.s](hello-vax-ultrix.s) | No | Yes | No | [it](https://it.wikipedia.org/wiki/VAX) | [en](https://en.wikipedia.org/wiki/VAX) | |
| Assembly x86 32-bit (fasm) | [hello-fasm-i386.asm](more/f/hello-fasm-i386.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/FASM) | [en](https://en.wikipedia.org/wiki/Flat_Assembler) | |
| Assembly x86 32-bit (GNU as) | [hello-gas-i386.s](hello-gas-i386.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Assembly_x86) | [en](https://en.wikipedia.org/wiki/X86_assembly_language) | |
| Assembly x86 32-bit (NASM, Linux) | [hello-nasm-i386.asm](more/n/hello-nasm-i386.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/NASM_%28informatica%29) | [en](https://en.wikipedia.org/wiki/Netwide_Assembler) | |
| Assembly x86-64 (fasm) | [hello-fasm-x86-64.asm](hello-fasm-x86-64.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/FASM) | [en](https://en.wikipedia.org/wiki/Flat_Assembler) | |
| Assembly x86-64 (GNU as, Intel syntax) | [hello-gas-x86-64-intel.s](more/g/hello-gas-x86-64-intel.s) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Assembly_x86) | [en](https://en.wikipedia.org/wiki/X86_assembly_language) | |
| Assembly x86-64 (GNU as) | [hello-gas-x86-64.s](hello-gas-x86-64.s) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/GNU_Assembler) | |
| Assembly x86-64 (NASM, Linux) | [hello-nasm-x86-64.asm](hello-nasm-x86-64.asm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/NASM_%28informatica%29) | [en](https://en.wikipedia.org/wiki/Netwide_Assembler) | |
| Assembly x86-64 (YASM) | [hello-yasm.asm](more/y/hello-yasm.asm) | Yes | Yes | No | | | |
| Assembly Z80 (CP/M) | [hello-z80.z80](hello-z80.z80) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Zilog_Z80) | [en](https://en.wikipedia.org/wiki/Zilog_Z80) | |
| Assembly Z80 (ZX Spectrum) | [hello-z80-spectrum.asm](hello-z80-spectrum.asm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ZX_Spectrum) | [en](https://en.wikipedia.org/wiki/ZX_Spectrum) | |
| AssemblyScript | [hello-assemblyscript.ts](hello-assemblyscript.ts) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/AssemblyScript) | |
| ASTLang | [hello-astlang.astlang](esolang/a/hello-astlang.astlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ASTLang) · adapted |
| Astridec | [hello-astridec.adec](esolang/a/hello-astridec.adec) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Astridec) · adapted |
| Astro | [hello-astro.astro](more/a/hello-astro.astro) | No | Yes | No | | | |
| Asymptote | [hello-asymptote.asy](hello-asymptote.asy) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Asymptote) | [en](https://en.wikipedia.org/wiki/Asymptote_%28vector_graphics_language%29) | |
| Atari BASIC | [hello-atari-basic.lst](hello-atari-basic.lst) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Atari_BASIC) | [en](https://en.wikipedia.org/wiki/Atari_BASIC) | |
| ATS | [hello-ats.dats](hello-ats.dats) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/ATS_%28programming_language%29) | |
| AttoASM | [hello-attoasm.attoasm](esolang/a/hello-attoasm.attoasm) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/AttoASM) · adapted |
| Aubergine | [hello-aubergine.aub](esolang/a/hello-aubergine.aub) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Aubergine) · adapted |
| AuFI | [hello-aufi.aufi](esolang/a/hello-aufi.aufi) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/AuFI) · adapted |
| Autoconf | [hello-autoconf.ac](hello-autoconf.ac) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Autoconf) | [en](https://en.wikipedia.org/wiki/Autoconf) | |
| AutoGen | [hello-autogen.tpl](more/a/hello-autogen.tpl) | Yes | Yes | No | | | |
| AutoHotkey v2 | [hello-autohotkey.ahk](hello-autohotkey.ahk) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AutoHotkey) | [en](https://en.wikipedia.org/wiki/AutoHotkey) | |
| AutoIt | [hello-autoit.au3](hello-autoit.au3) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AutoIt) | [en](https://en.wikipedia.org/wiki/AutoIt) | |
| AutoLISP | [hello-autolisp.lsp](hello-autolisp.lsp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/AutoLISP) | [en](https://en.wikipedia.org/wiki/AutoLISP) | |
| Avail | [hello-avail.avail](more/a/hello-avail.avail) | No | Yes | No | | | |
| AWK | [hello-awk.awk](hello-awk.awk) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Awk) | [en](https://en.wikipedia.org/wiki/AWK) | |
| Axe Parser (TI-83 Plus) | [hello-axe.txt](more/a/hello-axe.txt) | No | Yes | No | | | |
| azureHeartC | [hello-azureheartc.azhc](esolang/a/hello-azureheartc.azhc) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/AzureHeartC) · copied |
| <a name="letter-b"></a>B | [hello-b.b](hello-b.b) | No | Yes | No | [it](https://it.wikipedia.org/wiki/B_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/B_%28programming_language%29) | |
| B)?A | [hello-b-paren-question-a.bqa](esolang/b/hello-b-paren-question-a.bqa) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/B%29%3FA) · adapted |
| B2C | [hello-b2c.b2c](esolang/b/hello-b2c.b2c) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/B2C) · adapted |
| B4X | [hello-b4x.b4x](hello-b4x.b4x) | No | Yes | No | | | |
| Baba is program | [hello-baba-is-program.babaisprogram](esolang/b/hello-baba-is-program.babaisprogram) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Baba_is_program) · adapted |
| Babababble | [hello-babababble.babababble](esolang/b/hello-babababble.babababble) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Babababble) · copied |
| Babalang | [hello-babalang.baba](esolang/b/hello-babalang.baba) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Babalang) · copied |
| Babel (Rosetta) | [hello-babel-lang.sp](more/b/hello-babel-lang.sp) | No | Yes | No | | | |
| Back Alley | [hello-back-alley.backalley](esolang/b/hello-back-alley.backalley) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Back_Alley) · adapted |
| Background | [hello-background.background](esolang/b/hello-background.background) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Background) · copied |
| Backhand | [hello-backhand.backhand](esolang/b/hello-backhand.backhand) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Backhand) · adapted |
| backpackr | [hello-backpackr.backpackr](esolang/b/hello-backpackr.backpackr) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Backpackr) · copied |
| backrooms | [hello-backrooms.brs](esolang/b/hello-backrooms.brs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Backrooms) · adapted |
| Backshar | [hello-backshar.backshar](esolang/b/hello-backshar.backshar) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Backshar) · adapted |
| Backsharp | [hello-backsharp.backsharp](esolang/b/hello-backsharp.backsharp) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Backsharp) · adapted |
| Backwords | [hello-backwords.backwords](esolang/b/hello-backwords.backwords) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Backwords) · copied |
| BaguaFuck | [hello-baguafuck.baguafuck](esolang/b/hello-baguafuck.baguafuck) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Brainfuck) | [Esolang](https://esolangs.org/wiki/BaguaFuck) · adapted |
| Baguette | [hello-baguette.baguette](esolang/b/hello-baguette.baguette) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Baguette) · adapted |
| Bait | [hello-bait.bt](more/b/hello-bait.bt) | No | Yes | No | | | |
| Baller | [hello-baller.baller](esolang/b/hello-baller.baller) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Baller) · adapted |
| Ballerina | [hello-ballerina.bal](hello-ballerina.bal) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Ballerina_%28programming_language%29) | |
| BAM128 | [hello-bam128.bam128](esolang/b/hello-bam128.bam128) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/BAM128) · adapted |
| Bantas | [hello-bantas.bantas](esolang/b/hello-bantas.bantas) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Bantas) · adapted |
| BaseX command script | [hello-basex.bxs](more/b/hello-basex.bxs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/BaseX) | |
| Bash | [hello-bash.bash](hello-bash.bash) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Bash) | [en](https://en.wikipedia.org/wiki/Bash_%28Unix_shell%29) | |
| Basic (esolang) | [hello-basic-esolang.basic](esolang/b/hello-basic-esolang.basic) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Basic) · copied |
| BASIC (QBasic, FreeBASIC) | [hello-basic.bas](hello-basic.bas) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/BASIC) | [en](https://en.wikipedia.org/wiki/BASIC) | [Esolang](https://esolangs.org/wiki/BASIC) |
| BASIC-256 | [hello-basic256.kbs](hello-basic256.kbs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Basic-256) | |
| BASIC-PLUS | [hello-basic-plus.bas](hello-basic-plus.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/BASIC-PLUS) | |
| Batch (DOS/Windows) | [hello-batch.bat](hello-batch.bat) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/File_batch) | [en](https://en.wikipedia.org/wiki/Batch_file) | [Esolang](https://esolangs.org/wiki/Batch) · adapted |
| Battlestar | [hello-battlestar.bts](more/b/hello-battlestar.bts) | No | Yes | No | | | |
| Bauberqueue | [hello-bauberqueue.bbq](esolang/b/hello-bauberqueue.bbq) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bauberqueue) · adapted |
| Bawkbawk | [hello-bawkbawk.bawkbawk](esolang/b/hello-bawkbawk.bawkbawk) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Bawkbawk) · adapted |
| BazzBasic | [hello-bazzbasic.bas](more/b/hello-bazzbasic.bas) | No | Yes | No | | | |
| BBC BASIC | [hello-bbc-basic.bbc](hello-bbc-basic.bbc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/BBC_BASIC) | [en](https://en.wikipedia.org/wiki/BBC_BASIC) | |
| bc (GNU) | [hello-bc.bc](hello-bc.bc) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/BC_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Bc_%28programming_language%29) | |
| BCPL | [hello-bcpl.bcpl](hello-bcpl.bcpl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/BCPL) | [en](https://en.wikipedia.org/wiki/BCPL) | |
| Beam | [hello-beam.beam](esolang/b/hello-beam.beam) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beam) · copied |
| BeanShell | [hello-beanshell.bsh](hello-beanshell.bsh) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/BeanShell) | |
| Beatnik | [hello-beatnik.beatnik](hello-beatnik.beatnik) | Yes | No | Yes | | [en](https://en.wikipedia.org/wiki/Beatnik_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Beatnik) · copied |
| Beditasm | [hello-beditasm.beditasm](esolang/b/hello-beditasm.beditasm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beditasm) · adapted |
| Beef | [hello-beef.bf](hello-beef.bf) | No | Yes | No | | | |
| Beefydie | [hello-beefydie.beefydie](esolang/b/hello-beefydie.beefydie) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beefydie) · adapted |
| BeeJazz | [hello-beejazz.beejazz](esolang/b/hello-beejazz.beejazz) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/BeeJazz) · adapted |
| BeeScript | [hello-beescript.beescript](esolang/b/hello-beescript.beescript) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BeeScript) · copied |
| beeswax | [hello-beeswax.beeswax](esolang/b/hello-beeswax.beeswax) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beeswax) · adapted |
| Beets | [hello-beets.beets](esolang/b/hello-beets.beets) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beets) · adapted |
| Befreege | [hello-befreege.befreege](esolang/b/hello-befreege.befreege) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Befreege) · adapted |
| Befudge | [hello-befudge.bfg](esolang/b/hello-befudge.bfg) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Befudge) · adapted |
| Befunge-93 | [hello-befunge.befunge](hello-befunge.befunge) | Yes | No | Yes | | [en](https://en.wikipedia.org/wiki/Befunge) | [Esolang](https://esolangs.org/wiki/Befunge) · adapted |
| Behaviour | [hello-behaviour.bhv](esolang/b/hello-behaviour.bhv) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Behaviour) · adapted |
| Bell | [hello-bell.bell](esolang/b/hello-bell.bell) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bell) · adapted |
| Beskew | [hello-beskew.beskew](esolang/b/hello-beskew.beskew) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Beskew) · copied |
| BETA | [hello-beta.bet](more/b/hello-beta.bet) | No | Yes | No | [it](https://it.wikipedia.org/wiki/BETA) | [en](https://en.wikipedia.org/wiki/BETA_%28programming_language%29) | |
| Betterave | [hello-betterave.betterave](esolang/b/hello-betterave.betterave) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Betterave) · adapted |
| Between | [hello-between.between](esolang/b/hello-between.between) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Between) · adapted |
| BF-RLE | [hello-bf-rle.bfrle](esolang/b/hello-bf-rle.bfrle) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BF-RLE) · adapted |
| BF++ | [hello-bfplusplus.bfpp](esolang/b/hello-bfplusplus.bfpp) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/BF%2B%2B) · adapted |
| BFASM | [hello-bfasm.bfasm](esolang/b/hello-bfasm.bfasm) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/BFASM) · adapted |
| BibTeX style language | [hello-bst.bst](more/b/hello-bst.bst) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/BibTeX) | [en](https://en.wikipedia.org/wiki/BibTeX) | |
| Bicep | [hello-bicep.bicep](hello-bicep.bicep) | No | No | No | | | |
| Bidiroop | [hello-bidiroop.bidiroop](esolang/b/hello-bidiroop.bidiroop) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bidiroop) · copied |
| Bigloo | [hello-bigloo.bgl](more/b/hello-bigloo.bgl) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Bigloo) | |
| BIITI | [hello-biiti.biiti](esolang/b/hello-biiti.biiti) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BIITI) · adapted |
| Bin-snake | [hello-bin-snake.binsnake](esolang/b/hello-bin-snake.binsnake) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bin-snake) · copied |
| Binary Brainfuck | [hello-binary-brainfuck.binarybrainfuck](esolang/b/hello-binary-brainfuck.binarybrainfuck) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Brainfuck) | [Esolang](https://esolangs.org/wiki/Binary_Brainfuck) · adapted |
| Binaryfuck | [hello-binaryfuck.binaryfuck](hello-binaryfuck.binaryfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Binaryfuck) · adapted |
| BinaryLanguage | [hello-binarylanguage.bl](esolang/b/hello-binarylanguage.bl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BinaryLanguage) · adapted |
| BinPython | [hello-binpython.binpython](esolang/b/hello-binpython.binpython) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BinPython) · adapted |
| BIO | [hello-bio.bio](esolang/b/hello-bio.bio) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BIO) · adapted |
| Bird | [hello-bird.bird](esolang/b/hello-bird.bird) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Bird) · adapted |
| Bison | [hello-bison.y](hello-bison.y) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/GNU_Bison) | [en](https://en.wikipedia.org/wiki/GNU_Bison) | |
| BitBitJump | [hello-bitbitjump.bitbitjump](esolang/b/hello-bitbitjump.bitbitjump) | No | No | Yes | [it](https://it.wikipedia.org/wiki/One_instruction_set_computer#BitBitJump) | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#BitBitJump) | [Esolang](https://esolangs.org/wiki/BitBitJump) · adapted |
| Bitbot | [hello-bitbot.bitbot](esolang/b/hello-bitbot.bitbot) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Bitbot) · copied |
| bitch | [hello-bitch.bitch](esolang/b/hello-bitch.bitch) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bitch) · copied |
| Bitflipper | [hello-bitflipper.bitflipper](esolang/b/hello-bitflipper.bitflipper) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Bitflipper) · adapted |
| Bitfuck | [hello-bitfuck.bitfuck](esolang/b/hello-bitfuck.bitfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bitfuck) · copied |
| BittyLang | [hello-bittylang.bittylang](esolang/b/hello-bittylang.bittylang) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/BittyLang) · adapted |
| Bitwise Trance | [hello-bitwise-trance.txt](esolang/b/hello-bitwise-trance.txt) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Bitwise_Trance) · adapted |
| BizOffers | [hello-bizoffers.bizoffers](esolang/b/hello-bizoffers.bizoffers) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BizOffers) · adapted |
| Blablafuck | [hello-blablafuck.blablafuck](esolang/b/hello-blablafuck.blablafuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Blablafuck) · adapted |
| Blade | [hello-blade.blade.php](hello-blade.blade.php) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Laravel) | [en](https://en.wikipedia.org/wiki/Laravel) | |
| Blast | [hello-blast.blast](more/b/hello-blast.blast) | No | Yes | No | | | |
| BLISS | [hello-bliss.b32](hello-bliss.b32) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/BLISS) | |
| Blitz BASIC (Amiga) | [hello-blitz-basic-2.bb2](hello-blitz-basic-2.bb2) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Blitz_BASIC) | [en](https://en.wikipedia.org/wiki/Blitz_BASIC) | |
| blo | [hello-blo.blo](esolang/b/hello-blo.blo) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Blo) · adapted |
| Blub | [hello-blub.blub](hello-blub.blub) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Blub) · adapted |
| Blue Hens | [hello-blue-hens.bluehens](esolang/b/hello-blue-hens.bluehens) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Blue_Hens) · adapted |
| Bluespec SystemVerilog | [hello-bluespec.bsv](hello-bluespec.bsv) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Bluespec) | |
| Blur | [hello-blur.blur](esolang/b/hello-blur.blur) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Blur) · adapted |
| blz | [hello-blz.blz](more/b/hello-blz.blz) | No | Yes | No | | | |
| BML | [hello-bml.bml](more/b/hello-bml.bml) | No | Yes | No | | | |
| BogusForth | [hello-bogusforth.bogusforth](esolang/b/hello-bogusforth.bogusforth) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BogusForth) · copied |
| Boi | [hello-boi.boi](esolang/b/hello-boi.boi) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Boi) · adapted |
| Boo | [hello-boo.boo](hello-boo.boo) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Boo_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Boo_%28programming_language%29) | |
| Boolet | [hello-boolet.boolet](esolang/b/hello-boolet.boolet) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Boolet) · adapted |
| Boolfuck | [hello-boolfuck.boolfuck](hello-boolfuck.boolfuck) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Esoteric_programming_language#Unique_data_representations) | [Esolang](https://esolangs.org/wiki/Boolfuck) · copied |
| BoolX | [hello-boolx.bx](esolang/b/hello-boolx.bx) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BoolX) · copied |
| Boomerlang | [hello-boomerlang.boomerlang](esolang/b/hello-boomerlang.boomerlang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Boomerlang) · copied |
| bootBASIC | [hello-bootbasic.bas](more/b/hello-bootbasic.bas) | No | Yes | No | | | |
| boxedLANG | [hello-boxedlang.bx](esolang/b/hello-boxedlang.bx) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/BoxedLANG) · adapted |
| Boxes | [hello-boxes.boxes](esolang/b/hello-boxes.boxes) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Boxes) · adapted |
| bpftrace | [hello-bpftrace.bt](hello-bpftrace.bt) | Yes | | No | | | |
| BQN | [hello-bqn.bqn](hello-bqn.bqn) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/BQN) |
| Brace | [hello-brace.b](more/b/hello-brace.b) | No | Yes | No | | | |
| Bracmat | [hello-bracmat.bra](hello-bracmat.bra) | No | Yes | No | | | |
| Brafunge | [hello-brafunge.brafunge](esolang/b/hello-brafunge.brafunge) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brafunge) · copied |
| Braimmental | [hello-braimmental.braimmental](esolang/b/hello-braimmental.braimmental) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Braimmental) · adapted |
| Brainchicken | [hello-brainchicken.brainchicken](esolang/b/hello-brainchicken.brainchicken) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainchicken) · adapted |
| BrainCurses | [hello-braincurses.braincurses](esolang/b/hello-braincurses.braincurses) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainCurses) · adapted |
| braindamage | [hello-braindamage.braindamage](esolang/b/hello-braindamage.braindamage) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Braindamage) · adapted |
| BrainDeque | [hello-braindeque.braindeque](esolang/b/hello-braindeque.braindeque) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainDeque) |
| Brainf&#42;ck | [hello-brainf-ck.brainfck](esolang/b/hello-brainf-ck.brainfck) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Brainf_ck) · adapted |
| brainflop | [hello-brainflop.brainflop](esolang/b/hello-brainflop.brainflop) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainflop) · adapted |
| Brainfoctal | [hello-brainfoctal.brainfoctal](esolang/b/hello-brainfoctal.brainfoctal) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfoctal) · adapted |
| Brainfuck | [hello-brainfuck.bf](hello-brainfuck.bf) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/Brainfuck) | [en](https://en.wikipedia.org/wiki/Brainfuck) | [Esolang](https://esolangs.org/wiki/Brainfuck) · adapted |
| brainfuck 4 humans | [hello-brainfuck-4-humans.brainfuck4humans](esolang/b/hello-brainfuck-4-humans.brainfuck4humans) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck_4_humans) · adapted |
| Brainfuck But With Buffer | [hello-brainfuck-but-with-buffer.bbwb](esolang/b/hello-brainfuck-but-with-buffer.bbwb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck_But_With_Buffer) · adapted |
| Brainfuck extended | [hello-brainfuck-extended.bx](esolang/b/hello-brainfuck-extended.bx) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck_extended) · adapted |
| Brainfuck-- | [hello-brainfuckminusminus.bfmm](esolang/b/hello-brainfuckminusminus.bfmm) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck--) · adapted |
| Brainfuck+ | [hello-brainfuckplus.bfp](esolang/b/hello-brainfuckplus.bfp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck%2B) · adapted |
| Brainfuck+3 | [hello-brainfuck-plus-3.bfp3](esolang/b/hello-brainfuck-plus-3.bfp3) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck%2B3) · adapted |
| Brainfuck+10 | [hello-brainfuck-plus-10.bfp10](esolang/b/hello-brainfuck-plus-10.bfp10) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck%2B10) · adapted |
| Brainfuck2 | [hello-brainfuck2.brainfuck2](esolang/b/hello-brainfuck2.brainfuck2) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfuck2) · adapted |
| Brainfunc | [hello-brainfunc.brainfunc](esolang/b/hello-brainfunc.brainfunc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainfunc) · copied |
| BrainFunge2 | [hello-brainfunge2.brainfunge2](esolang/b/hello-brainfunge2.brainfunge2) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainFunge2) · adapted |
| Braingolf | [hello-braingolf.braingolf](esolang/b/hello-braingolf.braingolf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Braingolf) · adapted |
| BrainIf | [hello-brainif.brainif](esolang/b/hello-brainif.brainif) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainIf) · copied |
| Brainknot | [hello-brainknot.brainknot](esolang/b/hello-brainknot.brainknot) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainknot) · adapted |
| Brainlessfuck | [hello-brainlessfuck.brainlessfuck](esolang/b/hello-brainlessfuck.brainlessfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainlessfuck) · copied |
| Brainlisp | [hello-brainlisp.txt](esolang/b/hello-brainlisp.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainlisp) · adapted |
| Brainloller | [hello-brainloller.png](hello-brainloller.png) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainloller) · adapted |
| BrainSoup | [hello-brainsoup.bsou](esolang/b/hello-brainsoup.bsou) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainSoup) · adapted |
| BrainSplited | [hello-brainsplited.brainsplited](esolang/b/hello-brainsplited.brainsplited) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BrainSplited) · adapted |
| brainsymbol | [hello-brainsymbol.brainsymbol](esolang/b/hello-brainsymbol.brainsymbol) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainsymbol) · adapted |
| Brainterpart | [hello-brainterpart.brainterpart](esolang/b/hello-brainterpart.brainterpart) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brainterpart) · adapted |
| Braintwo | [hello-braintwo.braintwo](esolang/b/hello-braintwo.braintwo) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Braintwo) · adapted |
| Branch | [hello-branch.branch](esolang/b/hello-branch.branch) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Branch) · adapted |
| BRASCA | [hello-brasca.brasca](esolang/b/hello-brasca.brasca) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BRASCA) · copied |
| Brat | [hello-brat.brat](more/b/hello-brat.brat) | No | Yes | No | | | |
| BRB | [hello-brb.brb](esolang/b/hello-brb.brb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BRB) · adapted |
| Brian &#38; Chuck | [hello-brian-and-chuck.brianandchuck](esolang/b/hello-brian-and-chuck.brianandchuck) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Brian_%26_Chuck) · adapted |
| Broccoli | [hello-broccoli.broccoli](esolang/b/hello-broccoli.broccoli) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Broccoli) · adapted |
| Broccosprout | [hello-broccosprout.broccosprout](esolang/b/hello-broccosprout.broccosprout) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Broccosprout) · adapted |
| Broken Gdy Brainfuck | [hello-broken-gdy-brainfuck.bgb](esolang/b/hello-broken-gdy-brainfuck.bgb) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Broken_Gdy_Brainfuck) · adapted |
| bruh()&#58;bruh() | [hello-bruh-bruh.bruhbruh](esolang/b/hello-bruh-bruh.bruhbruh) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bruh%28%29:bruh%28%29) · copied |
| Bruijn | [hello-bruijn.bruijn](more/b/hello-bruijn.bruijn) | No | Yes | No | | | |
| BSD Make | [hello-bsd-make.mk](more/b/hello-bsd-make.mk) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Make) | [en](https://en.wikipedia.org/wiki/Make_%28software%29) | |
| BubbleLang | [hello-bubblelang.bubblelang](esolang/b/hello-bubblelang.bubblelang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/BubbleLang) · copied |
| Bundle | [hello-bundle.bundle](esolang/b/hello-bundle.bundle) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bundle) · copied |
| BunnyBell | [hello-bunnybell.bbe](esolang/b/hello-bunnybell.bbe) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/BunnyBell) · adapted |
| Bur | [hello-bur.bur](esolang/b/hello-bur.bur) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Bur) · adapted |
| Bussin X | [hello-bussin-x.bs](esolang/b/hello-bussin-x.bs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Bussin_X) · copied |
| Butterbrain | [hello-butterbrain.butterbrain](esolang/b/hello-butterbrain.butterbrain) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Butterbrain) · copied |
| ByT | [hello-byt.byt](esolang/b/hello-byt.byt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ByT) · adapted |
| Byte-based Instruction Jumping | [hello-byte-based-instruction-jumping.bbij](esolang/b/hello-byte-based-instruction-jumping.bbij) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Byte-based_Instruction_Jumping) · adapted |
| Bytemap | [hello-bytemap.bytemap](esolang/b/hello-bytemap.bytemap) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Bytemap) · adapted |
| Bywater BASIC | [hello-bwbasic.bas](more/b/hello-bwbasic.bas) | Yes | Yes | No | | | |
| <a name="letter-c"></a>C | [hello-c.c](hello-c.c) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/C_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/C) |
| C (K&#38;R) | [hello-c-knr.c](hello-c-knr.c) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/C_%28programming_language%29) | |
| C (Plan 9) | [hello-c-plan9.c](hello-c-plan9.c) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Plan_9) | [en](https://en.wikipedia.org/wiki/Plan_9_from_Bell_Labs) | |
| C flat -- | [hello-c-flat-minusminus.cflatmm](esolang/c/hello-c-flat-minusminus.cflatmm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/C_flat_--) · adapted |
| C preprocessor | [hello-c-preprocessor.h](hello-c-preprocessor.h) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/C_preprocessor) | |
| C shell | [hello-csh.csh](hello-csh.csh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C_shell) | [en](https://en.wikipedia.org/wiki/C_shell) | |
| C-Shop | [hello-c-shop.cshop](esolang/c/hello-c-shop.cshop) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/C-Shop) · adapted |
| C! | [hello-c-bang.cbang](esolang/c/hello-c-bang.cbang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/C%21) · adapted |
| C&#64;++ | [hello-c-at-plusplus.catpp](esolang/c/hello-c-at-plusplus.catpp) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/C%40%2B%2B) · copied |
| C/AL (Navision) | [hello-c-al.cal](more/c/hello-c-al.cal) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/C/AL) | |
| C# | [hello-csharp.cs](hello-csharp.cs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C_sharp) | [en](https://en.wikipedia.org/wiki/C_Sharp_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/C%E2%99%AF) |
| C+ | [hello-cplus.cpl](esolang/c/hello-cplus.cpl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/C%2B) · adapted |
| C++ | [hello-cpp.cpp](hello-cpp.cpp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/C%2B%2B) | [en](https://en.wikipedia.org/wiki/C%2B%2B) | [Esolang](https://esolangs.org/wiki/C%2B%2B) |
| C++/CLI | [hello-cpp-cli.cpp](hello-cpp-cli.cpp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/C%2B%2B/CLI) | [en](https://en.wikipedia.org/wiki/C%2B%2B/CLI) | |
| C+++ | [hello-cplusplusplus.cppp](esolang/c/hello-cplusplusplus.cppp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/C%2B%2B%2B) · copied |
| C++++ | [hello-cplusplusplusplus.cpppp](esolang/c/hello-cplusplusplusplus.cpppp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/C%2B%2B%2B%2B) · copied |
| C2 | [hello-c2.c2](more/c/hello-c2.c2) | No | Yes | No | | | |
| C3 | [hello-c3.c3](hello-c3.c3) | Yes | Yes | No | | | |
| Caca | [hello-caca.caca](esolang/c/hello-caca.caca) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Caca) · adapted |
| Caeos | [hello-caeos.caeos](esolang/c/hello-caeos.caeos) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Caeos) · adapted |
| Cairo | [hello-cairo.cairo](hello-cairo.cairo) | No | Yes | No | | | |
| calc (apcalc) | [hello-calc.cal](hello-calc.cal) | Yes | Yes | No | | | |
| Calculator | [hello-calculator.calculator](esolang/c/hello-calculator.calculator) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Calculator) · adapted |
| Calcutape | [hello-calcutape.calcutape](esolang/c/hello-calcutape.calcutape) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Calcutape) · adapted |
| Calibre (scripting) | [hello-calibre-lang.cal](more/c/hello-calibre-lang.cal) | No | Yes | No | | | |
| Callable | [hello-callable.callable](esolang/c/hello-callable.callable) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Callable) · copied |
| CalScript | [hello-calscript.calscript](esolang/c/hello-calscript.calscript) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/CalScript) · adapted |
| Can | [hello-can.can](esolang/c/hello-can.can) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Can) · adapted |
| Cantonese | [hello-cantonese.cantonese](esolang/c/hello-cantonese.cantonese) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cantonese) · adapted |
| Caps | [hello-caps.cps](esolang/c/hello-caps.cps) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Caps) · adapted |
| CAPscript | [hello-capscript.capscript](esolang/c/hello-capscript.capscript) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/CAPscript) · adapted |
| Capuirequiem | [hello-capuirequiem.capuirequiem](esolang/c/hello-capuirequiem.capuirequiem) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Capuirequiem) · adapted |
| CAR# | [hello-car-sharp.car#](esolang/c/hello-car-sharp.car%23) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CAR_sharp) · adapted |
| Carbon | [hello-carbon.carbon](hello-carbon.carbon) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Carbon_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Carbon_%28programming_language%29) | |
| Cardinal | [hello-cardinal.cardinal](esolang/c/hello-cardinal.cardinal) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cardinal) · copied |
| Carp | [hello-carp.carp](hello-carp.carp) | No | Yes | No | | | |
| Casio BASIC | [hello-casio-basic.cat](more/c/hello-casio-basic.cat) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Casio_BASIC) | |
| Cat | [hello-cat.cat](more/c/hello-cat.cat) | No | Yes | No | | | |
| Catch | [hello-catch.catch](esolang/c/hello-catch.catch) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Catch) · adapted |
| CBASIC | [hello-cbasic.bas](hello-cbasic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/CBASIC) | |
| cbrain | [hello-cbrain.cb](esolang/c/hello-cbrain.cb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cbrain) |
| CDuce | [hello-cduce.cd](hello-cduce.cd) | No | Yes | No | | | |
| Cells | [hello-cells.cells](esolang/c/hello-cells.cells) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Cells) · adapted |
| Celltail | [hello-celltail.celltail](esolang/c/hello-celltail.celltail) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Celltail) · adapted |
| Celum | [hello-celum.celum](esolang/c/hello-celum.celum) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Celum) · copied |
| Ceylon | [hello-ceylon.ceylon](hello-ceylon.ceylon) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Ceylon_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Ceylon_%28programming_language%29) | |
| CFEngine | [hello-cfengine.cf](more/c/hello-cfengine.cf) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/CFEngine) | |
| CG | [hello-cg.cg](esolang/c/hello-cg.cg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/CG) · adapted |
| Chair | [hello-chair.chair](esolang/c/hello-chair.chair) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Chair) · adapted |
| ChaiScript | [hello-chaiscript.chai](more/c/hello-chaiscript.chai) | Yes | Yes | No | | | |
| Channeler | [hello-channeler.channeler](esolang/c/hello-channeler.channeler) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Channeler) · adapted |
| Chapel | [hello-chapel.chpl](hello-chapel.chpl) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Chapel_%28programming_language%29) | |
| Charcoal | [hello-charcoal.cl](esolang/c/hello-charcoal.cl) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/Charcoal) · adapted |
| Cheat | [hello-cheat.cheat](esolang/c/hello-cheat.cheat) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cheat) |
| Cheetah | [hello-cheetah.cheetah](more/c/hello-cheetah.cheetah) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/CheetahTemplate) | |
| Chef | [hello-chef.chef](hello-chef.chef) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Esoteric_programming_language#Chef) | [Esolang](https://esolangs.org/wiki/Chef) · adapted |
| Chefs Kiss | [hello-chefs-kiss.chefskiss](esolang/c/hello-chefs-kiss.chefskiss) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Chefs_Kiss) · adapted |
| Chicken | [hello-chicken.chn](hello-chicken.chn) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Chicken) · adapted |
| Chicken you too beautiful | [hello-chicken-you-too-beautiful.cytb](esolang/c/hello-chicken-you-too-beautiful.cytb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Chicken_you_too_beautiful) · adapted |
| ChinaScript | [hello-chinascript.chinascript](esolang/c/hello-chinascript.chinascript) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ChinaScript) · copied |
| Chipmunk Basic | [hello-chipmunk-basic.bas](more/c/hello-chipmunk-basic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Chipmunk_Basic) | |
| CHIQRSX9+ | [hello-chiqrsx9plus.chiqrsx9p](hello-chiqrsx9plus.chiqrsx9p) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CHIQRSX9%2B) |
| ChoiceScript | [hello-choicescript.txt](more/c/hello-choicescript.txt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Choice_of_Games) | |
| CHR | [hello-chr.chr](hello-chr.chr) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Constraint_Handling_Rules) | |
| Chronos | [hello-chronos.chronos](esolang/c/hello-chronos.chronos) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Chronos) · adapted |
| ChucK | [hello-chuck.ck](hello-chuck.ck) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/ChucK) | [en](https://en.wikipedia.org/wiki/ChucK) | |
| ChuckScript | [hello-chuckscript.cnpl](esolang/c/hello-chuckscript.cnpl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ChuckScript) · adapted |
| Cind | [hello-cind.cind](more/c/hello-cind.cind) | No | Yes | No | | | |
| Cíonom | [hello-cionom.cio](esolang/c/hello-cionom.cio) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/C%C3%ADonom) · copied |
| Circle of Life | [hello-circle-of-life.circleoflife](esolang/c/hello-circle-of-life.circleoflife) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Circle_of_Life) · adapted |
| Circuit | [hello-circuit.circuit](esolang/c/hello-circuit.circuit) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Circuit) · adapted |
| Civet | [hello-civet.civet](hello-civet.civet) | No | Yes | No | | | |
| CJam | [hello-cjam.cjam](hello-cjam.cjam) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/CJam) · copied |
| CJProg | [hello-cjprog.cjprog](esolang/c/hello-cjprog.cjprog) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CJProg) · copied |
| CL (IBM i) | [hello-cl.clle](hello-cl.clle) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Control_Language) | |
| Clarion | [hello-clarion.clw](more/c/hello-clarion.clw) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Clarion_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Clarion_%28programming_language%29) | |
| Classtennis | [hello-classtennis.clstns](esolang/c/hello-classtennis.clstns) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Classtennis) · adapted |
| Clay | [hello-clay.clay](hello-clay.clay) | No | Yes | No | | | |
| Clean | [hello-clean.icl](hello-clean.icl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Clean_%28programming_language%29) | |
| CLFCE | [hello-clfce.clfce](esolang/c/hello-clfce.clfce) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CLFCE) · copied |
| Clio | [hello-clio.clio](more/c/hello-clio.clio) | No | Yes | No | | | |
| Clipper | [hello-clipper.prg](hello-clipper.prg) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Clipper_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Clipper_%28programming_language%29) | |
| CLIPS | [hello-clips.clp](hello-clips.clp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/CLIPS) | [en](https://en.wikipedia.org/wiki/CLIPS) | |
| CLIST (TSO) | [hello-clist.clist](hello-clist.clist) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/CLIST) | |
| Clojure | [hello-clojure.clj](hello-clojure.clj) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Clojure) | [en](https://en.wikipedia.org/wiki/Clojure) | |
| ClojureScript | [hello-clojurescript.cljs](hello-clojurescript.cljs) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Clojure) | [en](https://en.wikipedia.org/wiki/Clojure) | |
| CLooP | [hello-cloop.cloop](esolang/c/hello-cloop.cloop) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/CLooP) · adapted |
| CLU | [hello-clu.clu](hello-clu.clu) | No | Yes | No | [it](https://it.wikipedia.org/wiki/CLU_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/CLU_%28programming_language%29) | |
| ㎠ | [hello-cm2.cm2](esolang/c/hello-cm2.cm2) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E3%8E%A0) · copied |
| CMake | [hello-cmake.cmake](hello-cmake.cmake) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/CMake) | [en](https://en.wikipedia.org/wiki/CMake) | |
| COBOL | [hello-cobol.cob](hello-cobol.cob) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/COBOL) | [en](https://en.wikipedia.org/wiki/COBOL) | |
| Cobra | [hello-cobra.cobra](hello-cobra.cobra) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Cobra_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Cobra_%28programming_language%29) | |
| Coconut | [hello-coconut.coco](hello-coconut.coco) | Yes | Yes | No | | | |
| CodemaoC++ | [hello-codemao-cpp.codemaocpp](esolang/c/hello-codemao-cpp.codemaocpp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CodemaoC%2B%2B) · adapted |
| Codescript | [hello-codescript.code](esolang/c/hello-codescript.code) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Codescript) · adapted |
| Codesick | [hello-codesick.codesick](esolang/c/hello-codesick.codesick) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Codesick) · copied |
| CoffeeScript | [hello-coffeescript.coffee](hello-coffeescript.coffee) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/CoffeeScript) | [en](https://en.wikipedia.org/wiki/CoffeeScript) | |
| Cog | [hello-cog.cog](more/c/hello-cog.cog) | Yes | Yes | No | | | |
| Cognate | [hello-cognate.cog](more/c/hello-cognate.cog) | No | Yes | No | | | |
| Coin | [hello-coin.coin](esolang/c/hello-coin.coin) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Coin) · copied |
| ColdFusion | [hello-coldfusion.cfm](hello-coldfusion.cfm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Adobe_ColdFusion) | [en](https://en.wikipedia.org/wiki/Adobe_ColdFusion) | |
| Column | [hello-column.column](esolang/c/hello-column.column) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Column) · adapted |
| COMAL | [hello-comal.cml](hello-comal.cml) | No | Yes | No | [it](https://it.wikipedia.org/wiki/COMAL) | [en](https://en.wikipedia.org/wiki/COMAL) | |
| Come Here | [hello-come-here.comehere](esolang/c/hello-come-here.comehere) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Come_Here) · adapted |
| Comefrom0x10 | [hello-comefrom0x10.cf0x10](esolang/c/hello-comefrom0x10.cf0x10) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Comefrom0x10) · copied |
| Comet | [hello-comet.co](more/c/hello-comet.co) | No | Yes | No | | | |
| Commercial | [hello-commercial.commercial](esolang/c/hello-commercial.commercial) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Commercial) · copied |
| Commodore 64 BASIC | [hello-c64-basic.bas](hello-c64-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Commodore_BASIC) | [en](https://en.wikipedia.org/wiki/Commodore_BASIC) | |
| Common Lisp | [hello-common-lisp.lisp](hello-common-lisp.lisp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Common_LISP) | [en](https://en.wikipedia.org/wiki/Common_Lisp) | [Esolang](https://esolangs.org/wiki/Lisp) |
| Common-S3C | [hello-common-s3c.commons3c](esolang/c/hello-common-s3c.commons3c) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Common-S3C) · copied |
| Comp | [hello-comp.comp](esolang/c/hello-comp.comp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Comp) · adapted |
| Complack | [hello-complack.complack](esolang/c/hello-complack.complack) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Complack) · adapted |
| Component Pascal | [hello-component-pascal.cp](hello-component-pascal.cp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Component_Pascal) | [en](https://en.wikipedia.org/wiki/Component_Pascal) | |
| Computerdeutsch | [hello-computerdeutsch.computerdeutsch](esolang/c/hello-computerdeutsch.computerdeutsch) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Computerdeutsch) · adapted |
| Comun | [hello-comun.comun](esolang/c/hello-comun.comun) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Comun) · adapted |
| Concurrent Euclid | [hello-concurrent-euclid.e](hello-concurrent-euclid.e) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Euclid_%28programming_language%29) | |
| Condit | [hello-condit.condit](esolang/c/hello-condit.condit) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Condit) · copied |
| Config+ | [hello-configplus.configp](esolang/c/hello-configplus.configp) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Config%2B) · adapted |
| Connery | [hello-connery.connery](esolang/c/hello-connery.connery) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Connery) · adapted |
| ContinuousEquation | [hello-continuousequation.continuousequation](esolang/c/hello-continuousequation.continuousequation) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/ContinuousEquation) · copied |
| Cood | [hello-cood.cood](hello-cood.cood) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Cood) · adapted |
| COOL | [hello-cool.cl](hello-cool.cl) | No | Yes | No | | | |
| Cool Cell | [hello-cool-cell.coolcell](esolang/c/hello-cool-cell.coolcell) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Cool_Cell) · adapted |
| CopyPasta Language | [hello-copypasta-language.cl](esolang/c/hello-copypasta-language.cl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CopyPasta_Language) · adapted |
| Coq / Rocq | [hello-coq.v](hello-coq.v) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Rocq) | |
| Core Erlang | [hello-core-erlang.core](hello-core-erlang.core) | Yes | Yes | No | | | |
| Corescript | [hello-corescript.core](more/c/hello-corescript.core) | No | Yes | No | | | |
| COSOL | [hello-cosol.cos](esolang/c/hello-cosol.cos) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/COSOL) · adapted |
| COW | [hello-cow.cow](hello-cow.cow) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/COW_%28linguaggio_di_programmazione%29) | | [Esolang](https://esolangs.org/wiki/COW) · adapted |
| Cowgol | [hello-cowgol.cow](hello-cowgol.cow) | No | Yes | No | | | |
| Crack | [hello-crack.crk](more/c/hello-crack.crk) | No | Yes | No | | | |
| Craft Basic | [hello-craft-basic.bas](more/c/hello-craft-basic.bas) | No | Yes | No | | | |
| Cratefuck | [hello-cratefuck.cratefuck](esolang/c/hello-cratefuck.cratefuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cratefuck) · copied |
| Crawssembly | [hello-crawssembly.craw](esolang/c/hello-crawssembly.craw) | Yes | Yes | No | | | [Esolang](https://esolangs.org/wiki/Crawssembly) · adapted |
| Creative Basic | [hello-creative-basic.cba](more/c/hello-creative-basic.cba) | No | Yes | No | | | |
| CreativeScript | [hello-creativescript.creativescript](esolang/c/hello-creativescript.creativescript) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/CreativeScript) · copied |
| Creole | [hello-creole.creole](more/c/hello-creole.creole) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Creole_%28markup%29) | |
| Crow | [hello-crow.crow](more/c/hello-crow.crow) | No | Yes | No | | | |
| CRTL | [hello-crtl.crtl](esolang/c/hello-crtl.crtl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CRTL) · copied |
| Crupe | [hello-crupe.crupe](esolang/c/hello-crupe.crupe) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Crupe) · adapted |
| Cryn | [hello-cryn.cryn](esolang/c/hello-cryn.cryn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cryn) · copied |
| Crystal | [hello-crystal.cr](hello-crystal.cr) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Crystal_%28programming_language%29) | |
| Cscalls | [hello-cscalls.cscalls](esolang/c/hello-cscalls.cscalls) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Cscalls) · adapted |
| Csound | [hello-csound.csd](hello-csound.csd) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Csound) | [en](https://en.wikipedia.org/wiki/Csound) | |
| CSS | [hello-css.css](hello-css.css) | No | | No | [it](https://it.wikipedia.org/wiki/CSS) | [en](https://en.wikipedia.org/wiki/CSS) | |
| CTFuck | [hello-ctfuck.ctfuck](esolang/c/hello-ctfuck.ctfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/CTFuck) · copied |
| Ctonia | [hello-ctonia.ctonia](esolang/c/hello-ctonia.ctonia) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ctonia) · adapted |
| Cubix | [hello-cubix.cubix](esolang/c/hello-cubix.cubix) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Cubix) · adapted |
| CUDA | [hello-cuda.cu](hello-cuda.cu) | No | Yes | No | [it](https://it.wikipedia.org/wiki/CUDA) | [en](https://en.wikipedia.org/wiki/CUDA) | |
| CUE | [hello-cue.cue](hello-cue.cue) | Yes | No | No | | | |
| Cufrab | [hello-cufrab.cufrab](esolang/c/hello-cufrab.cufrab) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Cufrab) · adapted |
| Curlyfrick | [hello-curlyfrick.curlyfrick](esolang/c/hello-curlyfrick.curlyfrick) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Curlyfrick) · adapted |
| Curry | [hello-curry.curry](hello-curry.curry) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Curry_%28informatica%29) | [en](https://en.wikipedia.org/wiki/Curry_%28programming_language%29) | |
| CWEB | [hello-cweb.w](hello-cweb.w) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/WEB_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Web_%28programming_system%29) | |
| Cxc | [hello-cxc.cxc](more/c/hello-cxc.cxc) | No | Yes | No | | | |
| Cyclic Clockwise Rotating Contraption | [hello-cyclic-clockwise-rotating-contraption.ccrc](esolang/c/hello-cyclic-clockwise-rotating-contraption.ccrc) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Cyclic_Clockwise_Rotating_Contraption) · copied |
| Cyclical | [hello-cyclical.cyclical](esolang/c/hello-cyclical.cyclical) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Cyclical) · adapted |
| Cypher (Neo4j) | [hello-cypher.cypher](hello-cypher.cypher) | No | | No | | [en](https://en.wikipedia.org/wiki/Cypher_%28query_language%29) | |
| Cython | [hello-cython.pyx](hello-cython.pyx) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Cython) | |
| <a name="letter-d"></a>D | [hello-d.d](hello-d.d) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/D_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/D_%28programming_language%29) | |
| D.U.C.K. | [hello-d-u-c-k.duck](esolang/d/hello-d-u-c-k.duck) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/D.U.C.K.) · adapted |
| D2 | [hello-d2.d2](more/d/hello-d2.d2) | Yes | No | No | | | |
| Dafny | [hello-dafny.dfy](hello-dafny.dfy) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Dafny) | |
| Dan | [hello-dan.dan](esolang/d/hello-dan.dan) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dan) · copied |
| Dango | [hello-dango.dango](esolang/d/hello-dango.dango) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Dango) · copied |
| Dao | [hello-dao.dao](more/d/hello-dao.dao) | No | Yes | No | | | |
| Dark | [hello-dark.dark](esolang/d/hello-dark.dark) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dark) · copied |
| Dart | [hello-dart.dart](hello-dart.dart) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Dart_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Dart_%28programming_language%29) | |
| Dartmouth BASIC | [hello-dartmouth-basic.bas](hello-dartmouth-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Dartmouth_BASIC) | [en](https://en.wikipedia.org/wiki/Dartmouth_BASIC) | |
| DataFlex | [hello-dataflex.src](more/d/hello-dataflex.src) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/DataFlex) | |
| Datalog | [hello-datalog.rkt](hello-datalog.rkt) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Datalog) | [en](https://en.wikipedia.org/wiki/Datalog) | |
| DataWeave | [hello-dataweave.dwl](more/d/hello-dataweave.dwl) | No | Yes | No | | | |
| DateTri | [hello-datetri.datetri](esolang/d/hello-datetri.datetri) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DateTri) · adapted |
| Datums | [hello-datums.datums](esolang/d/hello-datums.datums) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Datums) · copied |
| dBase, Clipper, FoxPro | [hello-dbase.prg](hello-dbase.prg) | No | Yes | No | [it](https://it.wikipedia.org/wiki/DBase) | [en](https://en.wikipedia.org/wiki/DBase) | |
| Dbondb | [hello-dbondb.dbondb](esolang/d/hello-dbondb.dbondb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dbondb) · adapted |
| dc | [hello-dc.dc](hello-dc.dc) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Dc_%28computer_program%29) | [Esolang](https://esolangs.org/wiki/Dc) |
| DCL | [hello-dcl.com](hello-dcl.com) | No | Yes | No | [it](https://it.wikipedia.org/wiki/DIGITAL_Command_Language) | [en](https://en.wikipedia.org/wiki/DIGITAL_Command_Language) | |
| dd/dd | [hello-dd-dd.dddd](esolang/d/hello-dd-dd.dddd) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Dd/dd) · adapted |
| DDR | [hello-ddr.ddr](esolang/d/hello-ddr.ddr) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/DDR) · adapted |
| Deadfish-33 | [hello-deadfish-33.deadfish33](esolang/d/hello-deadfish-33.deadfish33) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Deadfish-33) · copied |
| Deadfish++ | [hello-deadfishplusplus.dfp](esolang/d/hello-deadfishplusplus.dfp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Deadfish%2B%2B) · copied |
| Deadfish&#126; | [hello-deadfish-tilde.deadfish](hello-deadfish-tilde.deadfish) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Deadfish~) · copied |
| DeadSimple | [hello-deadsimple.deadsimple](esolang/d/hello-deadsimple.deadsimple) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/DeadSimple) · copied |
| DeBruijn | [hello-debruijn.txt](esolang/d/hello-debruijn.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DeBruijn) · adapted |
| Decimal | [hello-decimal.decimal](esolang/d/hello-decimal.decimal) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Decimal) · adapted |
| Deep🕳️ | [hello-deep-hole.deephole](esolang/d/hello-deep-hole.deephole) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Deep%F0%9F%95%B3%EF%B8%8F) · copied |
| DefLang | [hello-deflang.deflang](esolang/d/hello-deflang.deflang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DefLang) · adapted |
| Déjà Vu | [hello-deja-vu.deja](more/d/hello-deja-vu.deja) | No | Yes | No | | | |
| Deletion log | [hello-deletion-log.deletionlog](esolang/d/hello-deletion-log.deletionlog) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Deletion_log) · copied |
| Delphi | [hello-delphi.dpr](hello-delphi.dpr) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Embarcadero_Delphi) | [en](https://en.wikipedia.org/wiki/Delphi_%28software%29) | |
| DeltaLang | [hello-deltalang.deltalang](esolang/d/hello-deltalang.deltalang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DeltaLang) · copied |
| derplang | [hello-derplang.derplang](esolang/d/hello-derplang.derplang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Derplang) · adapted |
| Deskin | [hello-deskin.deskin](esolang/d/hello-deskin.deskin) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Deskin) · copied |
| DFA-er | [hello-dfa-er.dfaer](esolang/d/hello-dfa-er.dfaer) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/DFA-er) · copied |
| DFS | [hello-dfs.dfs](esolang/d/hello-dfs.dfs) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/DFS) · copied |
| Dhall | [hello-dhall.dhall](hello-dhall.dhall) | Yes | No | No | | | |
| Dialog (interactive fiction) | [hello-dialog-if.dg](more/d/hello-dialog-if.dg) | No | Yes | No | | | |
| DIBOL | [hello-dibol.dbl](hello-dibol.dbl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/DIBOL) | |
| Dig | [hello-dig.dig](esolang/d/hello-dig.dig) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Dig) · adapted |
| DigFill | [hello-digfill.digfill](esolang/d/hello-digfill.digfill) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DigFill) · adapted |
| Dimensions | [hello-dimensions.dimensions](esolang/d/hello-dimensions.dimensions) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dimensions) · adapted |
| DINAC | [hello-dinac.dinac](esolang/d/hello-dinac.dinac) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/DINAC) · adapted |
| Dionysus | [hello-dionysus.dionysus](esolang/d/hello-dionysus.dionysus) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dionysus) · adapted |
| Dis | [hello-dis.dis](esolang/d/hello-dis.dis) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Dis) · copied |
| Ditch | [hello-ditch.ditch](esolang/d/hello-ditch.ditch) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ditch) · adapted |
| Divmeq | [hello-divmeq.divmeq](esolang/d/hello-divmeq.divmeq) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Divmeq) · adapted |
| Divzeros | [hello-divzeros.divzeros](esolang/d/hello-divzeros.divzeros) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Divzeros) · adapted |
| Django template | [hello-django.djhtml](hello-django.djhtml) | Yes | | No | [it](https://it.wikipedia.org/wiki/Django_%28informatica%29) | [en](https://en.wikipedia.org/wiki/Django_%28web_framework%29) | |
| DL | [hello-dl.dl](esolang/d/hello-dl.dl) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/DL) · adapted |
| DM (BYOND) | [hello-dm.dm](more/d/hello-dm.dm) | No | Yes | No | | | |
| DNA# | [hello-dna-sharp.dna](hello-dna-sharp.dna) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DNA-Sharp) · adapted |
| Do while true | [hello-do-while-true.dowhiletrue](esolang/d/hello-do-while-true.dowhiletrue) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Do_while_true) · adapted |
| DocBook | [hello-docbook.dbk](hello-docbook.dbk) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/DocBook) | |
| Dockerfile | [hello-dockerfile.dockerfile](hello-dockerfile.dockerfile) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Docker_%28software%29#Components) | |
| DODO | [hello-dodo.dodo](esolang/d/hello-dodo.dodo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DODO) · adapted |
| Dog | [hello-dog-day.dog](esolang/d/hello-dog-day.dog) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Dog) · adapted |
| DOG | [hello-dog.dog](esolang/d/hello-dog.dog) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DOG) · adapted |
| Dogescript | [hello-dogescript.djs](hello-dogescript.djs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dogescript) |
| DokuWiki syntax | [hello-dokuwiki.dokuwiki](more/d/hello-dokuwiki.dokuwiki) | Yes | No | No | [it](https://it.wikipedia.org/wiki/DokuWiki) | [en](https://en.wikipedia.org/wiki/DokuWiki) | |
| dolfins grace | [hello-dolfins-grace.dolfinsgrace](esolang/d/hello-dolfins-grace.dolfinsgrace) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dolfins_grace) · adapted |
| Don Giovanni | [hello-don-giovanni.dongiovanni](esolang/d/hello-don-giovanni.dongiovanni) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Don_Giovanni) · adapted |
| dongbei | [hello-dongbei.dongbei](esolang/d/hello-dongbei.dongbei) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dongbei) · adapted |
| Doorspace | [hello-doorspace.doorspace](esolang/d/hello-doorspace.doorspace) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Doorspace) · copied |
| Dotlang | [hello-dotlang.dotlang](esolang/d/hello-dotlang.dotlang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Dotlang) · copied |
| DotNetOISC | [hello-dotnetoisc.dotnetoisc](esolang/d/hello-dotnetoisc.dotnetoisc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DotNetOISC) · copied |
| Dotter | [hello-dotter.dotter](esolang/d/hello-dotter.dotter) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Dotter) · adapted |
| Double | [hello-double.txt](esolang/d/hello-double.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Double) · copied |
| Draco | [hello-draco.drc](hello-draco.drc) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Draco_%28programming_language%29) | |
| Dragon | [hello-dragon.dgn](more/d/hello-dragon.dgn) | No | Yes | No | | | |
| Dragonstone | [hello-dragonstone.ds](more/d/hello-dragonstone.ds) | No | Yes | No | | | |
| Drift | [hello-drift.df](esolang/d/hello-drift.df) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Drift) · adapted |
| DriftLang | [hello-driftlang.txt](esolang/d/hello-driftlang.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DriftLang) · adapted |
| DROL | [hello-drol.drol](esolang/d/hello-drol.drol) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/DROL) · adapted |
| DStack | [hello-dstack.dstack](esolang/d/hello-dstack.dstack) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/DStack) · copied |
| dt | [hello-dt.dt](more/d/hello-dt.dt) | No | Yes | No | | | |
| dual tape | [hello-dual-tape.dualtape](esolang/d/hello-dual-tape.dualtape) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dual_tape) · adapted |
| dual tape ez | [hello-dual-tape-ez.dualtapeez](esolang/d/hello-dual-tape-ez.dualtapeez) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Dual_tape_ez) · adapted |
| Duck Duck Goose | [hello-duck-duck-goose.duckduckgoose](esolang/d/hello-duck-duck-goose.duckduckgoose) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Duck_Duck_Goose) · adapted |
| DuckDB SQL | [hello-duckdb.sql](more/d/hello-duckdb.sql) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/DuckDB) | |
| duckscript | [hello-duckscript.ds](more/d/hello-duckscript.ds) | Yes | Yes | No | | | |
| DukkTap | [hello-dukktap.dukktap](esolang/d/hello-dukktap.dukktap) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/DukkTap) · copied |
| Dunka! | [hello-dunka.dunka](esolang/d/hello-dunka.dunka) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Dunka%21) · adapted |
| Duzitdo? | [hello-duzitdo.duzitdo](esolang/d/hello-duzitdo.duzitdo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Duzitdo%3F) · adapted |
| DWScript | [hello-dwscript.dws](hello-dwscript.dws) | No | Yes | No | | | |
| Dyalect | [hello-dyalect.dy](more/d/hello-dyalect.dy) | No | Yes | No | | | |
| Dylan | [hello-dylan.dylan](hello-dylan.dylan) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Dylan_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Dylan_%28programming_language%29) | |
| Dylan.NET | [hello-dylan-net.dyl](more/d/hello-dylan-net.dyl) | No | Yes | No | | | |
| <a name="letter-e"></a>E | [hello-e.e](hello-e.e) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/E_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/E) |
| Easy | [hello-easy.easy](esolang/e/hello-easy.easy) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Easy) · copied |
| EasyLang | [hello-easylang.el](more/e/hello-easylang.el) | No | Yes | No | | | |
| Easytrieve | [hello-easytrieve.ezt](more/e/hello-easytrieve.ezt) | No | Yes | No | | | |
| Ebur | [hello-ebur.ebur](esolang/e/hello-ebur.ebur) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Ebur) · adapted |
| Ebur+ | [hello-eburplus.eburp](esolang/e/hello-eburplus.eburp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ebur%2B) · adapted |
| eC (Ecere) | [hello-ec.ec](more/e/hello-ec.ec) | No | Yes | No | | | |
| Echo | [hello-echo.echo](esolang/e/hello-echo.echo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Echo) · copied |
| EchoLisp | [hello-echolisp.glisp](more/e/hello-echolisp.glisp) | No | Yes | No | | | |
| ECL (HPCC Systems) | [hello-ecl.ecl](more/e/hello-ecl.ecl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ECL_%28data-centric_programming_language%29) | |
| Ecstasy | [hello-ecstasy.x](hello-ecstasy.x) | No | Yes | No | | | |
| ed | [hello-ed.ed](hello-ed.ed) | Yes | | No | [it](https://it.wikipedia.org/wiki/Ed_%28Unix%29) | [en](https://en.wikipedia.org/wiki/Ed_%28text_editor%29) | |
| EEx | [hello-eex.eex](hello-eex.eex) | Yes | Yes | No | | | |
| Egel | [hello-egel.eg](more/e/hello-egel.eg) | No | Yes | No | | | |
| Egison | [hello-egison.egi](hello-egison.egi) | No | Yes | No | | | |
| EGL | [hello-egl.egl](hello-egl.egl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/EGL_%28programming_language%29) | |
| EGSHEL | [hello-egshel.egshel](esolang/e/hello-egshel.egshel) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/EGSHEL) · adapted |
| EHTML | [hello-ehtml.ehtml](esolang/e/hello-ehtml.ehtml) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EHTML) · adapted |
| Eiffel | [hello-eiffel.e](hello-eiffel.e) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Eiffel_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Eiffel_%28programming_language%29) | |
| EIsor | [hello-eisor.eisor](esolang/e/hello-eisor.eisor) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/EIsor) · adapted |
| EJS | [hello-ejs.ejs](hello-ejs.ejs) | Yes | Yes | No | | | |
| Ela | [hello-ela.ela](more/e/hello-ela.ela) | No | Yes | No | | | |
| ELAN | [hello-elan.elan](hello-elan.elan) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ELAN_%28programming_language%29) | |
| elastiC | [hello-elastic.ec](more/e/hello-elastic.ec) | No | Yes | No | | | |
| Element | [hello-element.element](esolang/e/hello-element.element) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Element) · adapted |
| ElemScript | [hello-elemscript.elemscript](esolang/e/hello-elemscript.elemscript) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/ElemScript) · copied |
| Elena | [hello-elena.l](hello-elena.l) | No | Yes | No | | | |
| Elisa | [hello-elisa.elisa](more/e/hello-elisa.elisa) | No | Yes | No | | | |
| Elixir | [hello-elixir.exs](hello-elixir.exs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Elixir_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Elixir_%28programming_language%29) | |
| Elm | [hello-elm.elm](hello-elm.elm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Elm_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Elm_%28programming_language%29) | |
| Elvish | [hello-elvish.elv](hello-elvish.elv) | Yes | Yes | No | | | |
| Emacs Lisp | [hello-emacs-lisp.el](hello-emacs-lisp.el) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Emacs_Lisp) | |
| Emacs Muse | [hello-muse.muse](more/m/hello-muse.muse) | Yes | No | No | | | |
| EMal | [hello-emal.emal](more/e/hello-emal.emal) | No | Yes | No | | | |
| Emmental | [hello-emmental.emmental](hello-emmental.emmental) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Emmental) · adapted |
| Emo | [hello-emo.emo](esolang/e/hello-emo.emo) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Emo) · adapted |
| Emojicode | [hello-emojicode.emojic](hello-emojicode.emojic) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_symbols_instead_of_keywords) | [Esolang](https://esolangs.org/wiki/Emojicode) · adapted |
| EmojiLang (Mihai Popa) | [hello-emojilang.emojilang](esolang/e/hello-emojilang.emojilang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EmojiLang_%28Mihai_Popa%29) · copied |
| EmojiLang in Chinese | [hello-emojilang-in-chinese.eic](esolang/e/hello-emojilang-in-chinese.eic) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EmojiLang_in_Chinese) · adapted |
| EmojiWee | [hello-emojiwee.emojiwee](esolang/e/hello-emojiwee.emojiwee) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/EmojiWee) · adapted |
| Emoticon | [hello-emoticon.emoticon](esolang/e/hello-emoticon.emoticon) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Emoticon) · adapted |
| EmPy | [hello-empy.em](more/e/hello-empy.em) | Yes | Yes | No | | | |
| Ende | [hello-ende.ende](esolang/e/hello-ende.ende) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ende) · copied |
| enGLish | [hello-english-gl.englishgl](esolang/e/hello-english-gl.englishgl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EnGLish) · adapted |
| English | [hello-english.english](esolang/e/hello-english.english) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/English) · copied |
| Enrtopy | [hello-enrtopy.enrtopy](esolang/e/hello-enrtopy.enrtopy) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Enrtopy) · adapted |
| Enrtopy++ | [hello-enrtopyplusplus.enrtopypp](esolang/e/hello-enrtopyplusplus.enrtopypp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Enrtopy%2B%2B) · adapted |
| EntropyAssembler | [hello-entropyassembler.entropyassembler](esolang/e/hello-entropyassembler.entropyassembler) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/EntropyAssembler) · adapted |
| Eof | [hello-eof.eof](esolang/e/hello-eof.eof) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Eof) · adapted |
| EPL Main | [hello-epl-main.eplmain](esolang/e/hello-epl-main.eplmain) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/EPL_Main) · adapted |
| eqn | [hello-eqn.eqn](more/e/hello-eqn.eqn) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Eqn_%28software%29) | |
| ERB | [hello-erb.erb](hello-erb.erb) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/ERuby) | |
| Erg | [hello-erg.er](more/e/hello-erg.er) | No | Yes | No | | | |
| Erlang | [hello-erlang.erl](hello-erlang.erl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Erlang_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Erlang_%28programming_language%29) | |
| Ero | [hello-ero.ero](esolang/e/hello-ero.ero) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ero) · adapted |
| ERRE | [hello-erre.r](hello-erre.r) | No | Yes | No | | | |
| Error messages appear when you have an &#34;Error messages appear when you have an &#34;Error messages appear when you have an&#34; error.&#34; error. | [hello-error-messages-appear.ema](esolang/e/hello-error-messages-appear.ema) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Error_messages_appear_when_you_have_an_%22Error_messages_appear_when_you_have_an_%22Error_messages_appear_when_you_have_an%22_error.%22_error.) · copied |
| es (shell) | [hello-es-shell.es](hello-es-shell.es) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Rc_%28shell%29) | [en](https://en.wikipedia.org/wiki/Rc_%28Unix_shell%29) | |
| EsoFmt | [hello-esofmt.esofmt](esolang/e/hello-esofmt.esofmt) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/EsoFmt) · adapted |
| Esolang spec | [hello-esolang-spec.esolangspec](esolang/e/hello-esolang-spec.esolangspec) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Esolang_spec) · copied |
| Esomath | [hello-esomath.esomath](esolang/e/hello-esomath.esomath) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Esomath) · adapted |
| EsoPy Framework | [hello-esopy-framework.esopyframework](esolang/e/hello-esopy-framework.esopyframework) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EsoPy_Framework) · adapted |
| Estrita | [hello-estrita.est](esolang/e/hello-estrita.est) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/User:Aadenboy/Estrita) |
| ETA | [hello-eta.eta](esolang/e/hello-eta.eta) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ETA) · adapted |
| eTalk | [hello-etalk.etalk](esolang/e/hello-etalk.etalk) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ETalk) · adapted |
| Ételp moc gniruttéy gnitir wérgnirts | [hello-etelp-moc-gniruttey-gnitir-wergnirts.emggw](esolang/e/hello-etelp-moc-gniruttey-gnitir-wergnirts.emggw) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%C3%89telp_moc_gnirutt%C3%A9y_gnitir_w%C3%A9rgnirts) · adapted |
| EternalGolf | [hello-eternalgolf.eternalgolf](esolang/e/hello-eternalgolf.eternalgolf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EternalGolf) · copied |
| Eul | [hello-eul.eul](esolang/e/hello-eul.eul) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Eul) · adapted |
| EuLisp | [hello-eulisp.em](more/e/hello-eulisp.em) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/EuLisp) | |
| Euphoria | [hello-euphoria.ex](hello-euphoria.ex) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Euphoria_%28programming_language%29) | |
| Eval | [hello-eval.eval](esolang/e/hello-eval.eval) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Eval) · adapted |
| Everyonelang | [hello-everyonelang.evry](esolang/e/hello-everyonelang.evry) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Everyonelang) · copied |
| evil | [hello-evil.evil](hello-evil.evil) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Evil) · adapted |
| Evinocu | [hello-evinocu.evinocu](esolang/e/hello-evinocu.evinocu) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Evinocu) · adapted |
| eWagon | [hello-ewagon.ewagon](esolang/e/hello-ewagon.ewagon) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/EWagon) · copied |
| ewpl | [hello-ewpl.ewpl](esolang/e/hello-ewpl.ewpl) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Ewpl) · adapted |
| ExampleFuck | [hello-examplefuck.examplefuck](esolang/e/hello-examplefuck.examplefuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ExampleFuck) · adapted |
| Excellerated Short-Term Memory Loss | [hello-excellerated-short-term-memory-loss.estml](esolang/e/hello-excellerated-short-term-memory-loss.estml) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Excellerated_Short-Term_Memory_Loss) · adapted |
| EXCON | [hello-excon.excon](esolang/e/hello-excon.excon) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/EXCON) · adapted |
| EXDotSF | [hello-exdotsf.exdotsf](esolang/e/hello-exdotsf.exdotsf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/EXDotSF) · adapted |
| EXEC 2 | [hello-exec-2.exec](hello-exec-2.exec) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/EXEC_2) | |
| execline | [hello-execline.execline](more/e/hello-execline.execline) | Yes | | No | | | |
| Execode | [hello-execode.ec](esolang/e/hello-execode.ec) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Execode) · adapted |
| Exp | [hello-exp.exp](esolang/e/hello-exp.exp) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Exp) · adapted |
| Expansion | [hello-expansion.expansion](esolang/e/hello-expansion.expansion) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Expansion) · adapted |
| Expect | [hello-expect.exp](hello-expect.exp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Expect) | [en](https://en.wikipedia.org/wiki/Expect) | |
| Expressions | [hello-expressions.expressions](esolang/e/hello-expressions.expressions) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Expressions) · copied |
| ExtendedPig | [hello-extendedpig.epig](esolang/e/hello-extendedpig.epig) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ExtendedPig) · adapted |
| <a name="letter-f"></a>F-PULSE | [hello-f-pulse.fpulse](esolang/f/hello-f-pulse.fpulse) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/F-PULSE) · adapted |
| F! | [hello-f-bang.fbang](esolang/f/hello-f-bang.fbang) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/F%21) · copied |
| F! U! C! K! What do we appreciate! | [hello-f-u-c-k-what-do-we-appreciate.fuckwdwa](esolang/f/hello-f-u-c-k-what-do-we-appreciate.fuckwdwa) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/F%21_U%21_C%21_K%21_What_do_we_appreciate%21) · adapted |
| F&#42; | [hello-fstar.fst](hello-fstar.fst) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/F%2A_%28programming_language%29) | |
| F# | [hello-fsharp.fs](hello-fsharp.fs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/F_Sharp) | [en](https://en.wikipedia.org/wiki/F_Sharp_%28programming_language%29) | |
| F# Script | [hello-fsharp-script.fsx](hello-fsharp-script.fsx) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/F_Sharp) | [en](https://en.wikipedia.org/wiki/F_Sharp_%28programming_language%29) | |
| Face | [hello-face.face](esolang/f/hello-face.face) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Face) · adapted |
| Fackward | [hello-fackward.fackward](esolang/f/hello-fackward.fackward) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Fackward) · copied |
| Fact | [hello-fact.fact](esolang/f/hello-fact.fact) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fact) · copied |
| Factor | [hello-factor.factor](hello-factor.factor) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Factor_%28programming_language%29) | |
| Factor (esolang) | [hello-factor-esolang.fact](esolang/f/hello-factor-esolang.fact) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Factor) · adapted |
| Factory | [hello-factory.claw](esolang/f/hello-factory.claw) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Factory) · copied |
| Fairytale | [hello-fairytale.fairytale](esolang/f/hello-fairytale.fairytale) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fairytale) · adapted |
| FakeASM | [hello-fakeasm.asm](esolang/f/hello-fakeasm.asm) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/FakeASM) · copied |
| FakeC | [hello-fakec.fakec](esolang/f/hello-fakec.fakec) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FakeC) · adapted |
| Falcon | [hello-falcon.fal](hello-falcon.fal) | No | Yes | No | | | |
| FALSE | [hello-false.f](hello-false.f) | No | Yes | Yes | [it](https://it.wikipedia.org/wiki/FALSE) | [en](https://en.wikipedia.org/wiki/Esoteric_programming_language#History) | [Esolang](https://esolangs.org/wiki/FALSE) · adapted |
| Fantom | [hello-fantom.fan](hello-fantom.fan) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Fantom_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Fantom_%28programming_language%29) | |
| Far | [hello-far.far](esolang/f/hello-far.far) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Far) · adapted |
| FAR | [hello-far-float-array.far](esolang/f/hello-far-float-array.far) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FAR) · copied |
| Fastlane | [hello-fastlane.fastlane](esolang/f/hello-fastlane.fastlane) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fastlane) · adapted |
| FatFinger | [hello-fatfinger.js](esolang/f/hello-fatfinger.js) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FatFinger) · adapted |
| Fe | [hello-fe.fe](more/f/hello-fe.fe) | No | Yes | No | | | |
| Fear | [hello-fear.fear](esolang/f/hello-fear.fear) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Fear) · adapted |
| Fennel | [hello-fennel.fnl](hello-fennel.fnl) | Yes | Yes | No | | | |
| ferite | [hello-ferite.fe](more/f/hello-ferite.fe) | No | Yes | No | | | |
| Fermat | [hello-fermat.fer](more/f/hello-fermat.fer) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Fermat_%28computer_algebra_system%29) | |
| ferNANDo | [hello-fernando.fernando](esolang/f/hello-fernando.fernando) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/FerNANDo) · copied |
| Ferntape | [hello-ferntape.ferntape](esolang/f/hello-ferntape.ferntape) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ferntape) · adapted |
| Fexl | [hello-fexl.fxl](hello-fexl.fxl) | No | Yes | No | | | |
| FFM/FFB | [hello-ffm-ffb.ffm](esolang/f/hello-ffm-ffb.ffm) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/FFM/FFB) · adapted |
| Fhidwfe | [hello-fhidwfe.fwf](more/f/hello-fhidwfe.fwf) | No | Yes | No | | | |
| FictionBook | [hello-fictionbook.fb2](more/f/hello-fictionbook.fb2) | Yes | No | No | [it](https://it.wikipedia.org/wiki/FictionBook) | [en](https://en.wikipedia.org/wiki/FictionBook) | |
| Fid | [hello-fid.fid](more/f/hello-fid.fid) | No | Yes | No | | | |
| FILO | [hello-filo.filo](esolang/f/hello-filo.filo) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FILO) · adapted |
| FiM++ | [hello-fimplusplus.fimpp](esolang/f/hello-fimplusplus.fimpp) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/FiM%2B%2B) · adapted |
| Finite Groups | [hello-finite-groups.finitegroups](esolang/f/hello-finite-groups.finitegroups) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Finite_Groups) · adapted |
| Finite-state mach... wait, WHAT!? | [hello-finite-state-mach-wait-what.txt](esolang/f/hello-finite-state-mach-wait-what.txt) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Finite-state_mach..._wait,_WHAT%21%3F) · adapted |
| Finity | [hello-finity.finity](esolang/f/hello-finity.finity) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Finity) · adapted |
| Firebird PSQL | [hello-firebird.sql](more/f/hello-firebird.sql) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Firebird_SQL) | [en](https://en.wikipedia.org/wiki/Firebird_%28database_server%29) | |
| First | [hello-first.first](esolang/f/hello-first.first) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/First) · copied |
| Fish | [hello-fish.fish](hello-fish.fish) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Fish_%28Unix_shell%29) | |
| Fish Code | [hello-fish-code.fishcode](esolang/f/hello-fish-code.fishcode) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fish_Code) · adapted |
| Fishing | [hello-fishing.fishing](esolang/f/hello-fishing.fishing) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fishing) · adapted |
| Fission | [hello-fission.fission](esolang/f/hello-fission.fission) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Fission) · copied |
| Fit | [hello-fit.fit](esolang/f/hello-fit.fit) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fit) · copied |
| FizzLang | [hello-fizzlang.fizzlang](esolang/f/hello-fizzlang.fizzlang) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/FizzLang) · copied |
| FJ | [hello-fj.fj](esolang/f/hello-fj.fj) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FJ) · adapted |
| flag | [hello-flag.flag](esolang/f/hello-flag.flag) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Flag) · adapted |
| Flex (lexer) | [hello-flex.l](hello-flex.l) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Flex_%28software%29) | [en](https://en.wikipedia.org/wiki/Flex_%28lexical_analyzer_generator%29) | |
| FlinnScrip | [hello-flinnscrip.flinnscrip](esolang/f/hello-flinnscrip.flinnscrip) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FlinnScrip) · adapted |
| FlinnStack | [hello-flinnstack.flinnstack](esolang/f/hello-flinnstack.flinnstack) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FlinnStack) · adapted |
| FlipJump | [hello-flipjump.fj](esolang/f/hello-flipjump.fj) | No | No | Yes | | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#FlipJump) | [Esolang](https://esolangs.org/wiki/FlipJump) · adapted |
| Flix | [hello-flix.flix](hello-flix.flix) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Flix_%28programming_language%29) | |
| Flkl | [hello-flkl.flkl](esolang/f/hello-flkl.flkl) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Flkl) · adapted |
| FLOLCODE | [hello-flolcode.flolcode](esolang/f/hello-flolcode.flolcode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FLOLCODE) · copied |
| Floor | [hello-floor.floor](esolang/f/hello-floor.floor) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Floor) · adapted |
| Flow | [hello-flow.js.flow](hello-flow.js.flow) | No | Yes | No | | | |
| Flow Uncontrolled | [hello-flow-uncontrolled.flowuncontrolled](esolang/f/hello-flow-uncontrolled.flowuncontrolled) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Flow_Uncontrolled) · adapted |
| Flowchart | [hello-flowchart.flowchart](esolang/f/hello-flowchart.flowchart) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Flowchart) · copied |
| Fluffle Puff | [hello-fluffle-puff.flufflepuff](esolang/f/hello-fluffle-puff.flufflepuff) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fluffle_Puff) · adapted |
| Fn | [hello-fn.fn](esolang/f/hello-fn.fn) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fn) · copied |
| Fob | [hello-fob.fob](esolang/f/hello-fob.fob) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Fob) · adapted |
| FOCAL | [hello-focal.fc](hello-focal.fc) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/FOCAL_%28programming_language%29) | |
| FOCUS | [hello-focus.fex](hello-focus.fex) | No | Yes | No | | | |
| Folat | [hello-folat.f](esolang/f/hello-folat.f) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Folat) · adapted |
| FolderCode | [hello-foldercode.foldercode](esolang/f/hello-foldercode.foldercode) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/FolderCode) · adapted |
| Foldy | [hello-foldy.foldy](esolang/f/hello-foldy.foldy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Foldy) · adapted |
| Foma (xfst) | [hello-foma.foma](more/f/hello-foma.foma) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Foma_%28software%29) | |
| Foo | [hello-foo.foo](esolang/f/hello-foo.foo) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Foo) · adapted |
| For The Worthy | [hello-for-the-worthy.fortheworthy](esolang/f/hello-for-the-worthy.fortheworthy) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/For_The_Worthy) · adapted |
| Forbin | [hello-forbin.forbin](esolang/f/hello-forbin.forbin) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Forbin) · adapted |
| Foreach | [hello-foreach.forx](esolang/f/hello-foreach.forx) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Foreach) · adapted |
| Forget | [hello-forget.forget](esolang/f/hello-forget.forget) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Forget) · adapted |
| FORM | [hello-form.frm](hello-form.frm) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/FORM_%28symbolic_manipulation_system%29) | |
| Formin | [hello-formin.fmn](esolang/f/hello-formin.fmn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Formin) · adapted |
| Forobj | [hello-forobj.forobj](esolang/f/hello-forobj.forobj) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Forobj) · adapted |
| Forth | [hello-forth.fth](hello-forth.fth) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Forth_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Forth_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Forth) |
| Fortob | [hello-fortob.fortob](esolang/f/hello-fortob.fortob) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Fortob) · adapted |
| Fortran 77 | [hello-fortran77.f](hello-fortran77.f) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Fortran) | [en](https://en.wikipedia.org/wiki/Fortran) | |
| Fortran 90 | [hello-fortran90.f90](hello-fortran90.f90) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Fortran) | [en](https://en.wikipedia.org/wiki/Fortran) | |
| FORTRAN IV | [hello-fortran-iv.for](hello-fortran-iv.for) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Fortran) | [en](https://en.wikipedia.org/wiki/Fortran) | |
| Fortress | [hello-fortress.fss](hello-fortress.fss) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Fortress_%28programming_language%29) | |
| ForWhile | [hello-forwhile.forwhile](esolang/f/hello-forwhile.forwhile) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/ForWhile) · adapted |
| Forþ | [hello-forth-thorn.forththorn](esolang/f/hello-forth-thorn.forththorn) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/For%C3%BE) · copied |
| FOSCode | [hello-foscode.foscode](esolang/f/hello-foscode.foscode) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/FOSCode) · adapted |
| FRAK | [hello-frak.frak](esolang/f/hello-frak.frak) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/FRAK) · adapted |
| Franz Lisp | [hello-franz-lisp.l](hello-franz-lisp.l) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Franz_Lisp) | |
| Free Esolang | [hello-free-esolang.free.fe.freso.big.crazy](esolang/f/hello-free-esolang.free.fe.freso.big.crazy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Free_Esolang) · copied |
| FreeFEM | [hello-freefem.edp](hello-freefem.edp) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/FreeFem%2B%2B) | |
| FreeMarker | [hello-freemarker.ftl](hello-freemarker.ftl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/FreeMarker) | [en](https://en.wikipedia.org/wiki/FreeMarker) | |
| FreeMat | [hello-freemat.m](more/f/hello-freemat.m) | No | Yes | No | [it](https://it.wikipedia.org/wiki/FreeMat) | [en](https://en.wikipedia.org/wiki/FreeMat) | |
| Freestajlo | [hello-freestajlo.freestajlo](esolang/f/hello-freestajlo.freestajlo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Freestajlo) · adapted |
| Frege | [hello-frege.fr](hello-frege.fr) | No | Yes | No | | | |
| FriCAS | [hello-fricas.input](hello-fricas.input) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/FriCAS) | |
| Frink | [hello-frink.frink](hello-frink.frink) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Frink_%28programming_language%29) | |
| Frog | [hello-frog.frgp](esolang/f/hello-frog.frgp) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Frog) · adapted |
| FROM HERE TO THERE | [hello-from-here-to-there.fromheretothere](esolang/f/hello-from-here-to-there.fromheretothere) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/FROM_HERE_TO_THERE) · adapted |
| Fromage | [hello-fromage.fromage](esolang/f/hello-fromage.fromage) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fromage) · adapted |
| FTCBASIC | [hello-ftcbasic.bas](more/f/hello-ftcbasic.bas) | No | Yes | No | | | |
| FThue | [hello-fthue.fthue](esolang/f/hello-fthue.fthue) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/FThue) · copied |
| FU | [hello-fu.fu](esolang/f/hello-fu.fu) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/FU) · adapted |
| Fuck4 | [hello-fuck4.fuck4](esolang/f/hello-fuck4.fuck4) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Fuck4) · copied |
| Fuckfuck | [hello-fuckfuck.ff](hello-fuckfuck.ff) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fuckfuck) · adapted |
| Fueue | [hello-fueue.fueue](esolang/f/hello-fueue.fueue) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Fueue) · copied |
| Full 0 | [hello-full-0.full0](esolang/f/hello-full-0.full0) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Full_0) · copied |
| Fumble | [hello-fumble.fumble](esolang/f/hello-fumble.fumble) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Fumble) · adapted |
| Func | [hello-func.func](esolang/f/hello-func.func) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Func) · adapted |
| Func++ | [hello-funcplusplus.funcpp](esolang/f/hello-funcplusplus.funcpp) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Func%2B%2B) · adapted |
| FuncSug | [hello-funcsug.fs](more/f/hello-funcsug.fs) | No | Yes | No | | | |
| function x(y) | [hello-function-x-y.functionxy](esolang/f/hello-function-x-y.functionxy) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Function_x%28y%29) · adapted |
| Functionable | [hello-functionable.functionable](esolang/f/hello-functionable.functionable) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Functionable) · copied |
| Functional() | [hello-functional.txt](esolang/f/hello-functional.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Functional%28%29) · adapted |
| Functionality | [hello-functionality.functionality](esolang/f/hello-functionality.functionality) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Functionality) · adapted |
| FunctionsFTW | [hello-functionsftw.fftw](esolang/f/hello-functionsftw.fftw) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/FunctionsFTW) · copied |
| Funge-98 | [hello-funge-98.b98](hello-funge-98.b98) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Befunge) | [Esolang](https://esolangs.org/wiki/Funge-98) · copied |
| Fungeball | [hello-fungeball.bft](esolang/f/hello-fungeball.bft) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Fungeball) · adapted |
| Funky | [hello-funky.funky](esolang/f/hello-funky.funky) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Funky) · adapted |
| FunL | [hello-funl.lf](more/f/hello-funl.lf) | No | Yes | No | | | |
| Furor | [hello-furor.upu](more/f/hello-furor.upu) | No | Yes | No | | | |
| FutureBasic | [hello-futurebasic.bas](hello-futurebasic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/FutureBASIC) | |
| FUZE BASIC | [hello-fuze-basic.fuze](more/f/hello-fuze-basic.fuze) | No | Yes | No | | | |
| Fypp | [hello-fypp.fypp](more/f/hello-fypp.fypp) | Yes | Yes | No | | | |
| <a name="letter-g"></a>G-code (LinuxCNC) | [hello-g-code.ngc](more/g/hello-g-code.ngc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Codice_G) | [en](https://en.wikipedia.org/wiki/G-code) | |
| G'MIC | [hello-gmic.gmic](more/g/hello-gmic.gmic) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/G'MIC) | |
| G&#42; | [hello-g-star.gstar](esolang/g/hello-g-star.gstar) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/G%2A) · copied |
| Gabuzomeu | [hello-gabuzomeu.gabuzomeu](esolang/g/hello-gabuzomeu.gabuzomeu) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gabuzomeu) · adapted |
| Galang!! | [hello-galang.galang](esolang/g/hello-galang.galang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Galang%21%21) · adapted |
| Gambas | [hello-gambas.gbs](hello-gambas.gbs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Gambas) | [en](https://en.wikipedia.org/wiki/Gambas) | |
| GameMaker Language | [hello-gml.gml](hello-gml.gml) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Game_Maker) | [en](https://en.wikipedia.org/wiki/GameMaker) | |
| GAMS | [hello-gams.gms](hello-gams.gms) | No | | No | | [en](https://en.wikipedia.org/wiki/General_algebraic_modeling_system) | |
| Gaot++ | [hello-gaotplusplus.gaotpp](esolang/g/hello-gaotplusplus.gaotpp) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Gaot%2B%2B) · adapted |
| GAP | [hello-gap.g](hello-gap.g) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/GAP_%28computer_algebra_system%29) | |
| GASOIL | [hello-gasoil.gasoil](esolang/g/hello-gasoil.gasoil) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GASOIL) · adapted |
| GAUSS | [hello-gauss.gss](more/g/hello-gauss.gss) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/GAUSS_%28software%29) | |
| GAXT | [hello-gaxt.gaxt](esolang/g/hello-gaxt.gaxt) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/GAXT) · copied |
| GB BASIC | [hello-gb-basic.gbb](more/g/hello-gb-basic.gbb) | No | Yes | No | | | |
| Gbagbo | [hello-gbagbo.gbagbo](esolang/g/hello-gbagbo.gbagbo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Gbagbo) · adapted |
| GDScript | [hello-gdscript.gd](hello-gdscript.gd) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Godot_%28game_engine%29#GDScript) | |
| Gdy Brainfuck | [hello-gdy-brainfuck.gdybrainfuck](esolang/g/hello-gdy-brainfuck.gdybrainfuck) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Gdy_Brainfuck) · adapted |
| gecho | [hello-gecho.gecho](esolang/g/hello-gecho.gecho) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Gecho) · copied |
| Gema | [hello-gema.gema](more/g/hello-gema.gema) | No | Yes | No | | | |
| Generic 2D Brainfuck | [hello-generic-2d-brainfuck.2b](esolang/g/hello-generic-2d-brainfuck.2b) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Generic_2D_Brainfuck) · adapted |
| Genewrath | [hello-genewrath.genewrath](esolang/g/hello-genewrath.genewrath) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Genewrath) · adapted |
| Genie | [hello-genie.gs](hello-genie.gs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Vala_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Vala_%28programming_language%29) | |
| Genius (GEL) | [hello-genius.gel](hello-genius.gel) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Genius_%28mathematics_software%29) | |
| Genshi | [hello-genshi.genshi](more/g/hello-genshi.genshi) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Genshi_%28templating_language%29) | |
| Genstat | [hello-genstat.gen](more/g/hello-genstat.gen) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Genstat) | |
| Gentee | [hello-gentee.g](hello-gentee.g) | No | Yes | No | | | |
| Geometry | [hello-geometry.geometry](esolang/g/hello-geometry.geometry) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Geometry) · adapted |
| Ger | [hello-ger.ger](esolang/g/hello-ger.ger) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ger) · adapted |
| Gerbil Scheme | [hello-gerbil.ss](more/g/hello-gerbil.ss) | No | Yes | No | | | |
| GFA BASIC | [hello-gfa-basic.lst](hello-gfa-basic.lst) | No | Yes | No | [it](https://it.wikipedia.org/wiki/GFA-BASIC) | [en](https://en.wikipedia.org/wiki/GFA_BASIC) | |
| ghul | [hello-ghul.ghul](more/g/hello-ghul.ghul) | No | Yes | No | | | |
| Giac | [hello-giac.giac](hello-giac.giac) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Xcas) | [en](https://en.wikipedia.org/wiki/Xcas) | |
| Gibberish | [hello-gibberish.gib](hello-gibberish.gib) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gibberish_%28programming_language%29) · copied |
| Gibberish/JavaScript | [hello-gibberish-javascript.gj](esolang/g/hello-gibberish-javascript.gj) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gibberish/JavaScript) · adapted |
| GibMeRol | [hello-gibmerol.gibmerol](esolang/g/hello-gibmerol.gibmerol) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GibMeRol) · adapted |
| Glass | [hello-glass.glass](esolang/g/hello-glass.glass) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Glass) · adapted |
| Glava | [hello-glava.glava](esolang/g/hello-glava.glava) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Glava) · adapted |
| GLBasic | [hello-glbasic.gbas](more/g/hello-glbasic.gbas) | No | Yes | No | | | |
| Gleam | [hello-gleam.gleam](hello-gleam.gleam) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Gleam_%28programming_language%29) | |
| Glee | [hello-glee.glee](more/g/hello-glee.glee) | No | Yes | No | | | |
| Global Script | [hello-global-script.gs](more/g/hello-global-script.gs) | No | Yes | No | | | |
| GlovePIE | [hello-glovepie.pie](more/g/hello-glovepie.pie) | No | Yes | No | | | |
| Gluon | [hello-gluon.glu](hello-gluon.glu) | Yes | Yes | No | | | |
| Gmsh | [hello-gmsh.geo](hello-gmsh.geo) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Gmsh) | [en](https://en.wikipedia.org/wiki/Gmsh) | |
| GN (Generate Ninja) | [hello-gn.gn](more/g/hello-gn.gn) | Yes | | No | | | |
| gnuplot | [hello-gnuplot.gnuplot](hello-gnuplot.gnuplot) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Gnuplot) | [en](https://en.wikipedia.org/wiki/Gnuplot) | |
| Go | [hello-go.go](hello-go.go) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Go_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Go_%28programming_language%29) | |
| Go back | [hello-go-back.goback](esolang/g/hello-go-back.goback) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Go_back) · adapted |
| Go template | [hello-go-template.tmpl](hello-go-template.tmpl) | Yes | | No | | | |
| Gofe | [hello-gofe.gofe](esolang/g/hello-gofe.gofe) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gofe) · adapted |
| Golden sunrise | [hello-golden-sunrise.txt](esolang/g/hello-golden-sunrise.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Golden_sunrise) · adapted |
| Goldfish | [hello-goldfish.gfi](esolang/g/hello-goldfish.gfi) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Goldfish) · adapted |
| Golfed! | [hello-golfed.golfed](esolang/g/hello-golfed.golfed) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Golfed%21) · copied |
| GolfScript | [hello-golfscript.gs](hello-golfscript.gs) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/GolfScript) |
| Golo | [hello-golo.golo](hello-golo.golo) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Golo_%28programming_language%29) | |
| Goofy Ahh Esolang | [hello-goofy-ahh-esolang.goofyahhesolang](esolang/g/hello-goofy-ahh-esolang.goofyahhesolang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Goofy_Ahh_Esolang) · adapted |
| Goog | [hello-goog.goog](esolang/g/hello-goog.goog) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Goog) · adapted |
| GORBITSA | [hello-gorbitsa.gbt](esolang/g/hello-gorbitsa.gbt) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/GORBITSA) · adapted |
| Gosu | [hello-gosu.gsp](hello-gosu.gsp) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Gosu_%28programming_language%29) | |
| Goto machine | [hello-goto-machine.gotomachine](esolang/g/hello-goto-machine.gotomachine) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Goto_machine) · copied |
| GOTO++ | [hello-gotoplusplus.gpp](esolang/g/hello-gotoplusplus.gpp) | No | | Yes | [it](https://it.wikipedia.org/wiki/Linguaggi_di_programmazione_non_basati_sull%27inglese#Linguaggi_di_programmazione_basati_su_lingue_diverse_dall%27inglese) | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_non-English_languages) | [Esolang](https://esolangs.org/wiki/GOTO%2B%2B) · adapted |
| GotoFuck | [hello-gotofuck.gotofuck](esolang/g/hello-gotofuck.gotofuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GotoFuck) · copied |
| Gotolang | [hello-gotolang.gotolang](esolang/g/hello-gotolang.gotolang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gotolang) · adapted |
| GPP | [hello-gpp.gpp](more/g/hello-gpp.gpp) | Yes | Yes | No | | | |
| GPRX 3000 | [hello-gprx-3000.gprx3000](esolang/g/hello-gprx-3000.gprx3000) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GPRX_3000) · copied |
| Gradle | [hello-gradle.gradle](hello-gradle.gradle) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Gradle) | [en](https://en.wikipedia.org/wiki/Gradle) | |
| GrADS | [hello-grads.gs](hello-grads.gs) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/GrADS) | |
| Grain | [hello-grain.gr](hello-grain.gr) | No | Yes | No | | | |
| grammar | [hello-grammar.gram](esolang/g/hello-grammar.gram) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Grammar) · copied |
| Grap | [hello-grap.grap](more/g/hello-grap.grap) | Yes | Yes | No | | | |
| Graphviz DOT | [hello-graphviz.dot](hello-graphviz.dot) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/DOT_%28graph_description_language%29) | |
| Grass | [hello-grass.grass](hello-grass.grass) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Grass) · adapted |
| Gravity | [hello-gravity.gravity](hello-gravity.gravity) | Yes | Yes | No | | | |
| Grawlix | [hello-grawlix.grawlix](esolang/g/hello-grawlix.grawlix) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Grawlix) · adapted |
| Gray Snail | [hello-gray-snail.graysnail](esolang/g/hello-gray-snail.graysnail) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Gray_Snail) · adapted |
| Gri | [hello-gri.gri](hello-gri.gri) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Gri_graphical_language) | |
| GridScript | [hello-gridscript.gridscript](esolang/g/hello-gridscript.gridscript) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GridScript) · adapted |
| Grin | [hello-grin.grin](esolang/g/hello-grin.grin) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Grin) · copied |
| Grok | [hello-grok.grok](esolang/g/hello-grok.grok) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Grok) · adapted |
| Groovy | [hello-groovy.groovy](hello-groovy.groovy) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Apache_Groovy) | [en](https://en.wikipedia.org/wiki/Apache_Groovy) | |
| GRUBBY | [hello-grubby.grubby](esolang/g/hello-grubby.grubby) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/GRUBBY) · copied |
| Grue | [hello-grue.grue](esolang/g/hello-grue.grue) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Grue) · adapted |
| Guesolang | [hello-guesolang.guesolang](esolang/g/hello-guesolang.guesolang) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Guesolang) · adapted |
| Guess | [hello-guess.guess](esolang/g/hello-guess.guess) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Guess) · copied |
| Guessing | [hello-guessing.guessing](esolang/g/hello-guessing.guessing) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Guessing) · adapted |
| GuLang | [hello-gulang.gulang](esolang/g/hello-gulang.gulang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/GuLang) · adapted |
| Gupta SAL (Team Developer) | [hello-gupta-sal.apt](more/g/hello-gupta-sal.apt) | No | Yes | No | | | |
| gvpr | [hello-gvpr.gvpr](hello-gvpr.gvpr) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Graphviz) | [en](https://en.wikipedia.org/wiki/Graphviz) | |
| GW-BASIC | [hello-gw-basic.bas](hello-gw-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/GW-BASIC) | [en](https://en.wikipedia.org/wiki/GW-BASIC) | |
| <a name="letter-h"></a>Hack | [hello-hack.hack](hello-hack.hack) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Hack_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Hack_%28programming_language%29) | |
| Haddock markup | [hello-haddock.haddock](more/h/hello-haddock.haddock) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Haddock_%28software%29) | |
| Half-Broken Car in Heavy Traffic | [hello-half-broken-car-in-heavy-traffic.hbciht](esolang/h/hello-half-broken-car-in-heavy-traffic.hbciht) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Half-Broken_Car_in_Heavy_Traffic) · copied |
| Halibut | [hello-halibut.but](more/h/hello-halibut.but) | Yes | No | No | | | |
| Halon | [hello-halon.hsl](more/h/hello-halon.hsl) | No | Yes | No | | | |
| HALT | [hello-halt.halt](esolang/h/hello-halt.halt) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/HALT) · adapted |
| HaltJS | [hello-haltjs.haltjs](esolang/h/hello-haltjs.haltjs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HaltJS) · adapted |
| Haml | [hello-haml.haml](hello-haml.haml) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Haml) | |
| HAN | [hello-han.han](esolang/h/hello-han.han) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HAN) · copied |
| Hansl (gretl) | [hello-hansl.inp](hello-hansl.inp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Gretl) | [en](https://en.wikipedia.org/wiki/Gretl) | |
| Hanzifuck | [hello-hanzifuck.hanzifuck](esolang/h/hello-hanzifuck.hanzifuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hanzifuck) · adapted |
| HAPPA | [hello-happa.hpa](esolang/h/hello-happa.hpa) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/HAPPA) · copied |
| Happy | [hello-happy.happy](esolang/h/hello-happy.happy) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Happy) · adapted |
| Happy (parser) | [hello-happy-parser.y](hello-happy-parser.y) | Yes | Yes | No | | | |
| Harbour | [hello-harbour.prg](hello-harbour.prg) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Harbour) | [en](https://en.wikipedia.org/wiki/Harbour_%28programming_language%29) | |
| Hare | [hello-hare.ha](hello-hare.ha) | No | Yes | No | | | |
| Harmonii | [hello-harmonii.harmonii](esolang/h/hello-harmonii.harmonii) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Harmonii) · adapted |
| HARSH | [hello-harsh.harsh](esolang/h/hello-harsh.harsh) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HARSH) · adapted |
| Haskell | [hello-haskell.hs](hello-haskell.hs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Haskell_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Haskell) | [Esolang](https://esolangs.org/wiki/Haskell) |
| Haxe | [hello-haxe.hx](hello-haxe.hx) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Haxe) | [en](https://en.wikipedia.org/wiki/Haxe) | |
| HeacunQ9+× | [hello-heacunq9plus-times.heacunq9px](esolang/h/hello-heacunq9plus-times.heacunq9px) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/HeacunQ9%2B%C3%97) |
| Headsecks | [hello-headsecks.headsecks](esolang/h/hello-headsecks.headsecks) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Headsecks) · adapted |
| Heck | [hello-heck.heck](esolang/h/hello-heck.heck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Heck) · adapted |
| Hell.js | [hello-hell-js.helljs](esolang/h/hello-hell-js.helljs) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hell.js) · adapted |
| HelloWorld-Cat-A+B-Quine-SelfInterpr… | [hello-helloworld-cat-a-b-quine.hwcabqsi99bob](esolang/h/hello-helloworld-cat-a-b-quine.hwcabqsi99bob) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HelloWorld-Cat-A%2BB-Quine-SelfInterpreter-99BottlesOfBeer) · copied |
| Help. | [hello-help.help](esolang/h/hello-help.help) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Help.) · adapted |
| Here's to the crazy ones | [hello-heres-to-the-crazy-ones.httco](esolang/h/hello-heres-to-the-crazy-ones.httco) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Here%27s_to_the_crazy_ones) · copied |
| HEX | [hello-hex.hex](esolang/h/hello-hex.hex) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/HEX) · adapted |
| Hexadecimal Stacking Pseudo-Assembly Language | [hello-hexadecimal-stacking-pseudo-assembly-language.hspal](esolang/h/hello-hexadecimal-stacking-pseudo-assembly-language.hspal) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hexadecimal_Stacking_Pseudo-Assembly_Language) · adapted |
| Hexagony | [hello-hexagony.hexagony](esolang/h/hello-hexagony.hexagony) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hexagony) · adapted |
| Hexar | [hello-hexar.hexar](esolang/h/hello-hexar.hexar) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Hexar) · adapted |
| Hexdump | [hello-hexdump.hexdump](esolang/h/hello-hexdump.hexdump) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Hexdump) · adapted |
| hexiscript | [hello-hexiscript.hexi](more/h/hello-hexiscript.hexi) | No | Yes | No | | | |
| Hexssembly | [hello-hexssembly.hexssembly](esolang/h/hello-hexssembly.hexssembly) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Hexssembly) · adapted |
| HI35 | [hello-hi35.hi35](esolang/h/hello-hi35.hi35) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HI35) · adapted |
| HicEst | [hello-hicest.hic](hello-hicest.hic) | No | Yes | No | | | |
| Higher Subleq | [hello-higher-subleq.highersubleq](esolang/h/hello-higher-subleq.highersubleq) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#Compilation) | [Esolang](https://esolangs.org/wiki/Higher_Subleq) · adapted |
| Hive | [hello-hive.hive](esolang/h/hello-hive.hive) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Hive) · adapted |
| Hixgred | [hello-hixgred.hixgred](esolang/h/hello-hixgred.hixgred) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hixgred) · adapted |
| HLA | [hello-hla.hla](hello-hla.hla) | No | Yes | No | [it](https://it.wikipedia.org/wiki/High_Level_Assembly) | [en](https://en.wikipedia.org/wiki/High_Level_Assembly) | |
| HLASM (IBM z) | [hello-hlasm.hlasm](hello-hlasm.hlasm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/IBM_Basic_assembly_language_and_successors#High_Level_Assembler) | |
| Hobbes | [hello-hobbes.hob](more/h/hello-hobbes.hob) | No | Yes | No | | | |
| HolyC (TempleOS) | [hello-holyc.HC](hello-holyc.HC) | No | Yes | No | [it](https://it.wikipedia.org/wiki/TempleOS) | [en](https://en.wikipedia.org/wiki/TempleOS) | |
| HolyFuck | [hello-holyfuck.hf](esolang/h/hello-holyfuck.hf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HolyFuck) · adapted |
| Home Row | [hello-home-row.homerow](esolang/h/hello-home-row.homerow) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Home_Row) · adapted |
| Hoon | [hello-hoon.hoon](more/h/hello-hoon.hoon) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Urbit) | |
| hoverfly | [hello-hoverfly.hoverfly](esolang/h/hello-hoverfly.hoverfly) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hoverfly) · adapted |
| HP PPL (HP Prime) | [hello-hpppl.hpprgm](more/h/hello-hpppl.hpprgm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/HP_Prime) | |
| HQ9+ | [hello-hq9plus.hq9p](hello-hq9plus.hq9p) | Yes | No | Yes | [it](https://it.wikipedia.org/wiki/HQ9%2B) | | [Esolang](https://esolangs.org/wiki/HQ9%2B) · copied |
| HQ9+ with headers | [hello-hq9plus-with-headers.hq9ph](esolang/h/hello-hq9plus-with-headers.hq9ph) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/HQ9%2B_with_headers) · adapted |
| HQ9+- | [hello-hq9plusminus.hq9pm](hello-hq9plusminus.hq9pm) | Yes | No | Yes | [it](https://it.wikipedia.org/wiki/HQ9%2B) | | [Esolang](https://esolangs.org/wiki/HQ9%2B-) |
| HQ9++ | [hello-hq9plusplus.hq9pp](hello-hq9plusplus.hq9pp) | Yes | No | Yes | [it](https://it.wikipedia.org/wiki/HQ9%2B%2B) | | [Esolang](https://esolangs.org/wiki/HQ9%2B%2B) |
| HQ9+2D | [hello-hq9plus-2d.hq9p2d](hello-hq9plus-2d.hq9p2d) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/HQ9%2B2D) |
| HQ9+B | [hello-hq9plus-b.hq9pb](hello-hq9plus-b.hq9pb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HQ9%2BB) |
| HTML | [hello-html.html](hello-html.html) | Yes | No | No | [it](https://it.wikipedia.org/wiki/HTML) | [en](https://en.wikipedia.org/wiki/HTML) | |
| HTML&#58;&#58;Template (Perl) | [hello-html-template.tmpl](more/h/hello-html-template.tmpl) | Yes | No | No | | | |
| https&#58;//esolangs.org | [hello-https-esolangs-org.esolangs](esolang/h/hello-https-esolangs-org.esolangs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Https://esolangs.org) · adapted |
| Huginn | [hello-huginn.hgn](more/h/hello-huginn.hgn) | No | Yes | No | | | |
| Hugo (interactive fiction) | [hello-hugo-if.hug](more/h/hello-hugo-if.hug) | No | Yes | No | | | |
| Huit | [hello-huit.huit](esolang/h/hello-huit.huit) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Huit) · adapted |
| Human Words | [hello-human-words.humanwords](esolang/h/hello-human-words.humanwords) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Human_Words) · copied |
| Hy | [hello-hy.hy](hello-hy.hy) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Hy_%28programming_language%29) | |
| Hydrogen | [hello-hydrogen.hydrogen](esolang/h/hello-hydrogen.hydrogen) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hydrogen) · adapted |
| Hyperheptefunge-98 | [hello-hyperheptefunge-98.hh98](esolang/h/hello-hyperheptefunge-98.hh98) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Hyperheptefunge-98) · adapted |
| HyperTalk | [hello-hypertalk.hypertalk](hello-hypertalk.hypertalk) | No | Yes | No | [it](https://it.wikipedia.org/wiki/HyperTalk) | [en](https://en.wikipedia.org/wiki/HyperTalk) | |
| HZCode | [hello-hzcode.hzcode](esolang/h/hello-hzcode.hzcode) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/HZCode) · adapted |
| <a name="letter-i"></a>i | [hello-i-lang.i](more/i/hello-i-lang.i) | No | Yes | No | | | |
| I'm lime | [hello-im-lime.imlime](esolang/i/hello-im-lime.imlime) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/I%27m_lime) · adapted |
| Ice box | [hello-ice-box.icebox](esolang/i/hello-ice-box.icebox) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/User:AnotherUser05/Archive/Ice_box) · adapted |
| Icea | [hello-icea.icea](esolang/i/hello-icea.icea) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Icea) · adapted |
| IcedCoffeeScript | [hello-iced-coffeescript.iced](hello-iced-coffeescript.iced) | No | Yes | No | | | |
| Icon | [hello-icon.icn](hello-icon.icn) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Icon_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Icon_%28programming_language%29) | |
| IDL | [hello-idl.pro](hello-idl.pro) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Interactive_Data_Language) | [en](https://en.wikipedia.org/wiki/IDL_%28programming_language%29) | |
| Idris | [hello-idris.idr](hello-idris.idr) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Idris_%28programming_language%29) | |
| Ignition | [hello-ignition.ignition](esolang/i/hello-ignition.ignition) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ignition) · adapted |
| Igor Pro | [hello-igor-pro.ipf](more/i/hello-igor-pro.ipf) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/IGOR_Pro) | |
| Imba | [hello-imba.imba](hello-imba.imba) | No | Yes | No | | | |
| Immi | [hello-immi.immi](esolang/i/hello-immi.immi) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Immi) · copied |
| Immutable Brainfuck | [hello-immutable-brainfuck.ib](esolang/i/hello-immutable-brainfuck.ib) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Immutable_Brainfuck) · adapted |
| Imperator | [hello-imperator.impr](esolang/i/hello-imperator.impr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Imperator) · adapted |
| INCAL | [hello-incal.incal](esolang/i/hello-incal.incal) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/INCAL) · adapted |
| Indicode | [hello-indicode.indicode](esolang/i/hello-indicode.indicode) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Indicode) · copied |
| Indirect Regular Gobbledegook | [hello-indirect-regular-gobbledegook.irg](esolang/i/hello-indirect-regular-gobbledegook.irg) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Indirect_Regular_Gobbledegook) · adapted |
| InfiniTick | [hello-infinitick.infinitick](esolang/i/hello-infinitick.infinitick) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/InfiniTick) · adapted |
| Inflexión | [hello-inflexion.infl](esolang/i/hello-inflexion.infl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Inflexi%C3%B3n) · adapted |
| Inform 6 | [hello-inform6.inf](hello-inform6.inf) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Inform) | [en](https://en.wikipedia.org/wiki/Inform) | |
| Inform 7 | [hello-inform7.ni](hello-inform7.ni) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Inform) | [en](https://en.wikipedia.org/wiki/Inform) | |
| Informal | [hello-informal.informal](esolang/i/hello-informal.informal) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Informal) · copied |
| Informix 4GL | [hello-informix-4gl.4gl](hello-informix-4gl.4gl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Informix-4GL) | |
| Inject | [hello-inject.inject](esolang/i/hello-inject.inject) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Inject) · copied |
| Ink | [hello-ink.ink](hello-ink.ink) | No | | No | | | |
| Inko | [hello-inko.inko](hello-inko.inko) | Yes | Yes | No | | | |
| Inline | [hello-inline.inline](esolang/i/hello-inline.inline) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Inline) · adapted |
| Inno Setup | [hello-inno-setup.iss](hello-inno-setup.iss) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Inno_Setup) | |
| Insitux | [hello-insitux.ix](more/i/hello-insitux.ix) | No | Yes | No | | | |
| Integ | [hello-integ.int](esolang/i/hello-integ.int) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Integ) · adapted |
| Integer BASIC | [hello-integer-basic.bas](hello-integer-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Integer_BASIC) | [en](https://en.wikipedia.org/wiki/Integer_BASIC) | |
| Integral | [hello-integral.integral](esolang/i/hello-integral.integral) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Integral) · adapted |
| INTERCAL | [hello-intercal.i](hello-intercal.i) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/INTERCAL) | [en](https://en.wikipedia.org/wiki/INTERCAL) | [Esolang](https://esolangs.org/wiki/INTERCAL) |
| Interlisp | [hello-interlisp.lisp](hello-interlisp.lisp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Interlisp) | |
| Interlude | [hello-interlude.interlude](esolang/i/hello-interlude.interlude) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Interlude) · copied |
| International Phonetic Esoteric Language | [hello-international-phonetic-esoteric-language.ipel](esolang/i/hello-international-phonetic-esoteric-language.ipel) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/International_Phonetic_Esoteric_Language) · adapted |
| Interpriterlol | [hello-interpriterlol.interpriterlol](esolang/i/hello-interpriterlol.interpriterlol) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Interpriterlol) · copied |
| Interrobang | [hello-interrobang.itr](esolang/i/hello-interrobang.itr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Interrobang) · adapted |
| Interstack | [hello-interstack.interstack](esolang/i/hello-interstack.interstack) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Interstack) · copied |
| InterWater | [hello-interwater.interwater](esolang/i/hello-interwater.interwater) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/InterWater) · adapted |
| Introduce yourself | [hello-introduce-yourself.iy](esolang/i/hello-introduce-yourself.iy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Introduce_yourself) · adapted |
| Inuktitut | [hello-inuktitut.inuktitut](esolang/i/hello-inuktitut.inuktitut) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Inuktitut) · copied |
| Inverted Logic | [hello-inverted-logic.invertedlogic](esolang/i/hello-inverted-logic.invertedlogic) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Inverted_Logic) · adapted |
| Io | [hello-io.io](hello-io.io) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Io_%28programming_language%29) | |
| Ioke | [hello-ioke.ik](hello-ioke.ik) | No | Yes | No | | | |
| IPAfuck | [hello-ipafuck.ipafuck](esolang/i/hello-ipafuck.ipafuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/IPAfuck) · copied |
| IRCIS | [hello-ircis.ircis](esolang/i/hello-ircis.ircis) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/IRCIS) · adapted |
| IS-BASIC (Enterprise) | [hello-is-basic.bas](more/i/hello-is-basic.bas) | No | Yes | No | | | |
| Isabelle | [hello-isabelle.thy](hello-isabelle.thy) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Isabelle_%28proof_assistant%29) | |
| ISCOM | [hello-iscom.iscom](esolang/i/hello-iscom.iscom) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ISCOM) · copied |
| ISLISP | [hello-islisp.lsp](more/i/hello-islisp.lsp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ISLISP) | |
| Isomorphism | [hello-isomorphism.ism](esolang/i/hello-isomorphism.ism) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Isomorphism) · copied |
| ISPC | [hello-ispc.ispc](hello-ispc.ispc) | No | Yes | No | | | |
| Iterate | [hello-iterate.it](esolang/i/hello-iterate.it) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Iterate) · copied |
| Ivory | [hello-ivory.ivory](esolang/i/hello-ivory.ivory) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ivory) · adapted |
| Ivy | [hello-ivy.ivy](hello-ivy.ivy) | No | Yes | No | | | |
| IWBASIC | [hello-iwbasic.iwb](more/i/hello-iwbasic.iwb) | No | Yes | No | | | |
| ix | [hello-ix.ix](esolang/i/hello-ix.ix) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ix) · adapted |
| Ixux | [hello-ixux.ixux](esolang/i/hello-ixux.ixux) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Ixux) · copied |
| <a name="letter-j"></a>J | [hello-j.ijs](hello-j.ijs) | No | Yes | No | [it](https://it.wikipedia.org/wiki/J_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/J_%28programming_language%29) | |
| J-- | [hello-jminusminus.jmm](esolang/j/hello-jminusminus.jmm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/J--) · adapted |
| J-why | [hello-j-why.jwhy](esolang/j/hello-j-why.jwhy) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/J-why) · adapted |
| J.A.V.A. | [hello-j-a-v-a.java](esolang/j/hello-j-a-v-a.java) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/J.A.V.A.) · adapted |
| Jack (nand2tetris) | [hello-jack.jack](more/j/hello-jack.jack) | No | Yes | No | | | |
| Jactl | [hello-jactl.jactl](more/j/hello-jactl.jactl) | No | Yes | No | | | |
| Jai | [hello-jai.jai](hello-jai.jai) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Jonathan_Blow#2017%E2%80%93present%3A_Jai_programming_language%2C_Order_of_the_Sinking_Star%2C_and_Braid%2C_Anniversary_Edition) | |
| Jakt | [hello-jakt.jakt](hello-jakt.jakt) | No | Yes | No | | | |
| Jam | [hello-jam.jam](hello-jam.jam) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Perforce_Jam) | |
| JamogusLamogusAmogus | [hello-jamoguslamogusamogus.jamoguslamogusamogus](esolang/j/hello-jamoguslamogusamogus.jamoguslamogusamogus) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/JamogusLamogusAmogus) · adapted |
| Janet | [hello-janet.janet](hello-janet.janet) | Yes | Yes | No | | | |
| Jasmin (JVM bytecode) | [hello-jasmin.j](hello-jasmin.j) | Yes | Yes | No | | | |
| JASS (Warcraft III) | [hello-jass.j](more/j/hello-jass.j) | No | Yes | No | | | |
| JATS | [hello-jats.jats](more/j/hello-jats.jats) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Journal_Article_Tag_Suite) | |
| Jav | [hello-jav.jav](esolang/j/hello-jav.jav) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Jav) · adapted |
| Java | [hello-java.java](hello-java.java) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Java_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Java_%28programming_language%29) | |
| JavaCC | [hello-javacc.jj](hello-javacc.jj) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/JavaCC) | [en](https://en.wikipedia.org/wiki/JavaCC) | |
| JavaScript | [hello-javascript.js](hello-javascript.js) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/JavaScript) | [en](https://en.wikipedia.org/wiki/JavaScript) | |
| JCL | [hello-jcl.jcl](hello-jcl.jcl) | No | No | No | [it](https://it.wikipedia.org/wiki/Job_Control_Language) | [en](https://en.wikipedia.org/wiki/Job_Control_Language) | |
| Jelly | [hello-jelly.jelly](hello-jelly.jelly) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/Jelly) |
| Jenl | [hello-jenl.jenl](esolang/j/hello-jenl.jenl) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Jenl) · adapted |
| Jennifer | [hello-jennifer.j](more/j/hello-jennifer.j) | No | Yes | No | | | |
| JFlex | [hello-jflex.flex](more/j/hello-jflex.flex) | Yes | Yes | No | | | |
| JHYY | [hello-jhyy.jhyy](more/j/hello-jhyy.jhyy) | No | Yes | No | | | |
| Jim Tcl | [hello-jim-tcl.jim](more/j/hello-jim-tcl.jim) | Yes | Yes | No | | | |
| Jinja | [hello-jinja.j2](hello-jinja.j2) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Jinja_%28software%29) | [en](https://en.wikipedia.org/wiki/Jinja_%28template_engine%29) | |
| Jira wiki markup | [hello-jira.jira](more/j/hello-jira.jira) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Jira) | [en](https://en.wikipedia.org/wiki/Jira_%28software%29) | |
| jLOS | [hello-jlos.jlos](esolang/j/hello-jlos.jlos) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/JLOS) · adapted |
| JMESPath | [hello-jmespath.jmespath](hello-jmespath.jmespath) | Yes | No | No | | | |
| JMP Scripting Language | [hello-jsl.jsl](more/j/hello-jsl.jsl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/JMP_%28statistical_software%29) | |
| Joker | [hello-joker.joke](more/j/hello-joker.joke) | Yes | Yes | No | | | |
| Jolie | [hello-jolie.ol](more/j/hello-jolie.ol) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Jolie_%28programming_language%29) | |
| Joy | [hello-joy.joy](hello-joy.joy) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Joy_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Joy) |
| jq | [hello-jq.jq](hello-jq.jq) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Jq_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Jq) |
| JScript .NET | [hello-jscript-net.js](hello-jscript-net.js) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/JScript_.NET) | |
| JScript (Windows Script Host) | [hello-jscript.js](hello-jscript.js) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/JScript) | [en](https://en.wikipedia.org/wiki/JScript) | |
| JSE | [hello-jse.jse](more/j/hello-jse.jse) | No | Yes | No | | | |
| JSFuck | [hello-jsfuck.js](hello-jsfuck.js) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/JSFuck) | [Esolang](https://esolangs.org/wiki/JSFuck) |
| JSInstruction | [hello-jsinstruction.jsinstruction](esolang/j/hello-jsinstruction.jsinstruction) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/JSInstruction) · adapted |
| Jsish | [hello-jsish.jsi](more/j/hello-jsish.jsi) | No | Yes | No | | | |
| JSMeth | [hello-jsmeth.jsmeth](esolang/j/hello-jsmeth.jsmeth) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/JSMeth) · adapted |
| JSONata | [hello-jsonata.jsonata](hello-jsonata.jsonata) | No | Yes | No | | | |
| Jsonnet | [hello-jsonnet.jsonnet](hello-jsonnet.jsonnet) | Yes | Yes | No | | | |
| JSONseq | [hello-jsonseq.json](esolang/j/hello-jsonseq.json) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/JSONseq) · adapted |
| JSP | [hello-jsp.jsp](hello-jsp.jsp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/JavaServer_Pages) | [en](https://en.wikipedia.org/wiki/Jakarta_Server_Pages) | |
| JSX (React) | [hello-jsx.jsx](hello-jsx.jsx) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/JSX_%28programming%29) | |
| Jug | [hello-jug.jug](esolang/j/hello-jug.jug) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Jug) · copied |
| JUICE | [hello-juice.juice](esolang/j/hello-juice.juice) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/JUICE) · adapted |
| Julia | [hello-julia.jl](hello-julia.jl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Julia_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Julia_%28programming_language%29) | |
| Jumping True | [hello-jumping-true.jumpingtrue](esolang/j/hello-jumping-true.jumpingtrue) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Jumping_True) · adapted |
| Jungle | [hello-jungle.jungle](esolang/j/hello-jungle.jungle) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Jungle) · adapted |
| Just | [hello-just.just](hello-just.just) | Yes | | No | | | |
| Just Another Verybad esolAng | [hello-just-another-verybad-esolang.jave](esolang/j/hello-just-another-verybad-esolang.jave) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Just_Another_Verybad_esolAng) · adapted |
| JUSTIF | [hello-justif.justif](esolang/j/hello-justif.justif) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/JUSTIF) · adapted |
| <a name="letter-k"></a>K | [hello-k.k](hello-k.k) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/K_%28programming_language%29) | |
| Kaikai | [hello-kaikai.kk](more/k/hello-kaikai.kk) | No | Yes | No | | | |
| Kalgarn | [hello-kalgarn.kalgarn](esolang/k/hello-kalgarn.kalgarn) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Kalgarn) · adapted |
| KanjiCode | [hello-kanjicode.kanjicode](esolang/k/hello-kanjicode.kanjicode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/KanjiCode) · copied |
| Karel (FANUC) | [hello-karel-fanuc.kl](more/k/hello-karel-fanuc.kl) | No | Yes | No | | | |
| Kava | [hello-kava.kava](esolang/k/hello-kava.kava) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Kava) · copied |
| Keg | [hello-keg.keg](esolang/k/hello-keg.keg) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Keg) · adapted |
| KEMURI | [hello-kemuri.kemuri](esolang/k/hello-kemuri.kemuri) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/KEMURI) · copied |
| Kepler | [hello-kepler.kepler](esolang/k/hello-kepler.kepler) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Kepler) · adapted |
| KerfScript | [hello-kerfscript.kerf](more/k/hello-kerfscript.kerf) | No | Yes | No | | | |
| Kex | [hello-kex.kex](more/k/hello-kex.kex) | No | Yes | No | | | |
| KeyStar | [hello-keystar.ksr](esolang/k/hello-keystar.ksr) | No | No | No | | | [Esolang](https://esolangs.org/wiki/KeyStar) · adapted |
| KimL | [hello-kiml.kiml](esolang/k/hello-kiml.kiml) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/KimL) · adapted |
| Kipple | [hello-kipple.kipple](hello-kipple.kipple) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Kipple) · adapted |
| Kiste | [hello-kiste.kiste](more/k/hello-kiste.kiste) | No | Yes | No | | | |
| Kitanai | [hello-kitanai.kitanai](esolang/k/hello-kitanai.kitanai) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Kitanai) · adapted |
| Kite | [hello-kite.kt](more/k/hello-kite.kt) | No | Yes | No | | | |
| Kitten | [hello-kitten.ktn](more/k/hello-kitten.ktn) | No | Yes | No | | | |
| KiXtart | [hello-kixtart.kix](hello-kixtart.kix) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/KiXtart) | |
| Kkipple | [hello-kkipple.kkipple](esolang/k/hello-kkipple.kkipple) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Kkipple) · adapted |
| KL1 | [hello-kl1.kl1](hello-kl1.kl1) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/KL1) | |
| Klaus | [hello-klaus.klaus](esolang/k/hello-klaus.klaus) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Klaus) · copied |
| Knight | [hello-knight.knight](esolang/k/hello-knight.knight) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Knight) · adapted |
| KofThatChickonBonkHeadAndEatITAfterD… | [hello-kofthatchickonbonkhead.kof](esolang/k/hello-kofthatchickonbonkhead.kof) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/KofThatChickonBonkHeadAndEatITAfterDinnerWithTHeKids0rElseWEwIllDiE,S0PleseDoITForUSWhiLeWestillAreALIVEPLEASE%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21%21) · copied |
| Koji | [hello-koji.kj](more/k/hello-koji.kj) | No | Yes | No | | | |
| Koka | [hello-koka.kk](hello-koka.kk) | Yes | Yes | No | | | |
| Komodo | [hello-komodo.kmd](more/k/hello-komodo.kmd) | No | Yes | No | | | |
| KonamiCode | [hello-konamicode.kc](esolang/k/hello-konamicode.kc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/KonamiCode) · adapted |
| KonsolScript | [hello-konsolscript.ks](more/k/hello-konsolscript.ks) | No | Yes | No | | | |
| KornShell | [hello-ksh.ksh](hello-ksh.ksh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Korn_shell) | [en](https://en.wikipedia.org/wiki/KornShell) | |
| Kotlin | [hello-kotlin.kt](hello-kotlin.kt) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Kotlin_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Kotlin) | |
| Kotlin Script | [hello-kotlin-script.kts](hello-kotlin-script.kts) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Kotlin_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Kotlin) | |
| Kpcaaeths | [hello-kpcaaeths.kpcaaeths](esolang/k/hello-kpcaaeths.kpcaaeths) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Kpcaaeths) · adapted |
| KRL (KUKA) | [hello-krl.src](more/k/hello-krl.src) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/KUKA_Robot_Language) | |
| kS | [hello-ks.ks](esolang/k/hello-ks.ks) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/KS) · adapted |
| KSI | [hello-ksi.ksi](more/k/hello-ksi.ksi) | No | Yes | No | | | |
| Kusto (KQL) | [hello-kql.kql](hello-kql.kql) | No | No | No | | [en](https://en.wikipedia.org/wiki/Azure_Data_Explorer) | |
| <a name="letter-l"></a>l33t | [hello-l33t.l33t](hello-l33t.l33t) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Leet_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/L33t) |
| La Weá | [hello-la-wea.lawea](esolang/l/hello-la-wea.lawea) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/La_We%C3%A1) · adapted |
| LabTalk (Origin) | [hello-labtalk.ogs](more/l/hello-labtalk.ogs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Origin_%28data_analysis_software%29) | |
| Labubu | [hello-labubu.labubu](esolang/l/hello-labubu.labubu) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Labubu) · adapted |
| Labyrinth | [hello-labyrinth.lab](hello-labyrinth.lab) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Labyrinth) · adapted |
| LAIN | [hello-lain.lain](esolang/l/hello-lain.lain) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LAIN) · adapted |
| Laiyes | [hello-laiyes.txt](esolang/l/hello-laiyes.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Laiyes) · adapted |
| Lakshayati | [hello-lakshayati.lakshayati](esolang/l/hello-lakshayati.lakshayati) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lakshayati) · adapted |
| Lamb | [hello-lamb.lamb](esolang/l/hello-lamb.lamb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lamb) · adapted |
| Lambdatalk | [hello-lambdatalk.lt](more/l/hello-lambdatalk.lt) | No | Yes | No | | | |
| LAMPA | [hello-lampa.lampa](esolang/l/hello-lampa.lampa) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/LAMPA) · adapted |
| Lang5 | [hello-lang5.5](more/l/hello-lang5.5) | No | Yes | No | | | |
| langur | [hello-langur.langur](more/l/hello-langur.langur) | No | Yes | No | | | |
| Lasso | [hello-lasso.lasso](hello-lasso.lasso) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Lasso_%28programming_language%29) | |
| LaTeX | [hello-latex.tex](hello-latex.tex) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/LaTeX) | [en](https://en.wikipedia.org/wiki/LaTeX) | |
| Latino | [hello-latino.lat](more/l/hello-latino.lat) | Yes | Yes | No | | | |
| Latitude | [hello-latitude.lats](more/l/hello-latitude.lats) | No | Yes | No | | | |
| LayerUpon | [hello-layerupon.layerupon](esolang/l/hello-layerupon.layerupon) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/LayerUpon) · adapted |
| Lazy Bird | [hello-lazy-bird.lazybird](esolang/l/hello-lazy-bird.lazybird) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lazy_Bird) · adapted |
| Lazy K | [hello-lazy-k.lazyk](esolang/l/hello-lazy-k.lazyk) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lazy_K) · copied |
| Lazy Racket | [hello-lazy-racket.rkt](more/l/hello-lazy-racket.rkt) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Racket_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Racket_%28programming_language%29) | |
| LCCBED | [hello-lccbed.lccbed](esolang/l/hello-lccbed.lccbed) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LCCBED) · adapted |
| LDPL | [hello-ldpl.ldpl](esolang/l/hello-ldpl.ldpl) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/LDPL) · adapted |
| Le Lisp | [hello-le-lisp.ll](more/l/hello-le-lisp.ll) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Le_Lisp) | |
| Leafuck | [hello-leafuck.leafuck](esolang/l/hello-leafuck.leafuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Leafuck) · adapted |
| Lean 4 | [hello-lean.lean](hello-lean.lean) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Lean_%28assistente_di_prova%29) | [en](https://en.wikipedia.org/wiki/Lean_%28proof_assistant%29) | |
| Left-Right March | [hello-left-right-march.lrm](esolang/l/hello-left-right-march.lrm) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Left-Right_March) · copied |
| leg (parser) | [hello-leg.leg](hello-leg.leg) | Yes | Yes | No | | | |
| Lemon | [hello-lemon.lemon](hello-lemon.lemon) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Lemon_%28parser_generator%29) | |
| Length | [hello-length.length](esolang/l/hello-length.length) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Length) · copied |
| Lenta | [hello-lenta.lenta](esolang/l/hello-lenta.lenta) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Lenta) · adapted |
| Less | [hello-less.less](hello-less.less) | No | | No | [it](https://it.wikipedia.org/wiki/LESS) | [en](https://en.wikipedia.org/wiki/Less_%28style_sheet_language%29) | |
| Leszek | [hello-leszek.leszek](esolang/l/hello-leszek.leszek) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Leszek) · adapted |
| Letterbox | [hello-letterbox.letterbox](esolang/l/hello-letterbox.letterbox) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Letterbox) · adapted |
| Letterfuck | [hello-letterfuck.letterfuck](esolang/l/hello-letterfuck.letterfuck) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Letterfuck) · adapted |
| LFE (Lisp Flavoured Erlang) | [hello-lfe.lfe](hello-lfe.lfe) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/LFE_%28programming_language%29) | |
| Libertas | [hello-libertas.libertas](esolang/l/hello-libertas.libertas) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Libertas) · adapted |
| Liberty BASIC | [hello-liberty-basic.bas](hello-liberty-basic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Liberty_BASIC) | |
| LibreOffice Basic | [hello-libreoffice-basic.bas](more/l/hello-libreoffice-basic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/OpenOffice_Basic) | |
| librep | [hello-librep.jl](hello-librep.jl) | Yes | Yes | No | | | |
| LICE | [hello-lice.lice](esolang/l/hello-lice.lice) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LICE) · copied |
| Lii | [hello-lii.lii](esolang/l/hello-lii.lii) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lii) · copied |
| LIL | [hello-lil.lil](hello-lil.lil) | No | Yes | No | | | |
| Lily | [hello-lily.lily](hello-lily.lily) | No | Yes | No | | | |
| LilyPond | [hello-lilypond.ly](hello-lilypond.ly) | No | Yes | No | [it](https://it.wikipedia.org/wiki/GNU_LilyPond) | [en](https://en.wikipedia.org/wiki/LilyPond) | |
| Limbo | [hello-limbo.b](hello-limbo.b) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Limbo_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Limbo_%28programming_language%29) | |
| LIMITED | [hello-limited.limited](esolang/l/hello-limited.limited) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LIMITED) · copied |
| Lingo | [hello-lingo.lingo](hello-lingo.lingo) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Lingo_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Lingo_%28programming_language%29) | |
| LINGO (LINDO) | [hello-lingo-solver.lng](more/l/hello-lingo-solver.lng) | No | Yes | No | | | |
| Linguine | [hello-linguine.linguine](esolang/l/hello-linguine.linguine) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Linguine) · adapted |
| LinuxDoc | [hello-linuxdoc.sgml](more/l/hello-linuxdoc.sgml) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/LinuxDoc) | |
| Liquid | [hello-liquid.liquid](hello-liquid.liquid) | Yes | | No | | | |
| Liquidsoap | [hello-liquidsoap.liq](more/l/hello-liquidsoap.liq) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Liquidsoap) | |
| Lisaac | [hello-lisaac.li](hello-lisaac.li) | No | Yes | No | | | |
| Lisette | [hello-lisette.lis](more/l/hello-lisette.lis) | Yes | Yes | No | | | |
| Lisp Machine Lisp (Zetalisp) | [hello-zetalisp.lisp](more/z/hello-zetalisp.lisp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Lisp_Machine_Lisp) | |
| LISPS | [hello-lisps.lisps](esolang/l/hello-lisps.lisps) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LISPS) · adapted |
| ListLang | [hello-listlang.ll](esolang/l/hello-listlang.ll) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/ListLang) · adapted |
| Literate Haskell | [hello-literate-haskell.lhs](hello-literate-haskell.lhs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Haskell_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Haskell) | |
| Little | [hello-little.l](more/l/hello-little.l) | No | Yes | No | | | |
| LiveCode | [hello-livecode.lc](hello-livecode.lc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Livecode) | [en](https://en.wikipedia.org/wiki/LiveCode) | |
| LiveScript | [hello-livescript.ls](hello-livescript.ls) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/LiveScript_%28programming_language%29) | |
| LLL | [hello-lll.lll](esolang/l/hello-lll.lll) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/LLL) · adapted |
| LLVM IR | [hello-llvm-ir.ll](hello-llvm-ir.ll) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/LLVM) | [en](https://en.wikipedia.org/wiki/LLVM) | |
| Lo'reran | [hello-loreran.loreran](esolang/l/hello-loreran.loreran) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Lo%27reran) · adapted |
| Loadstring | [hello-loadstring.loadstring](esolang/l/hello-loadstring.loadstring) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Loadstring) · adapted |
| Lobster | [hello-lobster.lobster](hello-lobster.lobster) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Lobster) |
| LOCK | [hello-lock.lock](esolang/l/hello-lock.lock) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LOCK) · copied |
| Locomotive BASIC | [hello-locomotive-basic.bas](hello-locomotive-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Locomotive_BASIC) | [en](https://en.wikipedia.org/wiki/Locomotive_BASIC) | |
| LogicGate | [hello-logicgate.lgeso](esolang/l/hello-logicgate.lgeso) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/LogicGate) · adapted |
| Loglan '82 | [hello-loglan-82.log](hello-loglan-82.log) | No | Yes | No | | | |
| Logo | [hello-logo.logo](hello-logo.logo) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Logo_%28informatica%29) | [en](https://en.wikipedia.org/wiki/Logo_%28programming_language%29) | |
| logOS | [hello-logos.logos](esolang/l/hello-logos.logos) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LogOS) · copied |
| Logtalk | [hello-logtalk.lgt](hello-logtalk.lgt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Logtalk) | |
| LOLCODE | [hello-lolcode.lol](hello-lolcode.lol) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/LOLCODE) | [en](https://en.wikipedia.org/wiki/LOLCODE) | [Esolang](https://esolangs.org/wiki/LOLCODE) · adapted |
| LOLGraphics | [hello-lolgraphics.lulz](esolang/l/hello-lolgraphics.lulz) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/LOLGraphics) · adapted |
| Loli | [hello-loli.loli](esolang/l/hello-loli.loli) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Loli) · adapted |
| LOLSUS | [hello-lolsus.lolsus](esolang/l/hello-lolsus.lolsus) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LOLSUS) · adapted |
| LOLZ | [hello-lolz.lolz](esolang/l/hello-lolz.lolz) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/LOLZ) · adapted |
| Long2 | [hello-long2.long2](esolang/l/hello-long2.long2) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Long2) · adapted |
| Lost | [hello-lost.lost](esolang/l/hello-lost.lost) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Lost) · adapted |
| LotusScript | [hello-lotusscript.lss](hello-lotusscript.lss) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/LotusScript) | |
| Loup | [hello-loup.loup](more/l/hello-loup.loup) | No | Yes | No | | | |
| Lout | [hello-lout.lt](hello-lout.lt) | No | Yes | No | | | |
| Lox | [hello-lox.lox](hello-lox.lox) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Lox) · copied |
| LS Basic | [hello-ls-basic.lsbasic](esolang/l/hello-ls-basic.lsbasic) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/LS_Basic) · adapted |
| LSE | [hello-lse.lse](hello-lse.lse) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/LSE_%28programming_language%29) | |
| LSE64 | [hello-lse64.lse](more/l/hello-lse64.lse) | No | Yes | No | | | |
| LSL (Second Life) | [hello-lsl.lsl](hello-lsl.lsl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Second_Life#Content) | |
| Lua | [hello-lua.lua](hello-lua.lua) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Lua) | [en](https://en.wikipedia.org/wiki/Lua) | [Esolang](https://esolangs.org/wiki/Lua) |
| LuaTeX | [hello-luatex.tex](more/l/hello-luatex.tex) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/LuaTeX) | [en](https://en.wikipedia.org/wiki/LuaTeX) | |
| Luau | [hello-luau.luau](hello-luau.luau) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Luau_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Luau) |
| Luna | [hello-luna.luna](more/l/hello-luna.luna) | No | Yes | No | | | |
| Ly | [hello-ly.ly](esolang/l/hello-ly.ly) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ly) · copied |
| λProlog | [hello-lambda-prolog.elpi](more/l/hello-lambda-prolog.elpi) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/%CE%9BProlog) | |
| <a name="letter-m"></a>M-Code | [hello-m-code.mcode](esolang/m/hello-m-code.mcode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/M-Code) · adapted |
| M2000 Interpreter | [hello-m2000.gsb](more/m/hello-m2000.gsb) | No | Yes | No | | | |
| m4 | [hello-m4.m4](hello-m4.m4) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/M4_%28computer_language%29) | |
| Macaulay2 | [hello-macaulay2.m2](hello-macaulay2.m2) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Macaulay2) | |
| Maclisp | [hello-maclisp.lisp](hello-maclisp.lisp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Maclisp) | |
| Macmac | [hello-macmac.macmac](esolang/m/hello-macmac.macmac) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Macmac) · copied |
| Magick Scripting Language | [hello-msl.msl](more/m/hello-msl.msl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ImageMagick) | [en](https://en.wikipedia.org/wiki/ImageMagick) | |
| Magik | [hello-magik.magik](more/m/hello-magik.magik) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Magik_%28programming_language%29) | |
| MagiStack | [hello-magistack.magistack](esolang/m/hello-magistack.magistack) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/MagiStack) · copied |
| Magma | [hello-magma.magma](hello-magma.magma) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Magma_%28computer_algebra_system%29) | |
| Magnesium | [hello-magnesium.mg](esolang/m/hello-magnesium.mg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Magnesium) · copied |
| MailBox | [hello-mailbox.mailbox](esolang/m/hello-mailbox.mailbox) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MailBox) · copied |
| Make | [hello-make.mk](hello-make.mk) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Make) | [en](https://en.wikipedia.org/wiki/Make_%28software%29) | |
| Mako | [hello-mako.mako](hello-mako.mako) | Yes | Yes | No | | | |
| Malbolge | [hello-malbolge.mal](hello-malbolge.mal) | Yes | No | Yes | [it](https://it.wikipedia.org/wiki/Malbolge) | [en](https://en.wikipedia.org/wiki/Malbolge) | [Esolang](https://esolangs.org/wiki/Malbolge) |
| Malfunge | [hello-malfunge.malfunge](esolang/m/hello-malfunge.malfunge) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Malfunge) · adapted |
| Mang | [hello-mang.mang](esolang/m/hello-mang.mang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mang) · adapted |
| MangularJS | [hello-mangularjs.mangularjs](esolang/m/hello-mangularjs.mangularjs) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/MangularJS) · adapted |
| MANOOL | [hello-manool.mnl](more/m/hello-manool.mnl) | No | Yes | No | | | |
| Manufactoria | [hello-manufactoria.manufactoria](esolang/m/hello-manufactoria.manufactoria) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Manufactoria) · adapted |
| MapBasic | [hello-mapbasic.mb](more/m/hello-mapbasic.mb) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/MapBasic) | |
| Maple | [hello-maple.mpl](hello-maple.mpl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Maple) | [en](https://en.wikipedia.org/wiki/Maple_%28software%29) | |
| Marbelous | [hello-marbelous.mbl](esolang/m/hello-marbelous.mbl) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Marbelous) · adapted |
| MariaDB | [hello-mariadb.sql](more/m/hello-mariadb.sql) | No | Yes | No | [it](https://it.wikipedia.org/wiki/MariaDB) | [en](https://en.wikipedia.org/wiki/MariaDB) | |
| Mariofuck | [hello-mariofuck.mariofuck](esolang/m/hello-mariofuck.mariofuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mariofuck) · adapted |
| Mark | [hello-mark.mark](esolang/m/hello-mark.mark) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mark) · adapted |
| Markdown | [hello-markdown.md](hello-markdown.md) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Markdown) | [en](https://en.wikipedia.org/wiki/Markdown) | |
| Mascarpone | [hello-mascarpone.mascarpone](esolang/m/hello-mascarpone.mascarpone) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mascarpone) · adapted |
| Mash | [hello-mash.mash](esolang/m/hello-mash.mash) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Mash) · adapted |
| MASL | [hello-masl.masl](esolang/m/hello-masl.masl) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/MASL) · adapted |
| Mason | [hello-mason.mas](more/m/hello-mason.mas) | Yes | Yes | No | | | |
| Masqualia | [hello-masqualia.masqualia](esolang/m/hello-masqualia.masqualia) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Masqualia) · copied |
| Matag | [hello-matag.matag](esolang/m/hello-matag.matag) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Matag) · adapted |
| match | [hello-match.match](esolang/m/hello-match.match) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Match) · copied |
| Mathcad | [hello-mathcad.txt](more/m/hello-mathcad.txt) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Mathcad) | [en](https://en.wikipedia.org/wiki/Mathcad) | |
| Mathlang | [hello-mathlang.mathlang](esolang/m/hello-mathlang.mathlang) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Mathlang) · adapted |
| MathProg | [hello-mathprog.mod](hello-mathprog.mod) | Yes | No | No | [it](https://it.wikipedia.org/wiki/GLPK) | [en](https://en.wikipedia.org/wiki/GNU_Linear_Programming_Kit) | |
| MATL | [hello-matl.matl](esolang/m/hello-matl.matl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MATL) · copied |
| MATLAB / Octave | [hello-matlab.m](hello-matlab.m) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/MATLAB) | [en](https://en.wikipedia.org/wiki/MATLAB) | |
| Matrexp | [hello-matrexp.matrexp](esolang/m/hello-matrexp.matrexp) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Matrexp) · adapted |
| Maude | [hello-maude.maude](hello-maude.maude) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Maude_system) | |
| MAWP | [hello-mawp.mawp](esolang/m/hello-mawp.mawp) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/MAWP) · adapted |
| Maxima | [hello-maxima.mac](hello-maxima.mac) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Maxima_%28software%29) | [en](https://en.wikipedia.org/wiki/Maxima_%28software%29) | |
| MAXScript (3ds Max) | [hello-maxscript.ms](hello-maxscript.ms) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Autodesk_3ds_Max#Features) | |
| Maybe Later | [hello-maybe-later.maybelater](esolang/m/hello-maybe-later.maybelater) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Maybe_Later) · adapted |
| Maze | [hello-maze.maze](esolang/m/hello-maze.maze) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Maze) · adapted |
| MDL | [hello-mdl.mud](hello-mdl.mud) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/MDL_%28programming_language%29) | |
| Mechanicum | [hello-mechanicum.mechanicum](esolang/m/hello-mechanicum.mechanicum) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mechanicum) · adapted |
| MEL (Maya) | [hello-mel.mel](hello-mel.mel) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Maya_Embedded_Language) | |
| MelonBasic | [hello-melonbasic.mlb](more/m/hello-melonbasic.mlb) | No | Yes | No | | | |
| Memfuck | [hello-memfuck.memfuck](esolang/m/hello-memfuck.memfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Memfuck) · adapted |
| MEMORYLEEK | [hello-memoryleek.meml](esolang/m/hello-memoryleek.meml) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MEMORYLEEK) · adapted |
| Mendeleev | [hello-mendeleev.mendeleev](esolang/m/hello-mendeleev.mendeleev) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Mendeleev) · adapted |
| Menhir | [hello-menhir.mly](hello-menhir.mly) | Yes | Yes | No | | | |
| Mention | [hello-mention.mention](esolang/m/hello-mention.mention) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mention) · adapted |
| Meow (Martsadas) | [hello-meow-martsadas.meowmartsadas](esolang/m/hello-meow-martsadas.meowmartsadas) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Meow_%28Martsadas%29) · adapted |
| Meow (None1) | [hello-meow-none1.meownone1](esolang/m/hello-meow-none1.meownone1) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Meow_%28None1%29) · adapted |
| Meowlang | [hello-meowlang.meow](esolang/m/hello-meowlang.meow) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Meowlang) · adapted |
| mep | [hello-mep.mep](esolang/m/hello-mep.mep) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Mep) · adapted |
| Meq | [hello-meq.meq](esolang/m/hello-meq.meq) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Meq) · adapted |
| Mercury | [hello-mercury.m](hello-mercury.m) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Mercury_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Mercury_%28programming_language%29) | |
| Mesa | [hello-mesa.mesa](more/m/hello-mesa.mesa) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Mesa_%28programming_language%29) | |
| Mesgjs | [hello-mesgjs.msjs](more/m/hello-mesgjs.msjs) | No | Yes | No | | | |
| Mesmerizer | [hello-mesmerizer.mesmerizer](esolang/m/hello-mesmerizer.mesmerizer) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mesmerizer) · adapted |
| Meson | [hello-meson.build](hello-meson.build) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Meson_%28software%29) | |
| Metafont | [hello-metafont.mf](hello-metafont.mf) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/METAFONT) | [en](https://en.wikipedia.org/wiki/Metafont) | |
| MetaGlow | [hello-metaglow.metaglow](esolang/m/hello-metaglow.metaglow) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/MetaGlow) · adapted |
| MetaPost | [hello-metapost.mp](hello-metapost.mp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/MetaPost) | [en](https://en.wikipedia.org/wiki/MetaPost) | |
| Metatape | [hello-metatape.mt](esolang/m/hello-metatape.mt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Metatape) · adapted |
| Methemetics | [hello-methemetics.methemetics](esolang/m/hello-methemetics.methemetics) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Methemetics) · copied |
| MewMew | [hello-mewmew.mewmew](esolang/m/hello-mewmew.mewmew) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MewMew) · adapted |
| Mice in a maze | [hello-mice-in-a-maze.miceinamaze](esolang/m/hello-mice-in-a-maze.miceinamaze) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mice_in_a_maze) · adapted |
| Micro | [hello-micro.micro](esolang/m/hello-micro.micro) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Micro) · adapted |
| Microscript | [hello-microscript.microscript](esolang/m/hello-microscript.microscript) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Microscript) · copied |
| Middle Manager | [hello-middle-manager.middlemanager](esolang/m/hello-middle-manager.middlemanager) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Middle_Manager) · adapted |
| Mierda | [hello-mierda.mierda](esolang/m/hello-mierda.mierda) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mierda) · adapted |
| Migol 11 | [hello-migol-11.migol11](esolang/m/hello-migol-11.migol11) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Migol_11) · adapted |
| MiLambda | [hello-milambda.milambda](esolang/m/hello-milambda.milambda) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MiLambda) · copied |
| Milk before Cereal | [hello-milk-before-cereal.milkbeforecereal](esolang/m/hello-milk-before-cereal.milkbeforecereal) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Milk_before_Cereal) · adapted |
| Miller | [hello-miller.mlr](hello-miller.mlr) | Yes | Yes | No | | | |
| MimerCode | [hello-mimercode.mimer](more/m/hello-mimercode.mimer) | No | Yes | No | | | |
| Mimsy | [hello-mimsy.mimsy](esolang/m/hello-mimsy.mimsy) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Mimsy) · copied |
| min | [hello-min.min](more/m/hello-min.min) | Yes | Yes | No | | | |
| Minaac | [hello-minaac.minaac](esolang/m/hello-minaac.minaac) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Minaac) · adapted |
| Mindblow | [hello-mindblow.mindblow](esolang/m/hello-mindblow.mindblow) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mindblow) · adapted |
| MineFriff | [hello-minefriff.mf](esolang/m/hello-minefriff.mf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MineFriff) · adapted |
| Mineso | [hello-mineso.mineso](esolang/m/hello-mineso.mineso) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Mineso) · adapted |
| Minez | [hello-minez.minez](esolang/m/hello-minez.minez) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Minez) · adapted |
| minicode | [hello-minicode.mc](esolang/m/hello-minicode.mc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Minicode) · adapted |
| Minimal-2D | [hello-minimal-2d.minimal2d](esolang/m/hello-minimal-2d.minimal2d) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Minimal-2D) · adapted |
| Minimalbf | [hello-minimalbf.mbf](esolang/m/hello-minimalbf.mbf) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Minimalbf) · adapted |
| Minimialized Programming Language | [hello-minimialized-programming-language.mpl](esolang/m/hello-minimialized-programming-language.mpl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Minimialized_Programming_Language) · adapted |
| Minimized BF | [hello-minimized-bf.minimizedbf](esolang/m/hello-minimized-bf.minimizedbf) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Minimized_BF) · adapted |
| Minimized Binary | [hello-minimized-binary.minbin](esolang/m/hello-minimized-binary.minbin) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Minimized_Binary) · adapted |
| MiniScript | [hello-miniscript.ms](hello-miniscript.ms) | No | Yes | No | | | |
| MiniStringFuck | [hello-ministringfuck.ministringfuck](esolang/m/hello-ministringfuck.ministringfuck) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/MiniStringFuck) · adapted |
| Minitab | [hello-minitab.mtb](more/m/hello-minitab.mtb) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Minitab) | |
| Minitable | [hello-minitable.minitable](esolang/m/hello-minitable.minitable) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Minitable) · adapted |
| miniUSPL | [hello-miniuspl.miniuspl](esolang/m/hello-miniuspl.miniuspl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MiniUSPL) · adapted |
| MiniZinc | [hello-minizinc.mzn](hello-minizinc.mzn) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/MiniZinc) | |
| Miranda | [hello-miranda.m](hello-miranda.m) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Miranda_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Miranda_%28programming_language%29) | |
| MirBSD Korn Shell | [hello-mksh.mksh](more/m/hello-mksh.mksh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Korn_shell) | [en](https://en.wikipedia.org/wiki/KornShell) | |
| mIRC scripting | [hello-mirc.mrc](hello-mirc.mrc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/MIRC_scripting) | [en](https://en.wikipedia.org/wiki/MIRC_scripting_language) | |
| MIRROR | [hello-mirror.mirror](esolang/m/hello-mirror.mirror) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/MIRROR) · adapted |
| ML/I | [hello-ml-i.mli](more/m/hello-ml-i.mli) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ML/I) | |
| mLang (Mihai Popa) | [hello-mlang.mlang](esolang/m/hello-mlang.mlang) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/MLang_%28Mihai_Popa%29) · copied |
| mn | [hello-mn.mn](more/m/hello-mn.mn) | No | Yes | No | | | |
| MNNBFSL | [hello-mnnbfsl.mnnbfsl](esolang/m/hello-mnnbfsl.mnnbfsl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MNNBFSL) · adapted |
| Moaiscript | [hello-moaiscript.moaiscript](esolang/m/hello-moaiscript.moaiscript) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Moaiscript) · adapted |
| Model 204 User Language | [hello-model-204.m204](hello-model-204.m204) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Model_204) | |
| Modula-2 | [hello-modula-2.mod](hello-modula-2.mod) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Modula-2) | [en](https://en.wikipedia.org/wiki/Modula-2) | |
| Modula-3 | [hello-modula-3.m3](hello-modula-3.m3) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Modula-3) | [en](https://en.wikipedia.org/wiki/Modula-3) | |
| Modulous | [hello-modulous.modulous](esolang/m/hello-modulous.modulous) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Modulous) · adapted |
| Mojo | [hello-mojo.mojo](hello-mojo.mojo) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Mojo_%28programming_language%29) | |
| Mojolicious template | [hello-mojolicious.ep](more/m/hello-mojolicious.ep) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Mojolicious) | |
| Monicelli | [hello-monicelli.monicelli](esolang/m/hello-monicelli.monicelli) | Yes | | Yes | [it](https://it.wikipedia.org/wiki/Linguaggi_di_programmazione_non_basati_sull%27inglese#Linguaggi_di_programmazione_basati_su_lingue_diverse_dall%27inglese) | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_non-English_languages) | [Esolang](https://esolangs.org/wiki/Monicelli) · adapted |
| Monolog | [hello-monolog.monolog](esolang/m/hello-monolog.monolog) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Monolog) · adapted |
| Monotonic Boolfuck | [hello-monotonic-boolfuck.mb](esolang/m/hello-monotonic-boolfuck.mb) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Monotonic_Boolfuck) · adapted |
| MontiLang | [hello-montilang.mt](more/m/hello-montilang.mt) | No | Yes | No | | | |
| MoonBit | [hello-moonbit.mbt](hello-moonbit.mbt) | No | Yes | No | | | |
| Moonli | [hello-moonli.moonli](more/m/hello-moonli.moonli) | No | Yes | No | | | |
| MoonScript | [hello-moonscript.moon](hello-moonscript.moon) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Lua#Languages_that_compile_to_Lua) | |
| MoreMathRPN | [hello-moremathrpn.moremathrpn](esolang/m/hello-moremathrpn.moremathrpn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MoreMathRPN) · adapted |
| Morsefuck | [hello-morsefuck.morsefuck](hello-morsefuck.morsefuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Morsefuck) · adapted |
| Mosaic | [hello-mosaic-lang.mosaic](more/m/hello-mosaic-lang.mosaic) | No | Yes | No | | | |
| Mosel (FICO Xpress) | [hello-mosel.mos](more/m/hello-mosel.mos) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/FICO_Xpress) | |
| MØSS | [hello-moss.moss](esolang/m/hello-moss.moss) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/M%C3%98SS) · adapted |
| Mostawesomeprogramminglanguage | [hello-mostawesomeprogramminglanguage.mapl](esolang/m/hello-mostawesomeprogramminglanguage.mapl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mostawesomeprogramminglanguage) · adapted |
| Mouse | [hello-mouse.mouse](esolang/m/hello-mouse.mouse) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Mouse_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Mouse) · adapted |
| Move (Sui) | [hello-move.move](hello-move.move) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Diem_%28digital_currency%29#Move) | |
| MoveIt | [hello-moveit.moveit](esolang/m/hello-moveit.moveit) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/MoveIt) · adapted |
| MPE command file | [hello-mpe.cmdfile](hello-mpe.cmdfile) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/HP_Multi-Programming_Executive) | |
| MSBuild | [hello-msbuild.proj](hello-msbuild.proj) | Yes | | No | | [en](https://en.wikipedia.org/wiki/MSBuild) | |
| MscGen | [hello-mscgen.msc](more/m/hello-mscgen.msc) | Yes | No | No | | | |
| MSG | [hello-msg.msg](esolang/m/hello-msg.msg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/MSG) · copied |
| MSX BASIC | [hello-msx-basic.asc](hello-msx-basic.asc) | No | Yes | No | [it](https://it.wikipedia.org/wiki/MSX_BASIC) | [en](https://en.wikipedia.org/wiki/MSX_BASIC) | |
| MUF (Multi-User Forth) | [hello-muf.muf](more/m/hello-muf.muf) | No | Yes | No | | | |
| MultiStacker | [hello-multistacker.stkr](esolang/m/hello-multistacker.stkr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MultiStacker) · adapted |
| MUMPS | [hello-mumps.m](hello-mumps.m) | No | Yes | No | [it](https://it.wikipedia.org/wiki/MUMPS) | [en](https://en.wikipedia.org/wiki/MUMPS) | |
| MuPAD | [hello-mupad.mu](more/m/hello-mupad.mu) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/MuPAD) | |
| Muppp | [hello-muppp.muppp](esolang/m/hello-muppp.muppp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Muppp) · adapted |
| Murex | [hello-murex.mx](hello-murex.mx) | Yes | Yes | No | | | |
| Muriel | [hello-muriel.muriel](esolang/m/hello-muriel.muriel) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Muriel) · copied |
| Mustache | [hello-mustache.mustache](more/m/hello-mustache.mustache) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Mustache_%28template_system%29) | |
| Mutzerium | [hello-mutzerium.mutzerium](esolang/m/hello-mutzerium.mutzerium) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mutzerium) · copied |
| MyDef | [hello-mydef.def](more/m/hello-mydef.def) | No | Yes | No | | | |
| MyrtleScript | [hello-myrtlescript.myrtle](more/m/hello-myrtlescript.myrtle) | No | Yes | No | | | |
| MyScript | [hello-myscript.myscript](esolang/m/hello-myscript.myscript) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/MyScript) · adapted |
| MySQL | [hello-mysql.sql](more/m/hello-mysql.sql) | Yes | | No | [it](https://it.wikipedia.org/wiki/MySQL) | [en](https://en.wikipedia.org/wiki/MySQL) | |
| Mystery | [hello-mystery.mystery](esolang/m/hello-mystery.mystery) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Mystery) · copied |
| Myth | [hello-myth.myth](esolang/m/hello-myth.myth) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Myth) · adapted |
| Mythryl | [hello-mythryl.my](hello-mythryl.my) | No | Yes | No | | | |
| Mеmоrу | [hello-memory.memory](esolang/m/hello-memory.memory) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/M%D0%B5m%D0%BEr%D1%83) · adapted |
| <a name="letter-n"></a>Nabd | [hello-nabd.nabd](esolang/n/hello-nabd.nabd) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nabd) · copied |
| Nanoquery | [hello-nanoquery.nq](more/n/hello-nanoquery.nq) | No | Yes | No | | | |
| Natural | [hello-natural.nsp](hello-natural.nsp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ADABAS) | |
| naz | [hello-naz.naz](esolang/n/hello-naz.naz) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Naz) · adapted |
| NB | [hello-nb.nb](esolang/n/hello-nb.nb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NB) · adapted |
| NCL | [hello-ncl.ncl](hello-ncl.ncl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Centro_nazionale_per_gli_studi_atmosferici_degli_Stati_Uniti_d'America) | [en](https://en.wikipedia.org/wiki/National_Center_for_Atmospheric_Research) | |
| Neat | [hello-neat.nt](more/n/hello-neat.nt) | No | Yes | No | | | |
| Nebulang | [hello-nebulang.nebulang](esolang/n/hello-nebulang.nebulang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nebulang) · copied |
| Neko | [hello-neko.neko](hello-neko.neko) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/NekoVM) | |
| Nemerle | [hello-nemerle.n](hello-nemerle.n) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Nemerle) | |
| NetRexx | [hello-netrexx.nrx](hello-netrexx.nrx) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/NetRexx) | |
| Neurosis | [hello-neurosis.neurosis](esolang/n/hello-neurosis.neurosis) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Neurosis) · adapted |
| Never | [hello-never.nev](hello-never.nev) | Yes | Yes | No | | | |
| NeverGonna | [hello-nevergonna.nevergonna](esolang/n/hello-nevergonna.nevergonna) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NeverGonna) · adapted |
| Nevermind | [hello-nevermind.neverm](esolang/n/hello-nevermind.neverm) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Nevermind) · adapted |
| newLISP | [hello-newlisp.nl](hello-newlisp.nl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/NewLISP) | [en](https://en.wikipedia.org/wiki/NewLISP) | |
| NEWS | [hello-news.news](esolang/n/hello-news.news) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NEWS) · adapted |
| NewtonScript | [hello-newtonscript.nwt](hello-newtonscript.nwt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/NewtonScript) | |
| nginx configuration | [hello-nginx.conf](more/n/hello-nginx.conf) | Yes | | No | [it](https://it.wikipedia.org/wiki/Nginx) | [en](https://en.wikipedia.org/wiki/Nginx) | |
| NGS (Next Generation Shell) | [hello-ngs.ngs](more/n/hello-ngs.ngs) | Yes | Yes | No | | | |
| Ni | [hello-ni.nic](esolang/n/hello-ni.nic) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ni) · adapted |
| Nial | [hello-nial.ndf](hello-nial.ndf) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Nial) | |
| Nickel | [hello-nickel.ncl](hello-nickel.ncl) | Yes | Yes | No | | | |
| Nickle | [hello-nickle.5c](hello-nickle.5c) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Keith_Packard) | |
| Niflheim | [hello-niflheim.niflheim](esolang/n/hello-niflheim.niflheim) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Niflheim) · adapted |
| Nim | [hello-nim.nim](hello-nim.nim) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Nim_%28programming_language%29) | |
| Nine | [hello-nine.nine](esolang/n/hello-nine.nine) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nine) · adapted |
| Ninja | [hello-ninja.ninja](hello-ninja.ninja) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Ninja_%28build_system%29) | |
| Nit | [hello-nit.nit](hello-nit.nit) | No | Yes | No | | | |
| Nix | [hello-nix.nix](hello-nix.nix) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Nix_%28package_manager%29) | |
| NLP++ | [hello-nlp-plus-plus.nlp](more/n/hello-nlp-plus-plus.nlp) | No | Yes | No | | | |
| NO WAY? NO WAY! | [hello-no-way.noway](esolang/n/hello-no-way.noway) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NO_WAY%3F_NO_WAY%21) · copied |
| №28 | [hello-numero-28.numero28](esolang/n/hello-numero-28.numero28) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%E2%84%9628) · adapted |
| noCap | [hello-nocap.nocap](esolang/n/hello-nocap.nocap) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NoCap) · adapted |
| NoComment | [hello-nocomment.noc](esolang/n/hello-nocomment.noc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NoComment) · adapted |
| NoError | [hello-noerror.noerror](esolang/n/hello-noerror.noerror) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/NoError) · adapted |
| Nom | [hello-nom.nom](more/n/hello-nom.nom) | No | Yes | No | | | |
| Nomad | [hello-nomad.nomad](esolang/n/hello-nomad.nomad) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Nomad) · adapted |
| Nondescript | [hello-nondescript.ndsc](esolang/n/hello-nondescript.ndsc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nondescript) · adapted |
| Nonstraightforward | [hello-nonstraightforward.nstrfwd](esolang/n/hello-nonstraightforward.nstrfwd) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nonstraightforward) · copied |
| nope | [hello-nope.nope](esolang/n/hello-nope.nope) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nope) · adapted |
| Nope! | [hello-nope-bang.nopebang](esolang/n/hello-nope-bang.nopebang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nope%21) · adapted |
| Nor-Graf | [hello-nor-graf.norgraf](esolang/n/hello-nor-graf.norgraf) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Nor-Graf) · adapted |
| NoRAL | [hello-noral.noral](esolang/n/hello-noral.noral) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/NoRAL) · adapted |
| Not Python | [hello-not-python.notpython](esolang/n/hello-not-python.notpython) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Not_Python) · copied |
| NOTE | [hello-note.note](esolang/n/hello-note.note) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NOTE) · copied |
| noweb | [hello-noweb.nw](hello-noweb.nw) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Noweb) | |
| NQP | [hello-nqp.nqp](hello-nqp.nqp) | Yes | Yes | No | | | |
| Nqubl | [hello-nqubl.nqubl](esolang/n/hello-nqubl.nqubl) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Nqubl) · copied |
| NSE (Nmap Scripting Engine) | [hello-nse.nse](more/n/hello-nse.nse) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Nmap) | [en](https://en.wikipedia.org/wiki/Nmap) | |
| NSIS | [hello-nsis.nsi](hello-nsis.nsi) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Nullsoft#Nullsoft_Scriptable_Install_System) | |
| NTCM | [hello-ntcm.ntcm](esolang/n/hello-ntcm.ntcm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NTCM) · copied |
| Nu (Objective-C Lisp) | [hello-nu-lisp.nu](more/n/hello-nu-lisp.nu) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Nu_%28programming_language%29) | |
| NULL-NONE NOTHING | [hello-null-none-nothing.nullnonenothing](esolang/n/hello-null-none-nothing.nullnonenothing) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/NULL-NONE_NOTHING) · adapted |
| Numbat | [hello-numbat.nbt](more/n/hello-numbat.nbt) | Yes | Yes | No | | | |
| Numberfuck | [hello-numberfuck.numberfuck](esolang/n/hello-numberfuck.numberfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Numberfuck) · adapted |
| Numberix | [hello-numberix.numberix](esolang/n/hello-numberix.numberix) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Numberix) · adapted |
| Numbers | [hello-numbers.nums](esolang/n/hello-numbers.nums) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Numbers) · adapted |
| Numeric | [hello-numeric.numeric](esolang/n/hello-numeric.numeric) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Numeric) · adapted |
| Numeric Batch | [hello-numeric-batch.bat](esolang/n/hello-numeric-batch.bat) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Numeric_Batch) · adapted |
| Numflow | [hello-numflow.nf](esolang/n/hello-numflow.nf) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Numflow) · adapted |
| NumSym | [hello-numsym.numsym](esolang/n/hello-numsym.numsym) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/NumSym) · adapted |
| Nunjucks | [hello-nunjucks.njk](hello-nunjucks.njk) | Yes | Yes | No | | | |
| Nushell | [hello-nushell.nu](hello-nushell.nu) | Yes | Yes | No | | | |
| Nutmeg (ngspice) | [hello-nutmeg.cir](more/n/hello-nutmeg.cir) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Ngspice) | |
| Nutt | [hello-nutt.nutt](more/n/hello-nutt.nutt) | No | Yes | No | | | |
| nya&#126; | [hello-nya.nya](esolang/n/hello-nya.nya) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Nya%7E) · copied |
| Nya&#126;&#42;kwrgsfish+-HQ9&#96;&#58;'&#34;rbtAzxdi8 | [hello-nya-kwrgsfish-hq9.nyatc](esolang/n/hello-nya-kwrgsfish-hq9.nyatc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nya%7E%2Akwrgsfish%2B-HQ9%60:%27%22rbtAzxdi8) · copied |
| nya&#126;rgs | [hello-nyargs.nyargs](esolang/n/hello-nyargs.nyargs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nya%7Ergs) · adapted |
| NyaScript | [hello-nyascript.nyascript](esolang/n/hello-nyascript.nyascript) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/NyaScript) · adapted |
| Nybbleist | [hello-nybbleist.nybbleist](esolang/n/hello-nybbleist.nybbleist) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nybbleist) · adapted |
| Nymal | [hello-nymal.nymal](esolang/n/hello-nymal.nymal) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Nymal) · adapted |
| Nyquist | [hello-nyquist.lsp](hello-nyquist.lsp) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Nyquist_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Nyquist_%28programming_language%29) | |
| <a name="letter-o"></a>O | [hello-o.ogc](esolang/o/hello-o.ogc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/O) · adapted |
| O(א₀) | [hello-o-aleph-null.oalephnull](esolang/o/hello-o-aleph-null.oalephnull) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/O%28%D7%90%E2%82%80%29) · adapted |
| Oak | [hello-oak.oak](esolang/o/hello-oak.oak) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Oak) · adapted |
| Oak (oaklang.org) | [hello-oaklang.oak](more/o/hello-oaklang.oak) | Yes | Yes | No | | | |
| Oberon-07 | [hello-oberon-07.obn](hello-oberon-07.obn) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Oberon_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Oberon_%28programming_language%29) | |
| Oberon-2 | [hello-oberon-2.ob2](hello-oberon-2.ob2) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Oberon-2) | |
| Objeck | [hello-objeck.obs](hello-objeck.obs) | No | Yes | No | | | |
| Object (programming language) | [hello-object.object](esolang/o/hello-object.object) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Object_%28programming_language%29) · adapted |
| Object Icon | [hello-object-icon.icn](more/o/hello-object-icon.icn) | No | Yes | No | | | |
| Object oriented Thue | [hello-object-oriented-thue.oot](esolang/o/hello-object-oriented-thue.oot) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Object_oriented_Thue) · adapted |
| Objective-C | [hello-objective-c.m](hello-objective-c.m) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Objective-C) | [en](https://en.wikipedia.org/wiki/Objective-C) | |
| Objective-C++ | [hello-objective-cpp.mm](hello-objective-cpp.mm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Objective-C) | [en](https://en.wikipedia.org/wiki/Objective-C) | |
| ObjLang | [hello-objlang.objlang](esolang/o/hello-objlang.objlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ObjLang) · adapted |
| OCaml | [hello-ocaml.ml](hello-ocaml.ml) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/OCaml) | [en](https://en.wikipedia.org/wiki/OCaml) | |
| ocamllex | [hello-ocamllex.mll](hello-ocamllex.mll) | Yes | Yes | No | | | |
| ocamlyacc | [hello-ocamlyacc.mly](more/o/hello-ocamlyacc.mly) | Yes | Yes | No | | | |
| occam | [hello-occam.occ](hello-occam.occ) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Occam_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Occam_%28programming_language%29) | |
| Odin | [hello-odin.odin](hello-odin.odin) | Yes | Yes | No | | | |
| Offset | [hello-offset.offset](esolang/o/hello-offset.offset) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Offset) · adapted |
| Oforth | [hello-oforth.of](hello-oforth.of) | No | Yes | No | | | |
| Ogú | [hello-ogu.ogu](esolang/o/hello-ogu.ogu) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Og%C3%BA) · adapted |
| Oh, fuck! | [hello-oh-fuck.ohfuck](esolang/o/hello-oh-fuck.ohfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Oh,_fuck%21) · copied |
| OIL | [hello-oil.oil](esolang/o/hello-oil.oil) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/OIL) · adapted |
| oksh | [hello-oksh.ksh](more/o/hello-oksh.ksh) | Yes | Yes | No | | | |
| Ol (Otus Lisp) | [hello-ol.ol](more/o/hello-ol.ol) | Yes | Yes | No | | | |
| Oli | [hello-oli.oli](more/o/hello-oli.oli) | No | Yes | No | | | |
| OLNMLN | [hello-olnmln.olnmln](esolang/o/hello-olnmln.olnmln) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/OLNMLN) · adapted |
| Omegaplex | [hello-omegaplex.omegaplex](esolang/o/hello-omegaplex.omegaplex) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Omegaplex) · adapted |
| Omgrofl | [hello-omgrofl.omgrofl](hello-omgrofl.omgrofl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Omgrofl) · adapted |
| Omicron | [hello-omicron.omi](esolang/o/hello-omicron.omi) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Omicron) · adapted |
| One Command Programming Language(OCPL) | [hello-one-command-programming-language.ocpl](esolang/o/hello-one-command-programming-language.ocpl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/One_Command_Programming_Language%28OCPL%29) · adapted |
| OneFuck | [hello-onefuck.onefuck](esolang/o/hello-onefuck.onefuck) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/OneFuck) · adapted |
| Onyx (PostScript family) | [hello-onyx-stack.nx](more/o/hello-onyx-stack.nx) | No | Yes | No | | | |
| Onyx (WebAssembly) | [hello-onyx.onyx](more/o/hello-onyx.onyx) | No | Yes | No | | | |
| ooc | [hello-ooc.ooc](more/o/hello-ooc.ooc) | No | Yes | No | | | |
| ooh | [hello-ooh.ooh](esolang/o/hello-ooh.ooh) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Ooh) · adapted |
| Ook! | [hello-ook.ook](hello-ook.ook) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Esoteric_programming_language#Parody_and_spoof) | [Esolang](https://esolangs.org/wiki/Ook%21) · adapted |
| OOLANG | [hello-oolang.oolang](esolang/o/hello-oolang.oolang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/OOLANG) · adapted |
| OOTPL | [hello-ootpl.ootpl](esolang/o/hello-ootpl.ootpl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/OOTPL) · adapted |
| Op | [hello-op.op](esolang/o/hello-op.op) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Op) · adapted |
| Opcode | [hello-opcode.opcode](esolang/o/hello-opcode.opcode) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Opcode) · adapted |
| Open Object Rexx | [hello-oorexx.rex](more/o/hello-oorexx.rex) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Object_REXX) | [en](https://en.wikipedia.org/wiki/Object_REXX) | |
| OpenCL C | [hello-opencl.cl](hello-opencl.cl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/OpenCL) | [en](https://en.wikipedia.org/wiki/OpenCL) | |
| OpenEdge ABL (Progress) | [hello-openedge-abl.p](hello-openedge-abl.p) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/OpenEdge_Advanced_Business_Language) | |
| OpenLisp | [hello-openlisp.lsp](more/o/hello-openlisp.lsp) | No | Yes | No | | | |
| OpenSCAD | [hello-openscad.scad](hello-openscad.scad) | No | Yes | No | [it](https://it.wikipedia.org/wiki/OpenSCAD) | [en](https://en.wikipedia.org/wiki/OpenSCAD) | |
| OPL | [hello-opl.opl](hello-opl.opl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Open_Programming_Language) | |
| OPL (CPLEX) | [hello-opl-cplex.mod](more/o/hello-opl-cplex.mod) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Optimization_Programming_Language) | |
| OPML | [hello-opml.opml](more/o/hello-opml.opml) | Yes | No | No | [it](https://it.wikipedia.org/wiki/OPML) | [en](https://en.wikipedia.org/wiki/OPML) | |
| OPS5 | [hello-ops5.ops](hello-ops5.ops) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/OPS5) | |
| Org mode | [hello-org-mode.org](hello-org-mode.org) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Org-mode) | |
| ORK | [hello-ork.ork](esolang/o/hello-ork.ork) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ORK) · copied |
| Orthagonal | [hello-orthagonal.orthagonal](esolang/o/hello-orthagonal.orthagonal) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Orthagonal) · adapted |
| OSE | [hello-ose.ose](esolang/o/hello-ose.ose) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/OSE) · adapted |
| OUI | [hello-oui.oui](esolang/o/hello-oui.oui) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/OUI) · adapted |
| Ouroboros | [hello-ouroboros.ouroboros](esolang/o/hello-ouroboros.ouroboros) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ouroboros) · adapted |
| Output | [hello-output.output](esolang/o/hello-output.output) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Output) · adapted |
| Owl Lisp | [hello-owl-lisp.scm](more/o/hello-owl-lisp.scm) | No | Yes | No | | | |
| Ox | [hello-ox.ox](more/o/hello-ox.ox) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Ox_%28programming_language%29) | |
| OxygenBasic | [hello-oxygenbasic.o2bas](more/o/hello-oxygenbasic.o2bas) | No | Yes | No | | | |
| Oxygene | [hello-oxygene.pas](hello-oxygene.pas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Oxygene_%28linguaggio%29) | [en](https://en.wikipedia.org/wiki/Oxygene_%28programming_language%29) | |
| Oz (Mozart) | [hello-oz.oz](hello-oz.oz) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Oz_%28programming_language%29) | |
| Ozone | [hello-ozone.ozone](esolang/o/hello-ozone.ozone) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Ozone) · adapted |
| <a name="letter-p"></a>P | [hello-p.p](esolang/p/hello-p.p) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/P) · adapted |
| P1eq | [hello-p1eq.p1eq](esolang/p/hello-p1eq.p1eq) | No | | Yes | | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#Arithmetic-based_Turing-complete_machines) | [Esolang](https://esolangs.org/wiki/P1eq) · adapted |
| Pab | [hello-pab.pab](esolang/p/hello-pab.pab) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Pab) · adapted |
| PAC | [hello-pac.pac](esolang/p/hello-pac.pac) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PAC) · adapted |
| Packlang | [hello-packlang.packlang](esolang/p/hello-packlang.packlang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Packlang) · adapted |
| Pain | [hello-pain.pain](esolang/p/hello-pain.pain) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pain) · adapted |
| Pair | [hello-pair.txt](esolang/p/hello-pair.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pair) · adapted |
| Pairpointing | [hello-pairpointing.pairpointing](esolang/p/hello-pairpointing.pairpointing) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pairpointing) · copied |
| Palette | [hello-palette.palette](esolang/p/hello-palette.palette) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Palette) · adapted |
| Palindrome (language) | [hello-palindrome.palindrome](esolang/p/hello-palindrome.palindrome) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Palindrome_%28language%29) · adapted |
| Pancake | [hello-pancake.pancake](esolang/p/hello-pancake.pancake) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Pancake) · adapted |
| Pancake Stack | [hello-pancake-stack.pancakestack](esolang/p/hello-pancake-stack.pancakestack) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pancake_Stack) · adapted |
| Pancode | [hello-pancode.pancode](esolang/p/hello-pancode.pancode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pancode) · copied |
| Papyrus (Skyrim) | [hello-papyrus.psc](more/p/hello-papyrus.psc) | No | Yes | No | | | |
| Parenthesis Hell | [hello-parenthesis-hell.parenthesishell](esolang/p/hello-parenthesis-hell.parenthesishell) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Parenthesis_Hell) · adapted |
| Parenthesys | [hello-parenthesys.parenthesys](esolang/p/hello-parenthesys.parenthesys) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Parenthesys) · copied |
| Parenthetic | [hello-parenthetic.p](esolang/p/hello-parenthetic.p) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Parenthetic) · adapted |
| PARI/GP | [hello-pari-gp.gp](hello-pari-gp.gp) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/PARI%2FGP) | |
| Parnassus | [hello-parnassus.parnassus](esolang/p/hello-parnassus.parnassus) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Parnassus) · adapted |
| Parrot PIR | [hello-parrot-pir.pir](hello-parrot-pir.pir) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Parrot_intermediate_representation) | |
| Partitioned | [hello-partitioned.partitioned](esolang/p/hello-partitioned.partitioned) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Partitioned) · adapted |
| Pascal | [hello-pascal.pas](hello-pascal.pas) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Pascal_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Pascal_%28programming_language%29) | |
| PascalABC.NET | [hello-pascalabc-net.pas](more/p/hello-pascalabc-net.pas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PascalABC.NET) | |
| PASM (Parrot assembly) | [hello-pasm.pasm](more/p/hello-pasm.pasm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Parrot_assembly_language) | |
| Past Tense | [hello-past-tense.pasttense](esolang/p/hello-past-tense.pasttense) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Past_Tense) · adapted |
| Path | [hello-path.path](esolang/p/hello-path.path) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Path) · adapted |
| Pawn | [hello-pawn.pwn](hello-pawn.pwn) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Pawn_%28linguaggio%29) | | |
| pbrain | [hello-pbrain.pbrain](esolang/p/hello-pbrain.pbrain) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pbrain) |
| PDA-er | [hello-pda-er.pdaer](esolang/p/hello-pda-er.pdaer) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/PDA-er) · copied |
| PDAsephone | [hello-pdasephone.pdasephone](esolang/p/hello-pdasephone.pdasephone) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PDAsephone) · adapted |
| PDF | [hello-pdf.pdf](hello-pdf.pdf) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Portable_Document_Format) | [en](https://en.wikipedia.org/wiki/PDF) | |
| Pebble | [hello-pebble.peb](more/p/hello-pebble.peb) | No | Yes | No | | | |
| Peggy | [hello-peggy.peggy](hello-peggy.peggy) | No | Yes | No | | | |
| PeopleCode | [hello-peoplecode.ppl](more/p/hello-peoplecode.ppl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PeopleCode) | |
| Pep &#38; Chz | [hello-pep-and-chz.pepandchz](esolang/p/hello-pep-and-chz.pepandchz) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pep_%26_Chz) · adapted |
| Pepe | [hello-pepe.pepe](esolang/p/hello-pepe.pepe) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pepe) · adapted |
| Pepsi in a Coca-Cola Glass | [hello-pepsi-in-a-coca-cola-glass.piaccg](esolang/p/hello-pepsi-in-a-coca-cola-glass.piaccg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Pepsi_in_a_Coca-Cola_Glass) · adapted |
| PepsiScript | [hello-pepsiscript.pepsi](more/p/hello-pepsiscript.pepsi) | No | Yes | No | | | |
| Peri | [hello-peri.upu](more/p/hello-peri.upu) | No | Yes | No | | | |
| Perl | [hello-perl.pl](hello-perl.pl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Perl) | [en](https://en.wikipedia.org/wiki/Perl) | [Esolang](https://esolangs.org/wiki/Perl) |
| Pewlang | [hello-pewlang.pewlang](esolang/p/hello-pewlang.pewlang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pewlang) · adapted |
| Peylang | [hello-peylang.pey](more/p/hello-peylang.pey) | No | Yes | No | | | |
| PhantomPL | [hello-phantompl.phantompl](esolang/p/hello-phantompl.phantompl) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/PhantomPL) · adapted |
| Pharo | [hello-pharo.st](more/p/hello-pharo.st) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Pharo) | |
| PhD | [hello-phd.txt](esolang/p/hello-phd.txt) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/PhD) · adapted |
| Phel | [hello-phel.phel](hello-phel.phel) | No | Yes | No | | | |
| Phi | [hello-phi.phi](esolang/p/hello-phi.phi) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Phi) · adapted |
| Phile | [hello-phile.phile](esolang/p/hello-phile.phile) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Phile) · adapted |
| Phix | [hello-phix.exw](hello-phix.exw) | No | Yes | No | | | |
| PHL | [hello-phl.phl](more/p/hello-phl.phl) | No | Yes | No | | | |
| PHL 1.0 | [hello-phl-1-0.phl](esolang/p/hello-phl-1-0.phl) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/PHL_1.0) · adapted |
| PHP | [hello-php.php](hello-php.php) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PHP) | [en](https://en.wikipedia.org/wiki/PHP) | |
| Phurb | [hello-phurb.phurb](esolang/p/hello-phurb.phurb) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Phurb) · adapted |
| PIC | [hello-pic.pic](hello-pic.pic) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/PIC_%28markup_language%29) | |
| Picat | [hello-picat.pi](hello-picat.pi) | Yes | Yes | No | | | |
| Pick BASIC | [hello-pick-basic.bp](hello-pick-basic.bp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Pick_operating_system) | |
| Pico | [hello-pico.pico](esolang/p/hello-pico.pico) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pico) · adapted |
| PICO-8 | [hello-pico-8.p8](hello-pico-8.p8) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PICO-8) | |
| PicoLisp | [hello-picolisp.l](hello-picolisp.l) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/PicoLisp) | |
| Pict | [hello-pict.pi](hello-pict.pi) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Pict_%28programming_language%29) | |
| Pieces | [hello-pieces.pieces](esolang/p/hello-pieces.pieces) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pieces) · adapted |
| Piet | [hello-piet.png](hello-piet.png) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Esoteric_programming_language#Piet) | [Esolang](https://esolangs.org/wiki/Piet) |
| pigs | [hello-pigs-warzokernst135.pigs](esolang/p/hello-pigs-warzokernst135.pigs) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Pigs) · adapted |
| PIGS | [hello-pigs.pigs](esolang/p/hello-pigs.pigs) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PIGS) · copied |
| Pikalang | [hello-pikalang.pokeball](hello-pikalang.pokeball) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pikalang) · adapted |
| Pike | [hello-pike.pike](hello-pike.pike) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Pike_%28programming_language%29) | |
| Pile | [hello-pile.pile](esolang/p/hello-pile.pile) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Pile) · adapted |
| PILOT | [hello-pilot.pilot](hello-pilot.pilot) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PILOT) | |
| Pineapple on Pizza | [hello-pineapple-on-pizza.pineappleonpizza](esolang/p/hello-pineapple-on-pizza.pineappleonpizza) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pineapple_on_Pizza) · adapted |
| PingPong | [hello-pingpong.pingpong](esolang/p/hello-pingpong.pingpong) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PingPong) · adapted |
| Pip | [hello-pip.pip](hello-pip.pip) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pip) |
| Piping | [hello-piping.piping](esolang/p/hello-piping.piping) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Piping) · adapted |
| Piquant | [hello-piquant.piquant](esolang/p/hello-piquant.piquant) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Piquant) · adapted |
| Pit | [hello-pit.pit](esolang/p/hello-pit.pit) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pit) · copied |
| pith | [hello-pith.ph](esolang/p/hello-pith.ph) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pith) · adapted |
| Pixilang | [hello-pixilang.pixi](more/p/hello-pixilang.pixi) | No | Yes | No | | | |
| Pizza Delivery | [hello-pizza-delivery.pizzadelivery](esolang/p/hello-pizza-delivery.pizzadelivery) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Pizza_Delivery) · adapted |
| Pkl | [hello-pkl.pkl](hello-pkl.pkl) | Yes | Yes | No | | | |
| PL/I | [hello-pli.pli](hello-pli.pli) | No | Yes | No | [it](https://it.wikipedia.org/wiki/PL%2FI) | [en](https://en.wikipedia.org/wiki/PL%2FI) | |
| PL/M | [hello-pl-m.plm](hello-pl-m.plm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/PL/M) | [en](https://en.wikipedia.org/wiki/PL/M) | |
| PL/Perl | [hello-plperl.sql](more/p/hello-plperl.sql) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PL/Perl) | |
| PL/pgSQL | [hello-plpgsql.sql](hello-plpgsql.sql) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PL/pgSQL) | [en](https://en.wikipedia.org/wiki/PL/pgSQL) | |
| PL/Python | [hello-plpython.sql](more/p/hello-plpython.sql) | No | Yes | No | | | |
| PL/SQL | [hello-plsql.pls](hello-plsql.pls) | No | Yes | No | [it](https://it.wikipedia.org/wiki/PL%2FSQL) | [en](https://en.wikipedia.org/wiki/PL%2FSQL) | |
| PL/Tcl | [hello-pltcl.sql](more/p/hello-pltcl.sql) | No | Yes | No | | | |
| Plain English | [hello-plain-english.txt](more/p/hello-plain-english.txt) | No | Yes | No | | | |
| Planes | [hello-planes.planes](esolang/p/hello-planes.planes) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Planes) · adapted |
| PlantUML | [hello-plantuml.puml](more/p/hello-plantuml.puml) | Yes | | No | | [en](https://en.wikipedia.org/wiki/PlantUML) | |
| Platts | [hello-platts.platts](esolang/p/hello-platts.platts) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Platts) · adapted |
| Playerlang | [hello-playerlang.playerlang](esolang/p/hello-playerlang.playerlang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Playerlang) · adapted |
| Plea | [hello-plea.plea](esolang/p/hello-plea.plea) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Plea) · adapted |
| plts | [hello-plts.plts](esolang/p/hello-plts.plts) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Plts) · adapted |
| Plumlang | [hello-plumlang.plum](more/p/hello-plumlang.plum) | No | Yes | No | | | |
| PlusOrOutput | [hello-plusoroutput.plusoroutput](esolang/p/hello-plusoroutput.plusoroutput) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/PlusOrOutput) · adapted |
| Pluto | [hello-pluto.pluto](more/p/hello-pluto.pluto) | No | Yes | No | | | |
| PNID | [hello-pnid.pnid](esolang/p/hello-pnid.pnid) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PNID) · adapted |
| Pod | [hello-pod.pod](hello-pod.pod) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Plain_Old_Documentation) | |
| POGAACK | [hello-pogaack.pogaack](hello-pogaack.pogaack) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/POGAACK) |
| PoGo | [hello-pogo.pogo](esolang/p/hello-pogo.pogo) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PoGo) · copied |
| Point | [hello-point.pnt](esolang/p/hello-point.pnt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Point) · adapted |
| PointerB | [hello-pointerb.pointerb](esolang/p/hello-pointerb.pointerb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PointerB) · adapted |
| PointerTape | [hello-pointertape.pointertape](esolang/p/hello-pointertape.pointertape) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/PointerTape) · copied |
| Pointing | [hello-pointing.pointing](esolang/p/hello-pointing.pointing) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pointing) · copied |
| Pointless. | [hello-pointless.pointless](esolang/p/hello-pointless.pointless) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pointless.) · adapted |
| Pointstack | [hello-pointstack.pointstack](esolang/p/hello-pointstack.pointstack) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Pointstack) · adapted |
| Pointy | [hello-pointy.pointy](esolang/p/hello-pointy.pointy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pointy) · copied |
| Poison | [hello-poison.poison](esolang/p/hello-poison.poison) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Poison) · adapted |
| Polynomix | [hello-polynomix.plx](esolang/p/hello-polynomix.plx) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Polynomix) · copied |
| Pony | [hello-pony.pony](hello-pony.pony) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Pony_%28programming_language%29) | |
| Poohbear | [hello-poohbear.pb](esolang/p/hello-poohbear.pb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Poohbear) · adapted |
| POP-11 | [hello-pop-11.p](hello-pop-11.p) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/POP-11) | |
| PopFuck | [hello-popfuck.popfuck](esolang/p/hello-popfuck.popfuck) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/PopFuck) · copied |
| Pops Are Overrated | [hello-pops-are-overrated.popsareoverrated](esolang/p/hello-pops-are-overrated.popsareoverrated) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pops_Are_Overrated) · adapted |
| Portable Standard Lisp | [hello-psl.sl](more/p/hello-psl.sl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Portable_Standard_Lisp) | |
| Ports | [hello-ports.ports](esolang/p/hello-ports.ports) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ports) · adapted |
| Portugol | [hello-portugol.por](more/p/hello-portugol.por) | No | Yes | No | | | |
| POSIX shell | [hello-sh.sh](hello-sh.sh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Bourne_shell) | [en](https://en.wikipedia.org/wiki/Bourne_shell) | |
| Posthumousfuck | [hello-posthumousfuck.posthumousfuck](esolang/p/hello-posthumousfuck.posthumousfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Posthumousfuck) · adapted |
| PostScript | [hello-postscript.ps](hello-postscript.ps) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PostScript) | [en](https://en.wikipedia.org/wiki/PostScript) | |
| PostScriptum | [hello-postscriptum.postscriptum](esolang/p/hello-postscriptum.postscriptum) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PostScriptum) · adapted |
| Potato salad | [hello-potato-salad.sps](esolang/p/hello-potato-salad.sps) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Potato_salad) · adapted |
| potatoscript | [hello-potatoscript.potatoscript](esolang/p/hello-potatoscript.potatoscript) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Potatoscript) · adapted |
| Potion | [hello-potion.pn](hello-potion.pn) | No | Yes | No | | | |
| POV-Ray | [hello-pov-ray.pov](hello-pov-ray.pov) | No | Yes | No | [it](https://it.wikipedia.org/wiki/POV-Ray) | [en](https://en.wikipedia.org/wiki/POV-Ray) | |
| Power Query M | [hello-power-query.pq](hello-power-query.pq) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Power_Query) | [en](https://en.wikipedia.org/wiki/Power_Query) | |
| PowerBASIC | [hello-powerbasic.bas](hello-powerbasic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PowerBASIC) | |
| Powerlist | [hello-powerlist.powerlist](esolang/p/hello-powerlist.powerlist) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Powerlist) · adapted |
| PowerScript (PowerBuilder) | [hello-powerscript.srs](more/p/hello-powerscript.srs) | No | Yes | No | [it](https://it.wikipedia.org/wiki/PowerBuilder) | [en](https://en.wikipedia.org/wiki/PowerBuilder) | |
| PowerShell | [hello-powershell.ps1](hello-powershell.ps1) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PowerShell) | [en](https://en.wikipedia.org/wiki/PowerShell) | |
| Poy | [hello-poy.poy](esolang/p/hello-poy.poy) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Poy) · adapted |
| Praat | [hello-praat.praat](more/p/hello-praat.praat) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Praat) | [en](https://en.wikipedia.org/wiki/Praat) | |
| Premake | [hello-premake.lua](more/p/hello-premake.lua) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Premake) | |
| Preproc | [hello-preproc.preproc](esolang/p/hello-preproc.preproc) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Preproc) · copied |
| PRG | [hello-prg.prg](esolang/p/hello-prg.prg) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/PRG) · adapted |
| PriLogic | [hello-prilogic.prilogic](esolang/p/hello-prilogic.prilogic) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/PriLogic) · copied |
| Print | [hello-print.print](esolang/p/hello-print.print) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Print) · adapted |
| Print Function Deluxe | [hello-print-function-deluxe.pfd](esolang/p/hello-print-function-deluxe.pfd) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Print_Function_Deluxe) · adapted |
| Problemang Sikat | [hello-problemang-sikat.problemangsikat](esolang/p/hello-problemang-sikat.problemangsikat) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Problemang_Sikat) · copied |
| Procedural Footnote Language | [hello-procedural-footnote-language.pfl](esolang/p/hello-procedural-footnote-language.pfl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Procedural_Footnote_Language) · copied |
| Procedure | [hello-procedure.procedure](esolang/p/hello-procedure.procedure) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Procedure) · adapted |
| Processing | [hello-processing.pde](hello-processing.pde) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Processing) | [en](https://en.wikipedia.org/wiki/Processing) | |
| ProDOS | [hello-prodos.pdos](more/p/hello-prodos.pdos) | No | Yes | No | | | |
| Prolix | [hello-prolix.prlx](esolang/p/hello-prolix.prlx) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Prolix) · adapted |
| Prolog | [hello-prolog.pro](hello-prolog.pro) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Prolog) | [en](https://en.wikipedia.org/wiki/Prolog) | |
| PROMAL | [hello-promal.s](hello-promal.s) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PROMAL) | |
| Promela | [hello-promela.pml](hello-promela.pml) | Yes | No | No | [it](https://it.wikipedia.org/wiki/PROMELA) | [en](https://en.wikipedia.org/wiki/Promela) | |
| Protogen | [hello-protogen.protogen](esolang/p/hello-protogen.protogen) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Protogen) · adapted |
| PSTF | [hello-pstf.pstf](esolang/p/hello-pstf.pstf) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/PSTF) · adapted |
| PTSL | [hello-ptsl.ptsl](esolang/p/hello-ptsl.ptsl) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/PTSL) · adapted |
| Pug | [hello-pug.pug](hello-pug.pug) | No | Yes | No | | | |
| Punctuation | [hello-punctuation.punctuation](esolang/p/hello-punctuation.punctuation) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Punctuation) · adapted |
| Punktuation | [hello-punktuation.punktuation](esolang/p/hello-punktuation.punktuation) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Punktuation) · adapted |
| Puppet | [hello-puppet.pp](hello-puppet.pp) | Yes | | No | | [en](https://en.wikipedia.org/wiki/Puppet_%28software%29) | |
| Pure | [hello-pure.pure](hello-pure.pure) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Pure_%28programming_language%29) | |
| Pure (esolang) | [hello-pure-esolang.pure](esolang/p/hello-pure-esolang.pure) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pure) · adapted |
| Pure Data | [hello-pure-data.pd](hello-pure-data.pd) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Pure_Data) | [en](https://en.wikipedia.org/wiki/Pure_Data) | |
| PureBasic | [hello-purebasic.pb](hello-purebasic.pb) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PureBasic) | |
| PureScript | [hello-purescript.purs](hello-purescript.purs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/PureScript) | |
| PureStack | [hello-purestack.purestack](esolang/p/hello-purestack.purestack) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/PureStack) · adapted |
| Purl | [hello-purl.purl](esolang/p/hello-purl.purl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Purl) · copied |
| PUSH | [hello-push.txt](esolang/p/hello-push.txt) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/PUSH) · adapted |
| PuzzleScript | [hello-puzzlescript.pzs](more/p/hello-puzzlescript.pzs) | No | Yes | No | | | |
| PyChr | [hello-pychr.pychr](esolang/p/hello-pychr.pychr) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PyChr) · adapted |
| PyFuck (shirAko) | [hello-pyfuck.pyfuck](esolang/p/hello-pyfuck.pyfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PyFuck_%28shirAko%29) · adapted |
| Pysembly | [hello-pysembly.psmb](esolang/p/hello-pysembly.psmb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Pysembly) · adapted |
| Pyth | [hello-pyth.pyth](hello-pyth.pyth) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/Pyth) · adapted |
| PythBrSc | [hello-pythbrsc.pythbrsc](esolang/p/hello-pythbrsc.pythbrsc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PythBrSc) · copied |
| PythJS | [hello-pythjs.pythjs](esolang/p/hello-pythjs.pythjs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PythJS) · adapted |
| Python | [hello-python.py](hello-python.py) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Python) | [en](https://en.wikipedia.org/wiki/Python_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Python) |
| Python but even worse | [hello-python-but-even-worse.pbew](esolang/p/hello-python-but-even-worse.pbew) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Python_but_even_worse) · adapted |
| pythOwO | [hello-pythowo.pyowo](esolang/p/hello-pythowo.pyowo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/PythOwO) · adapted |
| PZAB | [hello-pzab.pzab](esolang/p/hello-pzab.pzab) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/PZAB) · adapted |
| <a name="letter-q"></a>Q (esolang) | [hello-q-esolang.q](esolang/q/hello-q-esolang.q) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Q) · adapted |
| q (kdb+) | [hello-q.q](hello-q.q) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Q_%28programming_language_from_Kx_Systems%29) | |
| Q Ternary | [hello-q-ternary.qternary](esolang/q/hello-q-ternary.qternary) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Q_Ternary) · copied |
| Q# | [hello-q-sharp.qs](hello-q-sharp.qs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Q_Sharp) | |
| QB64 | [hello-qb64.bas](more/q/hello-qb64.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/QB64) | [en](https://en.wikipedia.org/wiki/QB64) | |
| QBE IL | [hello-qbe.ssa](hello-qbe.ssa) | Yes | Yes | No | | | |
| qmake | [hello-qmake.pro](hello-qmake.pro) | Yes | | No | [it](https://it.wikipedia.org/wiki/Qt_%28toolkit%29) | [en](https://en.wikipedia.org/wiki/Qt_%28software%29) | |
| QML | [hello-qml.qml](hello-qml.qml) | No | Yes | No | [it](https://it.wikipedia.org/wiki/QML_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/QML) | |
| Qoibl | [hello-qoibl.qoibl](esolang/q/hello-qoibl.qoibl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Qoibl) · copied |
| QoLfuck | [hello-qolfuck.qolfuck](esolang/q/hello-qolfuck.qolfuck) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/QoLfuck) · copied |
| Quackery | [hello-quackery.qky](more/q/hello-quackery.qky) | No | Yes | No | | | |
| QuakeC | [hello-quakec.qc](more/q/hello-quakec.qc) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/QuakeC) | |
| qualm | [hello-qualm.qualm](esolang/q/hello-qualm.qualm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Qualm) · copied |
| Quassaunt | [hello-quassaunt.quassaunt](esolang/q/hello-quassaunt.quassaunt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Quassaunt) · adapted |
| Queen | [hello-queen.queen](esolang/q/hello-queen.queen) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Queen) · copied |
| Quendë | [hello-quende.quende](esolang/q/hello-quende.quende) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Quend%C3%AB) · adapted |
| Queueue | [hello-queueue.queueue](esolang/q/hello-queueue.queueue) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Queueue) · copied |
| Quill | [hello-quill.quill](more/q/hello-quill.quill) | No | Yes | No | | | |
| QuineFuck | [hello-quinefuck.quinefuck](esolang/q/hello-quinefuck.quinefuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/QuineFuck) |
| Quiner | [hello-quiner.quiner](esolang/q/hello-quiner.quiner) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Quiner) · adapted |
| Quipu | [hello-quipu.quipu](esolang/q/hello-quipu.quipu) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Quipu) · adapted |
| Quite | [hello-quite.quite](esolang/q/hello-quite.quite) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Quite) · adapted |
| Quite BASIC | [hello-quite-basic.bas](more/q/hello-quite-basic.bas) | No | Yes | No | | | |
| Qwerty | [hello-qwerty.qwertyp](esolang/q/hello-qwerty.qwertyp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Qwerty) · adapted |
| Qwertycode | [hello-qwertycode.qwertycode](esolang/q/hello-qwertycode.qwertycode) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Qwertycode) · adapted |
| QWERTYUIOP | [hello-qwertyuiop.qwertyuiop](esolang/q/hello-qwertyuiop.qwertyuiop) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/QWERTYUIOP) · adapted |
| QWOP | [hello-qwop.qwop](esolang/q/hello-qwop.qwop) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/QWOP) · adapted |
| <a name="letter-r"></a>R | [hello-r.R](hello-r.R) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/R_%28software%29) | [en](https://en.wikipedia.org/wiki/R_%28programming_language%29) | |
| r3forth | [hello-r3forth.r3](more/r/hello-r3forth.r3) | No | Yes | No | | | |
| Ra | [hello-ra.ra](more/r/hello-ra.ra) | No | Yes | No | | | |
| Racc | [hello-racc.racc](more/r/hello-racc.racc) | Yes | Yes | No | | | |
| Racket | [hello-racket.rkt](hello-racket.rkt) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Racket_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Racket_%28programming_language%29) | |
| radare2 | [hello-radare2.r2](more/r/hello-radare2.r2) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Radare2) | |
| RAGE!!! | [hello-rage.rage](esolang/r/hello-rage.rage) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RAGE%21%21%21) · adapted |
| Ragel | [hello-ragel.rl](hello-ragel.rl) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Ragel) | |
| Rail | [hello-rail.rail](hello-rail.rail) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rail) · adapted |
| Rain | [hello-rain.rf](esolang/r/hello-rain.rf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rain) · adapted |
| RaiseAfloppaFan's Stupid Idea 0 | [hello-raiseafloppafans-stupid-idea-0.rsi0](esolang/r/hello-raiseafloppafans-stupid-idea-0.rsi0) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/RaiseAfloppaFan%27s_Stupid_Idea_0) · copied |
| Rake | [hello-rake.rake](hello-rake.rake) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Rake_%28software%29) | |
| Raku | [hello-raku.raku](hello-raku.raku) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Raku_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Raku_%28programming_language%29) | |
| RAMDISP | [hello-ramdisp.ramdisp](esolang/r/hello-ramdisp.ramdisp) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/RAMDISP) · adapted |
| Random | [hello-random.random](esolang/r/hello-random.random) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Random) · adapted |
| Random-ass Turing Complete Language | [hello-random-ass-turing-complete-language.ratcl](esolang/r/hello-random-ass-turing-complete-language.ratcl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Random-ass_Turing_Complete_Language) · copied |
| RAPID (ABB) | [hello-rapid.mod](more/r/hello-rapid.mod) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/RAPID) | |
| RASEL | [hello-rasel.rasel](esolang/r/hello-rasel.rasel) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RASEL) · copied |
| Rasen | [hello-rasen.rasen](esolang/r/hello-rasen.rasen) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Rasen) · adapted |
| Ratfor | [hello-ratfor.r](hello-ratfor.r) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Ratfor) | [en](https://en.wikipedia.org/wiki/Ratfor) | |
| RATS | [hello-rats.rpf](more/r/hello-rats.rpf) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/RATS_%28software%29) | |
| Rattle | [hello-rattle.rt](hello-rattle.rt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Rattle_%28programming_language%29) | |
| Razor | [hello-razor.cshtml](hello-razor.cshtml) | No | Yes | No | [it](https://it.wikipedia.org/wiki/ASP.NET_Razor) | [en](https://en.wikipedia.org/wiki/ASP.NET_Razor) | |
| rc (Plan 9) | [hello-rc.rc](hello-rc.rc) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Rc_%28Unix_shell%29) | |
| Re&#58;direction | [hello-redirection.redirection](esolang/r/hello-redirection.redirection) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Re:direction) · copied |
| re2c | [hello-re2c.re](hello-re2c.re) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Re2c) | |
| Readable | [hello-readable.rdb](esolang/r/hello-readable.rdb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Readable) · copied |
| ReadWrite | [hello-readwrite.readwrite](esolang/r/hello-readwrite.readwrite) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ReadWrite) · adapted |
| REALbasic / Xojo | [hello-xojo.xojo_code](more/x/hello-xojo.xojo_code) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Xojo) | [en](https://en.wikipedia.org/wiki/Xojo) | |
| Reason | [hello-reason.re](hello-reason.re) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Reason_%28programming_language%29) | |
| Rebol | [hello-rebol.r3](hello-rebol.r3) | No | Yes | No | [it](https://it.wikipedia.org/wiki/REBOL) | [en](https://en.wikipedia.org/wiki/Rebol) | |
| Record | [hello-record.record](esolang/r/hello-record.record) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Record) · adapted |
| Recurse | [hello-recurse.recurse](esolang/r/hello-recurse.recurse) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Recurse) · adapted |
| Red | [hello-red.red](hello-red.red) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Red_%28programming_language%29) | |
| Red (esolang) | [hello-red-esolang.red](esolang/r/hello-red-esolang.red) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Red) · adapted |
| Redcode | [hello-redcode.red](esolang/r/hello-redcode.red) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Core_War#Redcode) | [Esolang](https://esolangs.org/wiki/Redcode) · adapted |
| REDUCE | [hello-reduce.red](more/r/hello-reduce.red) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Reduce_%28computer_algebra_system%29) | |
| Refal-5 | [hello-refal.ref](hello-refal.ref) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Refal) | |
| Reference | [hello-reference.reference](esolang/r/hello-reference.reference) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Reference) · adapted |
| Referencement | [hello-referencement.txt](esolang/r/hello-referencement.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Referencement) · adapted |
| Reflecto | [hello-reflecto.reflecto](esolang/r/hello-reflecto.reflecto) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Reflecto) · adapted |
| refract | [hello-refract.r](esolang/r/hello-refract.r) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Refract) · adapted |
| REG.TYPE = STR TRUE | [hello-reg-type-str-true.regtypestrtrue](esolang/r/hello-reg-type-str-true.regtypestrtrue) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/REG.TYPE_%3D_STR_TRUE) · copied |
| Regards, | [hello-regards.rgrd](esolang/r/hello-regards.rgrd) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Regards,) · adapted |
| RegexPL | [hello-regexpl.regexpl](esolang/r/hello-regexpl.regexpl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RegexPL) · adapted |
| RegLike | [hello-reglike.rglk](esolang/r/hello-reglike.rglk) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RegLike) · adapted |
| Rego | [hello-rego.rego](hello-rego.rego) | Yes | No | No | | | |
| RegRep | [hello-regrep.regrep](esolang/r/hello-regrep.regrep) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RegRep) · copied |
| Ren'Py | [hello-renpy.rpy](hello-renpy.rpy) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Ren%27Py) | [en](https://en.wikipedia.org/wiki/Ren%27Py) | |
| Renumbering | [hello-renumbering.renumbering](esolang/r/hello-renumbering.renumbering) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Renumbering) · copied |
| Replace | [hello-replace.replace](esolang/r/hello-replace.replace) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Replace) · adapted |
| ReScript | [hello-rescript.res](hello-rescript.res) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/ReScript) | |
| ResPlicate | [hello-resplicate.res](esolang/r/hello-resplicate.res) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ResPlicate) · adapted |
| Restricted batch | [hello-restricted-batch.restrictedbatch](esolang/r/hello-restricted-batch.restrictedbatch) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Restricted_batch) · adapted |
| reStructuredText | [hello-rst.rst](hello-rst.rst) | Yes | No | No | [it](https://it.wikipedia.org/wiki/ReStructuredText) | [en](https://en.wikipedia.org/wiki/ReStructuredText) | |
| Retina | [hello-retina.ret](hello-retina.ret) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Retina) |
| return()-&#62;0 (Return()zero) | [hello-return-zero.returnzero](esolang/r/hello-return-zero.returnzero) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Return%28%29zero) · adapted |
| ReverseFuck | [hello-reversefuck.rf](hello-reversefuck.rf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ReverseFuck) · adapted |
| Reversible-2D | [hello-reversible-2d.reversible2d](esolang/r/hello-reversible-2d.reversible2d) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Reversible-2D) · adapted |
| Rewind | [hello-rewind.rewind](esolang/r/hello-rewind.rewind) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rewind) · adapted |
| REXX | [hello-rexx.rexx](hello-rexx.rexx) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/REXX) | [en](https://en.wikipedia.org/wiki/Rexx) | |
| rflct | [hello-rflct.rflct](esolang/r/hello-rflct.rflct) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Rflct) · adapted |
| Rhai | [hello-rhai.rhai](hello-rhai.rhai) | Yes | Yes | No | | | |
| rhokell | [hello-rhokell.rhk](esolang/r/hello-rhokell.rhk) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rhokell) · copied |
| Rhombus | [hello-rhombus.rhm](more/r/hello-rhombus.rhm) | No | Yes | No | | | |
| Rhovas | [hello-rhovas.rhovas](more/r/hello-rhovas.rhovas) | No | Yes | No | | | |
| RHOVL | [hello-rhovl.txt](esolang/r/hello-rhovl.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RHOVL) · adapted |
| RifL | [hello-rifl.rkt](esolang/r/hello-rifl.rkt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RifL) · adapted |
| 𝔯𝔦𝔊𝔤𝔈𝔇 𝔩𝔒𝔱𝔗𝔢𝔯𝔜 | [hello-rigged-lottery.riggedlottery](esolang/r/hello-rigged-lottery.riggedlottery) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%F0%9D%94%AF%F0%9D%94%A6%F0%9D%94%8A%F0%9D%94%A4%F0%9D%94%88%F0%9D%94%87_%F0%9D%94%A9%F0%9D%94%92%F0%9D%94%B1%F0%9D%94%97%F0%9D%94%A2%F0%9D%94%AF%F0%9D%94%9C) · adapted |
| Ring | [hello-ring.ring](hello-ring.ring) | No | Yes | No | | | |
| Ring-around-the-Rosie | [hello-ring-around-the-rosie.ratr](esolang/r/hello-ring-around-the-rosie.ratr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ring-around-the-Rosie) · adapted |
| Ringfuck | [hello-ringfuck.ringfuck](esolang/r/hello-ringfuck.ringfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ringfuck) · adapted |
| RinGy | [hello-ringy.ry](esolang/r/hello-ringy.ry) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/RinGy) · copied |
| Roadrunner | [hello-roadrunner.roadrunner](hello-roadrunner.roadrunner) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Roadrunner) · adapted |
| Robot Framework | [hello-robot-framework.robot](hello-robot-framework.robot) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Robot_Framework) | |
| Rockstar | [hello-rockstar.rock](hello-rockstar.rock) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rockstar) · adapted |
| Roco | [hello-roco.roco](esolang/r/hello-roco.roco) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Roco) · adapted |
| Rogex | [hello-rogex.rogex](esolang/r/hello-rogex.rogex) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Rogex) · copied |
| Rollover | [hello-rollover.rollover](esolang/r/hello-rollover.rollover) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Rollover) · adapted |
| ROOP | [hello-roop.roop](esolang/r/hello-roop.roop) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ROOP) · adapted |
| Rozpach | [hello-rozpach.roz](esolang/r/hello-rozpach.roz) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rozpach) · adapted |
| Rpg (esolang) | [hello-rpg-esolang.rpg](esolang/r/hello-rpg-esolang.rpg) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Rpg) · adapted |
| RPG IV | [hello-rpg.rpgle](hello-rpg.rpgle) | No | Yes | No | [it](https://it.wikipedia.org/wiki/RPG_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/IBM_RPG) | |
| RPL | [hello-rpl.rpl](hello-rpl.rpl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/RPL_%28programming_language%29) | |
| rrreplace | [hello-rrreplace.rrreplace](esolang/r/hello-rrreplace.rrreplace) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Rrreplace) · adapted |
| RSSB | [hello-rssb.rssb](esolang/r/hello-rssb.rssb) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/One_instruction_set_computer#Sottrai_e_salta_se_c%27%C3%A8_riporto_%28RSSB%29) | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#Reverse_subtract_and_skip_if_borrow) | [Esolang](https://esolangs.org/wiki/RSSB) · adapted |
| RTF | [hello-rtf.rtf](hello-rtf.rtf) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Rich_Text_Format) | [en](https://en.wikipedia.org/wiki/Rich_Text_Format) | |
| RTFM | [hello-rtfm.rtfm](esolang/r/hello-rtfm.rtfm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RTFM) · copied |
| RTL/2 | [hello-rtl-2.rtl](hello-rtl-2.rtl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/RTL/2) | |
| Ruby | [hello-ruby.rb](hello-ruby.rb) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Ruby_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Ruby_%28programming_language%29) | |
| Ruck | [hello-ruck.ruck](esolang/r/hello-ruck.ruck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ruck) · adapted |
| Ruckfish | [hello-ruckfish.ruckfish](esolang/r/hello-ruckfish.ruckfish) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ruckfish) · adapted |
| RUM | [hello-rum.rum](esolang/r/hello-rum.rum) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/RUM) · copied |
| Run BASIC | [hello-run-basic.bas](more/r/hello-run-basic.bas) | No | Yes | No | | | |
| Rune | [hello-rune.rn](more/r/hello-rune.rn) | No | Yes | No | | | |
| Rust | [hello-rust.rs](hello-rust.rs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Rust_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Rust_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Rust) |
| Rye | [hello-rye.rye](more/r/hello-rye.rye) | Yes | Yes | No | | | |
| <a name="letter-s"></a>S-Lang | [hello-s-lang.sl](hello-s-lang.sl) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/S-Lang) | |
| S.B.M.F.B | [hello-s-b-m-f-b.sbmfb](esolang/s/hello-s-b-m-f-b.sbmfb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/S.B.M.F.B) · adapted |
| S&#42;n | [hello-s-star-n.sstarn](esolang/s/hello-s-star-n.sstarn) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/S%2An) · adapted |
| S3C (sssc) | [hello-s3c.s3c](esolang/s/hello-s3c.s3c) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/S3C_%28sssc%29) · copied |
| Sabdt | [hello-sabdt.sabdt](esolang/s/hello-sabdt.sabdt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sabdt) · adapted |
| SADOL | [hello-sadol.sadol](esolang/s/hello-sadol.sadol) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SADOL) · adapted |
| SageMath | [hello-sagemath.sage](hello-sagemath.sage) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Sage_%28software%29) | [en](https://en.wikipedia.org/wiki/SageMath) | |
| SAIL | [hello-sail.sai](more/s/hello-sail.sai) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SAIL_%28programming_language%29) | |
| Salmon | [hello-salmon.salm](more/s/hello-salmon.salm) | No | Yes | No | | | |
| SANTA | [hello-santa.santa](esolang/s/hello-santa.santa) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/SANTA) · adapted |
| SAS | [hello-sas.sas](hello-sas.sas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SAS_language) | |
| SAS (esolang) | [hello-sas-esolang.sas](esolang/s/hello-sas-esolang.sas) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SAS) · adapted |
| sash (Stand-alone shell) | [hello-sash.sash](more/s/hello-sash.sash) | Yes | | No | | [en](https://en.wikipedia.org/wiki/Stand-alone_shell) | |
| Sashleyfuck | [hello-sashleyfuck.sashleyfuck](esolang/s/hello-sashleyfuck.sashleyfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sashleyfuck) · adapted |
| SASL | [hello-sasl.sasl](hello-sasl.sasl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SASL_%28programming_language%29) | |
| Sass (indented syntax) | [hello-sass.sass](hello-sass.sass) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Sass) | [en](https://en.wikipedia.org/wiki/Sass_%28style_sheet_language%29) | |
| Sather | [hello-sather.sa](hello-sather.sa) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Sather) | [en](https://en.wikipedia.org/wiki/Sather) | |
| SATire | [hello-satire.satire](esolang/s/hello-satire.satire) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SATire) · adapted |
| Saturnus | [hello-saturnus.saturnus](esolang/s/hello-saturnus.saturnus) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Saturnus) · adapted |
| Sayonara | [hello-sayonara.txt](esolang/s/hello-sayonara.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sayonara) · adapted |
| sb | [hello-sb.sb](esolang/s/hello-sb.sb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sb) · copied |
| SBL | [hello-sbl.sbl](esolang/s/hello-sbl.sbl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SBL) · copied |
| Scala | [hello-scala.scala](hello-scala.scala) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Scala_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Scala_%28programming_language%29) | |
| Sceql | [hello-sceql.sceql](hello-sceql.sceql) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sceql) · copied |
| Schacalic | [hello-schacalic.schacalic](esolang/s/hello-schacalic.schacalic) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Schacalic) · copied |
| Schaftenstein | [hello-schaftenstein.schaftenstein](esolang/s/hello-schaftenstein.schaftenstein) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Schaftenstein) · adapted |
| Scheme | [hello-scheme.scm](hello-scheme.scm) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Scheme) | [en](https://en.wikipedia.org/wiki/Scheme_%28programming_language%29) | |
| Schmuu | [hello-schmuu.sch](esolang/s/hello-schmuu.sch) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Schmuu) · copied |
| School | [hello-school.school](esolang/s/hello-school.school) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/School) · copied |
| Scilab | [hello-scilab.sci](hello-scilab.sci) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Scilab) | [en](https://en.wikipedia.org/wiki/Scilab) | |
| Sclipting | [hello-sclipting.sclipting](esolang/s/hello-sclipting.sclipting) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sclipting) · adapted |
| SCons | [hello-scons.scons](more/s/hello-scons.scons) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/SCons) | |
| SCOOP | [hello-scoop.scoop](esolang/s/hello-scoop.scoop) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SCOOP) · adapted |
| Scratch is dumb | [hello-scratch-is-dumb.scratchisdumb](esolang/s/hello-scratch-is-dumb.scratchisdumb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Scratch_is_dumb) · adapted |
| ScratchScript | [hello-scratchscript.scrs](more/s/hello-scratchscript.scrs) | No | Yes | No | | | |
| SCREAMCODE | [hello-screamcode.AUGH](esolang/s/hello-screamcode.AUGH) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SCREAMCODE) · adapted |
| Screw | [hello-screw.scw](esolang/s/hello-screw.scw) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Screw) · adapted |
| Scribble | [hello-scribble.scrbl](hello-scribble.scrbl) | Yes | Yes | No | | | |
| Scrip7 | [hello-scrip7.scrip7](esolang/s/hello-scrip7.scrip7) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Scrip7) · adapted |
| Script-Fu (GIMP) | [hello-script-fu.scm](more/s/hello-script-fu.scm) | No | Yes | No | [it](https://it.wikipedia.org/wiki/GIMP) | [en](https://en.wikipedia.org/wiki/GIMP) | |
| ScripTur | [hello-scriptur.scriptur](esolang/s/hello-scriptur.scriptur) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ScripTur) · adapted |
| SCRUBS4U | [hello-scrubs4u.cyka](esolang/s/hello-scrubs4u.cyka) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SCRUBS4U) · adapted |
| Scrum | [hello-scrum.scrum](esolang/s/hello-scrum.scrum) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Scrum) · adapted |
| SCSS | [hello-scss.scss](hello-scss.scss) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Sass) | [en](https://en.wikipedia.org/wiki/Sass_%28style_sheet_language%29) | |
| SDOTOS | [hello-sdotos.sdotos](esolang/s/hello-sdotos.sdotos) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SDOTOS) · adapted |
| Seclusion | [hello-seclusion.txt](esolang/s/hello-seclusion.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Seclusion) · adapted |
| SecretLang | [hello-secretlang.secretlang](esolang/s/hello-secretlang.secretlang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/SecretLang) · adapted |
| sed | [hello-sed.sed](hello-sed.sed) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Sed_%28Unix%29) | [en](https://en.wikipedia.org/wiki/Sed) | [Esolang](https://esolangs.org/wiki/Sed) · adapted |
| Seed7 | [hello-seed7.sd7](hello-seed7.sd7) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Seed7) | [en](https://en.wikipedia.org/wiki/Seed7) | |
| Seeker | [hello-seeker.seeker](esolang/s/hello-seeker.seeker) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Seeker) · adapted |
| SeeLlash | [hello-seellash.seellash](esolang/s/hello-seellash.seellash) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SeeLlash) · adapted |
| Self | [hello-self.self](hello-self.self) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Self_%28programming_language%29) | |
| Self-modifying Brainfuck | [hello-self-modifying-brainfuck.smbf](esolang/s/hello-self-modifying-brainfuck.smbf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Self-modifying_Brainfuck) |
| Self-modifying Brainfuck# | [hello-self-modifying-brainfuck-sharp.smbfsharp](esolang/s/hello-self-modifying-brainfuck-sharp.smbfsharp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Self-modifying_Brainfuck_Sharp) · adapted |
| Self-Recursive Brainfuck | [hello-self-recursive-brainfuck.srb](esolang/s/hello-self-recursive-brainfuck.srb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Self-Recursive_Brainfuck) · adapted |
| Selt | [hello-selt.selt](esolang/s/hello-selt.selt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Selt) · adapted |
| Semiconkéfalos | [hello-semiconkefalos.semiconkefalos](esolang/s/hello-semiconkefalos.semiconkefalos) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Semiconk%C3%A9falos) · adapted |
| SendStuff | [hello-sendstuff.sendstuff](esolang/s/hello-sendstuff.sendstuff) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SendStuff) · adapted |
| SenseTalk | [hello-sensetalk.script](hello-sensetalk.script) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SenseTalk) | |
| Septem Lingua | [hello-septem-lingua.septemlingua](esolang/s/hello-septem-lingua.septemlingua) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Septem_Lingua) · copied |
| ser2 | [hello-ser2.ser2](esolang/s/hello-ser2.ser2) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ser2) · adapted |
| Serenity | [hello-serenity.txt](esolang/s/hello-serenity.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Serenity) · adapted |
| Seriously | [hello-seriously.srs](esolang/s/hello-seriously.srs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Seriously) · adapted |
| Set | [hello-set.set](esolang/s/hello-set.set) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Set) · adapted |
| SETL | [hello-setl.setl](hello-setl.setl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SETL) | |
| SETL4 | [hello-setl4.set](more/s/hello-setl4.set) | No | Yes | No | | | |
| Setlang | [hello-setlang.setlang](esolang/s/hello-setlang.setlang) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Setlang) · adapted |
| Sey | [hello-sey.sey](esolang/s/hello-sey.sey) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sey) · adapted |
| Shakespeare | [hello-shakespeare.spl](hello-shakespeare.spl) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/Shakespeare_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Shakespeare_Programming_Language) | [Esolang](https://esolangs.org/wiki/Shakespeare) · adapted |
| Shen | [hello-shen.shen](hello-shen.shen) | No | Yes | No | | | |
| ShiftbB | [hello-shiftbb.shiftbb](esolang/s/hello-shiftbb.shiftbb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ShiftbB) · adapted |
| ShiftEso | [hello-shifteso.shifteso](esolang/s/hello-shifteso.shifteso) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/ShiftEso) · adapted |
| Shinda Sakana | [hello-shinda-sakana.shindasakana](esolang/s/hello-shinda-sakana.shindasakana) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Shinda_Sakana) · copied |
| Shiny | [hello-shiny.shiny](more/s/hello-shiny.shiny) | No | Yes | No | | | |
| ShortO | [hello-shorto.sho](esolang/s/hello-shorto.sho) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/ShortO) · adapted |
| Shove | [hello-shove.shove](esolang/s/hello-shove.shove) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Shove) · adapted |
| Shuffle | [hello-shuffle.deck](esolang/s/hello-shuffle.deck) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Shuffle) · adapted |
| Sickfrog | [hello-sickfrog.sfrgp](esolang/s/hello-sickfrog.sfrgp) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Sickfrog) · adapted |
| Sidef | [hello-sidef.sf](hello-sidef.sf) | No | Yes | No | | | |
| Sidex | [hello-sidex.sidex](esolang/s/hello-sidex.sidex) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Sidex) · copied |
| SIL (Rosetta) | [hello-sil-lang.sil](more/s/hello-sil-lang.sil) | No | Yes | No | | | |
| SILE | [hello-sile.sil](hello-sile.sil) | Yes | Yes | No | | | |
| Simpl (Cordership) | [hello-simpl.spl](esolang/s/hello-simpl.spl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Simpl_%28Cordership%29) · adapted |
| SimpleCode | [hello-simplecode.simp](more/s/hello-simplecode.simp) | No | Yes | No | | | |
| Simplify | [hello-simplify.simplify](esolang/s/hello-simplify.simplify) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Simplify) · copied |
| SIMPOL | [hello-simpol.sma](more/s/hello-simpol.sma) | No | Yes | No | | | |
| Simula | [hello-simula.sim](hello-simula.sim) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Simula) | [en](https://en.wikipedia.org/wiki/Simula) | |
| Sing | [hello-sing.sing](more/s/hello-sing.sing) | No | Yes | No | | | |
| Singular | [hello-singular.sing](hello-singular.sing) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Singular_%28software%29) | |
| Sipes | [hello-sipes.sipes](esolang/s/hello-sipes.sipes) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Sipes) · adapted |
| SISAL | [hello-sisal.sis](more/s/hello-sisal.sis) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SISAL) | |
| SkookumScript | [hello-skookumscript.sk](more/s/hello-skookumscript.sk) | No | Yes | No | | | |
| Skript+ | [hello-skriptplus.skriptp](esolang/s/hello-skriptplus.skriptp) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Skript%2B) · copied |
| Skull | [hello-skull.skull](esolang/s/hello-skull.skull) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Skull) · adapted |
| Skull+ | [hello-skullplus.skullp](esolang/s/hello-skullplus.skullp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Skull%2B) · adapted |
| Slate | [hello-slate.slate](hello-slate.slate) | No | Yes | No | | | |
| Slim | [hello-slim.slim](esolang/s/hello-slim.slim) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Slim) · adapted |
| Slim (template) | [hello-slim-template.slim](hello-slim-template.slim) | Yes | Yes | No | | | |
| Slope | [hello-slope.slo](more/s/hello-slope.slo) | No | Yes | No | | | |
| SlowLang | [hello-slowlang.slow](esolang/s/hello-slowlang.slow) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SlowLang) · copied |
| Slug | [hello-slug.slug](esolang/s/hello-slug.slug) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Slug) · adapted |
| Small Basic | [hello-small-basic.sb](hello-small-basic.sb) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Microsoft_Small_Basic) | [en](https://en.wikipedia.org/wiki/Microsoft_Small_Basic) | |
| small s.c.r.i.p.t. | [hello-small-s-c-r-i-p-t.smallscript](esolang/s/hello-small-s-c-r-i-p-t.smallscript) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Small_s.c.r.i.p.t.) · adapted |
| SmallBASIC | [hello-smallbasic.bas](hello-smallbasic.bas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SmallBASIC) | |
| Smalltalk | [hello-smalltalk.st](hello-smalltalk.st) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Smalltalk) | [en](https://en.wikipedia.org/wiki/Smalltalk) | |
| smart BASIC (iOS) | [hello-smart-basic.txt](more/s/hello-smart-basic.txt) | No | Yes | No | | | |
| Smarty | [hello-smarty.tpl](hello-smarty.tpl) | No | | No | [it](https://it.wikipedia.org/wiki/Smarty) | [en](https://en.wikipedia.org/wiki/Smarty_%28template_engine%29) | |
| Smellcode | [hello-smellcode.smellcode](esolang/s/hello-smellcode.smellcode) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Smellcode) · adapted |
| SmileBASIC | [hello-smilebasic.prg](more/s/hello-smilebasic.prg) | No | Yes | No | | | |
| SMISC | [hello-smisc.sm](esolang/s/hello-smisc.sm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SMISC) · adapted |
| SMITHb | [hello-smithb.smithb](esolang/s/hello-smithb.smithb) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SMITHb) · adapted |
| SML (esolang) | [hello-sml-esolang.sml](esolang/s/hello-sml-esolang.sml) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SML) · copied |
| smotslang | [hello-smotslang.smotslang](esolang/s/hello-smotslang.smotslang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Smotslang) · adapted |
| SmPL (Coccinelle) | [hello-smpl.cocci](more/s/hello-smpl.cocci) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Coccinelle_%28software%29) | |
| SMT-LIB | [hello-smt-lib.smt2](hello-smt-lib.smt2) | Yes | | No | | [en](https://en.wikipedia.org/wiki/Satisfiability_modulo_theories) | |
| Snake Script | [hello-snake-script.snakescript](esolang/s/hello-snake-script.snakescript) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Snake_Script) · copied |
| Snake Shit | [hello-snake-shit.snakeshit](esolang/s/hello-snake-shit.snakeshit) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Snake_Shit) · adapted |
| SNOBOL4 | [hello-snobol4.sno](hello-snobol4.sno) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/SNOBOL#SNOBOL4) | [Esolang](https://esolangs.org/wiki/SNOBOL5) |
| Snowman | [hello-snowman.snowman](esolang/s/hello-snowman.snowman) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Snowman) · adapted |
| Snub | [hello-snub.snub](esolang/s/hello-snub.snub) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Snub) · adapted |
| SNUSP | [hello-snusp.snusp](hello-snusp.snusp) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/Brainfuck#Linguaggi_di_programmazione_simili) | | [Esolang](https://esolangs.org/wiki/SNUSP) · copied |
| So is your face. | [hello-so-is-your-face.soisyourface](esolang/s/hello-so-is-your-face.soisyourface) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/So_is_your_face.) · adapted |
| Soallang | [hello-soallang.sl](esolang/s/hello-soallang.sl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Soallang) · copied |
| SOAP | [hello-soap.soap](esolang/s/hello-soap.soap) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SOAP) · adapted |
| Soda | [hello-soda.soda](more/s/hello-soda.soda) | No | Yes | No | | | |
| Sokolang | [hello-sokolang.sokolang](esolang/s/hello-sokolang.sokolang) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Sokolang) · copied |
| Solidity | [hello-solidity.sol](hello-solidity.sol) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Solidity) | [en](https://en.wikipedia.org/wiki/Solidity) | |
| Something | [hello-something.some](esolang/s/hello-something.some) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Something) · adapted |
| Somp | [hello-somp.somp](esolang/s/hello-somp.somp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Somp) · adapted |
| SoneKing Assembly | [hello-soneking.ska](more/s/hello-soneking.ska) | No | Yes | No | | | |
| Sortle | [hello-sortle.sortle](esolang/s/hello-sortle.sortle) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sortle) · adapted |
| SOS | [hello-sos.sos](esolang/s/hello-sos.sos) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SOS) · adapted |
| Soufflé | [hello-souffle.dl](hello-souffle.dl) | Yes | | No | | | |
| SourcePawn | [hello-sourcepawn.sp](more/s/hello-sourcepawn.sp) | No | Yes | No | | | |
| Spam | [hello-spam.spam](esolang/s/hello-spam.spam) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Spam) · adapted |
| SPARCs Fly | [hello-sparcs-fly.sparcsfly](esolang/s/hello-sparcs-fly.sparcsfly) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SPARCs_Fly) · adapted |
| Sparkling | [hello-sparkling.spn](more/s/hello-sparkling.spn) | No | Yes | No | | | |
| SPARQL | [hello-sparql.rq](hello-sparql.rq) | Yes | No | No | [it](https://it.wikipedia.org/wiki/SPARQL) | [en](https://en.wikipedia.org/wiki/SPARQL) | |
| Spice | [hello-spice.spice](esolang/s/hello-spice.spice) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Spice) · adapted |
| SPL | [hello-spl.spl](esolang/s/hello-spl.spl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SPL) · adapted |
| Splaytime | [hello-splaytime.txt](esolang/s/hello-splaytime.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Splaytime) · adapted |
| Spoon | [hello-spoon.spoon](hello-spoon.spoon) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Spoon) · adapted |
| Springboard | [hello-springboard.springboard](esolang/s/hello-springboard.springboard) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Springboard) |
| SPSS | [hello-spss.sps](hello-spss.sps) | No | Yes | No | [it](https://it.wikipedia.org/wiki/SPSS) | [en](https://en.wikipedia.org/wiki/SPSS) | |
| SQF (Arma) | [hello-sqf.sqf](hello-sqf.sqf) | No | Yes | No | | | |
| SQL | [hello-sql.sql](hello-sql.sql) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Structured_Query_Language) | [en](https://en.wikipedia.org/wiki/SQL) | |
| SQL PL (Db2) | [hello-sql-pl.sql](more/s/hello-sql-pl.sql) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/SQL_PL) | |
| SQRT | [hello-sqrt.sqrt](esolang/s/hello-sqrt.sqrt) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SQRT) · adapted |
| Squint | [hello-squint.cljs](hello-squint.cljs) | No | Yes | No | | | |
| Squirrel | [hello-squirrel.nut](hello-squirrel.nut) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Squirrel_%28programming_language%29) | |
| SRlang | [hello-srlang.srlang](esolang/s/hello-srlang.srlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SRlang) · adapted |
| SSBPL | [hello-ssbpl.ssbpl](esolang/s/hello-ssbpl.ssbpl) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/SSBPL) · copied |
| Stack-based | [hello-stack-based.stb](esolang/s/hello-stack-based.stb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stack-based) · adapted |
| Stack-based+ | [hello-stack-basedplus.stackbasedp](esolang/s/hello-stack-basedplus.stackbasedp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stack-based%2B) · adapted |
| StackCell | [hello-stackcell.cel](esolang/s/hello-stackcell.cel) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/StackCell) · adapted |
| Stacker | [hello-stacker.stacker](esolang/s/hello-stacker.stacker) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stacker) · adapted |
| Stackfuck | [hello-stackfuck.stackfuck](esolang/s/hello-stackfuck.stackfuck) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Stackfuck) · adapted |
| Stacking | [hello-stacking.stacking](esolang/s/hello-stacking.stacking) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stacking) · adapted |
| Stackish | [hello-stackish.stk](esolang/s/hello-stackish.stk) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stackish) · adapted |
| StackLang | [hello-stacklang.stacklang](esolang/s/hello-stacklang.stacklang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/StackLang) · adapted |
| Stackstack | [hello-stackstack.stackstack](esolang/s/hello-stackstack.stackstack) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stackstack) · copied |
| StackStacks | [hello-stackstacks.stackstacks](esolang/s/hello-stackstacks.stackstacks) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/StackStacks) · adapted |
| Stæck | [hello-staeck.staeck](esolang/s/hello-staeck.staeck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/St%C3%A6ck) · adapted |
| Stan | [hello-stan.stan](hello-stan.stan) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Stan_%28software%29) | |
| Standard ML | [hello-standard-ml.sml](hello-standard-ml.sml) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Standard_ML) | [en](https://en.wikipedia.org/wiki/Standard_ML) | |
| StaPLe | [hello-staple.staple](esolang/s/hello-staple.staple) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/StaPLe) · adapted |
| Staples | [hello-staples.staples](esolang/s/hello-staples.staples) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Staples) · adapted |
| Staq | [hello-staq.staq](esolang/s/hello-staq.staq) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Staq) · copied |
| StarC | [hello-starc.starc](more/s/hello-starc.starc) | No | Yes | No | | | |
| Starlark | [hello-starlark.star](hello-starlark.star) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Starlark) | |
| StarPL | [hello-starpl.starpl](esolang/s/hello-starpl.starpl) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/StarPL) · copied |
| Starry | [hello-starry.starry](esolang/s/hello-starry.starry) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Starry) · copied |
| Stata | [hello-stata.do](hello-stata.do) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Stata) | |
| sTBF | [hello-stbf.sc](esolang/s/hello-stbf.sc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/STBF) · adapted |
| Stck | [hello-stck.stck](esolang/s/hello-stck.stck) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stck) · adapted |
| Stlang | [hello-stlang.stlang](esolang/s/hello-stlang.stlang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stlang) · adapted |
| Stlisp | [hello-stlisp.stlisp](esolang/s/hello-stlisp.stlisp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stlisp) · adapted |
| STOD | [hello-stod.stod](esolang/s/hello-stod.stod) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/STOD) · copied |
| StormLang | [hello-stormlang.stormlang](esolang/s/hello-stormlang.stormlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/StormLang) · copied |
| Streamix | [hello-streamix.streamix](esolang/s/hello-streamix.streamix) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Streamix) · adapted |
| Streamlang | [hello-streamlang.streamlang](esolang/s/hello-streamlang.streamlang) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Streamlang) · adapted |
| Strelnokoff | [hello-strelnokoff.strelnokoff](esolang/s/hello-strelnokoff.strelnokoff) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Strelnokoff) · adapted |
| Stringle | [hello-stringle.stringle](esolang/s/hello-stringle.stringle) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Stringle) · adapted |
| STRong | [hello-strong.strong](esolang/s/hello-strong.strong) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/STRong) · adapted |
| Structured Text (IEC 61131-3) | [hello-structured-text.st](more/s/hello-structured-text.st) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Structured_text) | |
| Strvar | [hello-strvar.strvar](esolang/s/hello-strvar.strvar) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Strvar) · adapted |
| Stu | [hello-stu.stu](esolang/s/hello-stu.stu) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Stu) · adapted |
| StuLa | [hello-stula.stula](esolang/s/hello-stula.stula) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/StuLa) · adapted |
| StupidStackLanguage | [hello-stupidstacklanguage.stupidstacklanguage](esolang/s/hello-stupidstacklanguage.stupidstacklanguage) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/StupidStackLanguage) · adapted |
| STXTRM | [hello-stxtrm.stxtrm](esolang/s/hello-stxtrm.stxtrm) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/STXTRM) · copied |
| Stylus | [hello-stylus.styl](hello-stylus.styl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Stylus_%28style_sheet_language%29) | |
| Subleq | [hello-subleq.subleq](esolang/s/hello-subleq.subleq) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/One_instruction_set_computer#Sottrai_e_salta_se...) | [en](https://en.wikipedia.org/wiki/One-instruction_set_computer#Subtract_and_branch_if_less_than_or_equal_to_zero) | [Esolang](https://esolangs.org/wiki/Subleq) · adapted |
| Subskin | [hello-subskin.subskin](esolang/s/hello-subskin.subskin) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Subskin) · copied |
| Subterra | [hello-subterra.subterra](esolang/s/hello-subterra.subterra) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Subterra) · adapted |
| Suffolk | [hello-suffolk.suffolk](esolang/s/hello-suffolk.suffolk) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Suffolk) · adapted |
| Suich | [hello-suich.suich](esolang/s/hello-suich.suich) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Suich) · adapted |
| SUL | [hello-sul.sul](esolang/s/hello-sul.sul) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SUL) · adapted |
| Suneido | [hello-suneido.ss](hello-suneido.ss) | No | Yes | No | | | |
| SunnyShell | [hello-sunnyshell.sunnyshell](esolang/s/hello-sunnyshell.sunnyshell) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SunnyShell) · adapted |
| Super Stack! | [hello-super-stack.superstack](esolang/s/hello-super-stack.superstack) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Super_Stack%21) · adapted |
| SuperCollider | [hello-supercollider.scd](hello-supercollider.scd) | No | Yes | No | [it](https://it.wikipedia.org/wiki/SuperCollider) | [en](https://en.wikipedia.org/wiki/SuperCollider) | |
| Suptiftam | [hello-suptiftam.suptiftam](esolang/s/hello-suptiftam.suptiftam) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Suptiftam) · copied |
| Surtic | [hello-surtic.surtic](esolang/s/hello-surtic.surtic) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Surtic) · copied |
| Sus | [hello-sus-igottic.sus](esolang/s/hello-sus-igottic.sus) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Sus) · adapted |
| SusLang | [hello-suslang.suslang](esolang/s/hello-suslang.suslang) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/SusLang) · adapted |
| Svelte | [hello-svelte.svelte](hello-svelte.svelte) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Svelte) | |
| SVG | [hello-svg.svg](hello-svg.svg) | No | No | No | [it](https://it.wikipedia.org/wiki/Scalable_Vector_Graphics) | [en](https://en.wikipedia.org/wiki/SVG) | |
| Swahili | [hello-swahili.swh](more/s/hello-swahili.swh) | No | Yes | No | | | |
| Swift | [hello-swift.swift](hello-swift.swift) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Swift_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Swift_%28programming_language%29) | |
| SWIG | [hello-swig.i](more/s/hello-swig.i) | Yes | No | No | [it](https://it.wikipedia.org/wiki/SWIG) | [en](https://en.wikipedia.org/wiki/SWIG) | |
| SwitchCase | [hello-switchcase.switchcase](esolang/s/hello-switchcase.switchcase) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/SwitchCase) · adapted |
| Symball | [hello-symball.symball](esolang/s/hello-symball.symball) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Symball) · adapted |
| Symblicity | [hello-symblicity.sym](esolang/s/hello-symblicity.sym) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Symblicity) · adapted |
| Symbol+Lang | [hello-symbol-plus-lang.symbolpluslang](esolang/s/hello-symbol-plus-lang.symbolpluslang) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Symbol%2BLang) · copied |
| Symch&#42;r!c | [hello-symch-r-c.symchrc](esolang/s/hello-symch-r-c.symchrc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Symch%2Ar%21c) · adapted |
| Symesol | [hello-symesol.symesol](esolang/s/hello-symesol.symesol) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Symesol) · copied |
| Symple-X | [hello-symple-x.symplex](esolang/s/hello-symple-x.symplex) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Symple-X) · copied |
| Symsyn | [hello-symsyn.sym](more/s/hello-symsyn.sym) | No | Yes | No | | | |
| Synced | [hello-synced.sync](esolang/s/hello-synced.sync) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Synced) · adapted |
| syncin | [hello-syncin.syncin](esolang/s/hello-syncin.syncin) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Syncin) · adapted |
| SystemC | [hello-systemc.cpp](more/s/hello-systemc.cpp) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SystemC) | [en](https://en.wikipedia.org/wiki/SystemC) | |
| SystemVerilog | [hello-systemverilog.sv](hello-systemverilog.sv) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/SystemVerilog) | [en](https://en.wikipedia.org/wiki/SystemVerilog) | |
| <a name="letter-t"></a>T (Scheme dialect) | [hello-t-lisp.t](more/t/hello-t-lisp.t) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/T_%28programming_language%29) | |
| T-SQL | [hello-t-sql.sql](hello-t-sql.sql) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Transact-SQL) | [en](https://en.wikipedia.org/wiki/Transact-SQL) | |
| TACL | [hello-tacl.tacl](hello-tacl.tacl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Tandem_Computers) | |
| TADS 3 | [hello-tads3.t](more/t/hello-tads3.t) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Text_Adventure_Development_System) | |
| Tag | [hello-tag.tag](esolang/t/hello-tag.tag) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tag) · adapted |
| Taglate | [hello-taglate.taglate](esolang/t/hello-taglate.taglate) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Taglate) · copied |
| TailDot | [hello-taildot.tdot](more/t/hello-taildot.tdot) | No | Yes | No | | | |
| Tailor | [hello-tailor.tail](esolang/t/hello-tailor.tail) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tailor) · copied |
| Tailspin | [hello-tailspin.tt](more/t/hello-tailspin.tt) | No | Yes | No | | | |
| Takeover | [hello-takeover.takeover](esolang/t/hello-takeover.takeover) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Takeover) · copied |
| TAL (Zope, Chameleon) | [hello-tal.pt](more/t/hello-tal.pt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Template_Attribute_Language) | |
| TAML | [hello-taml.taml](esolang/t/hello-taml.taml) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TAML) · adapted |
| Tampio | [hello-tampio.tampio](esolang/t/hello-tampio.tampio) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_non-English_languages) | [Esolang](https://esolangs.org/wiki/Tampio) · copied |
| Tandem | [hello-tandem.tandem](esolang/t/hello-tandem.tandem) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tandem) · copied |
| TAPASM | [hello-tapasm.tapasm](esolang/t/hello-tapasm.tapasm) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/TAPASM) · adapted |
| Tarski | [hello-tarski.tarski](esolang/t/hello-tarski.tarski) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tarski) · copied |
| Taskfile | [hello-taskfile.yml](more/t/hello-taskfile.yml) | Yes | | No | | | |
| Tau-Alpha-Upsilon | [hello-tau-alpha-upsilon.taualphaupsilon](esolang/t/hello-tau-alpha-upsilon.taualphaupsilon) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Tau-Alpha-Upsilon) · copied |
| TAV | [hello-tav.tav](more/t/hello-tav.tav) | No | Yes | No | | | |
| Taxi | [hello-taxi.taxi](hello-taxi.taxi) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Taxi) · adapted |
| tbf | [hello-tbf.tbf](esolang/t/hello-tbf.tbf) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tbf) · adapted |
| tbl | [hello-tbl.tbl](more/t/hello-tbl.tbl) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Troff) | |
| Tcl | [hello-tcl.tcl](hello-tcl.tcl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Tcl) | [en](https://en.wikipedia.org/wiki/Tcl_%28programming_language%29) | |
| tcsh | [hello-tcsh.tcsh](hello-tcsh.tcsh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Tcsh) | [en](https://en.wikipedia.org/wiki/Tcsh) | |
| Tech Support Scam | [hello-tech-support-scam.techsupportscam](esolang/t/hello-tech-support-scam.techsupportscam) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tech_Support_Scam) · adapted |
| TECO | [hello-teco.tec](hello-teco.tec) | No | Yes | No | [it](https://it.wikipedia.org/wiki/TECO) | [en](https://en.wikipedia.org/wiki/TECO_%28text_editor%29) | |
| Tedius | [hello-tedius.tds](esolang/t/hello-tedius.tds) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tedius) · adapted |
| TEIJFOP | [hello-teijfop.teijfop](esolang/t/hello-teijfop.teijfop) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TEIJFOP) · adapted |
| Teleporto | [hello-teleporto.teleporto](esolang/t/hello-teleporto.teleporto) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Teleporto) · adapted |
| Tellurium | [hello-tellurium.tl](esolang/t/hello-tellurium.tl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tellurium) · copied |
| Template Toolkit | [hello-template-toolkit.tt](hello-template-toolkit.tt) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Template_Toolkit) | |
| Tengo | [hello-tengo.tengo](hello-tengo.tengo) | Yes | Yes | No | | | |
| Tenshi C | [hello-tenshi-c.tenshic](esolang/t/hello-tenshi-c.tenshic) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tenshi_C) · adapted |
| TEPCS | [hello-tepcs.tepcs](esolang/t/hello-tepcs.tepcs) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/TEPCS) · adapted |
| Tercet | [hello-tercet.trc](esolang/t/hello-tercet.trc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tercet) · adapted |
| Tern | [hello-tern.tern](more/t/hello-tern.tern) | No | Yes | No | | | |
| Ternary | [hello-ternary.ternary](hello-ternary.ternary) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ternary) · adapted |
| Terra | [hello-terra.t](hello-terra.t) | No | Yes | No | | | |
| Terraform (HCL) | [hello-terraform.tf](hello-terraform.tf) | No | No | No | [it](https://it.wikipedia.org/wiki/Terraform_%28software%29) | [en](https://en.wikipedia.org/wiki/Terraform_%28software%29) | |
| tError | [hello-terror.terror](esolang/t/hello-terror.terror) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TError) · adapted |
| Terse | [hello-terse.terse](esolang/t/hello-terse.terse) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Terse) · adapted |
| TestML | [hello-testml.tml](more/t/hello-testml.tml) | No | Yes | No | | | |
| Tetanus | [hello-tetanus.tet](esolang/t/hello-tetanus.tet) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tetanus) · copied |
| TeX | [hello-tex.tex](hello-tex.tex) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/TeX) | [en](https://en.wikipedia.org/wiki/TeX) | |
| Texinfo | [hello-texinfo.texi](hello-texinfo.texi) | Yes | No | No | [it](https://it.wikipedia.org/wiki/Texinfo) | [en](https://en.wikipedia.org/wiki/Texinfo) | |
| Text | [hello-text.txt](hello-text.txt) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Text) · adapted |
| Text&#58;&#58;Template (Perl) | [hello-text-template.tmpl](more/t/hello-text-template.tmpl) | Yes | Yes | No | | | |
| TextGarbage | [hello-textgarbage.textgarbage](esolang/t/hello-textgarbage.textgarbage) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TextGarbage) · adapted |
| Textile | [hello-textile.textile](hello-textile.textile) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Textile_%28markup_language%29) | |
| Tg | [hello-tg.tg](esolang/t/hello-tg.tg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Tg) · adapted |
| Th | [hello-th.th](esolang/t/hello-th.th) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Th) · adapted |
| thaM | [hello-tham.tham](esolang/t/hello-tham.tham) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/ThaM) · adapted |
| The Temporary Stack | [hello-the-temporary-stack.tts](esolang/t/hello-the-temporary-stack.tts) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/The_Temporary_Stack) · copied |
| Theoretica | [hello-theoretica.theoretica](esolang/t/hello-theoretica.theoretica) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Theoretica) · adapted |
| TheSingularity | [hello-thesingularity.thesingularity](esolang/t/hello-thesingularity.thesingularity) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TheSingularity) · adapted |
| this | [hello-this.this](esolang/t/hello-this.this) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/This) · copied |
| This esolang is not a push-down automata | [hello-this-esolang-is-not-a-push-down-automata.tei](esolang/t/hello-this-esolang-is-not-a-push-down-automata.tei) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/This_esolang_is_not_a_push-down_automata) · adapted |
| This=That | [hello-this-equals-that.thisequalsthat](esolang/t/hello-this-equals-that.thisequalsthat) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/This%3DThat) · copied |
| ThreadFuck | [hello-threadfuck.threadfuck](esolang/t/hello-threadfuck.threadfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ThreadFuck) · adapted |
| Thrillodendron | [hello-thrillodendron.thrillodendron](esolang/t/hello-thrillodendron.thrillodendron) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Thrillodendron) · adapted |
| THROW THIS TO THAT | [hello-throw-this-to-that.throwthistothat](esolang/t/hello-throw-this-to-that.throwthistothat) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/THROW_THIS_TO_THAT) · adapted |
| Thue | [hello-thue.t](hello-thue.t) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Thue) · adapted |
| TI Extended BASIC | [hello-ti-extended-basic.xb](hello-ti-extended-basic.xb) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/TI_BASIC_%28TI_99/4A%29) | |
| TI-BASIC | [hello-ti-basic.txt](hello-ti-basic.txt) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/TI-BASIC) | |
| Tick | [hello-tick.tick](esolang/t/hello-tick.tick) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Tick) · adapted |
| Tier | [hello-tier.tier](esolang/t/hello-tier.tier) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tier) · adapted |
| TikiWiki syntax | [hello-tikiwiki.tiki](more/t/hello-tikiwiki.tiki) | Yes | No | No | [it](https://it.wikipedia.org/wiki/TikiWiki) | [en](https://en.wikipedia.org/wiki/Tiki_Wiki_CMS_Groupware) | |
| TikZ | [hello-tikz.tex](hello-tikz.tex) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/PGF/TikZ) | [en](https://en.wikipedia.org/wiki/PGF/TikZ) | |
| Tiltedc | [hello-tiltedc.tiltedc](esolang/t/hello-tiltedc.tiltedc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tiltedc) · adapted |
| Timers | [hello-timers.timers](esolang/t/hello-timers.timers) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Timers) · adapted |
| TimeWaste | [hello-timewaste.timewaste](esolang/t/hello-timewaste.timewaste) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TimeWaste) · adapted |
| TinCan | [hello-tincan.tincan](esolang/t/hello-tincan.tincan) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TinCan) · adapted |
| Tiny BASIC | [hello-tiny-basic.bas](more/t/hello-tiny-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Tiny_BASIC) | [en](https://en.wikipedia.org/wiki/Tiny_BASIC) | |
| TISolang | [hello-tisolang.tisolang](esolang/t/hello-tisolang.tisolang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TISolang) · adapted |
| TLA+ | [hello-tla.tla](hello-tla.tla) | No | | No | | [en](https://en.wikipedia.org/wiki/TLA%2B) | |
| TLWNN | [hello-tlwnn.tlwnn](esolang/t/hello-tlwnn.tlwnn) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TLWNN) · copied |
| TMCB | [hello-tmcb.tmcb](esolang/t/hello-tmcb.tmcb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TMCB) · adapted |
| TMG | [hello-tmg.t](hello-tmg.t) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/TMG_%28language%29) | |
| ToFunction | [hello-tofunction.tofunction](esolang/t/hello-tofunction.tofunction) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/ToFunction) · adapted |
| Toit | [hello-toit.toit](more/t/hello-toit.toit) | Yes | Yes | No | | | |
| Tome | [hello-tome.tome](esolang/t/hello-tome.tome) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tome) · adapted |
| Tonnyi | [hello-tonnyi.ton](esolang/t/hello-tonnyi.ton) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tonnyi) · adapted |
| Tonoco | [hello-tonoco.tonoco](esolang/t/hello-tonoco.tonoco) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Tonoco) · copied |
| Too Many Variables! | [hello-too-many-variables.toomanyvariables](esolang/t/hello-too-many-variables.toomanyvariables) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Too_Many_Variables%21) · adapted |
| Topaz | [hello-topaz.topaz](esolang/t/hello-topaz.topaz) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Topaz) · adapted |
| Topline | [hello-topline.topline](esolang/t/hello-topline.topline) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Topline) · adapted |
| TopNote | [hello-topnote.topnote](esolang/t/hello-topnote.topnote) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TopNote) · copied |
| Tornado template | [hello-tornado.html](hello-tornado.html) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Tornado_%28web_server%29) | |
| TorqueScript | [hello-torquescript.cs](hello-torquescript.cs) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Torque_%28game_engine%29) | |
| TPL | [hello-tpl.tpl](esolang/t/hello-tpl.tpl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TPL) · adapted |
| TPP | [hello-tpp.tpp](more/t/hello-tpp.tpp) | No | No | No | | | |
| Trajedy | [hello-trajedy.trajedy](esolang/t/hello-trajedy.trajedy) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Trajedy) · copied |
| Trampolines | [hello-trampolines.tramp](esolang/t/hello-trampolines.tramp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Trampolines) · adapted |
| Transd | [hello-transd.td](more/t/hello-transd.td) | No | Yes | No | | | |
| TransFORTH | [hello-transforth.tf](more/t/hello-transforth.tf) | No | Yes | No | | | |
| Transio | [hello-transio.transio](esolang/t/hello-transio.transio) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Transio) · adapted |
| Treadnil | [hello-treadnil.treadnil](esolang/t/hello-treadnil.treadnil) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Treadnil) · adapted |
| Tree | [hello-tree.tree](esolang/t/hello-tree.tree) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Tree) |
| Tri | [hello-tri.tri](esolang/t/hello-tri.tri) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tri) · copied |
| Triangularity | [hello-triangularity.triangularity](esolang/t/hello-triangularity.triangularity) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Triangularity) · adapted |
| Trichotomy | [hello-trichotomy.trichotomy](esolang/t/hello-trichotomy.trichotomy) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Trichotomy) · adapted |
| Trickcode | [hello-trickcode.trickcode](esolang/t/hello-trickcode.trickcode) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Trickcode) · adapted |
| Triforce | [hello-triforce.triforce](esolang/t/hello-triforce.triforce) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Triforce) · adapted |
| Trigbf | [hello-trigbf.tbf](esolang/t/hello-trigbf.tbf) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Trigbf) · copied |
| Trilangle | [hello-trilangle.trilangle](esolang/t/hello-trilangle.trilangle) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Trilangle) · adapted |
| Triplet | [hello-triplet.triplet](hello-triplet.triplet) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Triplet) · adapted |
| Trith | [hello-trith.3th](more/t/hello-trith.3th) | No | Yes | No | | | |
| troff (man) | [hello-troff-man.man](more/t/hello-troff-man.man) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Man_page) | |
| troff (mdoc) | [hello-troff-mdoc.mdoc](more/t/hello-troff-mdoc.mdoc) | Yes | Yes | No | | | |
| troff (me) | [hello-troff-me.me](more/t/hello-troff-me.me) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Troff) | |
| troff (mm) | [hello-troff-mm.mm](more/t/hello-troff-mm.mm) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Troff) | |
| troff (ms) | [hello-troff.ms](hello-troff.ms) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Troff) | |
| Tru | [hello-tru.tru](esolang/t/hello-tru.tru) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tru) · copied |
| Truck | [hello-truck.truck](esolang/t/hello-truck.truck) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Truck) · adapted |
| True BASIC | [hello-true-basic.tru](hello-true-basic.tru) | No | Yes | No | [it](https://it.wikipedia.org/wiki/True_BASIC) | [en](https://en.wikipedia.org/wiki/True_BASIC) | |
| TrumpScript | [hello-trumpscript.tr](hello-trumpscript.tr) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/TrumpScript) |
| Tsb | [hello-tsb.tsb](esolang/t/hello-tsb.tsb) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tsb) · adapted |
| Tupilled | [hello-tupilled.tup](esolang/t/hello-tupilled.tup) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Tupilled) · adapted |
| Turbo Pascal | [hello-turbo-pascal.pas](more/t/hello-turbo-pascal.pas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Turbo_Pascal) | [en](https://en.wikipedia.org/wiki/Turbo_Pascal) | |
| Turimg | [hello-turimg.turimg](esolang/t/hello-turimg.turimg) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Turimg) · adapted |
| Turina | [hello-turina.turina](esolang/t/hello-turina.turina) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Turina) · adapted |
| Turing | [hello-turing.t](hello-turing.t) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Turing_%28programming_language%29) | |
| Turing (Iamcalledbob) | [hello-turing-iamcalledbob.ti](esolang/t/hello-turing-iamcalledbob.ti) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Turing_%28Iamcalledbob%29) · adapted |
| Turing Complete DOM Programming Language | [hello-turing-complete-dom-programming-language.xml](esolang/t/hello-turing-complete-dom-programming-language.xml) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Turing_Complete_DOM_Programming_Language) · adapted |
| Turmin | [hello-turmin.tm](esolang/t/hello-turmin.tm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Turmin) · adapted |
| TurtleScript | [hello-turtlescript.ts](esolang/t/hello-turtlescript.ts) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/TurtleScript) · adapted |
| TUSCRIPT | [hello-tuscript.tus](more/t/hello-tuscript.tus) | No | Yes | No | | | |
| TUTOR | [hello-tutor.tutor](hello-tutor.tutor) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/TUTOR) | |
| Twee (Twine) | [hello-twee.twee](more/t/hello-twee.twee) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Twine) | [en](https://en.wikipedia.org/wiki/Twine_%28software%29) | |
| Twig | [hello-twig.twig](hello-twig.twig) | No | | No | | [en](https://en.wikipedia.org/wiki/Twig_%28template_engine%29) | |
| TWiki markup | [hello-twiki.twiki](more/t/hello-twiki.twiki) | Yes | No | No | [it](https://it.wikipedia.org/wiki/TWiki) | [en](https://en.wikipedia.org/wiki/TWiki) | |
| Two variable language | [hello-two-variable-language.tvl](esolang/t/hello-two-variable-language.tvl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Two_variable_language) · adapted |
| Twocode | [hello-twocode.dcode](esolang/t/hello-twocode.dcode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Twocode) · adapted |
| TwoFiftyFive | [hello-twofiftyfive.twofiftyfive](esolang/t/hello-twofiftyfive.twofiftyfive) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/TwoFiftyFive) · adapted |
| TwoStep | [hello-twostep.twostep](esolang/t/hello-twostep.twostep) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/TwoStep) · adapted |
| TXR Lisp | [hello-txr.tl](hello-txr.tl) | Yes | Yes | No | | | |
| txt2tags | [hello-txt2tags.t2t](more/t/hello-txt2tags.t2t) | Yes | No | No | | [en](https://en.wikipedia.org/wiki/Txt2tags) | |
| Typed Racket | [hello-typed-racket.rkt](hello-typed-racket.rkt) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Racket_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Racket_%28programming_language%29) | |
| Typefuck | [hello-typefuck.typefuck](esolang/t/hello-typefuck.typefuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Typefuck) · adapted |
| TypeScript | [hello-typescript.ts](hello-typescript.ts) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/TypeScript) | [en](https://en.wikipedia.org/wiki/TypeScript) | |
| Typespam | [hello-typespam.typespam](esolang/t/hello-typespam.typespam) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Typespam) · adapted |
| Typst | [hello-typst.typ](hello-typst.typ) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Typst) | |
| <a name="letter-u"></a>uBasic/4tH | [hello-ubasic-4th.bas](more/u/hello-ubasic-4th.bas) | No | Yes | No | | | |
| UberGenes | [hello-ubergenes.ug](esolang/u/hello-ubergenes.ug) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UberGenes) · adapted |
| UCanCode | [hello-ucancode.ucancode](esolang/u/hello-ucancode.ucancode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UCanCode) · adapted |
| UCSD Pascal | [hello-ucsd-pascal.text](more/u/hello-ucsd-pascal.text) | No | Yes | No | [it](https://it.wikipedia.org/wiki/UCSD_Pascal) | [en](https://en.wikipedia.org/wiki/UCSD_Pascal) | |
| Ueck | [hello-ueck.ueck](esolang/u/hello-ueck.ueck) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Ueck) · adapted |
| UFSA | [hello-ufsa.ufsa](esolang/u/hello-ufsa.ufsa) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/UFSA) · adapted |
| Uiua | [hello-uiua.ua](hello-uiua.ua) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/Uiua) |
| ULEX | [hello-ulex.txt](esolang/u/hello-ulex.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ULEX) · adapted |
| Umka | [hello-umka.um](more/u/hello-umka.um) | Yes | Yes | No | | | |
| Umple | [hello-umple.ump](more/u/hello-umple.ump) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Umple) | |
| Unasm | [hello-unasm.unasm](esolang/u/hello-unasm.unasm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Unasm) · adapted |
| UNBABTIZED | [hello-unbabtized.unbabtized](esolang/u/hello-unbabtized.unbabtized) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/UNBABTIZED) · adapted |
| unc | [hello-unc.unc](esolang/u/hello-unc.unc) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Unc) · adapted |
| Underload | [hello-underload.ul](hello-underload.ul) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Underload) · copied |
| UndetailedFuck | [hello-undetailedfuck.udf](esolang/u/hello-undetailedfuck.udf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UndetailedFuck) · adapted |
| Uniface | [hello-uniface.unf](more/u/hello-uniface.unf) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Uniface_%28programming_language%29) | |
| Unifuck | [hello-unifuck.unifuck](esolang/u/hello-unifuck.unifuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Unifuck) · adapted |
| Unison | [hello-unison.u](hello-unison.u) | No | Yes | No | | | |
| Unlambda | [hello-unlambda.unl](hello-unlambda.unl) | Yes | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Unlambda) | [Esolang](https://esolangs.org/wiki/Unlambda) · copied |
| UnnumericJS | [hello-unnumericjs.unnumericjs](esolang/u/hello-unnumericjs.unnumericjs) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UnnumericJS) · adapted |
| UnnumericPy | [hello-unnumericpy.unnumericpy](esolang/u/hello-unnumericpy.unnumericpy) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UnnumericPy) · adapted |
| UnrealScript | [hello-unrealscript.uc](more/u/hello-unrealscript.uc) | No | Yes | No | | | |
| Unsidue | [hello-unsidue.unsidue](esolang/u/hello-unsidue.unsidue) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Unsidue) · adapted |
| Ursa | [hello-ursa.u](more/u/hello-ursa.u) | No | Yes | No | | | |
| Ursala | [hello-ursala.fun](more/u/hello-ursala.fun) | No | Yes | No | | | |
| Ursalang | [hello-ursalang.ursa](more/u/hello-ursalang.ursa) | No | Yes | No | | | |
| URScript (Universal Robots) | [hello-urscript.script](more/u/hello-urscript.script) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Universal_Robots) | [en](https://en.wikipedia.org/wiki/Universal_Robots) | |
| URSL | [hello-ursl.ursl](esolang/u/hello-ursl.ursl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/URSL) · copied |
| Use-after-free | [hello-use-after-free.useafterfree](esolang/u/hello-use-after-free.useafterfree) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Use-after-free) · copied |
| User&#58;A (USERA) | [hello-usera.usera](esolang/u/hello-usera.usera) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/USERA) · adapted |
| UTC+8 | [hello-utc-plus-8.utc8](esolang/u/hello-utc-plus-8.utc8) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/UTC%2B8) · adapted |
| Uyjhmn n | [hello-uyjhmn-n.uyjhmnn](esolang/u/hello-uyjhmn-n.uyjhmnn) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Uyjhmn_n) · copied |
| Uzumaki | [hello-uzumaki.uzu](esolang/u/hello-uzumaki.uzu) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Uzumaki) · adapted |
| <a name="letter-v"></a>V | [hello-v.v](hello-v.v) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/V_%28programming_language%29) | |
| V++ | [hello-vplusplus.vpp](esolang/v/hello-vplusplus.vpp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/V%2B%2B) · adapted |
| V3i | [hello-v3i.v3i](esolang/v/hello-v3i.v3i) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/V3i) · adapted |
| Vala | [hello-vala.vala](hello-vala.vala) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Vala_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Vala_%28programming_language%29) | |
| Vale | [hello-vale.vale](hello-vale.vale) | No | Yes | No | | | |
| var'aq | [hello-varaq.varaq](hello-varaq.varaq) | No | | Yes | [it](https://it.wikipedia.org/wiki/Linguaggi_di_programmazione_non_basati_sull%27inglese#Linguaggi_di_programmazione_basati_su_lingue_diverse_dall%27inglese) | | [Esolang](https://esolangs.org/wiki/Var%27aq) · copied |
| Varnand | [hello-varnand.varnand](esolang/v/hello-varnand.varnand) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Varnand) · copied |
| VaTery | [hello-vatery.vatery](esolang/v/hello-vatery.vatery) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/VaTery) · adapted |
| VAX MACRO | [hello-vax-macro.mar](hello-vax-macro.mar) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/VAX_MACRO) | |
| VBA | [hello-vba.bas](hello-vba.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Visual_Basic_for_Applications) | [en](https://en.wikipedia.org/wiki/Visual_Basic_for_Applications) | |
| VBScript | [hello-vbscript.vbs](hello-vbscript.vbs) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/VBScript) | [en](https://en.wikipedia.org/wiki/VBScript) | |
| VCL (Varnish) | [hello-vcl.vcl](more/v/hello-vcl.vcl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Vinyl_Cache) | |
| Vedit macro language | [hello-vedit.vdm](more/v/hello-vedit.vdm) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/VEDIT) | |
| Velocity | [hello-velocity.vm](hello-velocity.vm) | No | | No | [it](https://it.wikipedia.org/wiki/Apache_Velocity) | [en](https://en.wikipedia.org/wiki/Apache_Velocity) | |
| Verbexx | [hello-verbexx.verbexx](more/v/hello-verbexx.verbexx) | No | Yes | No | | | |
| Verbose | [hello-verbose.verbose](esolang/v/hello-verbose.verbose) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Verbose) · copied |
| Verilog | [hello-verilog.vl](hello-verilog.vl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Verilog) | [en](https://en.wikipedia.org/wiki/Verilog) | |
| Versert | [hello-versert.versert](esolang/v/hello-versert.versert) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Versert) · copied |
| Vessel | [hello-vessel.vssl](esolang/v/hello-vessel.vssl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Vessel) · adapted |
| vfl | [hello-vfl.vfl](esolang/v/hello-vfl.vfl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Vfl) · adapted |
| VHDL | [hello-vhdl.vhdl](hello-vhdl.vhdl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/VHDL) | [en](https://en.wikipedia.org/wiki/VHDL) | |
| Vibes | [hello-vibes.vibes](esolang/v/hello-vibes.vibes) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Vibes) · adapted |
| Vim script | [hello-vim.vim](hello-vim.vim) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Vim_%28text_editor%29#Vim_script) | |
| Vim9 script | [hello-vim9.vim](more/v/hello-vim9.vim) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Vim_%28editor_di_testo%29) | [en](https://en.wikipedia.org/wiki/Vim_%28text_editor%29) | |
| Vimwiki syntax | [hello-vimwiki.vimwiki](more/v/hello-vimwiki.vimwiki) | Yes | No | No | | | |
| VIOLET | [hello-violet.violet](esolang/v/hello-violet.violet) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/VIOLET) · adapted |
| Virgo | [hello-virgo.virgo](esolang/v/hello-virgo.virgo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Virgo) · adapted |
| VirtualGameCard | [hello-virtualgamecard.virtualgamecard](esolang/v/hello-virtualgamecard.virtualgamecard) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/VirtualGameCard) · adapted |
| Visual Basic .NET | [hello-vbnet.vb](hello-vbnet.vb) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Visual_Basic_.NET) | [en](https://en.wikipedia.org/wiki/Visual_Basic_%28.NET%29) | |
| Visual Basic 6 | [hello-visual-basic-6.bas](hello-visual-basic-6.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Visual_Basic) | [en](https://en.wikipedia.org/wiki/Visual_Basic_%28classic%29) | |
| Vitsy | [hello-vitsy.vt](esolang/v/hello-vitsy.vt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Vitsy) · adapted |
| Viua VM assembly | [hello-viua.asm](more/v/hello-viua.asm) | No | Yes | No | | | |
| VL | [hello-vl.vl](esolang/v/hello-vl.vl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/VL) · adapted |
| Voclex | [hello-voclex.voclex](esolang/v/hello-voclex.voclex) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Voclex) · adapted |
| VoidPtr | [hello-voidptr.vptr](esolang/v/hello-voidptr.vptr) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/VoidPtr) · adapted |
| vowels | [hello-vowels.vowels](esolang/v/hello-vowels.vowels) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Vowels) · copied |
| VTL-2 | [hello-vtl-2.vtl](hello-vtl-2.vtl) | No | Yes | No | | | |
| Vue | [hello-vue.vue](hello-vue.vue) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Vue.js) | [en](https://en.wikipedia.org/wiki/Vue.js) | |
| vurl | [hello-vurl.vurl](esolang/v/hello-vurl.vurl) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Vurl) · copied |
| Vyper | [hello-vyper.vy](hello-vyper.vy) | No | No | No | | | |
| Vyxal | [hello-vyxal.vy](hello-vyxal.vy) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Code_golf#Dedicated_golfing_languages) | [Esolang](https://esolangs.org/wiki/Vyxal) · adapted |
| <a name="letter-w"></a>Waduzitdo | [hello-waduzitdo.waduzitdo](esolang/w/hello-waduzitdo.waduzitdo) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/Waduzitdo) · adapted |
| Waïdyoudoudat | [hello-waidyoudoudat.waidyoudoudat](esolang/w/hello-waidyoudoudat.waidyoudoudat) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wa%C3%AFdyoudoudat) · adapted |
| Walkson | [hello-walkson.walkson](esolang/w/hello-walkson.walkson) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Walkson) · adapted |
| WARP | [hello-warp.warp](esolang/w/hello-warp.warp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WARP) · adapted |
| Wart | [hello-wart.wart](more/w/hello-wart.wart) | No | Yes | No | | | |
| Wasaya | [hello-wasaya.wasaya](esolang/w/hello-wasaya.wasaya) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wasaya) · copied |
| WASD | [hello-wasd.wasd](esolang/w/hello-wasd.wasd) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WASD) · adapted |
| Wasm | [hello-wasm.wasm](esolang/w/hello-wasm.wasm) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wasm) · adapted |
| Wave | [hello-wave.wave](esolang/w/hello-wave.wave) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Wave) · adapted |
| WCDA | [hello-wcda.wcda](esolang/w/hello-wcda.wcda) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WCDA) · adapted |
| WDTE | [hello-wdte.wdte](more/w/hello-wdte.wdte) | No | Yes | No | | | |
| WebAssembly Text | [hello-webassembly.wat](hello-webassembly.wat) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/WebAssembly) | [en](https://en.wikipedia.org/wiki/WebAssembly) | |
| Wee Basic | [hello-wee-basic.bas](more/w/hello-wee-basic.bas) | No | Yes | No | | | |
| WeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeBasic | [hello-weee-basic.weeb](esolang/w/hello-weee-basic.weeb) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/WeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeBasic) · adapted |
| Wenyan | [hello-wenyan.wy](hello-wenyan.wy) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Non-English-based_programming_languages#Based_on_non-English_languages) | [Esolang](https://esolangs.org/wiki/Wenyan) · adapted |
| What!? | [hello-what.what](esolang/w/hello-what.what) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/What%21%3F) · adapted |
| WhatLang | [hello-whatlang.what](esolang/w/hello-whatlang.what) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WhatLang) · copied |
| Wheel | [hello-wheel.wlang](esolang/w/hello-wheel.wlang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wheel) · adapted |
| When The | [hello-when-the.whenthe](esolang/w/hello-when-the.whenthe) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/When_The) · adapted |
| Whendo | [hello-whendo.whendo](esolang/w/hello-whendo.whendo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Whendo) · adapted |
| Whenever | [hello-whenever.whenever](hello-whenever.whenever) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Whenever) · copied |
| Whiley | [hello-whiley.whiley](more/w/hello-whiley.whiley) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Whiley_%28programming_language%29) | |
| Whitespace | [hello-whitespace.ws](hello-whitespace.ws) | Yes | Yes | Yes | [it](https://it.wikipedia.org/wiki/Whitespace) | [en](https://en.wikipedia.org/wiki/Whitespace_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/Whitespace) · adapted |
| Why? Why? Why? | [hello-why-why-why.whywhywhy](esolang/w/hello-why-why-why.whywhywhy) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Why%3F_Why%3F_Why%3F) · adapted |
| Wikitables | [hello-wikitables.wikitables](esolang/w/hello-wikitables.wikitables) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Wikitables) · adapted |
| Wikitext | [hello-wikitext.wiki](hello-wikitext.wiki) | Yes | No | No | | | |
| Windows NT Command Script | [hello-cmd.cmd](hello-cmd.cmd) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Cmd.exe) | [en](https://en.wikipedia.org/wiki/Command_Prompt_%28Windows%29) | [Esolang](https://esolangs.org/wiki/Batch) |
| Windows Script File | [hello-wsf.wsf](hello-wsf.wsf) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Windows_Script_File) | |
| WinReg | [hello-winreg.winreg](esolang/w/hello-winreg.winreg) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/WinReg) · adapted |
| Wisp (SRFI 119) | [hello-wisp-srfi.w](more/w/hello-wisp-srfi.w) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Scheme_Requests_for_Implementation) | |
| WML (Wesnoth) | [hello-wesnoth-wml.cfg](more/w/hello-wesnoth-wml.cfg) | No | No | No | [it](https://it.wikipedia.org/wiki/The_Battle_for_Wesnoth) | [en](https://en.wikipedia.org/wiki/The_Battle_for_Wesnoth) | |
| Wolfram Language | [hello-wolfram.wl](hello-wolfram.wl) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Linguaggio_Wolfram) | [en](https://en.wikipedia.org/wiki/Wolfram_Language) | |
| Word!CPU | [hello-word-cpu.wordcpu](esolang/w/hello-word-cpu.wordcpu) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Word%21CPU) · adapted |
| WordBasic | [hello-wordbasic.wbas](hello-wordbasic.wbas) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/WordBASIC) | |
| Wordfuck | [hello-wordfuck.wordfuck](esolang/w/hello-wordfuck.wordfuck) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wordfuck) · adapted |
| Wordless | [hello-wordless.wordless](esolang/w/hello-wordless.wordless) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wordless) · copied |
| Wren | [hello-wren.wren](hello-wren.wren) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Lightweight_programming_language#Wren) | |
| wsad | [hello-wsad.wsad](esolang/w/hello-wsad.wsad) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wsad) · adapted |
| WTFCode | [hello-wtfcode.wtfcode](esolang/w/hello-wtfcode.wtfcode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WTFCode) · adapted |
| WTFZOMFG | [hello-wtfzomfg.wtfzomfg](esolang/w/hello-wtfzomfg.wtfzomfg) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/WTFZOMFG) · copied |
| Wudge | [hello-wudge.wudge](esolang/w/hello-wudge.wudge) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Wudge) · copied |
| <a name="letter-x"></a>X strike | [hello-x-strike.xstrike](esolang/x/hello-x-strike.xstrike) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/X_strike) · adapted |
| x-D | [hello-x-d.xd](esolang/x/hello-x-d.xd) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/X-D) · adapted |
| X.so | [hello-x-so.xso](esolang/x/hello-x-so.xso) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/X.so) · copied |
| X++ | [hello-xpp.xpp](more/x/hello-xpp.xpp) | No | Yes | No | | | |
| X10 | [hello-x10.x10](hello-x10.x10) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/X10_%28programming_language%29) | |
| XAH | [hello-xah.xah](esolang/x/hello-xah.xah) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/XAH) · adapted |
| XAML | [hello-xaml.xaml](hello-xaml.xaml) | Yes | No | No | [it](https://it.wikipedia.org/wiki/XAML) | [en](https://en.wikipedia.org/wiki/Extensible_Application_Markup_Language) | |
| XBasic | [hello-xbasic.x](more/x/hello-xbasic.x) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/XBasic) | |
| XDev | [hello-xdev.prg](more/x/hello-xdev.prg) | No | Yes | No | | | |
| XENBLN | [hello-xenbln.xenbln](esolang/x/hello-xenbln.xenbln) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/XENBLN) |
| XGo (Go+) | [hello-xgo.xgo](more/x/hello-xgo.xgo) | Yes | Yes | No | | | |
| XLISP | [hello-xlisp.lsp](more/x/hello-xlisp.lsp) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/XLISP) | |
| XLISP-STAT | [hello-xlisp-stat.lsp](more/x/hello-xlisp-stat.lsp) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/XLispStat) | |
| xmake | [hello-xmake.lua](more/x/hello-xmake.lua) | Yes | Yes | No | | | |
| xⁿxₙ | [hello-xnxn.xnxn](esolang/x/hello-xnxn.xnxn) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/X%E2%81%BFx%E2%82%99) · adapted |
| Xonsh | [hello-xonsh.xsh](hello-xonsh.xsh) | Yes | Yes | No | | | |
| XOR | [hello-xor.xor](esolang/x/hello-xor.xor) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/XOR) · adapted |
| XPath | [hello-xpath.xpath](hello-xpath.xpath) | Yes | No | No | [it](https://it.wikipedia.org/wiki/XPath) | [en](https://en.wikipedia.org/wiki/XPath) | |
| XPL | [hello-xpl.xpl](hello-xpl.xpl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/XPL) | |
| XPL0 | [hello-xpl0.xpl](hello-xpl0.xpl) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/XPL0) | |
| XQuery | [hello-xquery.xq](hello-xquery.xq) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/XQuery) | [en](https://en.wikipedia.org/wiki/XQuery) | |
| XRay | [hello-xray.xray](esolang/x/hello-xray.xray) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/XRay) · copied |
| XSL-FO | [hello-xsl-fo.fo](more/x/hello-xsl-fo.fo) | Yes | No | No | [it](https://it.wikipedia.org/wiki/XSL-FO) | [en](https://en.wikipedia.org/wiki/XSL_Formatting_Objects) | |
| XSLT | [hello-xslt.xsl](hello-xslt.xsl) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/XSL_Transformations) | [en](https://en.wikipedia.org/wiki/XSLT) | |
| Xtend | [hello-xtend.xtend](hello-xtend.xtend) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Xtend) | |
| <a name="letter-y"></a>Yabasic | [hello-yabasic.yab](more/y/hello-yabasic.yab) | Yes | Yes | No | | | |
| Yacas | [hello-yacas.ys](hello-yacas.ys) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Yacas) | [en](https://en.wikipedia.org/wiki/Yacas) | |
| YAMLScript | [hello-yamlscript.ys](more/y/hello-yamlscript.ys) | No | Yes | No | | | |
| Yappacino | [hello-yappacino.yap](esolang/y/hello-yappacino.yap) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Yappacino) · adapted |
| Yaren | [hello-yaren.yaren](esolang/y/hello-yaren.yaren) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Yaren) · copied |
| Yarn Spinner | [hello-yarn-spinner.yarn](more/y/hello-yarn-spinner.yarn) | No | Yes | No | | | |
| YASBL | [hello-yasbl.yasbl](esolang/y/hello-yasbl.yasbl) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/YASBL) · adapted |
| yash | [hello-yash.yash](more/y/hello-yash.yash) | Yes | Yes | No | | | |
| YATDEL | [hello-yatdel.yatdel](esolang/y/hello-yatdel.yatdel) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/YATDEL) · adapted |
| Ybc | [hello-ybc.ybc](esolang/y/hello-ybc.ybc) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Ybc) · adapted |
| YEOOIIOOIOA | [hello-yeooiiooioa.yeooiiooioa](esolang/y/hello-yeooiiooioa.yeooiiooioa) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/YEOOIIOOIOA) · copied |
| Yes/No | [hello-yes-no.yesno](esolang/y/hello-yes-no.yesno) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/Yes/No) · adapted |
| Yodl | [hello-yodl.yo](more/y/hello-yodl.yo) | Yes | Yes | No | | | |
| Yolo | [hello-yolo.yolo](esolang/y/hello-yolo.yolo) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/Yolo) · copied |
| Yorick | [hello-yorick.i](hello-yorick.i) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Yorick_%28programming_language%29) | |
| Yosys script | [hello-yosys.ys](more/y/hello-yosys.ys) | Yes | | No | | | |
| yq | [hello-yq.yq](more/y/hello-yq.yq) | Yes | Yes | No | | | |
| YSH (Oils) | [hello-ysh.ysh](hello-ysh.ysh) | Yes | Yes | No | | | |
| <a name="letter-z"></a>z++ | [hello-zplusplus.zpp](esolang/z/hello-zplusplus.zpp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Z%2B%2B) · copied |
| Zalgo | [hello-zalgo.zalgo](esolang/z/hello-zalgo.zalgo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/Zalgo) · copied |
| Zeek | [hello-zeek.zeek](hello-zeek.zeek) | Yes | Yes | No | | [en](https://en.wikipedia.org/wiki/Zeek) | |
| Zen C | [hello-zen-c.zc](more/z/hello-zen-c.zc) | No | Yes | No | | | |
| Zetaplex | [hello-zetaplex.zetaplex](esolang/z/hello-zetaplex.zetaplex) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/Zetaplex) · adapted |
| Zig | [hello-zig.zig](hello-zig.zig) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Zig_%28linguaggio_di_programmazione%29) | [en](https://en.wikipedia.org/wiki/Zig_%28programming_language%29) | |
| ZIMPL | [hello-zimpl.zpl](more/z/hello-zimpl.zpl) | No | Yes | No | | | |
| zkl | [hello-zkl.zkl](hello-zkl.zkl) | No | Yes | No | | | |
| Zoea | [hello-zoea.zoea](more/z/hello-zoea.zoea) | No | Yes | No | | | |
| Zoem | [hello-zoem.azm](more/z/hello-zoem.azm) | Yes | Yes | No | | | |
| ZOMBIE | [hello-zombie.zombie](hello-zombie.zombie) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/ZOMBIE) |
| Zonnon | [hello-zonnon.znn](more/z/hello-zonnon.znn) | No | Yes | No | | [en](https://en.wikipedia.org/wiki/Zonnon) | |
| Zoomscript | [hello-zoomscript.zoom](more/z/hello-zoomscript.zoom) | No | Yes | No | | | |
| Zsh | [hello-zsh.zsh](hello-zsh.zsh) | Yes | Yes | No | [it](https://it.wikipedia.org/wiki/Zsh) | [en](https://en.wikipedia.org/wiki/Z_shell) | |
| ZX Spectrum BASIC | [hello-zx-spectrum-basic.bas](hello-zx-spectrum-basic.bas) | No | Yes | No | [it](https://it.wikipedia.org/wiki/Sinclair_BASIC) | [en](https://en.wikipedia.org/wiki/Sinclair_BASIC) | |
| ZYXBasic | [hello-zyxbasic.txt](esolang/z/hello-zyxbasic.txt) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/ZYXBasic) · copied |
| <a name="letter-other"></a>ʘ | [hello-bilabial-click.bilabialclick](esolang/b/hello-bilabial-click.bilabialclick) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%CA%98) · adapted |
| Γιάαααααααααααααααααααααααααααα | [hello-gia.gia](esolang/g/hello-gia.gia) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%CE%93%CE%B9%CE%AC%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1%CE%B1) · adapted |
| ΙΧΘΥΣ | [hello-ichthys.ichthys](esolang/i/hello-ichthys.ichthys) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%CE%99%CE%A7%CE%98%CE%A5%CE%A3) · adapted |
| λιμπ | [hello-limp.limp](esolang/l/hello-limp.limp) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%CE%9B%CE%B9%CE%BC%CF%80) · copied |
| Ο | [hello-greek-omicron.greekomicron](esolang/g/hello-greek-omicron.greekomicron) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%CE%9F) · adapted |
| Мне с тобою так повезло | [hello-mne-s-toboyu-tak-povezlo.txt](esolang/m/hello-mne-s-toboyu-tak-povezlo.txt) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%D0%9C%D0%BD%D0%B5_%D1%81_%D1%82%D0%BE%D0%B1%D0%BE%D1%8E_%D1%82%D0%B0%D0%BA_%D0%BF%D0%BE%D0%B2%D0%B5%D0%B7%D0%BB%D0%BE) · adapted |
| Монгол хэл | [hello-mongol-khel.mongolkhel](esolang/m/hello-mongol-khel.mongolkhel) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%D0%9C%D0%BE%D0%BD%D0%B3%D0%BE%D0%BB_%D1%85%D1%8D%D0%BB) · copied |
| Юᓂ곧⎔ | [hello-unicode-obfuscated.uo](esolang/u/hello-unicode-obfuscated.uo) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%D0%AE%E1%93%82%EA%B3%A7%E2%8E%94) · copied |
| ערימה | [hello-aremah.aremah](esolang/a/hello-aremah.aremah) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%D7%A2%D7%A8%D7%99%D7%9E%D7%94) · copied |
| قلب | [hello-qalb.qalb](esolang/q/hello-qalb.qalb) | No | Yes | Yes | | [en](https://en.wikipedia.org/wiki/Qalb_%28programming_language%29) | [Esolang](https://esolangs.org/wiki/%D9%82%D9%84%D8%A8) · adapted |
| 한국어 | [hello-hangugeo.hangugeo](esolang/h/hello-hangugeo.hangugeo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%ED%95%9C%EA%B5%AD%EC%96%B4) · adapted |
| ㄅㄆㄇㄈㄉㄊㄋㄌ | [hello-bopomofodetelene.bopomofodetelene](esolang/b/hello-bopomofodetelene.bopomofodetelene) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E3%84%85%E3%84%86%E3%84%87%E3%84%88%E3%84%89%E3%84%8A%E3%84%8B%E3%84%8C) · adapted |
| 一丁丂七丄丅丆万丈三上下丌不与丏丐丑丒专且丕世丗丘丙业丛东丝丞丟丠両丢丣… | [hello-yi-ding-kao-qi.ydkqsxhwzssxpbymgcczq](esolang/y/hello-yi-ding-kao-qi.ydkqsxhwzssxpbymgcczq) | No | | Yes | | | [Esolang](https://esolangs.org/wiki/%E4%B8%80%E4%B8%81%E4%B8%82%E4%B8%83%E4%B8%84%E4%B8%85%E4%B8%86%E4%B8%87%E4%B8%88%E4%B8%89%E4%B8%8A%E4%B8%8B%E4%B8%8C%E4%B8%8D%E4%B8%8E%E4%B8%8F%E4%B8%90%E4%B8%91%E4%B8%92%E4%B8%93%E4%B8%94%E4%B8%95%E4%B8%96%E4%B8%97%E4%B8%98%E4%B8%99%E4%B8%9A%E4%B8%9B%E4%B8%9C%E4%B8%9D%E4%B8%9E%E4%B8%9F%E4%B8%A0%E4%B8%A1%E4%B8%A2%E4%B8%A3%E4%B8%A4%E4%B8%A5%E4%B8%A6%E4%B8%A7%E4%B8%A8%E4%B8%A9%E4%B8%AA%E4%B8%AB%E4%B8%AC%E4%B8%AD%E4%B8%AE%E4%B8%AF%E4%B8%B0%E4%B8%B1%E4%B8%B2%E4%B8%B3%E4%B8%B4%E4%B8%B5%E4%B8%B6%E4%B8%B7%E4%B8%B8%E4%B8%B9%E4%B8%BA%E4%B8%BB%E4%B8%BC%E4%B8%BD%E4%B8%BE%E4%B8%BF%E4%B9%80%E4%B9%81%E4%B9%82%E4%B9%83%E4%B9%84%E4%B9%85%E4%B9%86%E4%B9%87%E4%B9%88%E4%B9%89%E4%B9%8A%E4%B9%8B%E4%B9%8C%E4%B9%8D%E4%B9%8E%E4%B9%8F) · copied |
| 中文 | [hello-zhongwen.zhongwen](esolang/z/hello-zhongwen.zhongwen) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E4%B8%AD%E6%96%87) · copied |
| 中文（简体，中国大陆） | [hello-zhongwen-jianti.zhongwenjianti](esolang/z/hello-zhongwen-jianti.zhongwenjianti) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E4%B8%AD%E6%96%87%EF%BC%88%E7%AE%80%E4%BD%93%EF%BC%8C%E4%B8%AD%E5%9B%BD%E5%A4%A7%E9%99%86%EF%BC%89) · copied |
| 元旦 | [hello-yuandan.yuandan](esolang/y/hello-yuandan.yuandan) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%85%83%E6%97%A6) · adapted |
| 只因你太美 | [hello-zhiyin-ni-taimei.zhiyinnitaimei](esolang/z/hello-zhiyin-ni-taimei.zhiyinnitaimei) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%8F%AA%E5%9B%A0%E4%BD%A0%E5%A4%AA%E7%BE%8E) · copied |
| 哈基米 | [hello-hajimi.hajimi](esolang/h/hello-hajimi.hajimi) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%93%88%E5%9F%BA%E7%B1%B3) · adapted |
| 哮 | [hello-xiao.xiao](esolang/x/hello-xiao.xiao) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%93%AE) · copied |
| 啊！ | [hello-ah.ah](esolang/a/hello-ah.ah) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%95%8A%EF%BC%81) · copied |
| 啊！++ | [hello-ah-plusplus.ahpp](esolang/a/hello-ah-plusplus.ahpp) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%95%8A%EF%BC%81%2B%2B) · adapted |
| 喵谕 Meaoiu | [hello-meaoiu.meaoiu](esolang/m/hello-meaoiu.meaoiu) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%96%B5%E8%B0%95_Meaoiu) · adapted |
| 嘭！哐！叮！呲！咣！+ | [hello-peng-kuang-ding-ci-guang-plus.pkdcg](esolang/p/hello-peng-kuang-ding-ci-guang-plus.pkdcg) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%98%AD%EF%BC%81%E5%93%90%EF%BC%81%E5%8F%AE%EF%BC%81%E5%91%B2%EF%BC%81%E5%92%A3%EF%BC%81%2B) · copied |
| 坑 | [hello-keng.keng](esolang/k/hello-keng.keng) | No | No | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%9D%91) · adapted |
| 填字 | [hello-tianzi.tianzi](esolang/t/hello-tianzi.tianzi) | No | Yes | No | | | [Esolang](https://esolangs.org/wiki/%E5%A1%AB%E5%AD%97) · adapted |
| 大白话 | [hello-dabaihua.dabaihua](esolang/d/hello-dabaihua.dabaihua) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%A4%A7%E7%99%BD%E8%AF%9D) · adapted |
| 大香蕉 | [hello-daxiangjiao.daxiangjiao](esolang/d/hello-daxiangjiao.daxiangjiao) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%A4%A7%E9%A6%99%E8%95%89) · copied |
| 字 | [hello-zi.zi](esolang/z/hello-zi.zi) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%AD%97) · copied |
| 彳亍 | [hello-chichu.chichu](esolang/c/hello-chichu.chichu) | Yes | | Yes | | | [Esolang](https://esolangs.org/wiki/%E5%BD%B3%E4%BA%8D) · copied |
| 思 | [hello-si.si](esolang/s/hello-si.si) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%80%9D) · copied |
| 操脑 | [hello-caonao.caonao](esolang/c/hello-caonao.caonao) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%93%8D%E8%84%91) · adapted |
| 日本語 | [hello-nihongo.nihongo](esolang/n/hello-nihongo.nihongo) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%97%A5%E6%9C%AC%E8%AA%9E) · copied |
| 欢声笑语 | [hello-llolcode.llolcode](esolang/l/hello-llolcode.llolcode) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%AC%A2%E5%A3%B0%E7%AC%91%E8%AF%AD) · copied |
| 死鱼……吗？ | [hello-siyu-ma.siyuma](esolang/s/hello-siyu-ma.siyuma) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%AD%BB%E9%B1%BC%E2%80%A6%E2%80%A6%E5%90%97%EF%BC%9F) · copied |
| 汐撅撅 | [hello-xijuejue.xijuejue](esolang/x/hello-xijuejue.xijuejue) | No | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E6%B1%90%E6%92%85%E6%92%85) · copied |
| 硕鼠 | [hello-shuoshu.shuoshu](esolang/s/hello-shuoshu.shuoshu) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%E7%A1%95%E9%BC%A0) · adapted |
| 脑子爆掉 | [hello-naozi-baodiao.naozibaodiao](esolang/n/hello-naozi-baodiao.naozibaodiao) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E8%84%91%E5%AD%90%E7%88%86%E6%8E%89) · copied |
| 脑操 | [hello-naocao.naocao](esolang/n/hello-naocao.naocao) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E8%84%91%E6%93%8D) · adapted |
| 脑蛇 | [hello-naoshe.naoshe](esolang/n/hello-naoshe.naoshe) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%E8%84%91%E8%9B%87) · adapted |
| 菜就多练 | [hello-cai-jiu-duolian.caijiuduolian](esolang/c/hello-cai-jiu-duolian.caijiuduolian) | Yes | No | Yes | | | [Esolang](https://esolangs.org/wiki/%E8%8F%9C%E5%B0%B1%E5%A4%9A%E7%BB%83) · copied |
| 这不是编程语言！ | [hello-zhe-bushi-biancheng-yuyan.zbby](esolang/z/hello-zhe-bushi-biancheng-yuyan.zbby) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E8%BF%99%E4%B8%8D%E6%98%AF%E7%BC%96%E7%A8%8B%E8%AF%AD%E8%A8%80%EF%BC%81) · adapted |
| 退！退！退！ | [hello-tui-tui-tui.tuituitui](esolang/t/hello-tui-tui-tui.tuituitui) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E9%80%80%EF%BC%81%E9%80%80%EF%BC%81%E9%80%80%EF%BC%81) · adapted |
| 锟斤拷烫烫烫fuck | [hello-kunjinkao-tangtangtang-fuck.ktf](esolang/k/hello-kunjinkao-tangtangtang-fuck.ktf) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E9%94%9F%E6%96%A4%E6%8B%B7%E7%83%AB%E7%83%AB%E7%83%ABfuck) · copied |
| 靈符 | [hello-lingfu.lingfu](esolang/l/hello-lingfu.lingfu) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E9%9D%88%E7%AC%A6) · adapted |
| 驫鶭 | [hello-biaofang.biaofang](esolang/b/hello-biaofang.biaofang) | Yes | Yes | Yes | | | [Esolang](https://esolangs.org/wiki/%E9%A9%AB%E9%B6%AD) · copied |

## License

[MIT](LICENSE), except for the programs marked "copied" or "adapted" in the table: they come from [Esolang](https://esolangs.org/wiki/Esolang:Copyrights) and stay in the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
