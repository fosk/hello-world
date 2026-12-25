'use strict';
// Interpreters for the programs in esolang/b. The README links the page with the rules of each language.
const { brotliDecompressSync } = require('node:zlib');
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, hexadecimals, binaries, fromBits, popFrom,
  builtIn, atomicNumber, matchBrackets, brainfuck, dialect, phrases, accumulator, befunge, walk, chicken,
} = require('../lib/helpers.js');
const readPng = require('../lib/png.js');

module.exports = {
  // B2C
  'hello-b2c.b2c': source => {
    const t = [0, 0];
    let p = 0, out = '', steps = 0;
    const st = [], m = {};
    [...source].forEach((c, i) => {
      if (c === '[') st.push(i);
      if (c === ']') {
        const a = st.pop();
        m[a] = i;
        m[i] = a;
      }
    });
    for (let i = 0; i < source.length && steps++ < 1e6; i++) {
      const c = source[i];
      if (c === '+') t[p] = (t[p] + 1) & 255;
      else if (c === '-') t[p] = (t[p] - 1) & 255;
      else if (c === '|') p ^= 1;
      else if (c === '.') out += String.fromCodePoint(t[p]);
      else if (c === '[') {
        if (!t[p]) i = m[i];
      } else if (c === ']') {
        if (t[p]) i = m[i];
      }
    }
    return out;
  },

  // Babalang
  'hello-babalang.baba': source => {
    // the names of the numbers, such as 1 and 64, are constants to define too, but here they have their own value
    const values = {}, text = source.replace(/\/\/.*$/gm, '').trim();
    const [, constants, characters, printed] = mustMatch(
      text,
      /^1 is you ([^]*?)\s+hello_world is group\s+([^]*)\s+hello_world has ([^]*?)\s+hello_world is text$/
    );
    for (const m of constants.matchAll(/(\d+) is (\d+) and (\d+)/g))
      if (+m[1] !== +m[2] + +m[3]) throw Error('unexpected value of ' + m[1]);
    for (const line of characters.split('\n').filter(Boolean)) {
      const [, name, sum] = mustMatch(line, /^(\w+) is (.*)$/);
      values[name] = sum.split(' and ').reduce((total, term) => total + +term.replace('not ', '-'), 0);
    }
    return printed.split(/\s+and\s+/).map(name => String.fromCharCode(values[name])).join('');
  },

  // Backhand
  'hello-backhand.backhand': source => {
    // the pointer moves by three characters at a time and bounces on the ends of the program
    const stack = [];
    let i = 0, step = 3, quoted = false;
    for (let steps = 0; steps < 1000; steps++) {
      if (source[i] === '"') quoted = !quoted;
      else if (quoted) stack.push(source[i]);
      else if (source[i] === 'H') return stack.reverse().join('');
      else throw Error('unknown command ' + source[i]);
      i += step;
      if (i >= 0 && i < source.length) continue;
      i = i < 0 ? -i : 2 * (source.length - 1) - i;
      step = -step;
    }
    throw Error('the program does not end');
  },

  // backpackr
  'hello-backpackr.backpackr': source =>
    [...source.matchAll(/p(\d+)/g)].map(m => String.fromCodePoint(+m[1])).reverse().join(''),

  // Backsharp
  'hello-backsharp.backsharp': source =>
    sequence(/(\^?)(.)\./, m => m[1] ? m[2].toUpperCase() : m[2] === '+' ? ' ' : m[2])(
      mustMatch(source, /^\[@\]=>\.(.*)$/)[1]
    ),

  // `
  'hello-backtick.backtick': decimals(/0`\+(\d+)\s*/),

  // Backwords
  'hello-backwords.backwords': source => literals(/'(.),/)(mustMatch(source, /^(.*)A,;$/)[1]),

  // BaguaFuck
  'hello-baguafuck.baguafuck': dialect({ 乾: '>', 兑: '<', 离: '+', 震: '-', 巽: '.', 艮: '[', 坤: ']' }),

  // BAM128
  'hello-bam128.bam128': source => {
    source = source.replace(/\.[^.]*\./g, '');
    const M = {}, P = [0, 0];
    let k = 0, out = '';
    const key = () => P[0] * 128 + P[1];
    const g = () => M[key()] || 0;
    const a = [...source.replace(/\s/g, '')], J = {}, S = [];
    a.forEach((x, i) => {
      if (x === '(') S.push(i);
      if (x === ')') {
        const j = S.pop();
        J[i] = j;
        J[j] = i;
      }
    });
    let steps = 0;
    for (let i = 0; i < a.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = a[i];
      if (x === '*') {
        M[key()] = (g() + 2 ** a[++i]) % 128;
      } else if (x === '+') {
        P[k] = (P[k] + 2 ** a[++i]) % 128;
      } else if (x === '>') {
        const t = (key() + 2 ** a[++i]) % 16384;
        M[t] = ((M[t] || 0) + g()) % 128;
      } else if (x === '/') k ^= 1;
      else if (x === '!') P.reverse();
      else if (x === 'p') out += String.fromCharCode(g());
      else if (x === 'n') out += g();
      else if (x === '(') {
        if (!g()) i = J[i];
      } else if (x === ')') {
        if (g()) i = J[i];
      } else throw Error('unknown command ' + x);
    }
    return out;
  },

  // !@#$%^&*()_+
  'hello-bang-at-sharp-dollar.basd': source =>
    [...source.match(/^ \^(.*)\(@\)$/)[1]].reverse().join('') + String.fromCharCode(33),

  // !/*
  'hello-bang-slash-star.islst': source => {
    const c = source.replace(/\s/g, '');
    let a = ({ '!': 1, '/': 2, '*': 3 })[c[0]], out = '';
    for (const x of c.slice(1)) {
      if (x === '!' || x === '+') a += 1;
      else if (x === '/') a /= 2;
      else if (x === '*') a *= 3;
      else if (x === '_') a = Math.trunc(a);
      else if (x === '$') out += String.fromCodePoint(a);
      else if (x === '&') out += a;
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Bawkbawk
  'hello-bawkbawk.bawkbawk': source => {
    const w = source.trim().split(/\s+/);
    let v = 0, out = '';
    for (let i = 0; i < w.length; i++) {
      if (w[i] === 'feed') v++;
      else if (w[i] === 'peck') v--;
      else if (w[i] === 'chirp') out += String.fromCharCode(v);
      else if (w[i] === 'forage') {
        let b = '';
        while (w[i + 1] === 'sad' || w[i + 1] === 'happy') b += w[++i] === 'sad' ? 0 : 1;
        if (w[++i] !== 'theeggcamefirst') throw Error('unknown suffix ' + w[i]);
        v *= parseInt(b, 2);
      } else throw Error('unexpected ' + w[i]);
    }
    return out;
  },

  // Beam
  'hello-beam.beam': source => {
    const g = source.split('\n'), M = {};
    let x = 0, y = 0, dx = 1, dy = 0, b = 0, s = 0, out = '', steps = 0;
    const at = (x, y) => g[y] !== undefined && x >= 0 && x < g[y].length ? g[y][x] : undefined;
    while (true) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const q = at(x, y);
      if (q === undefined) throw Error('out of the grid at ' + x + ',' + y + ' ' + out);
      if (q === '>') {
        dx = 1;
        dy = 0;
      } else if (q === '<') {
        dx = -1;
        dy = 0;
      } else if (q === '^') {
        dx = 0;
        dy = -1;
      } else if (q === 'v') {
        dx = 0;
        dy = 1;
      } else if (q === '+') b = (b + 1) & 255;
      else if (q === '-') b = (b + 255) & 255;
      else if (q === '@') out += String.fromCharCode(b);
      else if (q === '!') {
        if (b) {
          dx = -dx;
          dy = -dy;
        }
      } else if (q === '?') {
        if (!b) {
          dx = -dx;
          dy = -dy;
        }
      } else if (q === '|') {
        if (dx) dx = -dx;
      } else if (q === '_') {
        if (dy) dy = -dy;
      } else if (q === 'H') return out;
      else if (q === 'S') s = b;
      else if (q === 'L') b = s & 255;
      else if (q === 's') M[b] = s;
      else if (q === 'g') s = M[b] || 0;
      else if (q === 'P') M[s] = b;
      else if (q === 'p') b = M[s] || 0;
      else if (q === 'u') {
        if (b !== s) {
          dx = 0;
          dy = -1;
        }
      } else if (q === 'n') {
        if (b !== s) {
          dx = 0;
          dy = 1;
        }
      } else if (q === '`') {
        s--;
        if (s < 0) s = 255;
      } else if (q === "'") s++;
      else if (q === ')') {
        if (s) {
          dx = -1;
          dy = 0;
        }
      } else if (q === '(') {
        if (s) {
          dx = 1;
          dy = 0;
        }
      } else if ('/\\r:'.includes(q)) throw Error('unknown command ' + q);
      x += dx;
      y += dy;
    }
  },

  // Beditasm
  'hello-beditasm.beditasm': source =>
    source.split('\n').map(line => {
      const m = mustMatch(line, /^(?:INS (.)|ASC ([0-9A-F]{2})|REG|KEY Ctrl-P)$/);
      return m[1] || (m[2] ? String.fromCharCode(parseInt(m[2], 16)) : '');
    }).join(''),

  // BeeScript
  'hello-beescript.beescript': source => {
    const letters = { 389: 'H', 43: 'e', 14: 'l', 3: 'o', 39: ',', 9: ' ', 20: 'w', 4: 'r', 5: 'd', 324: '!', 85: '\n' };
    const stack = [];
    let out = '';
    for (const line of source.trim().split(/\s*\n\s*/)) {
      if (line === 'BLACK') out += stack.pop();
      else {
        const position = mustMatch(line, /^AVIATE (\d+)$/)[1];
        if (!(position in letters)) throw Error('unknown position ' + position);
        stack.push(letters[position]);
      }
    }
    return out;
  },

  // Beets
  'hello-beets.beets': source => {
    const body = mustMatch(source, /hello-world = ([oi\s]+) 1z,z\.$/)[1];
    return fromBits(body.trim().split(/\s+/).map(x => x === 'i' ? 1 : 0).join(''), 8, true);
  },

  // Befudge
  'hello-befudge.bfg': source => befunge(source),

  // BF-RLE
  'hello-bf-rle.bfrle': decimals(/\[-\](\d+)\+\./),

  // BFASM
  'hello-bfasm.bfasm': source => {
    let out = '', v = {};
    for (const l of source.split('\n')) {
      const a = l.trim().split(' ');
      if (a[0] === 'set' && a.length === 3) v[a[1]] = +a[2];
      else if (a[0] === 'out' && a.length === 2) out += String.fromCharCode(v[a[1]]);
      else throw Error('unexpected ' + l);
    }
    return out;
  },

  // BF++
  'hello-bfplusplus.bfpp': source => decimals(/(\d+) p ?/)(mustMatch(source, /^(.* p) ;$/)[1]),

  // 驫鶭
  'hello-biaofang.biaofang': dialect({ 右: '>', 左: '<', 增: '+', 缩: '-', 写: '.', 始: '[', 终: ']' }),

  // ʘ
  'hello-bilabial-click.bilabialclick': source => {
    const table = {
      ɑ: 'a', ɓ: 'b', ɔ: 'c', ɗ: 'd', ɚ: 'e', ƒ: 'f', ɢ: 'g', ɥ: 'h', ɨ: 'i', ɟ: 'j', ƙ: 'k', ɫ: 'l', ɯ: 'm',
      ɲ: 'n', ɸ: 'o', ƥ: 'p', ʠ: 'q', ɹ: 'r', ʂ: 's', ʇ: 't', ʊ: 'u', ʋ: 'v', ʍ: 'w', ꭗ: 'x', ʏ: 'y', ʒ: 'z'
    };
    const c = [...source].map(x => table[x] ?? x).join('');
    return mustMatch(
      c,
      /^#include <stdio\.h>\nint main\(\) \{\n {2}printf\("([^"\\]*)"\);\n {2}return 0;\n\}$/
    )[1];
  },

  // Bin-snake
  'hello-bin-snake.binsnake': source => {
    if (source.length % 8) throw Error('unexpected content at the end');
    const s = source.match(/[01]{8}/g).map(x => String.fromCharCode(parseInt(x, 2))).join('');
    return mustMatch(s, /^print\("([^"\\]*)"\)$/)[1];
  },

  // Binary Brainfuck
  'hello-binary-brainfuck.binarybrainfuck': dialect(
    { 100: '>', 101: '<', '010': '+', '011': '-', '000': '.', 110: '[', 111: ']' },
    'word'
  ),

  // BinaryLanguage
  'hello-binarylanguage.bl': source => {
    let n = 0, out = '';
    for (const x of source) {
      if (x === '+') n++;
      else if (x === '.') {
        out += String.fromCharCode(n);
      } else out += x;
    }
    return out;
  },

  // BinPython
  'hello-binpython.binpython': source => mustMatch(fromBits(source, 8), /^print\("([^"\\]*)"\)$/)[1],

  // BIO
  'hello-bio.bio': source => {
    let out = '', m = { x: 0, y: 0, z: 0 };
    const a = source.toLowerCase().replace(/\s/g, '').split(';').filter(x => x);
    for (const x of a) {
      const q = x.match(/^([01])([io])([xyz])$/);
      if (!q) throw Error('unexpected ' + x);
      if (q[2] === 'o') m[q[3]] += q[1] === '0' ? 1 : -1;
      else if (q[1] === '1') out += String.fromCharCode(m[q[3]]);
      else throw Error('unexpected loop');
    }
    return out;
  },

  // Bitbot
  'hello-bitbot.bitbot': sequence(/byte = ([01]{8}), ((?:print, ?)+)\s*/, m =>
    String.fromCharCode(parseInt(m[1], 2)).repeat(m[2].split(',').length - 1)),

  // bitch
  'hello-bitch.bitch': decimals(/#(\d+)\//),

  // Bitflipper
  'hello-bitflipper.bitflipper': source => {
    const b = Array(64).fill(0);
    let out = '';
    for (let l of source.split('\n')) {
      if (l[0] === '#') continue;
      const m = mustMatch(l, /^(FLIP|OTPT) (\d+)$/);
      if (m[1] === 'FLIP') b[m[2]] ^= 1;
      else out += String.fromCharCode(parseInt(b.slice(+m[2], +m[2] + 8).join(''), 2));
    }
    return out;
  },

  // Bitfuck
  'hello-bitfuck.bitfuck': source => {
    const t = {};
    let p = 0, b = '';
    for (let i = 0; i < source.length; i++) {
      const x = source[i];
      if (x === '*') t[p] = !t[p];
      else if (x === '>') p++;
      else if (x === '<') p--;
      else if (x === '!') {
        if (source[++i] !== '!') throw Error('unexpected program');
        b += t[p] ? 1 : 0;
      }
    }
    return fromBits(b, 8, true);
  },

  // BittyLang
  'hello-bittylang.bittylang': source => {
    if (/[^+\-.\s]/.test(source)) throw Error('unknown command');
    return brainfuck(source.replace(/\s/g, ''));
  },

  // Bitwise Trance
  'hello-bitwise-trance.txt': source => {
    const m = [...source.replace(/\s/g, '')].map(Number);
    const g = i => m[i] || 0;
    let ip = 0, steps = 0;
    const B = [];
    const ad = () => {
      let d = '';
      for (let i = 0;; i++) {
        const b = g(ip++);
        if (i % 2) d += b;
        else if (!b) break;
      }
      return parseInt([...d + '1'].reverse().join(''), 2) - 1;
    };
    for (;;) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const a0 = ad(), o1 = g(ip++) * 2 + g(ip++), a1 = ad(), o2 = g(ip++) * 2 + g(ip++), a2 = ad();
      const [op, a] = g(a0) ? [o2, a2] : [o1, a1];
      if (op === 0) ip = a;
      else if (op === 1) m[a] = g(a) ^ 1;
      else if (op === 2) throw Error('unexpected input');
      else {
        B.push(g(a));
        if (B.length % 2 === 1 && !B[B.length - 1]) break;
      }
    }
    const d = [];
    for (let i = 0; i + 1 < B.length; i += 2) d.push(B[i + 1]);
    return fromBits(d.join(''), 8, 1);
  },

  // Blablafuck
  'hello-blablafuck.blablafuck': source => {
    const words = ('the > of < and + to - a . in , for [ is ] on @ that $ by ! this } with { i ~ you ^ it & not | or ? ' +
      'be ) are ( from * at / as = your _ all % have X new x more M an m was L we l will : home 0 can 1 us 2 about 3 if 4 ' +
      'page 5 my 6 has 7 search 8 free 9 but A our B one C other D do E no F information # info #').split(' ');
    const cells = {};
    let pointer = 0, out = '';
    for (const word of mustMatch(source.trim(), /^([A-Z][a-z\s]*)\.$/)[1].toLowerCase().split(/\s+/)) {
      const x = words[words.indexOf(word) + 1], cell = cells[pointer] || 0;
      if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '+') cells[pointer] = (cell + 1) & 255;
      else if (x === '-') cells[pointer] = (cell - 1) & 255;
      else if (x === '.') out += String.fromCharCode(cell);
      else if (/^[0-9A-F]$/.test(x)) cells[pointer] = parseInt(x, 16) * 16;
      else throw Error('unknown word ' + word);
    }
    return out;
  },

  // blo
  'hello-blo.blo': source => {
    const M = {};
    let out = '';
    const b = source.slice(source.indexOf('func main() {') + 13);
    for (let l of b.split('\n')) {
      l = l.replace(/\/\/.*$/, '').trim();
      let m;
      if (!l || l === '}') continue;
      if (m = l.match(/^var (\w) byte$/)) M[m[1]] = 0;
      else if (m = l.match(/^set (\w)\.(\d+)$/)) M[m[1]] |= parseInt(m[2], 16);
      else if (m = l.match(/^clear (\w)\.(\d+)$/)) M[m[1]] &= ~parseInt(m[2], 16);
      else if (m = l.match(/^putByte\((\w)\)$/)) out += String.fromCharCode(M[m[1]]);
      else throw Error('unexpected ' + l);
    }
    return out;
  },

  // Blue Hens
  'hello-blue-hens.bluehens': source => {
    const L = source.replace(/^\n+|\s+$/g, '').split('\n').map(l => {
      const w = l.trim().split(/\s+/).filter(x => x);
      const b = w.filter(x => x === 'blue').length, h = w.filter(x => x === 'hens').length;
      if (b + h !== w.length || w.slice(0, b).some(x => x !== 'blue')) throw Error('unexpected line ' + l);
      return [b, h];
    });
    let R = 0, C = 0, out = '', steps = 0;
    for (let i = 1; i <= L.length;) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const [b, h] = L[i - 1];
      if (b === 1) R = h;
      else if (b === 2) R += h;
      else if (b === 3) R -= h;
      else if (b === 4) R *= h;
      else if (b === 5) {
        i = h;
        continue;
      } else if (b === 6) {
        i -= h;
        continue;
      } else if (b === 7) {
        i += h;
        continue;
      } else if (b === 8) C += h;
      else if (b === 9) C -= h;
      else if (b === 10) {
        if (C === 0) i++;
      } else if (b === 11) out += String.fromCharCode(R);
      else throw Error('unknown instruction ' + b);
      i++;
    }
    return out;
  },

  // BoolX
  'hello-boolx.bx': source => {
    source = source.replace(/\{[^{}]*\}/g, '').replace(/\s/g, '');
    let out = '', b = [], p = 0;
    const n0 = () => {
      const r = [];
      for (const x of b) {
        if (x === null || x === undefined) break;
        r.push(x);
      }
      return r;
    };
    for (const x of source) {
      if (x === '_') b[p] = 0;
      else if (x === '^') b[p] = 1;
      else if (x === '+') p++;
      else if (x === '-') p--;
      else if (x === '=') p = 0;
      else if (x === '*') b.length = p;
      else if (x === ']') out += String.fromCharCode(n0().reduce((a, v, i) => a + v * 2 ** i, 0));
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // ㄅㄆㄇㄈㄉㄊㄋㄌ
  'hello-bopomofodetelene.bopomofodetelene': dialect({ ㄅ: '>', ㄆ: '<', ㄇ: '+', ㄈ: '-', ㄉ: '.', ㄋ: '[', ㄌ: ']' }),

  // boxedLANG
  'hello-boxedlang.bx': source => mustMatch(source, /^say ([^|\s]*)$/)[1].replace(/~/g, ' '),

  // {}[]()1,0
  'hello-brackets-1-0.brackets10': binaries(/\{0,\{([01]+),0\}\}\s*/),

  // Brafunge
  'hello-brafunge.brafunge': source => decimals(/(\d+)\./)(mustMatch(source, /^(.*)\*$/)[1]),

  // Braimmental
  'hello-braimmental.braimmental': source => {
    const m = source.trim().match(/^\+\[([#0-9.]*)\]$/);
    if (!m) throw Error('unexpected program');
    const s = [1];
    let out = '';
    for (const x of m[1]) {
      if (x === '#') s.push(0);
      else if (x === '.') out += String.fromCharCode(s.length ? s.pop() : 0);
      else s.push(((s.pop() || 0) * 10 + +x) % 256);
    }
    if (s.length && s[s.length - 1]) throw Error('the loop starts again');
    return out;
  },

  // Brainchicken
  'hello-brainchicken.brainchicken': dialect(
    {
      chicken: '>', 'chicken chicken': '<', 'chicken chicken chicken': '+',
      'chicken chicken chicken chicken': '-', 'chicken chicken chicken chicken chicken': '.',
      'chicken chicken chicken chicken chicken chicken chicken': '[',
      'chicken chicken chicken chicken chicken chicken chicken chicken': ']'
    },
    'line'
  ),

  // BrainCurses
  'hello-braincurses.braincurses': source => {
    const a = [...source];
    let A = 0, out = '', d = [], steps = 0;
    const J = {}, S = [];
    for (let i = 0; i < a.length; i++) {
      if (a[i] === "'") {
        i++;
        continue;
      }
      if (a[i] === '[') S.push(i);
      if (a[i] === ']') {
        const j = S.pop();
        J[i] = j;
        J[j] = i;
      }
    }
    for (let i = 0; i < a.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = a[i];
      if (x === '!') d.push(A);
      else if (x === '@') {
        if (!d.length) throw Error('empty stack');
        A = d.pop();
      } else if (x === '^') d.unshift(d.pop());
      else if (x === '#') d.push(d.shift());
      else if (x === '+') A++;
      else if (x === '-') A--;
      else if (x === '_') out += String.fromCharCode(A);
      else if (x === "'") A = a[++i].charCodeAt(0);
      else if (x === '[') {
        const dt = a[i + 1] === '$';
        if (dt && !d.length) throw Error('empty stack at [$');
        if ((dt ? d[d.length - 1] : A) === 0) i = J[i];
      } else if (x === '$') {
        if (a[i - 1] !== '[') throw Error('unexpected $');
      } else if (x === ']') i = J[i] - 1;
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // braindamage
  'hello-braindamage.braindamage': source => {
    const t = {};
    let p = 0, a = 0, out = '';
    const ex = q => {
      for (let i = 0; i < q.length; i++) {
        const x = q[i];
        if (x === '+') t[p] = (t[p] || 0) + 1;
        else if (x === '-') t[p] = (t[p] || 0) - 1;
        else if (x === '>') p++;
        else if (x === '<') p--;
        else if (x === '.') out += String.fromCodePoint(t[p]);
        else if (x === '*') t[p] = t[p] * t[p];
        else if (x === '(') {
          let d = 1, j = i;
          while (d) {
            j++;
            if (q[j] === '(') d++;
            if (q[j] === ')') d--;
          }
          const n = t[p];
          for (let k = 0; k < n; k++) ex(q.slice(i + 1, j));
          i = j;
        } else if (x === '{') {
          if (q[++i] !== '=') throw Error('unexpected program');
          a = t[p];
        } else if (x === '}') {
          if (q[++i] !== '=') throw Error('unexpected program');
          t[p] = a;
        } else if (!/\s/.test(x)) throw Error('unknown command ' + x);
      }
    };
    ex(source);
    return out;
  },

  // BrainDeque
  'hello-braindeque.braindeque': source => {
    let d = [0], out = '', steps = 0;
    const a = [...source], J = {}, S = [];
    a.forEach((x, i) => {
      if (x === '[') S.push(i);
      if (x === ']') {
        const j = S.pop();
        J[i] = j;
        J[j] = i;
      }
    });
    for (let i = 0; i < a.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = a[i];
      if (x === '>') {
        d.push(0);
        d.unshift(d.pop());
      } else if (x === '<') d.unshift(0);
      else if (x === '+') d[0] = (d[0] + 1) % 256;
      else if (x === '-') d[0] = (d[0] + 255) % 256;
      else if (x === '.') out += String.fromCharCode(d[0]);
      else if (x === '{') d.push(d.shift());
      else if (x === '}') d.unshift(d.pop());
      else if (x === '[') {
        if (!d[0]) i = J[i];
      } else if (x === ']') {
        if (d[0]) i = J[i];
      } else if (/\S/.test(x)) throw Error('unexpected ' + x);
    }
    return out;
  },

  // Brainf*ck
  'hello-brainf-ck.brainfck': sequence(/>\[(\++)\]<\./, m => String.fromCharCode(m[1].length)),

  // brainflop
  'hello-brainflop.brainflop': dialect({ '+': '+', '-': '-', '*': '.' }),

  // Brainfoctal
  'hello-brainfoctal.brainfoctal': source =>
    dialect({ 1: '>', 2: '<', 3: '+', 4: '-', 5: '.', 6: ',', 7: '[', 0: ']' })(
      mustMatch(source, /^0o([0-7]+)$/)[1]
    ),

  // brainfuck 4 humans
  'hello-brainfuck-4-humans.brainfuck4humans': source => {
    const t = source.replace(/\/\*[^]*?\*\//g, ' ');
    const M = [];
    let p = 0, out = '';
    const re = /\s*(?:setn (\d+)|set[:; ](\S)|(right|left|out));?/y;
    let i = 0;
    const s = t.trim();
    while (i < s.length) {
      re.lastIndex = i;
      const m = re.exec(s);
      if (!m) throw Error('unexpected syntax at ' + i + ' ' + s.slice(i, i + 10));
      if (m[1]) M[p] = +m[1];
      else if (m[2]) M[p] = m[2].charCodeAt(0);
      else if (m[3] === 'right') p++;
      else if (m[3] === 'left') {
        if (--p < 0) throw Error('left end of the tape');
      } else out += String.fromCharCode(M[p]);
      i = re.lastIndex;
    }
    return out;
  },

  // Brainfuck But With Buffer
  'hello-brainfuck-but-with-buffer.bbwb': source => {
    const a = [...source];
    const N = 256, t = Array(N).fill(0);
    let b = 0, p = 0, out = '', steps = 0;
    const J = {}, S = [];
    a.forEach((x, i) => {
      if (x === '[') S.push(i);
      if (x === ']') {
        const j = S.pop();
        J[i] = j;
        J[j] = i;
      }
    });
    for (let i = 0; i < a.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = a[i];
      if (x === '+') b = (b + 1) % 256;
      else if (x === '-') b = (b + 255) % 256;
      else if (x === '#') b = 0;
      else if (x === '^') t[p] = b;
      else if (x === 'v') b = t[p];
      else if (x === '>') p = (p + 1) % N;
      else if (x === '<') p = (p + N - 1) % N;
      else if (x === '.') out += b;
      else if (x === ':') out += String.fromCharCode(b);
      else if (x === ',' || x === ';') throw Error('unexpected input');
      else if (x === '[') {
        if (!t[p]) i = J[i];
      } else if (x === ']') {
        if (t[p]) i = J[i];
      }
    }
    return out;
  },

  // Brainfuck+10
  'hello-brainfuck-plus-10.bfp10': source => {
    const t = {};
    let p = 0, out = '';
    const K = { A: 65, a: 97, Z: 90, z: 122, 5: 53, r: 0 };
    for (const x of source.trim()) {
      if (x in K) t[p] = K[x];
      else if (x === '+') t[p] = (t[p] || 0) + 1;
      else if (x === '-') t[p] = (t[p] || 0) - 1;
      else if (x === '>') p++;
      else if (x === '<') p--;
      else if (x === '.') out += String.fromCharCode(t[p]);
      else throw Error('unexpected ' + x);
      if (t[p] < 0 || t[p] >= 255) throw Error('out of range');
    }
    return out;
  },

  // Brainfuck+3
  'hello-brainfuck-plus-3.bfp3': dialect({ '^': '>', v: '<', '+': '+', '-': '-', '.': '.', '[': '[', ']': ']' }),

  // Brainfuck--
  'hello-brainfuckminusminus.bfmm': source => {
    const t = Array(32).fill(0);
    let p = 0, out = '';
    for (const x of source) {
      if (x === '+') t[p] ^= 1;
      else if (x === '>') p = (p + 1) % 32;
      else if (x === '.') {
        const n = t.slice(0, 8).reduce((s, b, i) => s + b * 2 ** i, 0);
        if (!n) throw Error('unexpected input');
        out += String.fromCharCode(n);
      } else if (/\S/.test(x) && !/[a-z,!]/i.test(x)) throw Error('unexpected ' + x);
    }
    return out;
  },

  // Brainfuck+
  'hello-brainfuckplus.bfp': source => {
    const t = {};
    let p = 0, out = '', steps = 0;
    const a = [...source.trim()];
    const g = i => t[i] || 0;
    for (let i = 0; i < a.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = a[i];
      if (x === '+') t[p] = g(p) + 1;
      else if (x === '-') t[p] = g(p) - 1;
      else if (x === '>') p++;
      else if (x === '<') p--;
      else if (x === '.') out += String.fromCharCode(g(p));
      else if (x === 'm') t[p] = g(p) * g(p + 1);
      else if (x === 'a') t[p] = g(p) + g(p + 1);
      else if (x === 's') t[p] = g(p) - g(p + 1);
      else if (x === '[') {
        if (a.slice(i, i + 3).join('') !== '[-]') throw Error('unexpected loop');
        t[p] = 0;
        i += 2;
      } else throw Error('unexpected ' + x);
    }
    return out;
  },

  // Brainfunc
  'hello-brainfunc.brainfunc': source => {
    const p = source.split(')');
    const main = p.pop();
    const t = {};
    let q = 0, out = '', steps = 0;
    const run = (s, d) => {
      if (d > 1e4) throw Error('nesting too deep');
      for (let i = 0; i < s.length; i++) {
        if (++steps > STEP_LIMIT) throw Error('step limit');
        const x = s[i];
        const v = t[q] || 0;
        if (x === '+') t[q] = (v + 1) % 256;
        else if (x === '>') q++;
        else if (x === '<') q--;
        else if (x === '%') {
          if (v < 32 && v !== 10) throw Error('unexpected input');
          out += String.fromCharCode(v);
        } else if (x === '^') {
          const m = /^[0-6]+/.exec(s.slice(i + 1));
          if (!m) throw Error('unexpected ^');
          i += m[0].length;
          const f = p[parseInt(m[0], 7)];
          if (v) {
            if (f === undefined) throw Error('unexpected function');
            run(f, d + 1);
          }
        }
      }
    };
    run(main, 0);
    return out;
  },

  // BrainFunge2
  'hello-brainfunge2.brainfunge2': source => {
    let v = 0, out = '';
    const t = source.replace(/\s/g, '').match(/../g);
    for (const x of t) {
      if (x === 'X+') v++;
      else if (x === 'X-') v--;
      else if (x === "'>") out += String.fromCharCode(v);
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // BrainIf
  'hello-brainif.brainif': source => {
    const lines = source.split('\n').map(line =>
      mustMatch(line, /^(?:if (\d+) (?:(increment|move right|move left|output)|goto (\d+)))?$/));
    const cells = {};
    let pointer = 0, out = '';
    for (let i = 0, steps = 0; i < lines.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const [, value, action, target] = lines[i], cell = cells[pointer] || 0;
      if (cell !== +value) continue;
      if (action === 'increment') cells[pointer] = (cell + 1) % 256;
      else if (action === 'move right') pointer++;
      else if (action === 'move left') pointer--;
      else if (action === 'output') out += String.fromCharCode(cell);
      else i = target - 2;
    }
    return out;
  },

  // Brainlessfuck
  'hello-brainlessfuck.brainlessfuck': source => {
    let out = '', t = {}, p = 0;
    for (const x of source.replace(/\s/g, '')) {
      if (x === '^') t[p] = ((t[p] || 0) + 1) & 255;
      else if (x === 'v') t[p] = ((t[p] || 0) + 255) & 255;
      else if (x === '*') t[p] = ((t[p] || 0) << 1) & 255;
      else if (x === '/') t[p] = (t[p] || 0) >> 1;
      else if (x === '>') p++;
      else if (x === '<') p--;
      else if (x === 'O') out += String.fromCharCode(t[p] || 0);
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // Brainlisp
  'hello-brainlisp.txt': source => {
    const table = {
      '(right)': '>', '(left)': '<', '(inc)': '+', '(dec)': '-', '(out)': '.', '(in)': ',', '(loop': '[',
      ')': ']'
    };
    return brainfuck(sequence(/(\((?:right|left|inc|dec|out|in)\)|\(loop|\))\s*/, m => table[m[1]])(source));
  },

  // BrainSoup
  'hello-brainsoup.bsou': dialect({ a: '>', c: '<', e: '+', i: '-', j: '.', p: '[', s: ']' }),

  // BrainSplited
  'hello-brainsplited.brainsplited': source => {
    const a = [...source.replace(/\s/g, '')], t = {};
    let p = 0, out = '', steps = 0;
    const g = i => t[i] || 0;
    const J = {}, S = [];
    a.forEach((x, i) => {
      if (x === '[') S.push(i);
      if (x === ']') {
        const j = S.pop();
        J[i] = j;
        J[j] = i;
      }
    });
    for (let i = 0; i < a.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = a[i];
      if (x === '+') t[p] = (g(p) + 1) & 255;
      else if (x === '-') t[p] = (g(p) - 1) & 255;
      else if (x === '>') p++;
      else if (x === '<') p--;
      else if (x === '.') out += String.fromCharCode(g(p));
      else if (x === '*') {
        t[p] = g(p) * g(p + 1);
        if (t[p] > 255) throw Error('out of range');
      } else if (x === '/') t[p] = Math.floor(g(p) / g(p + 1));
      else if (x === '[') {
        if (!g(p)) i = J[i];
      } else if (x === ']') {
        if (g(p)) i = J[i];
      } else throw Error('unexpected ' + x);
    }
    return out;
  },

  // brainsymbol
  'hello-brainsymbol.brainsymbol': dialect({ '!': '>', '@': '<', '#': '+', $: '-', '%': '.', '&': '[', '*': ']' }),

  // Brainterpart
  'hello-brainterpart.brainterpart': source => {
    // a Brainfuck program read as a number, whose eight digits are the commands and start from 1, and written
    // again with as many digits as the other characters
    const digits = '!"#$%&\'()*/0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ\\^_`abcdefghijklmnopqrstuvwxyz{|}~';
    let number = 0n, program = '';
    for (const x of source) {
      if (!digits.includes(x)) throw Error('unexpected character ' + x);
      number = number * BigInt(digits.length) + BigInt(digits.indexOf(x) + 1);
    }
    for (; number; number = (number - 1n) / 8n) program = '+,-.<>[]'[(number - 1n) % 8n] + program;
    return brainfuck(program);
  },

  // Braintwo
  'hello-braintwo.braintwo': source => {
    const a = [...source.replace(/\s/g, '')], t = {};
    let x = 0, y = 0, out = '', steps = 0, last = '';
    const J = {}, S = [];
    a.forEach((q, i) => {
      if (q === '[') S.push(i);
      if (q === ']') {
        const j = S.pop();
        J[i] = j;
        J[j] = i;
      }
    });
    const K = () => x + ',' + y;
    for (let i = 0; i < a.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const q = a[i];
      if ('<>^v'.includes(q)) {
        if (q === last) throw Error('repeated move at ' + i);
        last = q;
        if (q === '>') x++;
        if (q === '<') x--;
        if (q === '^') y--;
        if (q === 'v') y++;
      } else if (q === '+') t[K()] = ((t[K()] || 0) + 1) & 255;
      else if (q === '-') t[K()] = ((t[K()] || 0) - 1) & 255;
      else if (q === '.') out += String.fromCharCode(t[K()] || 0);
      else if (q === '[') {
        if (!t[K()]) i = J[i];
      } else if (q === ']') {
        if (t[K()]) i = J[i];
      } else throw Error('unexpected ' + q);
    }
    return out;
  },

  // Branch
  'hello-branch.branch': source => {
    const variables = {};
    return sequence(/(\d+|[a-z])([A-Z]?)(\.+)/, m => {
      const value = /\d/.test(m[1]) ? +m[1] : variables[m[1]];
      if (value === undefined) throw Error('undefined ' + m[1]);
      if (m[2]) variables[m[2].toLowerCase()] = value;
      return String.fromCharCode(value).repeat(m[3].length);
    })(source);
  },

  // BRASCA
  'hello-brasca.brasca': source => {
    const K = { l: 10, L: 13, e: 26, E: 32, d: 48, D: 65, h: 97, H: 100, K: 1000 };
    const st = [];
    for (const x of source) {
      if (/\d/.test(x)) st.push(+x);
      else if (x in K) st.push(K[x]);
      else if (x === '+') {
        const a = st.pop(), b = st.pop();
        st.push(b + a);
      } else if (x === '-') {
        const a = st.pop(), b = st.pop();
        st.push(b - a);
      } else if (x === ':') st.push(st.at(-1));
      else throw Error('unknown command ' + x);
    }
    return st.map(x => String.fromCodePoint(x)).join('');
  },

  // Broccosprout
  'hello-broccosprout.broccosprout': source => {
    const table = {
      'Plant some broccoli seeds.': '>', 'Plant some brussels sprouts seeds.': '<',
      'Water the broccoli and brussels sprouts.': '+', 'Vernalize the broccoli and brussels sprouts.': '-',
      'Pollinate the broccoli and brussels sprouts. Take the male flower, rub it lightly with a paintbrush, and move the pollen to the female flower.': '.',
      'Wait for the broccoli and brussels sprouts to form the seed pods': ',',
      'Separate the seed from the chaff.': '[', 'Plant the broccosprout seeds and jump with excitement!': ']'
    };
    return brainfuck(
      source.split('$')
        .map(x => x.trim())
        .filter(Boolean)
        .map(sentence => {
          if (!(sentence in table)) throw Error('unknown sentence ' + sentence);
          return table[sentence];
        })
        .join('')
    );
  },

  // Broken Gdy Brainfuck
  'hello-broken-gdy-brainfuck.bgb': source => {
    const m = source.match(/^gbf\d\n(.*c\n)dC\s*$/);
    if (!m) throw Error('unexpected program');
    let out = '';
    for (let i = 0; i < m[1].length; i += 2) {
      if (m[1][i] !== 'c') throw Error('unexpected syntax at ' + i);
      out += m[1][i + 1];
    }
    return out;
  },

  // bruh():bruh()
  'hello-bruh-bruh.bruhbruh': source => {
    const functions = {};
    let out = '';
    for (const line of source.split('\n')) {
      const [, name, parameters, text] = mustMatch(line, /^(\w+)\(([\w,]*)\):(.+)$/);
      let i = 0;
      // an expression is the name of a variable or a call: { name, values }
      const parse = () => {
        const [name] = mustMatch(text.slice(i, i + 9), /^\w+/);
        i += name.length;
        if (text[i] !== '(') return { name };
        const values = [];
        while (text[i] !== ')') {
          if (text[i] !== (values.length ? ',' : '(')) throw Error('unexpected syntax at ' + i);
          if (text[++i] !== ')') values.push(parse());
        }
        i++;
        return { name, values };
      };
      functions[name] = { parameters: parameters.split(','), body: parse() };
      if (i !== text.length) throw Error('unexpected content at the end');
    }
    const evaluate = ({ name, values }, variables) => {
      if (!values && !(name in variables)) throw Error('undefined ' + name);
      if (!values) return variables[name];
      const results = values.map(value => evaluate(value, variables));
      if (/^\d$/.test(name)) return +name;
      if (name === 'add') return results[0] + results[1];
      if (name === 'outc') {
        out += String.fromCharCode(results[0]);
        return results[0];
      }
      if (!(name in functions)) throw Error('undefined ' + name);
      const { parameters, body } = functions[name];
      return evaluate(body, Object.fromEntries(parameters.map((parameter, i) => [parameter, results[i]])));
    };
    evaluate({ name: 'bruh', values: [] }, {});
    return out;
  },

  // Bur
  'hello-bur.bur': source => {
    const [, codes, prints] = mustMatch(source, /^~@,((?:#\d+!)+)((?:!\.)+!v\.);$/);
    const stack = [...decimals(/#(\d+)!/)(codes)];
    if (prints.split('!').length - 1 !== stack.length) throw Error('unexpected number of prints');
    return stack.reverse().join('') + '\n';
  },

  // Butterbrain
  'hello-butterbrain.butterbrain': source => {
    let out = '', v = 0, m;
    const re = /\s*(?:s(\d+)|(a)|(n))/y;
    let i = 0;
    source = source.trimEnd();
    while (i < source.length) {
      re.lastIndex = i;
      m = re.exec(source);
      if (!m) throw Error('unexpected ' + source.slice(i, i + 5));
      i = re.lastIndex;
      if (m[1]) v = +m[1];
      else if (m[2]) out += String.fromCharCode(v);
      else out += '\n';
    }
    return out;
  },

  // ByT
  'hello-byt.byt': source => {
    const [main, print, ...definitions] = source.split('\n'), bits = {};
    if (print !== 'print = print 0') throw Error('unexpected line ' + print);
    for (const line of definitions) {
      const m = mustMatch(line, /^(\S) = ([01](?: [01]){7})$/);
      bits[m[1]] = m[2].replace(/ /g, '');
    }
    const names = mustMatch(main, /^main = (.*) print$/)[1].split(' ').reverse();
    return fromBits(names.map(name => bits[name]).join(''), 8, true);
  },

  // Byte-based Instruction Jumping
  'hello-byte-based-instruction-jumping.bbij': sequence(/↑(.)/, m => m[1]),

  // Bytemap
  'hello-bytemap.bytemap': source => {
    const b = source.match(/../g).map(x => parseInt(x, 16));
    let i = 0, out = '', steps = 0;
    while (b[i] !== 0xFF) {
      if (++steps > 99) throw Error('unexpected loop');
      if (b[i] !== 0x0A || b[i + 1] !== 0x56) throw Error('unknown command');
      const s = i + b[i + 2];
      for (let j = 0; j < b[i + 3]; j++) out += String.fromCharCode(b[s + j]);
      i += 4;
    }
    return out;
  },

  // beeswax
  'hello-beeswax.beeswax': source => {
    // the underscore starts a bee to the left, that leaves at once, and one to the right: here the program is on one line
    const line = mustMatch(source, /^_(.*)\n?$/)[1];
    let printing = false, out = '';
    for (const x of line) {
      if (x === '`') printing = !printing;
      else if (printing) out += x;
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Befreege
  'hello-befreege.befreege': befunge,

  // Brainfuck extended
  'hello-brainfuck-extended.bx': source => {
    const [, text, code] = mustMatch(source, /^\$([^$]*)\$(.*)\n?$/s);
    // the text goes in the cells from the pointer, that doesn't move
    const cells = [...text].map(x => x.charCodeAt(0)), jumps = matchBrackets([...code]);
    let pointer = 0, out = '';
    for (let i = 0; i < code.length; i++) {
      const x = code[i];
      if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '.') out += String.fromCharCode(cells[pointer]);
      else if (x === '[' && !cells[pointer] || x === ']' && cells[pointer]) i = jumps[i];
      else if (!'[]'.includes(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // Braingolf
  'hello-braingolf.braingolf': source => {
    let greedy = false;
    const stack = [];
    const out = walk(source, {
      '&': () => { greedy = true; },
      '@': s => {
        // the modifier makes the command use the whole stack, from its start
        s.out += String.fromCodePoint(...greedy ? s.stack.splice(0) : [s.pop()]);
        greedy = false;
        stack.splice(0, Infinity, ...s.stack);
      },
    }, { wrap: false });
    // the last item left is printed at the end
    return out + (stack.at(-1) ?? '');
  },

  // BRB
  'hello-brb.brb': source => {
    const tape = source.trimEnd();
    let pointer = 0, out = '';
    for (let i = 0; i < tape.length; i++) {
      if (tape[i] === ';') i = tape.indexOf(';', i + 1);
      else if (tape[i] === '{') pointer++;
      else if (tape[i] === '}') pointer--;
      else if (tape[i] === "'") out += tape[pointer]; // the tape is the program itself
      else throw Error('unknown command ' + tape[i]);
    }
    return out;
  },

  // Brian & Chuck
  'hello-brian-and-chuck.brianandchuck': source => {
    // the code of each of the two programs is the tape of the other, and the pointer of one is the head of the other
    const tapes = source.trimEnd().split('\n').map(line => [...line].map(x => x === '_' ? 0 : x.charCodeAt(0)));
    const heads = [0, 0];
    let active = 0, out = '';
    for (let steps = 0; heads[active] < tapes[active].length; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      const other = 1 - active, cell = tapes[other][heads[other]] ?? 0, x = String.fromCharCode(tapes[active][heads[active]]);
      if (x === '?') {
        if (cell) {
          active = other;
          heads[active]++;
          continue;
        }
      } else if (x === '.') out += active ? String.fromCharCode(cell % 256) : '';
      else if (x === '>') heads[other]++;
      else if (x === '<') heads[other] = Math.max(0, heads[other] - 1);
      else throw Error('unknown command ' + x);
      heads[active]++;
    }
    return out;
  },

  // BrainEmoji
  'hello-brainemoji.brainemoji': dialect({ '👉': '>', '👈': '<', '👍': '+', '👎': '-', '🫵': '.', '🫱': '[', '🫲': ']' }),

  // Brainfuck(B,R,A,I,N,F,U,C,K)
  'hello-brainfuck-of-brainfuck.bfbrainfuck': source => dialect(
    { b: '+', r: '-', a: ',', i: '.', n: '<', f: '>', u: '[', c: ']', k: '' },
  )(source.toLowerCase()),

  // Brainbits
  'hello-brainbits.brainbits': source => {
    const cells = Array(8 * source.length).fill('0');
    let pointer = 0, out = '';
    for (const x of source) {
      if (x === '\\') cells[pointer] = cells[pointer] === '1' ? '0' : '1';
      else if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '.') out += fromBits(cells.slice(pointer, pointer + 8).join(''), 8);
    }
    return out;
  },

  // Brainstuck
  'hello-brainstuck.brainstuck': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of source) {
      if (x === '0') stack.push(0);
      else if (x === '+') stack.push(pop() + 1);
      else if (x === '-') stack.push(pop() - 1);
      else if (x === ':') stack.push(stack[stack.length - 1 - pop()]);
      else if (x === '.') out += String.fromCharCode(pop());
    }
    return out;
  },

  // Bra㏌fuck
  'hello-brainfuck-ligatures.brainfuck': source => {
    const ligatures = {
      '⩩': '+++++++++', '⌗': '++++', '卅': '+++', '艹': '++', '⩶': '------', '≡': '---', '=': '--', ':': '..', '≪': '<<', '≫': '>>',
      '⋘': '<<<', '⋙': '>>>',
    };
    return brainfuck([...source].map(x => ligatures[x] || x).join(''));
  },

  // Boo!
  'hello-boo-esolang.booesolang': source => {
    mustMatch(source, /^H\[1\]\s*$/);
    return builtIn('H')('H');
  },

  // Bifuck
  'hello-bifuck.bifuck': source => brainfuck(source.replace(/\s/g, '').split('.').filter(Boolean).map(x => '><+-.,[]'[x.length - 1]).join('')),

  // BracketsLang
  'hello-bracketslang.bracketslang': source => {
    let value = 0, out = '';
    for (const pair of source.replace(/\s/g, '').match(/../g)) {
      if (pair === '{}') value++;
      else if (pair === '<>') value = 0;
      else if (pair === '()') out += String.fromCharCode(value);
      else throw Error('unsupported command ' + pair);
    }
    return out;
  },

  // BrainJuice
  'hello-brainjuice.brainjuice': source => mustMatch(source, /^"([^"]*)"\s*$/)[1],

  // Brainfun
  'hello-brainfun.brainfun': source => mustMatch(source, /^=(.*)\n\.\s*$/)[1],

  // Broken Calculator
  'hello-broken-calculator.brokencalculator': decimals(/PCR (\d+)\n?/),

  // Binary-encoded Minsky machine
  'hello-binary-encoded-minsky-machine.bmm': source => {
    const registers = {};
    return sequence(/110(1+)0|0(1+)0/, ([, increment, output]) => {
      if (output) return String.fromCharCode(registers[output]);
      registers[increment] = (registers[increment] || 0) + 1;
      return '';
    })(source.replace(/\s/g, ''));
  },

  // Brainlove
  'hello-brainlove.brainlove': source => {
    const cells = {};
    let storage = 0, pointer = 0, out = '';
    for (const x of source.trim()) {
      if (x === '+') cells[pointer] = (cells[pointer] || 0) + 1;
      else if (x === '-') cells[pointer] = (cells[pointer] || 0) - 1;
      else if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '$') storage = cells[pointer] || 0;
      else if (x === '!') cells[pointer] = storage;
      else if (x === '.') out += String.fromCharCode(cells[pointer]);
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // BrainInt
  'hello-brainint.brainint': source => {
    const cells = {};
    let pointer = 0, out = '';
    for (const x of source) {
      const value = cells[pointer] || 0, next = cells[pointer + 1] || 0;
      if (x === '+') cells[pointer] = value + 1;
      else if (x === '-') cells[pointer] = value - 1;
      else if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '*') cells[pointer] = value * next;
      else if (x === '.') out += String.fromCharCode(value);
      else if (x === '@') return out;
      else if (/\S/.test(x)) throw Error('unsupported command ' + x);
    }
    return out;
  },

  // BestFriends.js
  'hello-bestfriends.js.bestfriends': source => {
    // A program with a single row, where the pointer never turns.
    const [, row] = mustMatch(source, /^([-+<>.[\]]*)@\s*$/);
    if (/\[[^\]]*\[/.test(row)) throw Error('nested loops');
    return brainfuck(row);
  },

  // !?.
  'hello-bang-question-dot.bqd': dialect({ '.?': '>', '?.': '<', '..': '+', '!!': '-', '!.': '.', '.!': ',', '!?': '[', '?!': ']' }, 2),

  // Benedictum
  'hello-benedictum.benedictum': dialect({ dex: '>', sin: '<', bene: '+', male: '-', dic: '.', audi: ',', ora: '[', amen: ']' }, 'word'),

  // Brain:D
  'hello-brain-d.braind': source => {
    const [, program] = mustMatch(source, /^:([D\s]+)$/);
    return dialect({ DDD: '>', DDDD: '<', D: '+', DD: '-', DDDDD: '.', DDDDDD: ',', DDDDDDD: '[', DDDDDDDD: ']' }, 'word')(program);
  },

  // Btjzxgquartfrqifjlv
  'hello-btjzxgquartfrqifjlv.btjzxg': phrases({ f: '>', rqi: '<', qua: '+', rtf: '-', lv: '.', j: ',', btj: '[', zxg: ']' }),

  // ◼
  'hello-black-square.blacksquare': dialect({ '▥': '>', '▤': '<', '■': '+', '□': '-', '▣': '.', '▦': ',', '◧': '[', '◨': ']' }),

  // BF (BestCoder)
  'hello-bf-bestcoder.bfbc': dialect({ '-': '>', '+': '<', '<': '+', '>': '-', '[': '.', ']': ',', '.': '[', ',': ']' }),

  // Bruh@
  'hello-bruh-at.bruhat': source => {
    const table = { Bruh: '>', bRuh: '<', BRuh: '+', brUH: '-', bRUH: '.', BRUh: ',', BruH: '[', BrUh: ']' };
    // each command works in one of the two states and then changes the state, that BRUH and bruh prepare
    let enabled, program = '';
    for (const command of source.replace(/@\s*$/, '').split('@').map(command => command.trim())) {
      if (command === 'BRUH') enabled = false;
      else if (command === 'bruh') enabled = true;
      else if (enabled !== '><.,['.includes(table[command])) throw Error('BRUH!!! at ' + command);
      else {
        program += table[command];
        enabled = !enabled;
      }
    }
    return brainfuck(program);
  },

  // BRaInFUCK (elements)
  'hello-brainfuck-elements.elementfuck': source => brainfuck(
    source.trim().split(/\s+/).map(symbol => '+-,.><[]'[atomicNumber(symbol) % 8]).join(''),
  ),

  // Bad command or file name/No Quine
  'hello-bad-command-no-quine.badcommand': builtIn('Bad command or file name'),

  // B♯
  'hello-b-sharp-esolang.bsharp': captured(/^#include<stdio\.h>\nint main\(void\)\n\{\n   printf\("%s", "(.*)\\n"\);\n   return 0;\n\}\n$/),

  // BAL
  'hello-bal.bal': captured(/^PRINT "(.*)\{N\}"\n$/),

  // Bit-ter lang
  'hello-bit-ter-lang.bitter': captured(/^\*\/(.*)\/\n$/),

  // Braincinnamon
  'hello-braincinnamon.cinnamon': source => {
    let number = BigInt(mustMatch(source, /^cinnamon\((\d+)\)\n$/)[1]), program = '';
    for (; number; number /= 9n) program = ' <>+-.,[]'[number % 9n] + program;
    return brainfuck(program);
  },

  // !$xxx.
  'hello-bang-dollar-xxx.bangdollar': decimals(/!\$(\d{3})\./),

  // Brainfuck?
  'hello-brainfuck-question.bfq': source => brainfuck(source),

  // Brainfuck¿
  'hello-brainfuck-inverted-question.bfiq': source => brainfuck(source),

  // BlackSpace (block characters)
  'hello-blackspace-esolang.blackspaceuni': source => {
    let accumulator = 0, out = '';
    for (const command of source.replace(/\s/g, '').split('▓')) {
      const [, sign, zeros] = command.match(/^(██▉█|█▉█)(▉{0,3})$/) ?? [];
      if (sign) accumulator += (sign === '██▉█' ? 1 : -1) * 10 ** zeros.length;
      else if (command === '█▉██▉▉') out += String.fromCharCode(accumulator);
      else if (command === '██▉█▉█▉') break;
      else throw Error('unknown command ' + command);
    }
    return out;
  },

  // BraXYZZYuck
  'hello-braxyzzyuck.braxyzzyuck': source => {
    // every character holds four commands of four bits, and E does nothing
    const digits = [...source.trim()].map(x => x.charCodeAt(0).toString(16).padStart(4, '0')).join('');
    return brainfuck(digits.replaceAll('e', '').replace(/./g, digit => {
      if (digit > 7) throw Error('unknown command ' + digit);
      return '><+-.,[]'[digit];
    }));
  },

  // Brotlipython
  'hello-brotlipython.brotlipython': source => {
    const python = brotliDecompressSync(Buffer.from(source)).toString();
    return mustMatch(python, /^print\("(.*)"\)$/)[1];
  },

  // Borth
  'hello-borth.borth': captured(/^S:\n(.*)\nprint\nE:\n$/),

  // Briefscript
  'hello-briefscript.briefscript': builtIn('H'),

  // brainsplosion
  'hello-brainsplosion.brainsplosion': accumulator({ increment: '+', decrement: '-', print: ',' }),

  // Brachylog
  'hello-brachylog.brachylog': captured(/^"(.*)"w\n$/),

  // Beta (esolang)
  'hello-beta-esolang.betagreek': source => {
    let value = 0;
    return sequence(/\+(α+)\n?|!(β+)\n?|\$\n?/, ([, up, down]) => {
      value += (up ?? '').length - (down ?? '').length;
      return up || down ? '' : String.fromCharCode(value);
    })(source);
  },

  // Battlethought
  'hello-battlethought.battlethought': captured(/^think\nprint\("(.*)"\)\nTERMINATE\n$/),

  // Bifus
  'hello-bifus.bifus': source => {
    const key = '!@#$%^&*()-_=+\\|/?<>,.0123456789abcdefghijklmnopqrstuvwxyz[]<>\'"', commands = '<>+-.,[]';
    return brainfuck([...source.trimEnd()].map(x => {
      const pair = key.indexOf(x);
      if (pair < 0) throw Error('unknown command ' + x);
      return commands[pair >> 3] + commands[pair % 8];
    }).join(''));
  },

  // Brainwhirl
  'hello-brainwhirl.brainwhirl': source => {
    let position = 0;
    return brainfuck(mustMatch(source, /^([0-7]+)\n$/)[1].replace(/./g, turns => {
      position = (8 + position - turns) % 8;
      return '><+-.,[]'[position];
    }));
  },

  // Base64 Text
  'hello-base64-text.b64text': source => Buffer.from(mustMatch(source, /^([\w+/]+=*)\n$/)[1], 'base64').toString(),

  // Bananaban
  'hello-bananaban.bananaban': source => {
    const lines = source.trim().split('\n');
    if (lines.pop() !== 'set 3 0') throw Error('the program does not halt');
    return lines.map(line => {
      const [, value] = mustMatch(line, /^set 1 (\d+|\D)$/);
      return /\d/.test(value) ? String.fromCharCode(+value) : value;
    }).join('');
  },

  // BERT
  'hello-bert.bert': source => {
    const [, values] = mustMatch(source, /^BE(.*)RT\n$/);
    return sequence(/−(\d+(?:\.\d+)?)/, ([, value]) => {
      const code = value * 69 / 12 / 21;
      if (Math.abs(code - Math.round(code)) > 1e-6) throw Error('not a character: ' + value);
      return String.fromCharCode(Math.round(code));
    })(values);
  },

  // BFP
  'hello-bfp.bfp': captured(/^PRINT\((.*)\)\n$/),

  // B-tapemark
  'hello-b-tapemark.btapemark': source => literals(/\*(.)\+\|/)(mustMatch(source, /^(.*)!\n$/)[1]),

  // BF-ASM:8
  'hello-bf-asm-8.bfasm8': captured(/^var # out = "(.*)" \.\n$/),

  // Bitcoin
  'hello-bitcoin.btc': dialect({ next: '>', prev: '<', sell: '+', buy: '-', brag: '.', beg: ',', start: '[', end: ']' }, 'word'),

  // brainfuck for humans
  'hello-brainfuck-for-humans.bf4h': literals(/set '(.)' and output\.\n?/),

  // Brain Ah Fuck
  'hello-brain-ah-fuck.brainahfuck': source => {
    const cells = {};
    let pointer = 0, bits = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === 's') cells[pointer] = 1 - (cells[pointer] || 0);
      else if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '.') bits += cells[pointer] || 0;
      else throw Error('unknown command ' + x);
    }
    return fromBits(bits, 8, true);
  },

  // Bolic
  'hello-bolic.bolic': source => {
    const DIGITS = '⓪①②③④⑤⑥⑦⑧⑨⑩';
    const product = term => term.split(' × ').map(x => {
      if (!DIGITS.includes(x)) throw Error('unknown number ' + x);
      return DIGITS.indexOf(x);
    }).reduce((a, b) => a * b);
    return sequence(/✍ (.+)\n?/, m => String.fromCharCode(m[1].split(' ＋ ').map(product).reduce((a, b) => a + b)))(source);
  },

  // Braimproved
  'hello-braimproved.braimproved': source => brainfuck(mustMatch(source, /^([-+.,<>[\]]*)h\n$/)[1]),

  // B (None1)
  'hello-b-none1.bnone1': accumulator({ increment: '+', zero: '>', print: '.' }),

  // █ but with only plausible commands
  'hello-block-plausible-commands.plausible': captured(/^【(.*)】\n$/),

  // Braincopter
  'hello-braincopter.png': file => {
    // The command is the remainder of the color divided by 11: 8 turns the pointer right and 9 left.
    const { width, height, pixels } = readPng(file);
    let x = 0, y = 0, dx = 1, dy = 0, program = '';
    while (x >= 0 && y >= 0 && x < width && y < height) {
      const command = parseInt(pixels[y][x], 16) % 11;
      if (command === 8) [dx, dy] = [-dy, dx];
      else if (command === 9) [dx, dy] = [dy, -dx];
      else program += '><+-.,[]'[command] ?? '';
      if (program.length > STEP_LIMIT) throw Error('step limit');
      x += dx;
      y += dy;
    }
    return brainfuck(program);
  },

  // BEATFuck
  'hello-beatfuck.beat': source => {
    // DATA fills the cells. A single track without loops plays once from left to right.
    const [, data, track] = mustMatch(source, /^DATA ((?:\d+ ?)+)\n\[\w+\] (.+)\n$/);
    const commands = { K: '>', S: '<', H: '+', h: '-', O: '.', '.': '' };
    const load = data.split(' ').map(code => '+'.repeat(code)).join('>') + '<'.repeat(data.split(' ').length - 1);
    return brainfuck(load + track.split(' ').map(sound => {
      if (!(sound in commands)) throw Error('unknown sound ' + sound);
      return commands[sound];
    }).join(''));
  },

  // BadEsolangIMadeForABet
  'hello-badesolangimadeforabet.beimfab': captured(/^<\{\[print\("(.*)"\)\]\}>\n$/),

  // B+*
  'hello-b-plus-star.bps': captured(/^#include <stdio>\nint main\(\) \{\n    printf\("(.*)"\);\n    exit 0;\n\}\n$/),

  // BlueBell
  'hello-bluebell.bluebell': captured(/^func main\n  pr (.*)\n  return\n$/),

  // Bored
  'hello-bored.bored': captured(/^printLn "(.*)"\n$/),

  // Branchback
  'hello-branchback.branchback': captured(/^print "(.*)"\n$/),

  // BFFuck
  'hello-bffuck.bffuck': captured(/^print\((.*)\)\n$/),

  // Backtape
  'hello-backtape.backtape': captured(/^print! "(.*)"\n$/),

  // Bedtime
  'hello-bedtime.bedtime': captured(/^"(.*)"\n$/),

  // Bleh
  'hello-bleh.bleh': captured(/^\^: std::io;\n\nmain := io::print "(.*)";\n$/),

  // BFInfinity
  'hello-bfinfinity.bfinfinity': captured(/^"(.*)"\n$/),

  // Bellbase
  'hello-bellbase.bellbase': captured(/^func @main\n out "(.*)"\n return\n$/),

  // BrainC
  'hello-brainc.brainc': captured(/^#std_io;\n&msg:\["(.*)"\];\n&std_out_txt_tgt:&msg;\n@std_out_txt;\n$/),

  // Bgt
  'hello-bgt.bgt': literals(/P(.)/),

  // Brainwang
  'hello-brainwang.brainwang': sequence(/([0-7]+)\./, m => String.fromCharCode(parseInt(m[1], 8))),

  // Brainball
  'hello-brainball.brainball': decimals(/(?:!\(0\)\n)?\^\((\d+)\) >\n?/),

  // Brainflub
  'hello-brainflub.fl': source => {
    const program = mustMatch(source, /^([^|]*)\|\n$/)[1];
    return accumulator({ increment: '+', decrement: '-', print: '=' })(program);
  },

  // ∽
  'hello-backwards-tilde.backwardstilde': source => {
    // t and T change the value, I̅ pushes it and ! prints the top of the stack.
    const stack = [], pop = popFrom(stack);
    let value = 0;
    return sequence(/(I\u0305|[tT!])\s*/, ([, command]) => {
      if (command === '!') return String.fromCodePoint(pop());
      if (command === 't') value++;
      else if (command === 'T') value--;
      else stack.push(value);
      return '';
    })(source);
  },

  // BigBrain
  'hello-bigbrain.bigbrain': source => {
    // Every cell starts from 1; + and - use the value of the cell after the current one, which here never changes.
    let value = 1, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '+') value += 1;
      else if (x === '-') value -= 1;
      else if (x === '.') out += String.fromCharCode(value);
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Bias
  'hello-bias.bias': source => {
    // The number of + between the brackets is how much the command after them counts.
    let cell = 0;
    return sequence(/\((\++)\)([+\-'])\n?/, ([, bias, command]) => {
      if (command === "'") return String.fromCharCode(cell).repeat(bias.length);
      cell += command === '+' ? bias.length : -bias.length;
      return '';
    })(source);
  },

  // Bolaga
  'hello-bolaga.bolaga': source => {
    // Pushes the codes, reverses the stack and prints until it is empty.
    const numbers = mustMatch(source, /^((?:>\d+)+)\$:@;\n$/)[1];
    return decimals(/>(\d+)/)(numbers);
  },

  // BitShift
  'hello-bitshift.bitshift': source => {
    // The instruction is the length of each run of alternating bits; two equal bits separate the runs.
    let value = 0, out = '';
    for (const run of mustMatch(source, /^([01]+)\n$/)[1].match(/(?:0(?=1)|1(?=0))*[01]/g)) {
      if (run.length === 1) value = value << 1 & 255;
      else if (run.length === 2) value >>= 1;
      else if (run.length === 3) value ^= 1;
      else if (run.length === 4) value ^= 128;
      else if (run.length === 5) value = 0;
      else if (run.length === 6) out += String.fromCharCode(value);
      else throw Error('unknown instruction ' + run);
    }
    return out;
  },

  // Byter
  'hello-byter.byter': source => {
    // The code of a character is the position of its cell in a grid of 16 by 16 whose edges are joined.
    // The arrows turn back once they are used and 0 returns to the cell before.
    const cells = [...source.replace(/\n/g, '')], turned = { '>': '<', '<': '>', V: 'A', A: 'V' };
    const moves = { '>': [1, 0], '<': [-1, 0], V: [0, 1], A: [0, -1], '}': [1, 0], '{': [-1, 0], '-': [0, 1], '+': [0, -1] };
    let position = 0, previous = 0, out = '';
    for (let steps = 0; cells[position] !== '#'; steps++) {
      const command = cells[position], from = position;
      if (steps > STEP_LIMIT) throw Error('step limit');
      if (command in turned) cells[from] = turned[command];
      else if ('{}+-$'.includes(command)) out += String.fromCharCode(position);
      if (command === '$') position = 0;
      else if (command === '0') position = previous;
      else {
        const [x, y] = moves[command];
        position = (position + x & 15) + 16 * ((position >> 4) + y & 15);
      }
      previous = from;
    }
    return out;
  },

  // BSQBL
  'hello-bsqbl.bsqbl': source => {
    const program = [...source.trim()], jumps = matchBrackets(program), queue = [];
    let out = '';
    for (let i = 0, steps = 0; i < program.length; i++) {
      const x = program[i];
      if (++steps > STEP_LIMIT) throw Error('step limit');
      if (x === '>') queue.push(0);
      else if (x === ']') i = jumps[i] - 1;
      else {
        if (!queue.length) throw Error('empty queue');
        const value = queue.shift();
        if (x === '+') queue.push(value + 1 & 255);
        else if (x === '-') queue.push(value + 255 & 255);
        else if (x === '<') queue.push(value);
        else if (x === '"') queue.push(value, value);
        else if (x === '.') out += String.fromCharCode(value);
        else if (x === '[') i = value ? i : jumps[i];
        else throw Error('unknown command ' + x);
      }
    }
    return out;
  },

  // BCDFuck
  'hello-bcdfuck.bcdfuck': source => {
    // Digits add their value to the cell and move on; A goes back and E sends half a byte to the output.
    const cells = {};
    let pointer = 0, digits = '';
    for (const x of source.replace(/\s/g, '')) {
      if (/\d/.test(x)) cells[pointer] = (cells[pointer++] || 0) + +x & 15;
      else if (x === 'A') pointer--;
      else if (x === 'E') digits += (cells[pointer] || 0).toString(16);
      else throw Error('unknown command ' + x);
    }
    return hexadecimals(/(..)/)(digits);
  },

  // Borsch
  'hello-borsch.borsch': captured(/^Step 1: Import library\(I\/O\); JMP step 2\nStep 2: Output\("(.*)"\)\n$/),

  // Brainyay
  'hello-brainyay.brainyay': captured(/^\| \[(.*)\]#\n$/),

  // Brit
  'hello-brit.brit': captured(/^\|~\/~(.*)\n\|~\.\n$/),

  // Basic Stack
  'hello-basic-stack.basicstack': source => decimals(/push (\d+)\nout\n?/)(mustMatch(source, /^([^]*\n)stop\n$/)[1]),

  // BFC
  'hello-bfc.bfc': source => {
    // The template clears the cell, adds a hexadecimal quantity to it and prints it.
    const calls = mustMatch(source, /^\{print:c:_\{c\}\+\._\}\n([^]*)$/)[1];
    return hexadecimals(/\{print:([0-9A-F]+)\}\n?/)(calls);
  },

  // Beer
  'hello-beer.beer': decimals(/(\d+) bottles of beer on the wall\.\nPass it around\.\n?/),

  // Boring Chef
  'hello-boring-chef.boringchef': source => {
    const variables = {}, stack = [];
    const [, declarations, steps] = mustMatch(source, new RegExp([
      '^function HelloWorld\\{\\n  variables\\{\\n([^]*)\\n    stack hi\\n  \\}\\n\\n  methods\\{\\n([^]*)\\n',
      '    characterize hi\\n    place hi in output\\n\\n    output\\(1\\)\\n  \\}\\n\\}\\n$',
    ].join('')));
    for (const line of declarations.split('\n')) {
      const [, name, value] = mustMatch(line, /^    int (\w+) = (\d+)$/);
      variables[name] = +value;
    }
    for (const line of steps.split('\n')) stack.push(variables[mustMatch(line, /^    place (\w+) on hi$/)[1]]);
    return String.fromCharCode(...stack.reverse());
  },

  // BitZ: the number of zeros between two ones, modulo 8, gives the command
  'hello-bitz.bitz': source => {
    const gaps = mustMatch(source.replace(/\s/g, ''), /^0*1([01]*)10*$/)[1].split('1');
    return brainfuck(gaps.map(gap => '><+-.,[]'[gap.length % 8]).join(''));
  },

  // Byte Syze: the registers are data, address, instruction and switch. The program ends after the instruction in the last cell
  'hello-byte-syze.bytesyze': file => {
    if (file.length > 256) throw Error('the program is too large');
    const memory = new Uint8Array(256);
    memory.set(file);
    let dr = 0, ar = 0, ir = 0, sr = 0, out = '';
    for (let steps = 0; steps < 1e5; steps++) {
      const command = String.fromCharCode(memory[ir]), last = ir === 255;
      ir = (ir + 1) % 256;
      if (command === '<') dr = memory[ar];
      else if (command === '>') memory[ar] = dr;
      else if (command === '*') [dr, ar] = [ar, dr];
      else if (command === '!') [ar, ir] = [ir, ar];
      else if (command === '\\') [dr, sr] = [sr, dr];
      else if (command === '+') dr = (dr + memory[ar]) % 256;
      else if (command === '-') dr = (dr - memory[ar] + 256) % 256;
      else if (command === '(') dr = 0;
      else if (command === ')') out += String.fromCharCode(dr);
      else if (command === '?' && !dr) ir = (ir + 1) % 256;
      if (last) return out;
    }
    throw Error('step limit');
  },
};
