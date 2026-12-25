'use strict';
// Interpreters for the programs in esolang/o. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, reversedString, fromBits, builtIn, brainfuck,
  dialect,
} = require('../lib/helpers.js');

module.exports = {
  // O(א₀)
  'hello-o-aleph-null.oalephnull': literals(/`(.)/),

  // Offset
  'hello-offset.offset': source => {
    const t = [...source];
    let P = 0, A = 0, R = ' ', out = '', k = 0;
    while (++k < STEP_LIMIT) {
      const x = t[P] === undefined ? ' ' : t[P];
      if (P > t.length + 5) throw Error('unexpected end');
      if (/\d/.test(x)) {
        A = A * 10 + +x;
        P++;
        continue;
      }
      if (x === '>') {
        P += A;
        A = 0;
        continue;
      }
      if (x === '<') {
        P -= A;
        A = 0;
        continue;
      }
      if (x === '$') R = t[P + A] === undefined ? ' ' : t[P + A];
      else if (x === '=') t[P + A] = R;
      else if (x === '.') out += t[P + A] === undefined ? ' ' : t[P + A];
      else if (x === '&') return out;
      A = 0;
      P++;
    }
    throw Error('step limit');
  },

  // Oh, fuck!
  'hello-oh-fuck.ohfuck': source => decimals(/噫\((\d+)\)咦\s*/)(mustMatch(source, /^([^]*)吽$/)[1]),

  // OLNMLN
  'hello-olnmln.olnmln': source => {
    const m = source.match(/^((?:ˇ.)+)(\^+)$/u);
    const S = [...m[1].matchAll(/ˇ(.)/gu)].map(x => x[1]);
    let out = '';
    for (const _ of m[2]) {
      if (!S.length) throw Error('empty stack');
      out += S.pop();
    }
    return out;
  },

  // Omicron
  'hello-omicron.omi': sequence(/(\d+)((?: printc)+)\n?/, m =>
    String.fromCharCode(+m[1]).repeat(m[2].length / 7)),

  // OneFuck
  'hello-onefuck.onefuck': source => {
    let n = 0, out = '';
    for (const x of source) {
      if (x === '+') n++;
      else if (x === '.') out += String.fromCharCode(n);
      else if (x === '!') n = 0;
      else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // ooh
  'hello-ooh.ooh': sequence(/(o+)(?:\n|$)/, m => String.fromCharCode(m[1].length)),

  // Opcode
  'hello-opcode.opcode': source => {
    let k = 0, b = '';
    for (const x of source) {
      if (x === '+') k = (k + 1) % 8;
      else if (x === '!') b += '.,+-><[]'[k];
    }
    return brainfuck(b);
  },

  // Orthagonal
  'hello-orthagonal.orthagonal': source => {
    const G = {};
    for (const l of source.split('\n')) {
      if (!l.trim() || l[0] === ';') continue;
      const m = /^\s*(\d+) (\d+) (.+?)\s*$/.exec(l);
      if (!m) throw Error('unexpected ' + l);
      G[m[1] + ',' + m[2]] = m[3];
    }
    let x = 0, y = 0, out = '';
    const s = [];
    for (let k = 0; k < 1e4; k++) {
      const e = G[x + ',' + y];
      if (e === undefined) throw Error('empty ' + x);
      if (/^-?\d+$/.test(e)) s.push(+e);
      else if (/^'.'$/.test(e)) s.push(e.charCodeAt(1));
      else if (e === 's') {
        for (;;) {
          if (!s.length) throw Error('empty stack');
          const a = s.pop();
          if (!a) break;
          out += String.fromCharCode(a);
        }
        out += '\n';
      } else if (e === 'ret') {
        if (!s.length) throw Error('empty stack');
        return out;
      } else throw Error('unexpected ' + e);
      x++;
    }
    throw Error('step limit');
  },

  // Ouroboros
  'hello-ouroboros.ouroboros': source => {
    // one snake; it dies when it eats the command that it is running
    const snake = source.trimEnd().match(/"[^"]*"|\d+|./g), stack = [];
    let length = snake.length, out = '';
    for (let i = 0, steps = 0; ; i = (i + 1) % length) {
      if (steps++ > STEP_LIMIT) throw Error('step limit');
      const x = snake[i];
      if (x[0] === '"') stack.push(...[...x.slice(1, -1)].reverse());
      else if (/\d/.test(x)) stack.push(+x);
      else if (x === 'o') out += stack.pop() ?? '\0';
      else if (x === '(') {
        length -= stack.pop();
        if (length <= i) return out;
      } else throw Error('unknown command ' + x);
    }
  },

  // OutputF
  'hello-outputf.outputf': source => mustMatch(source, /^Output "(.*)"\s*$/)[1],

  // Opf
  'hello-opf.opf': source => mustMatch(source, /^o"(.*)"\s*$/)[1],

  // ONLY 4 COMMANDS
  'hello-only-4-commands.only4commands': builtIn('リサフランク420 / 現代のコンピュー!'),

  // Overlap
  'hello-overlap.overlap': source => sequence(/"(.)\s*?/, m => m[1])(source),

  // OneVar
  'hello-onevar.onevar': sequence(/_=(\d+)\n\.\n?/, m => String.fromCharCode(Number(m[1]))),

  // Oof
  'hello-oof.oof': dialect({ f: '>', of: '<', oof: '+', ooof: '-', oooof: '.', ooooof: ',', oooooof: '[', ooooooof: ']' }, 'word'),

  // o⟴o+vFuck
  'hello-o-arrow-o-plus-vfuck.ovfuck': dialect({ '↛': '>', '↚': '<', '∐': '+', '⌦': '-', '⌆': '.', '⌅': ',', '《': '[', '》': ']' }),

  // Omam
  'hello-omam.omam': dialect({
    'hold your horses now': '>', 'sleep until the sun goes down': '<', 'through the woods we ran': '+',
    'deep into the mountain sound': '-', "don't listen to a word i say": '.',
    'the screams all sound the same': ',', 'though the truth may vary': '[', 'this ship will carry': ']',
  }, 'line'),

  // Omnis Clocha Clochabilis in Clocherio Clochando Clochans Clochativo Clochare facit Clochabiliter Clochantes
  'hello-omnis-clocha-clochabilis.oc9': dialect({
    Clochans: '>', Clochare: '<', Clochando: '+', Clocherio: '-', Clochantes: '.', Clochativo: ',',
    Clochabilis: '[', Clochabiliter: ']',
  }, 'word'),

  // ObfuscatedFuck
  'hello-obfuscatedfuck.obfuck': source => {
    const table = {
      o: '0', 0: '0', O: '0', 1: '1', I: '1', '\\': '1', '/': '1', '|': '1', 8: '00', d: '01', q: '01', b: '10', p: '10', P: '10',
      '%': '010',
    };
    return dialect(
      { '000': '+', '001': '-', '010': '<', '011': '>', 100: '.', 101: ',', 110: '[', 111: ']' }, 3,
    )(source.replace(/\S/g, token => table[token]));
  },

  // oOo CODE
  'hello-ooo-code.ooo': source => {
    const bits = source.replace(/[^a-z]/gi, '').replace(/[a-z]/g, '0').replace(/[A-Z]/g, '1');
    return dialect({ '000': '>', '001': '<', 101: '+', 100: '-', 110: '.', 111: ',', '010': '[', '011': ']' }, 3)(bits);
  },

  // Old GammaScript
  'hello-old-gammascript.oldgamma': captured(/^write (.*)\n$/),

  // O\I
  'hello-o-backslash-i.oi': captured(/^!(.*)\n$/),

  // ORS
  'hello-ors.ors': captured(/^p:\n  sc Writer;\n  Writer\.write\("(.*)"\);\n$/),

  // OneLine
  'hello-oneline.oneline': captured(/^\$(.*)\$\n$/),

  // OHE
  'hello-ohe.ohe': () => 'Hello, world!',

  // 1⅞ bytes :3
  'hello-one-seven-eighths-bytes.1bytes': source => [...source.replace(/\n$/, '')].map(x => String.fromCharCode(x.charCodeAt(0) + 3)).join(''),

  // Objects
  'hello-objects.objects': captured(/^print\("(.*)"\)\n$/),

  // Or+3
  'hello-or-plus-3.or3': source => {
    let bits = '';
    sequence(/([ft])o\n?/, ([, bit]) => { bits += bit === 't' ? 1 : 0; return ''; })(source);
    return fromBits(bits, 8, true);
  },

  // Один
  'hello-odin-esolang.odinbf': builtIn('H'),

  // OBLIVIA
  'hello-oblivia.oblivia': captured(/^foo: \{ \^\(\):print\("(.*)"\) \}\nfoo\(\)\n$/),

  // Outinp
  'hello-outinp.outinp': source => {
    let second = 0;
    return sequence(/2in(-\d{4}|\d{5})ouv\.{5}\n?/, m => String.fromCharCode(second += +m[1]))(source);
  },

  // Oceanfunge
  'hello-oceanfunge.oceanfunge': reversedString(/^"(.*)"ek\n$/),

  // ONE WAY
  'hello-one-way.oneway': captured(/^push "(.*)\nprint\n$/),

  // Ooga Booga
  'hello-ooga-booga.oogabooga': captured(/^SAY "(.*)"\n$/),

  // Overload
  'hello-overload.overload': literals(/'(.)!/),
};
