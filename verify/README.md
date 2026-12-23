# Verifying the programs

`verify.js` checks the programs of this repository. It only needs [Node.js](https://nodejs.org) (tested with version 26):

```
node verify/verify.js
```

It prints a summary and the problems, if there are any. With a part of a path it only checks the matching files and lists them: `node verify/verify.js befunge`.

Each program gets one of these results:

- **run**: an interpreter in this folder ran the program and the output is `Hello, world!`.
- **read**: the program was not run. The script only makes sure that the file holds the text, as it is, in pieces or as character codes. If the program also declares the length of the text and it is one of those listed in `lib/texts.js`, the script checks that too.
- **skipped**: two Python programs written only with symbols, which have no interpreter here and no text to read.

The script also checks the encoding of the files and the table in the main README.

## Contents

- `verify.js`: the script.
- `interpreters/`: one interpreter for each language, divided like the programs. `root.js` is for the main folder, the other files are for the folders of `esolang/`.
- `lib/helpers.js`: what the interpreters share, starting with Brainfuck and its dialects.
- `lib/png.js`: reads the images of Piet and Brainloller.
- `lib/texts.js`: finds the text of the programs that hold it in pieces or as character codes.

## Limits

The interpreters are made to check these programs, not to write new ones: many of them only cover the instructions used here and stop at anything else. They follow the descriptions on Esolang, which are not always complete, so an original implementation may behave differently.

Three programs (JSFuck, 3 and JSMeth) are also JavaScript and are run by Node.js in a separate context, which is not a security barrier. Read a program before adding it.
