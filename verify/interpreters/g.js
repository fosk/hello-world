'use strict';
// Interpreters for the programs in esolang/g. The README links the page with the rules of each language.
const { STEP_LIMIT, mustMatch, sequence, literals, repeated, popFrom, builtIn, brainfuck, dialect, walk } = require('../lib/helpers.js');

module.exports = {
  // Gabuzomeu
  'hello-gabuzomeu.gabuzomeu': source => {
    const dg = { GA: 0, BU: 1, ZO: 2, MEU: 3 };
    const m = {};
    let out = '';
    for (const l of source.split('\n')) {
      let x;
      if (x = l.match(/^CALC (GA|BU|ZO|MEU), #((?:GA|BU|ZO|MEU)+) /))
        m[x[1]] = x[2].match(/GA|BU|ZO|MEU/g).reduce((a, y) => a * 4 + dg[y], 0);
      else if (x = l.match(/^DUMP (\w+)$/)) out += String.fromCodePoint(m[x[1]]);
      else throw Error('unknown command ' + l);
    }
    return out;
  },

  // Gaot++
  'hello-gaotplusplus.gaotpp': source => {
    let out = '', s = [];
    for (const t of source.trim().split(/\s+/)) {
      let m;
      if (m = t.match(/^b(a{2,})$/)) s.push(m[1].length - 1);
      else if (m = t.match(/^bl(e{2,})t$/)) {
        if (m[1].length !== 10) throw Error('unknown command ' + m[1].length);
        out += String.fromCharCode(s.pop());
      } else throw Error('unexpected ' + t);
    }
    return out;
  },

  // GAXT
  'hello-gaxt.gaxt': source => {
    const stack = [];
    let out = '';
    for (const x of mustMatch(source.replace(/\n/g, ''), /^(.*)!$/)[1]) {
      if (/\d/.test(x)) stack.push(+x);
      else if (/[A-J]/.test(x)) stack.push((x.charCodeAt(0) - 64) * 10);
      else if (x === '+' || x === '_') {
        const b = stack.pop(), a = stack.pop() ?? '';
        stack.push(x === '+' ? a + b : +`${a}${b}`);
      } else if (x === '$') out += String.fromCharCode(stack.at(-1));
      else if (x === '~') stack.pop();
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Gbagbo
  'hello-gbagbo.gbagbo': source => {
    const b = mustMatch(source, /^hello = ([01\s]+)\[\]\.\n0 x = \[x\]\.\n1 x = \[\[\]x\]\.$/)[1].replace(
      /\s/g,
      ''
    );
    if (b.length % 8) throw Error('unexpected content at the end');
    return b.match(/.{8}/g).map(x => String.fromCharCode(parseInt(x, 2))).join('');
  },

  // Gdy Brainfuck
  'hello-gdy-brainfuck.gdybrainfuck': source => {
    const m = source.match(/^gbf\d\n(.*c\n)dC\s*$/);
    if (!m) throw Error('unexpected program');
    let out = '';
    for (let i = 0; i < m[1].length; i += 2) {
      if (m[1][i] !== 'c') throw Error('unexpected syntax at ' + i);
      out += m[1][i + 1];
    }
    return out;
  },

  // gecho
  'hello-gecho.gecho': source =>
    sequence(/(?:'(\S+)|<>)(?: |$)/, m => m[1] || ' ')(mustMatch(source, /^(.*) print$/)[1]),

  // Generic 2D Brainfuck
  'hello-generic-2d-brainfuck.2b': source => brainfuck(source),

  // Γιάαααααααααααααααααααααααααααα
  'hello-gia.gia': source => brainfuck(mustMatch(source, /^#([-+.]+)\$$/)[1]),

  // GibMeRol
  'hello-gibmerol.gibmerol': dialect({ G: '>', i: '<', b: '+', M: '-', R: '.', o: '[', l: ']' }),

  // Go back
  'hello-go-back.goback': source =>
    repeated(/\/(\d+)(!+)/)(mustMatch(source.replace(/\n/g, ''), /^#\[(.*)\[\]\]$/)[1]),

  // A Language Programmed While Listening to Godspeed You! Black Emperor
  'hello-godspeed-you-black-emperor.gybe': source =>
    mustMatch(source, /^charms ((?:\d+\. )*\d+)﹔\nprint﹔\ngive up﹔$/)[1].split('. ')
      .map(x => String.fromCharCode(+x))
      .join(''),

  // Golden sunrise
  'hello-golden-sunrise.txt': source => {
    const b = mustMatch(source, /^\/ - ([01]+)$/)[1];
    if (b.length % 8) throw Error('unexpected content at the end');
    return b.match(/.{8}/g).map(x => String.fromCharCode(parseInt([...x].reverse().join(''), 2))).join('');
  },

  // Goldfish
  'hello-goldfish.gfi': source => {
    const m = source.trim().match(/^0 ([idsno]+)$/);
    if (!m) throw Error('unexpected program');
    let v = 0, out = '';
    for (const x of m[1]) {
      if (x === 'i') v++;
      else if (x === 'd') v--;
      else if (x === 's') v *= v;
      else if (x === 'n') v = 0;
      else out += String.fromCharCode(v);
    }
    return out;
  },

  // Golfed!
  'hello-golfed.golfed': builtIn('w'),

  // Goofy Ahh Esolang
  'hello-goofy-ahh-esolang.goofyahhesolang': source => {
    const s = [], pop = popFrom(s);
    let out = '';
    for (const l of source.split('\n')) {
      const w = l.trim();
      if (/^\d$/.test(w)) s.push(+w);
      else if (w === 'copy') {
        const a = pop();
        s.push(a, a);
      } else if (w === 'pop') pop();
      else if (w === 'reverse') s.reverse();
      else if (w === 'printstr') out += String.fromCharCode(pop());
      else if (w === 'add') s.push(pop() + pop());
      else if (w === 'multiply') s.push(pop() * pop());
      else if (w === 'subtract') {
        const a = pop(), b = pop();
        s.push(b - a);
      } else throw Error('unexpected line ' + w);
    }
    return out;
  },

  // Goog
  'hello-goog.goog': source => {
    let v = 0, out = '';
    for (const x of source.replace(/^\n+/, '')) {
      if (x === '.') {
        v--;
        if (v < -8) v = 128;
      } else if (x === '/') out += String.fromCharCode(v);
      else if (x === '\n') v = 0;
      else if (x === '&') out += '\n';
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // GORBITSA
  'hello-gorbitsa.gbt': sequence(/S(\d+)((?: T)+) ?/, m => String.fromCharCode(+m[1]).repeat(m[2].length / 2)),

  // GotoFuck
  'hello-gotofuck.gotofuck': source => {
    const G = source.replace(/^\n+|\s+$/g, '').split('\n');
    const t = {};
    let p = 0, out = '', steps = 0;
    for (let l = 0; l < G.length; l++) {
      const s = G[l];
      for (let i = 0; i < s.length; i++) {
        if (++steps > STEP_LIMIT) throw Error('step limit');
        const x = s[i], v = t[p] || 0;
        if (x === '+') t[p] = (v + 1) & 255;
        else if (x === '-') t[p] = (v - 1) & 255;
        else if (x === '>') p++;
        else if (x === '<') p--;
        else if (x === '.') out += String.fromCharCode(v);
        else if (x === ':') {
          const m = /^\d+/.exec(s.slice(i + 1));
          if (m) i += m[0].length;
          if (!v) {
            const n = m ? +m[0] : 0;
            if (n < 1 || n > G.length) return out;
            l = n - 2;
            break;
          }
        } else throw Error('unexpected ' + x);
      }
    }
    return out;
  },

  // GPRX 3000
  'hello-gprx-3000.gprx3000': source => {
    const m = source.match(/^((?:\d+p+)+)51g$/);
    return [...m[1].matchAll(/(\d+)(p+)/g)].map(m => String.fromCharCode(+m[1]).repeat(m[2].length)).join('');
  },

  // Grawlix
  'hello-grawlix.grawlix': source => {
    const t = {};
    let p = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      const v = t[p] || 0;
      if (x === '+') t[p] = (v + 1) & 255;
      else if (x === '-') t[p] = (v - 1) & 255;
      else if (x === '|') t[p] = (v << 1) & 255;
      else if (x === '/') t[p] = v >> 1;
      else if (x === '>') p++;
      else if (x === '<') {
        if (--p < 0) throw Error('left end of the tape');
      } else if (x === '.') out += String.fromCharCode(v);
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // Ο
  'hello-greek-omicron.greekomicron': source => {
    // the same letter in three alphabets: \u039F is Greek, O is Latin and \u041E is Cyrillic
    const table = {
      O: '+', '\u041E': '-', '\u039FO': '>', '\u039F\u041E': '<', '\u039F\u039FO': '[',
      '\u039F\u039F\u041E': ']', '\u039F\u039F\u039FO': '.', '\u039F\u039F\u039F\u041E': ','
    };
    return brainfuck(sequence(/\u039F{0,3}[O\u041E]/, ([token]) => table[token])(source));
  },

  // Guesolang
  'hello-guesolang.guesolang': source => {
    const M = {}, C = {};
    for (const l of source.split('\n')) {
      const m = l.match(/^(-?\d+):(\S+) (-?\d+) (-?\d+) (-?\d+)$/);
      if (!m) throw Error('unexpected ' + l);
      if (m[2] === '<') C[m[1]] = [+m[3], +m[4], +m[5]];
      else M[m[1]] = +m[5];
    }
    let i = 0, out = '', steps = 0;
    while (C[i]) {
      if (++steps > 99) throw Error('unexpected loop');
      out += String.fromCharCode(M[C[i][0]]);
      i = C[i][2];
    }
    return out;
  },

  // Guessing
  'hello-guessing.guessing': source => literals(/<\\(.)/)(mustMatch(source, /^(.*)<\\$/)[1]),

  // GuLang
  'hello-gulang.gulang': literals(/:(.)"/),

  // Grin
  'hello-grin.grin': source => {
    let out = '', printing = false;
    for (const x of source.trimEnd()) {
      if (printing) {
        if (x === ')') printing = false;
        else out += x;
      } else if (x === '(') printing = true;
      else if (x === ')') out += '\n';
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Grok
  'hello-grok.grok': source => {
    // the text between i and the backtick is pushed from its end, and an empty stack gives zero
    let text = null, register = 0;
    const top = s => s.stack.at(-1) ?? 0, pop = s => s.stack.pop() ?? 0;
    const commands = {
      i: () => { text = ''; },
      h: s => s.turn(-1, 0),
      j: s => s.turn(0, 1),
      k: s => s.turn(0, -1),
      l: s => s.turn(1, 0),
      Y: s => { register = top(s); },
      p: s => {
        s.stack.push(register);
        register = 0;
      },
      '!': s => s.stack.push(pop(s) ? 0 : 1),
      '}': s => { if (!pop(s)) s.turn(-s.dy, s.dx); },
      w: s => { s.out += String.fromCharCode(pop(s)); },
      q: s => { s.running = false; },
    };
    const inserting = x => s => {
      if (text === null) {
        if (!commands[x]) throw Error('unknown command ' + x);
        commands[x](s);
      } else if (x === '`') {
        s.stack.push(...[...text].reverse().map(c => c.charCodeAt(0)));
        text = null;
      } else text += x;
    };
    return walk(source, Object.fromEntries([...new Set(source)].map(x => [x, x === ' ' ? s => { if (text !== null) inserting(x)(s); } : inserting(x)])));
  },

  // ごぼうとにんじん炒めたやつ
  'hello-gobo-to-ninjin.gobonin': dialect({ i: '>', l: '<', I: '+', '|': '-', '.': '.', ':': ',', '¡': '[', '!': ']' }),

  // Golunar
  'hello-golunar.golunar': source => {
    const number = BigInt(source.trim());
    const bits = number.toString(2).slice(1);
    return dialect({ '000': '>', '001': '<', '010': '+', '011': '-', 100: '.', 101: ',', 110: '[', 111: ']' }, 3)(bits);
  },

  // Gödelang
  'hello-godelang.godelang': source => {
    const commands = { 1: '>', 2: '<', 3: '+', 5: '-', 7: '+'.repeat(16), 9: '-'.repeat(16), 10: '.', 11: ',', 13: '[', 14: ']' };
    let number = BigInt(source.trim()), program = '';
    const primes = [];
    for (let n = 2; number > 1n; n++) {
      if (primes.some(prime => n % prime === 0)) continue;
      primes.push(n);
      let power = 0;
      while (number % BigInt(n) === 0n) {
        number /= BigInt(n);
        power++;
      }
      program += commands[power];
    }
    return brainfuck(program);
  },

  // Goatoo
  'hello-goatoo.goatoo': source => {
    const stack = [];
    let out = '';
    for (const line of source.replace(/\n$/, '').split('\n')) {
      if (line[0] === '|') stack.push(line.charCodeAt(1));
      else if (line === ']') out += String.fromCharCode(stack.at(-1));
      else throw Error('unsupported command ' + line);
    }
    return out;
  },

  // Guava
  'hello-guava.guava': source => {
    const [, text, commands] = mustMatch(source, /^"([^"]*)"([<>@]*)\s*$/), cells = [...text];
    let pointer = cells.length, out = '';
    for (const x of commands) {
      if (x === '<') pointer--;
      else if (x === '>') pointer++;
      else out += cells[pointer];
    }
    return out;
  },
};
