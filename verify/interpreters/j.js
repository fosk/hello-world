'use strict';
// Interpreters for the programs in esolang/j. The README links the page with the rules of each language.
const { mustMatch, sequence, decimals, brainfuck, dialect, runJavaScript } = require('../lib/helpers.js');

module.exports = {
  // JamogusLamogusAmogus
  'hello-jamoguslamogusamogus.jamoguslamogusamogus': source =>
    decimals(/letter hasCompleted (\d+) tasks;\s*guysTheImposterIs letter;\s*/)(
      mustMatch(source, /^joinGame letter;\s*([^]*)$/)[1]
    ),

  // jLOS
  'hello-jlos.jlos': source => {
    const lines = source.split('\n'), stack = [];
    let text = '', selected = '', out = '';
    for (let i = 0; i < lines.length; i++) {
      if (lines[i] === '"') {
        // one character for each line, up to the apostrophe
        const end = lines.indexOf("'", i);
        if (end < 0) throw Error('missing \'');
        text = lines.slice(i + 1, end).map(line => mustMatch(line, /^.$/)[0]).join('');
        i = end;
      } else if (lines[i] === '1') stack.push(text);
      else if (lines[i] === '0') selected = stack.at(-1);
      else if (lines[i] === '\\') out += selected;
      else if (lines[i] === '—') return out;
      else throw Error('unknown command ' + lines[i]);
    }
    throw Error('the program does not end');
  },

  // JSMeth
  'hello-jsmeth.jsmeth': source => {
    // the program is JavaScript with a chain of methods on a tape, so it really runs
    let out = '';
    const Tape = {
      position: 0,
      cells: {},
      inc() {
        return this.add(1);
      },
      dec() {
        return this.add(255);
      },
      add(n) {
        this.cells[this.position] = ((this.cells[this.position] || 0) + n) % 256;
        return this;
      },
      moveRight() {
        this.position++;
        return this;
      },
      moveLeft() {
        this.position--;
        return this;
      },
      out() {
        out += String.fromCharCode(this.cells[this.position] || 0);
        return this;
      },
      loop(body) {
        while (this.cells[this.position]) body.call(this);
        return this;
      },
    };
    runJavaScript(source, { Tape });
    return out;
  },

  // Jumping True
  'hello-jumping-true.jumpingtrue': sequence(/ascii((?: [01]){8})\n?/, m =>
    String.fromCharCode(parseInt(m[1].replace(/ /g, ''), 2))),

  // JC-0715
  'hello-jc-0715.jc0715': dialect(
    { Just: '>', mod: '<', 'it.': '+', Why: '-', T3: '.', must: ',', use: '[', 'Lucas???': ']' }, 'word',
  ),

  // Jumplang
  'hello-jumplang.jumplang': source => brainfuck(source.replaceAll('^', '++').replaceAll('v', '--')),
};
