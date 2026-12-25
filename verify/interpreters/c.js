'use strict';
// Interpreters for the programs in esolang/c. The README links the page with the rules of each language.
const {
  mustMatch, captured, sequence, literals, decimals, hexadecimals, fromBits, popFrom, builtIn, brainfuck, dialect,
  phrases, accumulator, walk, chicken,
} = require('../lib/helpers.js');

module.exports = {
  // C@++
  'hello-c-at-plusplus.catpp': sequence(/(.)\./, m => m[1]),

  // C-Shop
  'hello-c-shop.cshop': source => {
    const t = {};
    let out = '', B, s1;
    for (const l of source.split('\n')) {
      let m;
      if (m = l.match(/^The big C costs \$(\d+)$/)) B = +m[1];
      else if (m = l.match(/^The small c costs \$(\d+)$/)) s1 = +m[1];
      else if (m = l.match(/^Person (\d+) buys (\d+) big C's and (\d+) small c's$/))
        t[m[1]] = (t[m[1]] || 0) + m[2] * B + m[3] * s1;
      else if (m = l.match(/^Person (\d+) will pay for his order$/)) out += String.fromCodePoint(t[m[1]]);
      else if (l !== 'Welcome to C-Shop') throw Error('unknown command ' + l);
    }
    return out;
  },

  // Caca
  'hello-caca.caca': source => {
    const L = source.trim().split('\n').map(x => x.trim());
    let v = 0, out = '';
    const ex = x => {
      if (x === 'icaca') out += String.fromCharCode(v);
      else if (x === 'icacac') v++;
      else if (x === 'icac') v--;
      else if (x === 'icacan') v *= v;
      else throw Error('unexpected ' + x);
    };
    for (let i = 0; i < L.length; i++) {
      const m = L[i].match(/^cacaca(\d+)$/);
      if (m) {
        i++;
        for (let j = 0; j < +m[1]; j++) ex(L[i]);
      } else ex(L[i]);
    }
    return out;
  },

  // 菜就多练
  'hello-cai-jiu-duolian.caijiuduolian': accumulator({ increment: '菜', decrement: '就', square: '多', print: '练' }),

  // Calculator
  'hello-calculator.calculator': source => {
    const M = {};
    let out = '';
    for (const t of source.replace(/\s+/g, '').split(';').filter(x => x)) {
      let m;
      if (m = t.match(/^(.+)\.(\d+)\.v$/)) M[m[1]] = +m[2];
      else if (m = t.match(/^(.+)\.@$/)) {
        if (!(m[1] in M)) throw Error('unexpected ' + m[1]);
        out += String.fromCharCode(M[m[1]]);
      } else if (t !== '.!') throw Error('unexpected ' + t);
    }
    return out;
  },

  // Calcutape
  'hello-calcutape.calcutape': source => {
    const stack = [];
    let out = '';
    for (const x of source.replace(/\([^)]*\)/g, '')) {
      if (/\d/.test(x)) stack.push(+x);
      else if (x === '+') stack.push(stack.pop() + stack.pop());
      else if (x === '*') stack.push(stack.pop() * stack.pop());
      else if (x === '_') stack.push(stack.at(-1));
      else if (x === '@') out += String.fromCharCode(stack.pop());
      else throw Error('unknown command ' + x);
    }
    if (stack.length) throw Error('values left on the stack');
    return out;
  },

  // CalScript
  'hello-calscript.calscript': source => {
    const w = source.trim().split(/\s+/);
    const s = [], t = {};
    let p = 0, out = '';
    for (let i = 0; i < w.length;) {
      const a = w.slice(i, i + 2).join(' ');
      const n = /^(HAA (HEE|HOO)|HEE HOO)$/.test(a) ? 4 : 3;
      const k = w.slice(i, i + n).map(x => x[1] + x[2]).join(' ');
      i += n;
      const g = t[p] || 0;
      if (k === 'EE EE AA') t[p] = g + 1;
      else if (k === 'EE EE EE') t[p] = g - 1;
      else if (k === 'EE AA AA') p++;
      else if (k === 'EE AA EE') p--;
      else if (k === 'OO EE AA') {
        s.push(g);
        t[p] = 0;
      } else if (k === 'OO EE EE') s.push(g);
      else if (k === 'AA OO EE AA') {
        if (!s.length) throw Error('empty stack');
        out += String.fromCharCode(s.pop());
      } else if (k === 'EE OO EE AA') out += String.fromCharCode(g);
      else throw Error('unknown command ' + k);
    }
    return out;
  },

  // Can
  'hello-can.can': hexadecimals(/=> c 0x([0-9a-f]{2})\s*/),

  // 操脑
  'hello-caonao.caonao': dialect({ '《': '>', '》': '<', 一: '+', 十: '-', '，': '.', '）': '[', '（': ']' }),

  // Caps
  'hello-caps.cps': source => {
    const entries = [], loaded = [];
    let out = '';
    for (const statement of source.split('STOP').map(x => x.trim()).filter(Boolean)) {
      let m;
      if (m = statement.match(/^ENTRY (\S+)$/)) entries.push(({ '%s': ' ', '%n': '\n' })[m[1]] ?? m[1]);
      else if (m = statement.match(/^LOAD &(\d+)$/)) loaded.push(entries[m[1]]);
      else if (m = statement.match(/^IO_PUSH &(\d+) &0$/))
        out += mustMatch(loaded[m[1] - 1] ?? '', /^[^]$/)[0];
      else if (!/^(NOTE .*|BUILD (BLOCK \d+|IO)|CONNECT &0 \/dev\/stdout|UNLOAD \+A)$/.test(statement))
        throw Error('unknown statement ' + statement);
    }
    return out;
  },

  // CAPscript
  'hello-capscript.capscript': source => {
    let a = 0, out = '';
    for (const x of source.match(/INC|DEC|DBL|HAL|PRC/g)) {
      if (x === 'INC') a++;
      else if (x === 'DEC') a--;
      else if (x === 'DBL') a *= 2;
      else if (x === 'HAL') a = Math.floor(a / 2);
      else out += String.fromCodePoint(a);
    }
    return out;
  },

  // CAR#
  'hello-car-sharp.car#': source => {
    const T = {};
    let y = 0, out = '';
    for (const x of source) {
      if (x === '+') T[y] = (T[y] || 0) + 1;
      else if (x === '>') out += String.fromCharCode(T[y] || 0);
      else if (x === '^') y++;
      else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // cbrain
  'hello-cbrain.cb': source => {
    let v = 0, out = '', dig = false;
    for (const x of source) {
      if (/\d/.test(x)) {
        v = dig ? v * 10 + +x : +x;
        dig = true;
      } else if (/\s/.test(x)) continue;
      else if (x === '.') {
        out += String.fromCharCode(v);
        dig = false;
      } else throw Error('unexpected ' + x);
    }
    return out;
  },

  // Cells
  'hello-cells.cells': source => {
    let m, out = '', mode = '';
    const s = source.replace(/\s/g, '');
    const re = /\((?:(alpha|ascii|num)|(\d+),=_)\)/y;
    let i = 0;
    while (i < s.length) {
      re.lastIndex = i;
      m = re.exec(s);
      if (!m) throw Error('unexpected syntax at ' + i);
      i = re.lastIndex;
      if (m[1]) mode = m[1];
      else
        out +=
          mode === 'ascii' ? String.fromCharCode(+m[2])
            : mode === 'alpha' ? String.fromCharCode(96 + +m[2])
            : m[2];
    }
    return out;
  },

  // Celum
  'hello-celum.celum': source => {
    let b = '';
    const L = source.split('\n').filter(x => x.trim());
    let bit = '0';
    L.forEach((l, i) => {
      const m = l.trim().match(/^([01])::(o+)(\}?)$/);
      if (!m || m[1] !== bit || (!m[3] && i < L.length - 1)) throw Error('unknown command ' + l);
      b += bit.repeat(m[2].length);
      bit = bit === '0' ? '1' : '0';
    });
    return fromBits(b, 8, true);
  },

  // Channeler
  'hello-channeler.channeler': source => {
    const L = source.split('\n').map(l => l.replace(/ {2,}#.*$/, ''));
    if (L.shift().trim() !== 'cc.') throw Error('unexpected register');
    return L.map(l => sequence(/c1(.)T ?|c1 T ?/, m => m[1] || ' ')(l)).join('');
  },

  // Cheat
  'hello-cheat.cheat': source => brainfuck(source),

  // Chefs Kiss
  'hello-chefs-kiss.chefskiss': accumulator({ increment: '👍', decrement: '👎', print: '👌' }),

  // 彳亍
  'hello-chichu.chichu': accumulator({ increment: '俄', decrement: '吃', square: '辉', print: '猫', skip: '河' }),

  // Chicken you too beautiful
  'hello-chicken-you-too-beautiful.cytb': dialect(
    { beautiful: '>', too: '<', chicken: '+', you: '-', dance: '.', rap: '[', basketball: ']' },
    'word'
  ),

  // ChuckScript
  'hello-chuckscript.cnpl': source => {
    const m = source.trim().match(/^\[0\]\{(\d+)\}$/);
    if (!m) throw Error('unexpected program');
    const b = BigInt(m[1]).toString(2);
    if (b[0] !== '1' || (b.length - 1) % 8) throw Error('incomplete character');
    const t = fromBits(b.slice(1), 8);
    const q = t.match(/^console\.log\("([^"\\]*)"\);\n$/);
    if (!q) throw Error('unexpected JavaScript ' + JSON.stringify(t));
    return q[1] + '\n';
  },

  // ㎠
  'hello-cm2.cm2': dialect({ '㎠': '>', '㎟': '<', '㏥': '+', '㏦': '-', '㎭': '.', ඞ: ',' }),

  // Coin
  'hello-coin.coin': source => {
    const L = source.split('\n').filter(x => x.trim());
    if (L[0] !== '_=-~(C%C)') throw Error('expected one value');
    const v = { _: 1 };
    let out = '';
    for (const l of L.slice(1)) {
      let m;
      if (m = l.match(/^(_\d+)=(_(?:\+_)*)$/)) v[m[1]] = m[2].split('+').length;
      else if (m = l.match(/^(_\d+)>>$/)) {
        if (!(m[1] in v)) throw Error('unexpected ' + m[1]);
        out += String.fromCharCode(v[m[1]]);
      } else throw Error('unexpected ' + l.slice(0, 30));
    }
    return out;
  },

  // Column
  'hello-column.column': source => {
    const line = source.split('\n').map(x => mustMatch(x, /^.?$/)[0] || ' ').join('');
    return mustMatch(line, /^print "([^"\\]*)"$/)[1];
  },

  // ,
  'hello-comma.comma': source => {
    // the length of each line is the code of a character of the Python program to run
    const python = source.split('\n')
      .map(line => String.fromCharCode(mustMatch(line, /^,*$/)[0].length))
      .join('');
    return mustMatch(python, /^print\("([^"\\]*)"\)$/)[1];
  },

  // Comp
  'hello-comp.comp': decimals(/\\(\d+) # ?/),

  // Complack
  'hello-complack.complack': source => {
    const m = mustMatch(source, /^use hello\n((?:  push \d+\n)+)prints c$/);
    const L = m[1].trim().split('\n').map(x => +x.trim().slice(5));
    if (L.pop() !== 0) throw Error('unexpected zero');
    return L.map(x => String.fromCharCode(x)).join('');
  },

  // ContinuousEquation
  'hello-continuousequation.continuousequation': source =>
    literals(/'(.)/)(mustMatch(source, /^0 0 o((?:'.)+)$/)[1]),

  // Cratefuck
  'hello-cratefuck.cratefuck': source => {
    const m = [256];
    let p = 0, h = false, out = '', steps = 0;
    const J = {}, st = [];
    [...source].forEach((x, i) => {
      if (x === '[') st.push(i);
      if (x === ']') {
        const a = st.pop();
        if (a === undefined) throw Error('unmatched ]');
        J[a] = i;
        J[i] = a;
      }
    });
    if (st.length) throw Error('unmatched [');
    for (let i = 0; i < source.length; i++) {
      if (++steps > 5e6) throw Error('step limit');
      const x = source[i];
      if (x === '<') {
        if (p) p--;
      } else if (x === '>') p++;
      else if (x === '*') {
        if (h) {
          m[p] = (m[p] || 0) + 1;
          h = false;
        } else if (m[p]) {
          m[p]--;
          h = true;
        }
      } else if (x === '.') out += String.fromCharCode(m[p] || 0);
      else if (x === '[') {
        if (!h) i = J[i];
      } else if (x === ']') i = J[i] - 1;
    }
    return out;
  },

  // Crawssembly
  'hello-crawssembly.craw': source => {
    const M = {};
    let out = '';
    for (const l of source.split('\n')) {
      let m;
      if (m = l.match(/^sav (\d+) (r\d+)$/)) M[m[2]] = +m[1];
      else if (m = l.match(/^io text char (r\d+)$/)) out += String.fromCharCode(M[m[1]]);
      else if (l === 'stp') return out;
      else throw Error('unexpected ' + l);
    }
    throw Error('unexpected end');
  },

  // Crupe
  'hello-crupe.crupe': source => {
    const m = mustMatch(source, /^([\d ]+)\n\((\d+),(\d+)\)R±$/);
    return m[1].split(' ').slice(+m[2], +m[3] + 1).map(x => String.fromCharCode(+x)).join('');
  },

  // CTFuck
  'hello-ctfuck.ctfuck': source => {
    const q = [];
    let b = '';
    for (const x of source) {
      if (x === '$') {
        if (!q.length) return fromBits(b, 8, 1);
        q.shift();
      } else if (x === '0' || x === '1') q.push(+x);
      else if (x === '.') {
        if (!q.length) throw Error('unexpected tail');
        b += q[0];
      } else if ('[],:|'.includes(x)) throw Error('unsupported command');
    }
    if (b.length % 8) throw Error('unexpected number of bits: ' + b.length);
    return fromBits(b, 8, 1);
  },

  // Cubix
  'hello-cubix.cubix': source => {
    const t = [...source.replace(/\s/g, '')];
    let n = 1;
    while (6 * n * n < t.length) n++;
    while (t.length < 6 * n * n) t.push('.');
    const F = {
      U: [[0, 1, 0], [1, 0, 0], [0, 0, 1]], L: [[-1, 0, 0], [0, 0, 1], [0, -1, 0]],
      F: [[0, 0, 1], [1, 0, 0], [0, -1, 0]], R: [[1, 0, 0], [0, 0, -1], [0, -1, 0]],
      B: [[0, 0, -1], [-1, 0, 0], [0, -1, 0]], D: [[0, -1, 0], [1, 0, 0], [0, 0, -1]]
    };
    const cell = {};
    const pos = (f, r, q) => {
      const [N, A, D] = F[f];
      return [0, 1, 2].map(i =>
        N[i] ? N[i] > 0 ? n : -1 : A[i] ? A[i] > 0 ? q : n - 1 - q : D[i] > 0 ? r : n - 1 - r);
    };
    let i = 0;
    const put = (f, r, q) => {
      cell[pos(f, r, q)] = t[i++];
    };
    for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) put('U', r, q);
    for (let r = 0; r < n; r++) for (const f of 'LFRB') for (let q = 0; q < n; q++) put(f, r, q);
    for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) put('D', r, q);
    let N = F.L[0], p = pos('L', 0, 0), d = F.L[1];
    const A = n0 => Object.values(F).find(f => String(f[0]) === String(n0));
    const neg = v => v.map(x => -x || 0);
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const step = () => {
      const q = p.map((x, j) => x + d[j]);
      const ax = d.findIndex(x => x);
      if (q[ax] < 0 || q[ax] >= n) {
        const oN = N;
        N = d.slice();
        d = neg(oN);
        p = q.map((x, j) => oN[j] ? x + d[j] : x);
      } else p = q;
    };
    // right and left as seen from outside
    const right = () => {
      d = neg(cross(N, d));
    };
    const left = () => {
      d = cross(N, d);
    };
    const g = v => {
      const f = A(N);
      const [, a, b] = f;
      return v === '>' ? a.slice() : v === '<' ? neg(a) : v === 'v' ? b.slice() : neg(b);
    };
    const s = [];
    let out = '', str = false, steps = 0;
    while (true) {
      if (++steps > 5000) throw Error('endless loop after ' + JSON.stringify(out));
      const x = cell[p];
      if (x === undefined) throw Error('unexpected value in cell ' + p);
      if (str) {
        if (x === '"') str = false;
        else s.push(x.charCodeAt(0));
        step();
        continue;
      }
      if (x === '"') str = true;
      else if (x === '.');
      else if ('<>^v'.includes(x)) d = g(x);
      else if (x === '/' || x === '\\') {
        const [, a, b] = A(N);
        const h = d.reduce((z, v, j) => z + v * a[j], 0), w = d.reduce((z, v, j) => z + v * b[j], 0);
        const [h2, w2] = x === '/' ? [-w, -h] : [w, h];
        d = [0, 1, 2].map(j => h2 * a[j] + w2 * b[j] || 0);
      } else if (x === 'o') {
        if (!s.length) throw Error('empty stack');
        out += String.fromCharCode(s[s.length - 1]);
      } else if (x === ';') s.pop();
      else if (x === 'S') s.push(32);
      else if (x === "'") {
        step();
        s.push(cell[p].charCodeAt(0));
      } else if (x === 'u') {
        right();
        step();
        right();
      } else if (x === 'U') {
        left();
        step();
        left();
      } else if (x === '?') {
        const z = s.length ? s[s.length - 1] : 0;
        if (z > 0) right();
        else if (z < 0) left();
      } else if (x === '@') return out;
      else throw Error('unknown command ' + x);
      step();
    }
  },

  // Curlyfrick
  'hello-curlyfrick.curlyfrick': source => {
    let out = '';
    for (const l of source.replace(/^\n+|\n+$/g, '').split('\n')) {
      const [op, ...r] = l.split('\t');
      const d = r.join('').trim();
      if (op !== '{}{}.{}') throw Error('unknown instruction ' + op);
      const e = d.replace(/\{\}/g, '1').replace(/\s/g, '');
      if (!/^[1()+\-*\/^]+$/.test(e)) throw Error('unexpected expression ' + e);
      let i = 0;
      const at = () => {
        if (e[i] === '(') {
          i++;
          const v = ad();
          if (e[i++] !== ')') throw Error('missing )');
          return v;
        }
        if (e[i] === '1') {
          i++;
          return 1;
        }
        throw Error('unexpected syntax at ' + i);
      };
      const pw = () => {
        const a = at();
        if (e[i] === '^') {
          i++;
          return a ** pw();
        }
        return a;
      };
      const mu = () => {
        let a = pw();
        while (e[i] === '*' || e[i] === '/') {
          const k = e[i++], b = pw();
          a = k === '*' ? a * b : a / b;
        }
        return a;
      };
      const ad = () => {
        let a = mu();
        while (e[i] === '+' || e[i] === '-') {
          const k = e[i++], b = mu();
          a = k === '+' ? a + b : a - b;
        }
        return a;
      };
      const v = ad();
      if (i !== e.length) throw Error('unexpected content at the end');
      out += String.fromCharCode(v);
    }
    return out;
  },

  // Cyclic Clockwise Rotating Contraption
  'hello-cyclic-clockwise-rotating-contraption.ccrc': dialect({
    Z: '>', '(': '<', i: '+', d: '-', O: '.', ')': '[', ']': ']'
  }),

  // ,,,
  'hello-commata.commata': source => {
    const [, text] = mustMatch(source, /^"([^"]*)"?$/);
    // at the end the top of the stack is printed; the text goes on to the end of the file if the second quote is missing
    return text;
  },

  // Cardinal
  'hello-cardinal.cardinal': source => {
    const lines = source.trimEnd().split('\n'), pointers = [];
    lines.forEach((line, y) => [...line].forEach((x, i) => {
      if (x === '%') for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) pointers.push({ x: i, y, dx, dy, printing: false });
    }));
    let out = '';
    while (pointers.length) {
      for (const pointer of [...pointers]) {
        pointer.x += pointer.dx;
        pointer.y += pointer.dy;
        const x = lines[pointer.y]?.[pointer.x];
        if (x === undefined || x === 'x' && !pointer.printing) pointers.splice(pointers.indexOf(pointer), 1);
        else if (x === '"') pointer.printing = !pointer.printing;
        else if (pointer.printing) out += x;
        else if (x === ';') out += '\n';
        else throw Error('unknown command ' + x);
      }
    }
    return out;
  },

  // Chronos
  'hello-chronos.chronos': source => walk(source, {
    '>': s => s.turn(1, 0),
    '<': s => s.turn(-1, 0),
    '^': s => s.turn(0, -1),
    v: s => s.turn(0, 1),
    0: s => s.stack.push(0),
    ':': s => s.stack.push(s.stack.at(-1)),
    '?': s => { if (s.pop()) s.move(); },
    ',': s => s.print(),
    '@': s => { s.running = false; },
  }),

  // Circuit
  'hello-circuit.circuit': source => {
    let value = '1', out = '', started = false;
    for (const part of source.trimEnd().match(/"[^"]*"|./g)) {
      if (part === '>') started = true;
      else if (!started) throw Error('no electricity');
      else if (part[0] === '"') value = part.slice(1, -1);
      else if (part === 'O') out += value;
      else if (part === ':') return out;
      else if (part !== '-') throw Error('unknown symbol ' + part);
    }
    throw Error('the wire has no end');
  },

  // Cyclical
  'hello-cyclical.cyclical': source => {
    // each function has a name for each of the three moments of the cycle
    const NAMES = [['write', 'print', 'output']], stack = [];
    let out = '';
    source.match(/"[^"]*"|\S+/g).forEach((word, i) => {
      const cycle = i % 3, versions = NAMES.find(names => names.includes(word));
      if (!versions) stack.push(word.replace(/^"|"$/g, ''));
      else if (versions[cycle] !== word) throw Error('wrong cycle');
      else out += stack.pop();
    });
    return out;
  },

  // CodeFuck
  'hello-codefuck.codefuck': source => brainfuck(source.replace(/([-+<>.])(\d+)/g, (_, command, times) => command.repeat(times))),

  // Cupid
  'hello-cupid.cupid': dialect({ '>>': ',', '<<': '.', '->': '>', '<-': '<', '><': '+', '<>': '-', '-<': '[', '>-': ']' }, 2),

  // CLAG
  'hello-clag.clag': source => {
    // C is the Cyrillic letter, L the Latin one, A the Armenian one and G the Greek one.
    const letters = { '\u043E': 'C', o: 'L', '\u0585': 'A', '\u03BF': 'G' }, 
      digits = ['AC', 'AL', 'AA', 'AG', 'GC', 'GL', 'GA', 'GG'];
    const names = [...source].map(x => letters[x] || '').join('').match(/../g);
    let value = 0, out = '';
    for (let i = 0; i < names.length; i++) {
      if (names[i] === 'LC') out += String.fromCharCode(value);
      else if (names[i] === 'CA' || names[i] === 'CG') {
        const sign = names[i] === 'CA' ? 1 : -1;
        let number = 0;
        while (digits.includes(names[i + 1])) number = number * 8 + digits.indexOf(names[++i]);
        value += sign * number;
      } else throw Error('unsupported command ' + names[i]);
    }
    return out;
  },

  // C flavored BrainF*ck
  'hello-c-flavored-brainfck.cbf': source => {
    const lines = source.trim().split('\n').map(line => line.trim());
    mustMatch(lines.slice(0, 4).join(' '), /^#include <stdio\.h> int main\(\) \{ unsigned char tape\[30000\] = \{0\}; int ptr = 0;$/);
    mustMatch(lines.slice(-2).join(' '), /^return 0; \}$/);
    return dialect({
      '++ptr;': '>', '--ptr;': '<', '++tape[ptr];': '+', '--tape[ptr];': '-', 'while (tape[ptr]) {': '[', '}': ']',
      'putchar(tape[ptr]);': '.',
    }, 'line')(lines.slice(4, -2).join('\n'));
  },

  // ¢%
  'hello-cent-percent.centpercent': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const command of source.replace(/\s/g, '').match(/.{1,4}/gu)) {
      if (command === '%%¢¢') stack.push(1);
      else if (command === '%%%¢') out += String.fromCodePoint(stack.at(-1));
      else if (command === '¢¢%¢') stack.push(stack.at(-1));
      else if (command === '¢¢¢¢') pop();
      else if (command === '¢%%¢') stack.push(pop() + pop());
      else if (command === '¢¢¢%') stack.push(pop(), pop());
      else if (command === '¢%%%') stack.push(pop() - pop());
      else throw Error('unknown command ' + command);
    }
    return out;
  },

  // Cogc
  'hello-cogc.cogc': source => {
    const variables = {};
    let current, out = '';
    for (const [command, argument] of source.trim().split('\n').map(line => line.trim().split(' '))) {
      if (command === 'create') variables[argument] = 0;
      else if (command === 'gotvar') current = argument;
      else if (command === 'comvar') current = undefined;
      else if (command === 'delete') delete variables[argument];
      else if (command === 'add') variables[current] += Number(argument);
      else if (command === 'sub') variables[current] -= Number(argument);
      else if (command === 'print') out += String.fromCharCode(variables[current]);
      else throw Error('unknown command ' + command);
    }
    return out;
  },

  // Cortex language 3A
  'hello-cortex-language-3a.cortex3a': source => {
    const cells = Array(16).fill(0);
    let pointer = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '&') cells[pointer]++;
      else if (x === '$') cells[pointer]--;
      else if (x === '*') cells[pointer] **= 2;
      else if (x === '~') pointer = (pointer + 1) % 16;
      else if (x === '[') out += String.fromCodePoint(cells[pointer]);
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // ,*"':;!?.+
  'hello-comma-asterisk-quotes.commaasterisk': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '+') stack.push(1);
      else if (x === ';') stack.push(pop() + pop());
      else if (x === '?') out += String.fromCharCode(pop());
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // CharCode
  'hello-charcode.charcode': source => {
    let value = 0, out = '';
    for (const x of source) {
      if (x === '+') value++;
      else if (x === '-') value--;
      else if (x === '<') value *= 10;
      else if (x === '>') value = Math.floor(value / 10);
      else if (x === '#') value = 0;
      else if (x === '*') value += 10;
      else if (x === '/') value -= 10;
      else if (x === '!') {
        out += String.fromCharCode(value);
        value = 0;
      }
    }
    return out;
  },

  // COPY WITH @
  'hello-copy-with-at.copywithat': source => {
    const stack = [1], pop = popFrom(stack);
    let out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '@') stack.push(stack.at(-1));
      else if (x === '#') pop();
      else if (x === '+') stack.push(pop() + 1);
      else if (x === '-') stack.push(pop() - 1);
      else if (x === ';') out += String.fromCharCode(stack.at(-1));
      else throw Error('unsupported symbol ' + x);
    }
    return out;
  },

  // CFuck
  'hello-cfuck.cfuck': source => {
    const queue = [];
    let value = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '+') value = (value + 1) % 256;
      else if (x === '-') value = (value + 255) % 256;
      else if (x === '*') queue.push(value);
      else if (x === '%') value = queue.shift();
      else if (x === '.') out += String.fromCharCode(value);
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // Chespirito
  'hello-chespirito.chespirito': dialect({
    chompiras: '>', chaparron: '<', chilindrina: '+', chiquitolina: '-', chanfle: '.', chapulin: ',',
    chipote: '[', chillon: ']',
  }, 'word'),

  // Colonoscopy
  'hello-colonoscopy.colonoscopy': phrases({
    ';};': '>', ';{;': '<', ';;};': '+', ';;{;': '-', ';;;};': '.', ';;;{;': ',', '{{;': '[', '}};': ']',
  }),

  // 程式設計idioma
  'hello-cheng-shi-she-ji-idioma.idioma': dialect({
    '記憶體指標下一個': '>', 'Índice de memoria Anterior': '<', 'Byte Increment': '+', 'बाइट घटाना': '-',
    'Byte de saída': '.', 'ইনপুট নিন': ',', 'Петля кронштейна одна': '[', 'ブラケットループ2': ']',
  }, 'line'),

  // C**
  'hello-c-times-times.ctt': literals(/printc '(.)';\s*/),

  // C-like language
  'hello-c-like-language.clike': captured(/^printf\("(.*)\\n"\)\n$/),

  // 😭🙏🥀
  'hello-crying-praying-rose.cryrose': accumulator({ increment: '😭', decrement: '🥹', print: '🗣', skip: '\ufe0f' }),

  // Cello
  'hello-cello.cello': captured(/^#include "Cello\.h"\n\nint main\(int argc, char \*\*argv\) \{\n    println\("(.*)"\);\n    return 0;\n\}\n$/),

  // Codeglass
  'hello-codeglass.codeglass': source => {
    let time = 0, out = '';
    for (const [command] of source.replace(/\s/g, '').matchAll(/\$\(#\(\)\)|@\(\)|\*|./g)) {
      time++;
      if (command === '$(#())') out += String.fromCharCode(time - 1);
      else if (command === '@()') time = 0;
      else if (command !== '*') throw Error('unknown command ' + command);
    }
    return out;
  },

  // Coolfudge
  'hello-coolfudge.coolfudge': source => {
    const [, text] = mustMatch(source, /^s"(.*)",;@\n$/);
    const stack = [...text];
    let out = '';
    // `;` repeats the comma until the stack is empty
    while (stack.length) out += stack.pop();
    return out;
  },

  // Cappuccino
  'hello-cappuccino.cappuccino': captured(/^case Main \{\n    static float Main\(Integer args\[\]\) \{\n        System\.out\.println\("(.*)"\);\n    \}\n\}\n$/),

  // 🗓Lang
  'hello-calendar-lang.datelang': source => {
    const python = sequence(/U\+(\d+)\/(\d+)\/(\d+)\n?/, ([, month, day, year]) => String.fromCharCode(+month + +day + +year))(source);
    return mustMatch(python, /^print\('(.*)'\)$/)[1];
  },

  // Caker
  'hello-caker.caker': source => {
    const cells = {};
    let head = 0, bits = '', out = '';
    for (const x of source.replace(/\s/g, '')) {
      const side = cells[head] ? 1 : -1;
      if (x === 'ω') cells[head + side] = cells[head + side] ? 0 : 1;
      else if (x === 'Ω') head += side;
      else if (x === 'θ') bits += cells[head] ?? 0;
      else if (x === 'Θ') {
        out += String.fromCharCode(parseInt(bits, 2));
        bits = '';
      } else throw Error('unknown command ' + x);
    }
    return out;
  },

  // CIOL
  'hello-ciol.ciol': captured(/^r(.*);\n$/),

  // Cell
  'hello-cell.cell': decimals(/(?:j0 )?a(\d+) \.\s*/),

  // Cark
  'hello-cark.cark': captured(/^([^*{}[\]]*)$/),

  // ConstantLanguage()
  'hello-constantlanguage.constantlanguage': captured(/^ConstantLanguage\("(.*)"\)\n$/),

  // Chaotic Quartet 2: Electric Boogaloo
  'hello-chaotic-quartet-2.chaoticquartet2': decimals(/a yells (\d+)\na shouts\n?/),

  // Coders Coding Coders
  'hello-coders-coding-coders.ccc': captured(/^PRINT "(.*)"\n$/),

  // Collabi
  'hello-collabi.collabi': captured(/^\((.*)\) PRINT\n$/),

  // Csub
  'hello-csub.csub': captured(/^int main\(\)\n\{\n    write\("(.*)"\);\n\}\n$/),

  // Counting
  'hello-counting.counting': captured(/^when 1\n    out "(.*)"\n    halt\n$/),

  // CreativeScript v2
  'hello-creativescript-v2.creativescript2': captured(/^say! (.*)\n$/),

  // Cat (Language)
  'hello-cat-language.catlanguage': captured(/^meow "(.*)"\n$/),

  // Collab
  'hello-collab.collab': captured(/^#"(.*)"o\n$/),

  // CLEAR (esolang)
  'hello-clear-esolang.clearesolang': captured(/^~\('(.*)'\)\*\n$/),

  // Coolbeans
  'hello-coolbeans.coolbeans': captured(/^>&#(.*)#\$\n$/),

  // Cocomelon
  'hello-cocomelon.cocomelon': captured(/^\*cocomelon intro\*\n"(.*)"\n$/),

  // Cheese++
  'hello-cheese-plus-plus.cheesepp': captured(/^Cheese\n    Wensleydale\(Swiss(.*)Swiss\)Brie\nNoCheese\n$/),

  // CSOT
  'hello-csot.csot': builtIn('h'),

  // Cookie
  'hello-cookie.cookie': source => {
    const lines = source.trim().split('\n'), text = mustMatch(lines.splice(0, 1)[0], /^let Milk Dunked helloworld cookie be "(.*)"$/)[1];
    const frame = [
      'put helloworld cookie on Cookie tray',
      'bake the cookies on Cookie tray',
      'eat helloworld cookie from the tray',
      'end the cooking',
    ];
    if (lines.join('|') !== frame.join('|')) throw Error('unexpected program');
    return text;
  },

  // C@
  'hello-c-at.cat-esolang': literals(/([^:\/$.])\./),

  // Clockwise
  'hello-clockwise.clockwise': source => {
    // The pointer only turns clockwise; back in the first cell the program ends. The lowest bit of the value is sent out.
    let value = 0, bits = '', started = false;
    walk(source, {
      '+': state => {
        if (started && !state.x && !state.y) state.running = false;
        else value++;
        started = true;
      },
      '-': () => value--,
      ';': () => { bits += value & 1; },
      R: state => state.turn(-state.dy, state.dx),
    });
    return fromBits(bits, 7);
  },

  // Cable
  'hello-cable.cable': captured(/^\[Print "(.*)"\]\n$/),

  // Cedar--
  'hello-cedar-minus-minus.cedarmm': captured(/^include IO\.\nIO::puts << "(.*)"\.\n$/),

  // CAPI
  'hello-capi.capi': captured(/^print `(.*)';\n$/),

  // CTBASIC
  'hello-ctbasic.ctbasic': captured(/^PRINT "(.*)"\n$/),

  // CAESAR (esolang)
  'hello-caesar-esolang.caesarlang': captured(/^save (.*);\nyell;\n$/),

  // Collern
  'hello-collern.collern': captured(/^\{(.*)\}¨¬\.\n$/),

  // .CHE$$
  'hello-chess-esolang.chesschess': source => {
    // A square that holds a white pawn prints the text that is sent to it.
    const [, piece, square, target, text] = mustMatch(source, /^@(.)(\w\d)\n&(\w\d)(.*)\n$/);
    if (piece !== 'P' || square !== target) throw Error('there is no pawn on ' + target);
    return text;
  },

  // CDE2+
  'hello-cde2-plus.cde2': source => decimals(/PT(\d+)E:/)(mustMatch(source, /^(.*)EDE\n$/)[1]),
};
