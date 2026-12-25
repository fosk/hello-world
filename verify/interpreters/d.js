'use strict';
// Interpreters for the programs in esolang/d. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, decimals, fromBits, popFrom, builtIn, brainfuck, dialect, accumulator,
} = require('../lib/helpers.js');
const readPng = require('../lib/png.js');

module.exports = {
  // DateTri
  'hello-datetri.datetri': source => {
    let last = 0, out = '';
    const X = {};
    let cur = null;
    for (const l of source.trim().split('\n')) {
      const m = l.match(/^(\d+) (.*)$/);
      if (!m) throw Error('unexpected line ' + l);
      if (+m[1] <= last) throw Error('unexpected number ' + l);
      last = +m[1];
      let q;
      const s = m[2];
      if (cur) {
        if (q = s.match(/^\.\.(YEAR|MONTH|DAY)='([^']*)'$/)) {
          X[cur][q[1]] = q[2];
          continue;
        }
        if (s === 'MIDNIGHT') {
          const d = X[cur];
          if (!(+d.YEAR >= 0 &&
            /^(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)$/.test(d.MONTH) &&
            +d.DAY >= 1 &&
            +d.DAY <= 31))
            throw Error('incomplete date ' + cur);
          cur = null;
          continue;
        }
        throw Error('unexpected ' + s);
      }
      if (q = s.match(/^DEFINE \/([A-Z-]{1,4}) AS A DATE ?: DAY$/)) {
        cur = q[1];
        X[cur] = {};
      } else if (q = s.match(/^PRINT ASCII \/([A-Z-]{1,4})$/)) {
        if (!X[q[1]]) throw Error('undefined ' + q[1]);
        out += String.fromCharCode(X[q[1]].YEAR % 256);
      } else throw Error('unexpected ' + s);
    }
    return out;
  },

  // Datums
  'hello-datums.datums': source => {
    const program = [], memory = Array(256).fill(0);
    sequence(/(?:# \w+ \d+|! \((\d+) : char\)|(>)|\((\d+) : \w+\) (-?)= ([^;]+);)\s*/, m => {
      if (m[0][0] !== '#') program.push(m);
      return '';
    })(source);
    let out = '', next = 0, paused = 0, steps = 0;
    while (next < program.length) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const [, pause, resume, target, minus, data] = program[next++];
      if (pause) paused = memory[pause];
      else if (resume) paused = Math.max(0, paused - 1);
      else if (!paused) {
        const pointer = data.match(/^\[(\d+) : char\]$/);
        const values = pointer ? [memory[memory[pointer[1]]]] : data.split(' ').map(Number);
        values.forEach((value, i) => {
          const address = +target + i;
          memory[address] = minus ? memory[address] - value : value;
        });
        // address 1 is the output, addresses 2 to 9 are the program counter
        if (+target === 1) out += String.fromCharCode(memory[1]);
        if (+target === 2) next = memory[9];
      }
    }
    return out;
  },

  // 大香蕉
  'hello-daxiangjiao.daxiangjiao': dialect(
    { 大香蕉: '>', 一条大香蕉: '<', 你的感觉: '+', 真的很奇妙: '-', 飘呀飘: '.', 神魂颠倒: ',', 你的: '[', 感觉: ']' },
    'word'
  ),

  // dd/dd
  'hello-dd-dd.dddd': source =>
    sequence(/\\([0-9A-F]{2})|\\?([^\\;])/, m => m[1] ? String.fromCharCode(parseInt(m[1], 16)) : m[2])(
      mustMatch(source, /^<!(.*);$/)[1]
    ),

  // DDR
  'hello-ddr.ddr': source => {
    const m = { '>': '   >', '<': '<', '+': '  ^', '-': ' v', '.': ' v^', ',': '<v', '[': '< ^', ']': ' v >' };
    const inv = Object.fromEntries(Object.entries(m).map(([a, b]) => [b, a]));
    return brainfuck(source.split('\n').slice(1).map(l => inv[l]).join(''));
  },

  // ><x> (Dead fish)
  'hello-dead-fish.deadfish': accumulator({ increment: 'i', decrement: 'd', square: 's', print: 'o' }),

  // Deadfish-33
  'hello-deadfish-33.deadfish33': source =>
    decimals(/w\{(\d+)\}O0#*/)(source.replace(/^\$.*\$$/m, '').replace(/\s/g, '')),

  // DeadSimple
  'hello-deadsimple.deadsimple': dialect({ _: '>', '+': '+', '-': '-', S: '.' }),

  // Decimal
  'hello-decimal.decimal': source => decimals(/(\d{3})/)(mustMatch(source, /^13((?:\d{3})+)D 301$/)[1]),

  // DefLang
  'hello-deflang.deflang': source => {
    const [hd, , ...z] = source.split(/(_________)/);
    const df = {};
    for (const l of hd.split('\n')) {
      const s = l.trim();
      if (!s || !s.includes('=')) continue;
      const j = s.indexOf('=');
      const a = s.slice(0, j).trim();
      if (a.length === 1) df[a] = s.slice(j + 1).trim();
    }
    const ex = (s, d) => {
      if (d > 1000) throw Error('nesting too deep');
      return [...s].map(x => x in df ? ex(df[x], d + 1) : x).join('');
    };
    const e = ex(z.join(''), 0).replace(/\s/g, '');
    if (/[^><+\-.\[\]]/.test(e)) throw Error('unknown command ' + e.replace(/[><+\-.\[\]]/g, '').slice(0, 10));
    return brainfuck(e);
  },

  // Deletion log
  'hello-deletion-log.deletionlog': source =>
    decimals(/\^(\d+) \| \. \| !\n?/)(mustMatch(source, /^Deletion log\n([^]*)\nDeleted$/)[1]),

  // Deskin
  'hello-deskin.deskin': source =>
    mustMatch(source, /^1 ([\d ]+) 0$/)[1].split(' ').map(x => String.fromCharCode(+x)).join(''),

  // DFA-er
  'hello-dfa-er.dfaer': source => {
    const i = source.indexOf('!');
    const pre = source.slice(0, i).replace(/[^.\-01]/g, ''),
      post = source.slice(i + 1).replace(/[^.\-01]/g, '');
    const S = {}, T = {};
    let cur = null, start = null, p = 0;
    const nb = () => {
      let s = '';
      while (/[01]/.test(pre[p] || '')) s += pre[p++];
      return s;
    };
    while (p < pre.length) {
      if (pre[p] === '.') {
        p++;
        let acc = 0;
        if (pre[p] === '.') {
          acc = 1;
          p++;
        }
        const n = parseInt(nb() || '0', 2);
        if (pre[p] !== '.') throw Error('unknown state');
        p++;
        S[n] = acc;
        cur = n;
        if (start === null) start = n;
        T[n] = T[n] || {};
      } else if (pre[p] === '-') {
        p++;
        const a = parseInt(nb() || '0', 2);
        if (pre[p] !== '-') throw Error('unexpected transition');
        p++;
        const b = parseInt(nb() || '0', 2);
        if (pre[p] !== '-') throw Error('unexpected transition');
        p++;
        T[cur][a] = b;
      } else p++;
    }
    const inp = [];
    let q = 0;
    while (q < post.length) {
      if (post[q] === '.') {
        q++;
        let s = '';
        while (/[01]/.test(post[q] || '')) s += post[q++];
        if (post[q] !== '.') throw Error('unexpected input');
        q++;
        inp.push(parseInt(s || '0', 2));
      } else q++;
    }
    let st = start, o = String.fromCharCode(st);
    for (const x of inp) {
      const n = (T[st] || {})[x];
      if (n === undefined) return '';
      st = n;
      o += String.fromCharCode(st);
    }
    return S[st] ? o : '';
  },

  // DFS
  'hello-dfs.dfs': accumulator({ increment: 'i', decrement: 'd', square: 's', print: 'O' }),

  // Dig
  'hello-dig.dig': source => {
    const G = source.replace(/^\n+/, '').split('\n');
    const at = (x, y) => (G[y] || '')[x] || ' ';
    const dig = (x, y) => {
      for (const [a, b] of [[0, -1], [1, 0], [0, 1], [-1, 0]])
        if (/\d/.test(at(x + a, y + b))) return +at(x + a, y + b);
      throw Error('unexpected number');
    };
    let x = 0, y = 0, dx = 0, dy = 0, v = 0, out = '', steps = 0;
    for (;;) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const q = at(x, y);
      if (q === '>') {
        dx = 1;
        dy = 0;
      } else if (q === '<') {
        dx = -1;
        dy = 0;
      } else if (q === '^') {
        dx = 0;
        dy = -1;
      } else if (q === "'") {
        dx = 0;
        dy = 1;
      } else if (q === '@') return out;
      else if (q === '$') {
        const n = dig(x, y);
        for (let i = 0; i < n; i++) {
          x += dx;
          y += dy;
          const u = at(x, y);
          if (/[A-Za-z0-9.,!?]/.test(u)) v = u;
          else if (u === '%') v = dig(x, y) ? '\n' : ' ';
          else if (u === ':') {
            out += v;
            v = 0;
          } else throw Error('unexpected mark below ' + u);
        }
      } else throw Error('unexpected mark above ' + q + ' ' + x);
      x += dx;
      y += dy;
    }
  },

  // DigFill
  'hello-digfill.digfill': source => {
    const G = { '0,0': 1 };
    let x = 0, y = 0, b = '';
    const D = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] };
    source = source.replace(/_[^_]*_/g, '').replace(/\s/g, '');
    for (let i = 0; i < source.length; i += 2) {
      const d = D[source[i + 1]];
      const k = x + d[0] + ',' + (y + d[1]);
      if (source[i] === '@') G[k] = 1;
      else if (source[i] === '#') G[k] = 0;
      else if (source[i] === '&') b += G[k] ? 1 : 0;
      else if (source[i] === '$') {
        if (G[k]) {
          x += d[0];
          y += d[1];
        }
      } else throw Error('unknown command ' + source[i]);
    }
    return fromBits(b, 8);
  },

  // Dimensions
  'hello-dimensions.dimensions': source => {
    let a = 0, out = '';
    for (const m of source.matchAll(/\((\d+)([+-])\)|\(\$\)/g)) {
      if (m[1]) a += (m[2] === '+' ? 1 : -1) * m[1];
      else out += String.fromCodePoint(a);
    }
    return out;
  },

  // DINAC
  'hello-dinac.dinac': sequence(/OUT (?:'(.)|\\n)(?:\n|$)/, m => m[1] || '\n'),

  // Dionysus
  'hello-dionysus.dionysus': source => {
    // with a rate of 0% the commands are those of Brainfuck
    return brainfuck(mustMatch(source, /^0% 0\n([-+.<>[\]]+)$/)[1]);
  },

  // Dis
  'hello-dis.dis': source => {
    const cells = [...source.replace(/\([^)]*\)|\s/g, '')].map(x => x.charCodeAt(0));
    const size = 3 ** 10;
    // subtraction without borrow of two ten-digit ternary numbers
    const subtract = (a, b) => {
      let result = 0;
      for (let unit = 1; unit < size; unit *= 3)
        result += (((Math.floor(a / unit) - Math.floor(b / unit)) % 3 + 3) % 3) * unit;
      return result;
    };
    let a = 0, code = 0, data = 0, out = '', steps = 0;
    for (;;) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = String.fromCharCode(cells[code] || 0), cell = cells[data] || 0;
      if (x === '*') data = cell;
      else if (x === '^') code = cell;
      else if (x === '>') cells[data] = a = Math.floor(cell / 3) + (cell % 3) * 3 ** 9;
      else if (x === '|') cells[data] = a = subtract(a, cell);
      else if (x === '{' && a < size - 1) out += String.fromCharCode(a % 256);
      else if (x === '{' || x === '!') return out;
      else if (x !== '_') throw Error('unknown command ' + x);
      code = (code + 1) % size;
      data = (data + 1) % size;
    }
  },

  // Divmeq
  'hello-divmeq.divmeq': source => {
    let value = 1;
    return source.split('\n').map((line, i) => {
      const [, label, a, b = 1, next] = mustMatch(line, /^(\d+): (\d+(?:\.\d+)?)(?:\/(\d+))? (\d+)$/);
      if (+label !== i || +next !== i + 1) throw Error('unexpected jump at line ' + i);
      value = (value * b) / a;
      return String.fromCharCode(Math.round(value));
    }).join('');
  },

  // Divzeros
  'hello-divzeros.divzeros': source =>
    mustMatch(source, /^\((.*)\)\/0$/)[1].split('+').map(x => mustMatch(x, /^\?'(.)$/)[1]).join(''),

  // Do while true
  'hello-do-while-true.dowhiletrue': source => {
    // the characters that are not commands push their own code
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of source) {
      if (x === 'o') out += String.fromCharCode(pop());
      else if (x === '1') stack.push(1);
      else if (x === '-') stack.push(-pop() + pop());
      else if ('iN>~:<!rvS^=Zh@'.includes(x)) throw Error('unsupported command ' + x);
      else stack.push(x.charCodeAt(0));
    }
    // the program starts again until it leaves a 0
    if (pop()) throw Error('the program does not end');
    return out;
  },

  // dolfins grace
  'hello-dolfins-grace.dolfinsgrace': source => {
    const g = source.split('\n');
    const W = Math.max(...g.map(l => l.length)), H = g.length;
    const at = (x, y) => (g[y] || '')[x] || ' ';
    let x, y;
    for (let j = 0; j < H; j++)
      for (let i = 0; i < W; i++)
        if (at(i, j) === '>') {
          x = i;
          y = j;
        }
    let d = [1, 0], str = false, out = '';
    const s = [];
    for (let k = 0; k < 1e4; k++) {
      x = (x + d[0] + W) % W;
      y = (y + d[1] + H) % H;
      const a = at(x, y);
      if (str) {
        if (a === '"') str = false;
        else s.push(a.charCodeAt(0));
        continue;
      }
      if (a === '"') str = true;
      else if (a === '^') {
        if (!s.length) throw Error('empty stack');
        out += String.fromCharCode(s.pop());
      } else if (a === '!') {
        if (!(s.length && s[s.length - 1] !== 0)) d = [-d[1], -d[0]];
      } else if (a === '<') return out;
      else if (/[A-Z]/.test(a)) {
        if (at(x, y - 1) !== '@') {
          let f = null;
          for (let j = 0; j < H; j++)
            for (let i = 0; i < W; i++)
              if (at(i, j) === a &&
                (i !== x || j !== y) &&
                !(g[j].indexOf('"') >= 0 && i > g[j].indexOf('"') && i < g[j].lastIndexOf('"')))
                f = [i, j];
          if (!f) throw Error('unmatched portal');
          [x, y] = f;
        }
      } else if (a === ' ');
      else throw Error('unknown command ' + a);
    }
    throw Error('step limit');
  },

  // $+-?
  'hello-dollar-plus-minus-question.dpmq': source => {
    let a = 0, out = '';
    for (const x of source) {
      if (x === '+') a++;
      else if (x === '-') a--;
      else out += String.fromCodePoint(a);
    }
    out += String.fromCodePoint(a);
    return out;
  },

  // $
  'hello-dollar.dollar': decimals(/0\$\+(\d+)\s*/),

  // Dotter
  'hello-dotter.dotter': source => decimals(/\.{14}(\d+)_/)(mustMatch(source, /^([^]*_)\.{12}$/)[1]),

  // !!brainfeed
  'hello-double-bang-brainfeed.txt': source => {
    const letters = 'abcdefghijklmnopqrstuvwxyz', marks = '!? .,><()/+-:;÷*\'"';
    let value = 0, out = '';
    for (const x of source) {
      if (x === '+') value++;
      else if (x === '-') value--;
      else if (x === '#') value = 0;
      else if (x === ',') out += letters[value];
      else if (x === '?') out += letters[value].toUpperCase();
      else if (x === '!') out += marks[value];
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // !!Fuck
  'hello-double-bang-fuck.doublebangfuck': dialect(
    {
      '!!!!!!#': '>', '!!!!!#': '<', '!!!!!!!#': '+', '!!!!!!!!#': '-', '!!!!!!!!!!#': '.',
      '!!!!!!!!!!!#': '[', '!!!!!!!!!!!!#': ']'
    },
    'word'
  ),

  // DriftLang
  'hello-driftlang.txt': source => {
    const s = source.replace(/\\\n\s*/g, '');
    const m = /^main\*=a~\(((?:~[ab])+)\);a~~\*=list\(nil~Bit\);a~\(c d\)=list\(cons\(bit\(b d\)\)\(a~c\)\);b~&a=bit0;b~&b=bit1$/.exec(
      s.trim()
    );
    if (!m) throw Error('unexpected program');
    let b = [...m[1].replace(/~/g, '')].slice(1).reverse().map(x => x === 'a' ? 0 : 1).join('');
    while (b.length % 8) b += '0';
    return fromBits(b, 8, 1);
  },

  // DROL
  'hello-drol.drol': source =>
    mustMatch(source, /^([aiz]+)!$/)[1].split('z')
      .map(x => String.fromCharCode(mustMatch(x, /^(i+)a$/)[1].length))
      .join(''),

  // dual tape ez
  'hello-dual-tape-ez.dualtapeez': source => {
    const L = source.split('\n');
    const i = L.findIndex(l => l === '');
    return L.slice(0, i)
      .map(l => l.replace(/\s+#.*$/, ''))
      .map((l, j) => {
        const m = l.match(j ? /^\. (?:c(.)|(\d+))$/ : /^@hello_str \. (?:c(.)|(\d+))$/);
        if (!m) throw Error('unexpected ' + l);
        return m[1] || String.fromCharCode(+m[2]);
      })
      .join('')
      .replace(/\0$/, '');
  },

  // dual tape
  'hello-dual-tape.dualtape': source => {
    // "n" moves to the next of the 17 instructions: 0 stops, 2 prints the older value and 11 reads a value from the
    // second tape
    const lines = source.split('\n');
    const operations = lines.map(line => line.replace(/^@ /, '')[0]);
    const data = lines.map(line => {
      const m = line.replace(/#.*/, '').match(/^x (?:c(.)|(\d+))/);
      return !m ? 0 : m[1] ? m[1].charCodeAt(0) : +m[2];
    });
    let instruction = 0, newer = 0, older = 0, out = '';
    for (let i = 0; i < lines.length; i++) {
      if (operations[i] === 'n') instruction = (instruction + 1) % 17;
      else if (operations[i] !== 'x') throw Error('unknown line ' + lines[i]);
      else if (instruction === 0) return out;
      else if (instruction === 2) out += String.fromCharCode(newer);
      else if (instruction === 11) [older, newer] = [newer, data[i]];
      else throw Error('unexpected instruction ' + instruction);
    }
    throw Error('the program does not halt');
  },

  // Duck Duck Goose
  'hello-duck-duck-goose.duckduckgoose': source => {
    const L = source.replace(/^\n+|\s+$/g, '').toLowerCase().split('\n').map(l => l.replace(/#.*$/, ''));
    const cnt = l => (l.match(/duck/g) || []).length;
    const gs = l => /goose/.test(l);
    const n = cnt(L[0]);
    if (!gs(L[0])) throw Error('unexpected first line');
    const R = Array(n).fill(0);
    let gp = n;
    R.push(null);
    let T = 0, out = '', a = [];
    const at = k => {
      const i = ((gp - k) % (n + 1) + n + 1) % (n + 1);
      if (k < 1 || k > n) throw Error('unknown duck ' + k);
      return i;
    };
    for (let i = 1; i < L.length; i++) {
      if (!gs(L[i])) {
        a.push(cnt(L[i]));
        continue;
      }
      const op = cnt(L[i]);
      const [N, Y] = a;
      const need = op === 0 ? 0 : [1, 6, 7, 8, 10].includes(op) ? 1 : 2;
      if (a.length !== need)
        throw Error('wrong number of arguments at line ' + (i + 1) + ' op ' + op + ' ' + a.length);
      a = [];
      if (op === 0) {
        if (i !== L.length - 1) throw Error('unexpected end of line');
        return out;
      }
      if (op === 1) {
        out += String.fromCharCode(R[at(N)]);
        continue;
      }
      const x = R[at(N)];
      const sw = v => {
        const j = at(N);
        R[gp] = v;
        R[j] = null;
        gp = j;
      };
      if (op === 2) sw(x + R[at(Y)]);
      else if (op === 3) sw(x - R[at(Y)]);
      else if (op === 4) sw(x * R[at(Y)]);
      else if (op === 5) sw(Math.floor(x / R[at(Y)]));
      else if (op === 7) {
        T = x;
        sw(x);
      } else if (op === 8) {
        const v = T;
        T = 0;
        sw(v);
      } else if (op === 11) sw(Y);
      else throw Error('unknown instruction ' + op);
    }
    throw Error('missing final goose');
  },

  // Dunka!
  'hello-dunka.dunka': source => {
    const values = new Set();
    let out = '';
    for (const line of source.trimEnd().split('\n')) {
      const [, command, list] = mustMatch(line, /^([!D]) ([\d-]+)(?: U)?$/);
      for (const code of list.split('-')) {
        if (command === '!') values.add(code);
        else if (!values.has(code)) throw Error('unknown value ' + code);
        else out += String.fromCharCode(code);
      }
    }
    return out;
  },

  // Deadfuck
  'hello-deadfuck.deadfuck': dialect({ i: '+', d: ',', s: '.', o: '<', O: '>', l: '[', L: ']' }),

  // 掉爆子脑
  'hello-diaobaozinao.diaobaozinao': dialect({ 右: '<', 左: '>', 下: '+', 上: '-', 写: ',', 读: '.', 终: '[', 始: ']' }),

  // DoWhileFuck
  'hello-dowhilefuck.dowhilefuck': source => {
    const cells = {}, starts = [];
    let pointer = 0, out = '';
    for (let i = 0; i < source.length; i++) {
      const x = source[i], value = cells[pointer] || 0;
      if (x === '+') cells[pointer] = value + 1;
      else if (x === '-') cells[pointer] = value - 1;
      else if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '.') out += String.fromCharCode(value);
      else if (x === '[') starts.push(i);
      else if (x === ')') {
        if (value) i = starts.at(-1);
        else starts.pop();
      }
    }
    return out;
  },

  // Dumbf*ck
  'hello-dumbfck.dumbfck': source => {
    const cells = {};
    let pointer = 0, out = '';
    for (const x of source) {
      const value = cells[pointer] || 0;
      if (x === '<') pointer++;
      else if (x === '>') pointer--;
      else if (x === '/') cells[pointer] = (value >> 3 | value << 5) & 255;
      else if (x === '.') cells[pointer] = value ^ 1;
      else if (x === ',') out += String.fromCharCode(value);
    }
    return out;
  },

  // DotSF
  'hello-dotsf.dotsf': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (/\d/.test(x)) stack.push(Number(x));
      else if (x === '+') stack.push(pop() + pop());
      else if (x === '*') stack.push(pop() * pop());
      else if (x === '_') stack.push(stack.at(-1));
      else if (x === ';') out += String.fromCharCode(pop());
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // DigitLang
  'hello-digitlang.digitlang': decimals(/(\d+)\s*/),

  // Diner
  'hello-diner.diner': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const [phrase, digit] of source.matchAll(/A number (\d)|, Extra pickles|, Make it Bigger|That's all\.|\w+/g)) {
      if (digit) stack.push(Number(digit));
      else if (phrase === 'Uh') stack.push(pop() + pop());
      else if (phrase === 'and') stack.push(pop() * pop());
      else if (phrase === ', Extra pickles') stack.push(stack.at(-1));
      else if (phrase === ', Make it Bigger') out += String.fromCharCode(pop());
      else if (phrase === "That's all.") return out;
      else throw Error('unknown words ' + phrase);
    }
    throw Error('the program does not end');
  },

  // derpcode
  'hello-derpcode.derpcode': source => {
    const cells = Array(source.length).fill('0');
    let pointer = 0, out = '';
    for (const word of source.trim().split(/\s+/)) {
      if (word === 'herp') cells[pointer] = cells[pointer] === '1' ? '0' : '1';
      else if (word === 'derp') pointer++;
      else if (word === 'a-derp') pointer--;
      else if (word === '.') out += fromBits(cells.slice(pointer, pointer + 8).join(''), 8);
      else throw Error('unknown word ' + word);
    }
    return out;
  },

  // Dipole
  'hello-dipole.dipole': source => {
    const cells = [0, 0];
    let out = '';
    for (const x of source.replace(/\s/g, '')) {
      const sum = (cells[0] + cells[1]) % 256;
      if (x === 'N') cells[0] = (cells[0] + 1) % 256;
      else if (x === 'S') cells[1] = (cells[1] + 255) % 256;
      else if (x === '>') cells[0] = sum;
      else if (x === '<') cells[1] = sum;
      else if (x === 'O') out += String.fromCharCode(cells[0]);
      else if (x === 'Q') out += String.fromCharCode(cells[1]);
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // Do-code
  'hello-do-code.docode': source => {
    let value = 0, out = '';
    for (const line of source.trim().split('\n')) {
      const [, instruction] = mustMatch(line, /^do \(([-+a-z]+)\)$/);
      if (instruction === '+i') value = (value + 1) % 256;
      else if (instruction === '-i') value = (value + 255) % 256;
      else if (instruction === 'pra') out += String.fromCharCode(value);
      else throw Error('unsupported instruction ' + instruction);
    }
    return out;
  },

  // .:iI1l|!¡
  'hello-dots-and-lines.dotline': dialect({ '.': '>', ':': '<', i: '+', I: '-', '|': '.', '!': ',', l: '[', 1: ']' }),

  // Deaddih
  'hello-deaddih.deaddih': builtIn('w'),

  // DDDD
  'hello-dddd.dddd': captured(/^N(.*)\}J\n$/),

  // Disan Count Pesudocode
  'hello-disan-count-pseudocode.dcp': captured(/^print "(.*)"\n$/),

  // 📀
  'hello-dvd.dvd': source => mustMatch(source, /^Create (?<file>.+)\nWRITE "(.*)" \k<file>\nREAD \k<file>\n$/)[2],

  // Delta Salein Å
  'hello-delta-salein-a.dsa': source => {
    const [, program] = mustMatch(source, /^άδဆå(.*)\n$/);
    // the numbers are written with the Burmese digits
    return decimals(/ω(\d+)ǫ/)(program.replace(/[၀-၉]/g, digit => digit.charCodeAt(0) - 0x1040));
  },

  // Dumb self-modifying language
  'hello-dumb-self-modifying-language.dumbself': source => brainfuck(source),

  // Desrever
  'hello-desrever.desrever': captured(/^\{\n    ;\("(.*)"\)print\n\} \(\)main func\n$/),

  // $replacement
  'hello-dollar-replacement.dreplacement': captured(/^\$(.*)\[halt\]\n$/),

  // D♭♭
  'hello-d-double-flat.dflatflat': captured(/^#include <stdio\.h>\nint main\(\) \{\n   printf\("(.*)"\);\n   return 0;\n\}\n$/),

  // definition
  'hello-definition.definition': captured(/^def main\(\): print\("(.*)"\);\nrun\(main\)\n$/),

  // Dont
  'hello-dont.dont': decimals(/OUTPUT (\d+)\n?/),

  // Deadfish 2
  'hello-deadfish-2.deadfish2': accumulator({ increment: 'i', decrement: 'd', print: 'c' }),

  // doEverything();
  'hello-doeverything.doeverything': captured(/^b\((.*)\);\n$/),

  // Dog (BobSoftOfficial)
  'hello-dog-bobsoftofficial.dogbob': decimals(/1\ndog\n0\n(\d+)\n?/),

  // Doggo
  'hello-doggo.doggo': captured(/^label (.*)\n$/),

  // Diabetes mellitus
  'hello-diabetes-mellitus.diabetesm': captured(/^print '(.*)'\n$/),

  // Deadfish+
  'hello-deadfish-plus.dfplus': source => {
    const stack = [], pop = popFrom(stack);
    let value = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === 'i') value++;
      else if (x === 'd') value--;
      else if (x === 's') value *= value;
      else if (x === 'c') value = 0;
      else if (x === 'o') stack.push(value);
      else if (x === 'p') out += String.fromCharCode(pop());
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // DeathScript
  'hello-deathscript.deathscript': captured(/^output (.*)\n$/),

  // Deadgirlfriend
  'hello-deadgirlfriend.deadgirlfriend': captured(/^yurikago kara\nwhen i'm alone, i can still recall "(.*)"\nhakaba made\n$/),

  // Dream Island
  'hello-dream-island.dreamisland': source => {
    // The first line is decorative. Each scene is a list of lines spoken by the characters.
    const [, ...lines] = source.trimEnd().split('\n');
    let out = '';
    for (let i = lines.indexOf('Scene 1:') + 1; i < lines.length; i++) {
      const [, speech] = mustMatch(lines[i], /^  [A-Z][\w ]*: (.+)$/);
      const said = speech.match(/^I have to say (.*)$/), next = speech.match(/^Then we must continue to (Scene \d+)!$/);
      if (speech === 'Announcer, let me buy Dream Island!') return out;
      if (said) out += said[1];
      else if (next) i = lines.indexOf(next[1] + ':');
      else if (!/^If you're so smart, \w+, tell me your message!$/.test(speech)) throw Error('unknown speech');
    }
    throw Error('missing end');
  },

  // Deadbird
  'hello-deadbird.deadbird': accumulator({ increment: 'i', decrement: 'd', print: 'c' }),

  // DCL (dimensional chain language)
  'hello-dcl-esolang.dcllang': captured(/^DIMENSION,main,nodein\(in1\),nodeout\(out1\)\.\{\n nodeout\.write\("(.*)"\)\.\n\}\n$/),

  // DBR
  'hello-dbr.png': file => {
    const commands = {
      '7f7f7f': '>', b97a57: '<', '3f48cc': '+', ed1c24: '-', a349a4: '+'.repeat(10), c8bfe7: '-'.repeat(10), ff7f27: '.',
    };
    // 7092be stops the program.
    const colors = readPng(file).pixels.flat(), end = colors.indexOf('7092be');
    return brainfuck(colors.slice(0, end < 0 ? colors.length : end).map(color => {
      if (!(color in commands)) throw Error('unknown color ' + color);
      return commands[color];
    }).join(''));
  },

  // Do-if
  'hello-do-if.doif': captured(/^PRINT \{'(.*)'\}\n$/),

  // Dots
  'hello-dots.dotslang': captured(/^\.\.:(.*);\n\.;\n$/),

  // Duck
  'hello-duck.ducklang': captured(/^\[(.*)\]`<=`!`\n$/),

  // Deadfish 3
  'hello-deadfish-3.deadfish3': accumulator({ increment: 'i', decrement: 'd', print: 'c' }),

  // Definer
  'hello-definer.definer': captured(/^constants:\ndefinitions:\ncode:\n   (.*)\n$/),
};
