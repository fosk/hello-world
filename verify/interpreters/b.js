'use strict';
// Interpreters for the programs in esolang/b. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, sequence, literals, decimals, binaries, fromBits, popFrom, builtIn, matchBrackets,
  brainfuck, dialect, befunge, walk, chicken,
} = require('../lib/helpers.js');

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
};
