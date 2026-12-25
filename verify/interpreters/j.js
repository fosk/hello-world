'use strict';
// Interpreters for the programs in esolang/j. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, decimals, hexadecimals, fromBits, brainfuck, dialect, accumulator,
  runJavaScript,
} = require('../lib/helpers.js');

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

  // Javascular
  'hello-javascular.javascular': source => runJavaScript([...source].reverse().join('')),

  // 쩐쩐
  'hello-jjeonjjeon.jjeon': accumulator({ increment: '이', decrement: '데', print: '오', skip: '쩐' }),

  // Juna
  'hello-juna.juna': source => {
    const lines = Object.fromEntries(source.trim().split('\n').map(line => {
      const [, label, ...rest] = mustMatch(line, /^(\d+) (\d+) (\d+|\.) (\d+|\.) (\d+|\.)$/);
      return [label, rest];
    }));
    const registers = {};
    let bits = '';
    for (let next = '0', steps = 0; next !== '.'; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      const [a, b, zero, one] = lines[next];
      let value = registers[a] ?? 0;
      if (b === '.') bits += value;
      else registers[b] = value = value && registers[b] ? 0 : 1;
      next = value ? one : zero;
    }
    return fromBits(bits, 8);
  },

  // J (esolang)
  'hello-j-esolang.jesolang': captured(/^P\*(.*)\n$/),

  // JR
  'hello-jr.jr': accumulator({ increment: ']', decrement: '[', print: ',' }),

  // Jolf
  'hello-jolf.jolf': captured(/^"(.*)\n$/),

  // Jeb
  'hello-jeb.jeb': captured(/^ej helloworld "(.*)"\nje helloworld\n$/),

  // JavaScript (esolang)
  'hello-javascript-esolang.javascriptesolang': captured(/^p\("(.*)"\)\n$/),

  // Jackass
  'hello-jackass.jackass': hexadecimals(/01 ([0-9a-f]{2}) 0d 02\n?/),

  // Jormungandr
  'hello-jormungandr.jorm': decimals(/\^?\+(\d+)\./),

  // JSON.lang
  'hello-json-lang.jsonlang': captured(/^\[\n  \("print", "(.*)"\)\n\]\n$/),

  // Jumper
  'hello-jumper.jumper': source => decimals(/=(\d+)>/)(mustMatch(source, /^(.*)=\n$/)[1]),
};
