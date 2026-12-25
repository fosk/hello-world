'use strict';
// Interpreters for the programs in esolang/p. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, reversedString, repeated, codeList, fromBits,
  popFrom, builtIn, atomicNumber, matchBrackets, brainfuck, dialect, accumulator,
} = require('../lib/helpers.js');
const readPng = require('../lib/png.js');

module.exports = {
  // Pab
  'hello-pab.pab': sequence(/(.)Ȣ/, m => m[1]),

  // Packlang
  'hello-packlang.packlang': source =>
    decimals(/ {4}charPut\((\d+)\);(?:\n|$)/)(
      mustMatch(
        source,
        /^Package : IO \{\n {2}Integer main \{\n((?: {4}charPut\(\d+\);\n)+) {4}0;\n {2}\}\n\} helloWorld;$/
      )[1]
    ),

  // Pairpointing
  'hello-pairpointing.pairpointing': source => {
    const bits = {}, lines = source.replace(/ ~ .*$/gm, '').split('\n'), output = lines.pop();
    for (const line of lines) {
      const m = mustMatch(line, /^(\w) = ((?:[01], ){8});$/);
      bits[m[1]] = m[2].replace(/, /g, '');
    }
    const names = mustMatch(output, /^output ((?:\w,)+);$/)[1].split(',').slice(0, -1);
    return fromBits(names.map(name => bits[name]).join(''), 8, true);
  },

  // Pancake Stack
  'hello-pancake-stack.pancakestack': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const line of mustMatch(source, /^([^]*)\nEat all of the pancakes!$/)[1].split('\n')) {
      const adjective = line.match(/^Put this (\w+) pancake on top!$/);
      if (adjective) stack.push(adjective[1].length);
      else if (line === 'Put another pancake on top!') stack.push(stack.at(-1));
      else if (line === 'Put the top pancakes together!') stack.push(pop() + pop());
      else if (line === 'Take from the top pancakes!') stack.push(pop() - pop());
      else if (line === 'Flip the pancakes on top!') stack.push(pop(), pop());
      else if (line === 'Eat the pancake on top!') pop();
      else if (line === 'Put butter on the pancakes!') stack.push(pop() + 1);
      else if (line === 'Take off the butter!') stack.push(pop() - 1);
      else if (line === 'Put syrup on the pancakes!') stack.push(...stack.splice(0).map(x => x + 1));
      else if (line === 'Take off the syrup!') stack.push(...stack.splice(0).map(x => x - 1));
      else if (line === 'Show me a pancake!') out += String.fromCharCode(stack.at(-1));
      else throw Error('unknown command ' + line);
    }
    return out;
  },

  // (?!)
  'hello-paren-question-bang.pqb': source =>
    source.split(' ').map(s => {
      const m = s.match(/^(\?+)\((\?+)\)(\?*)!\(!\)$/);
      return String.fromCodePoint(m[1].length * m[2].length + m[3].length);
    }).join(''),

  // Parenthesis Hell
  'hello-parenthesis-hell.parenthesishell': source => {
    const s = source.replace(/[^()]/g, '');
    let i = 0;
    const pr = () => {
      const l = [];
      i++;
      while (s[i] === '(') l.push(pr());
      if (s[i] !== ')') throw Error('unmatched parenthesis');
      i++;
      return l;
    };
    const e = pr();
    if (i !== s.length) throw Error('unexpected content at the end');
    if (e[0].length) throw Error('expected a quote');
    let l = e.slice(1), b = '';
    while (l.length) {
      if (l.length === 1 && l[0].length) {
        b += '1';
        l = l[0];
      } else if (!l[0].length) {
        b += '0';
        l = l.slice(1);
      } else throw Error('pair with something after it');
    }
    return fromBits(b.slice(0, b.length - b.length % 8), 8);
  },

  // Parenthetic
  'hello-parenthetic.p': source => {
    const s = source.replace(/[^()]/g, '');
    let i = 0;
    const pr = () => {
      const l = [];
      i++;
      while (s[i] === '(') l.push(pr());
      if (s[i] !== ')') throw Error('unmatched parenthesis');
      i++;
      return l;
    };
    const tx = l => '(' + l.map(tx).join('') + ')';
    const E = {
      '()': 'lambda', '()()': 'define', '(())': 'plus', '(()())': 'minus', '()(())': 'mult', '(())()': 'div',
      '(())(())()': 'char', '(())()(())': 'string', '((()))': []
    };
    const isS = l => l.length && !l[0].length;
    const isN = l => l.length && l[0].length === 1 && !l[0][0].length;
    const nm = l => l.slice(1).map(tx).join('');
    const ev = l => {
      if (isS(l)) {
        const n = nm(l);
        if (!(n in E)) throw Error('unknown symbol ' + n);
        return E[n];
      }
      if (isN(l)) return tx(l).match(/\(/g).length - 3;
      const f = ev(l[0]);
      const a = l.slice(1);
      if (f === 'define') {
        E[nm(a[0])] = ev(a[1]);
        return undefined;
      }
      const v = a.map(ev);
      if (f === 'plus')
        return v.slice(1).reduce(
          (x, y) => {
            if (typeof x !== typeof y) throw Error('unexpected types');
            return x + y;
          },
          v[0]
        );
      if (f === 'mult') return v.reduce((x, y) => x * y, 1);
      if (f === 'minus') return v[0] - v[1];
      if (f === 'char') return String.fromCharCode(v[0]);
      throw Error('unknown function ' + f);
    };
    let out = '';
    while (i < s.length) {
      const v = ev(pr());
      if (v !== undefined) out += v + '\n';
    }
    return out;
  },

  // pbrain
  'hello-pbrain.pbrain': source => brainfuck(mustMatch(source, /^\((.*)\):$/)[1]),

  // PDA-er
  'hello-pda-er.pdaer': source => {
    const [a, b] = source.replace(/\s/g, '').split('!');
    const st = {}, acc = {};
    let cur, first;
    for (const m of a.matchAll(/(\.\.?)([01]+)\.|-([01]*)-([01]*)-([01]*)-([01]+)-/g)) {
      if (m[2]) {
        cur = m[2];
        first = first || cur;
        st[cur] = st[cur] || [];
        if (m[1] === '..') acc[cur] = 1;
      } else {
        if (m[3] || m[4] || m[5]) throw Error('missing transition');
        st[cur].push(m[6]);
      }
    }
    const want = parseInt(b.match(/\.([01]*)\./)[1] || '1', 2);
    let L = [[first]], n = 0;
    for (let k = 0; k < 20; k++) {
      const N = [];
      for (const p of L) {
        const e = p[p.length - 1];
        if (acc[e] && ++n === want) return p.map(x => String.fromCharCode(parseInt(x, 2))).join('');
      }
      for (const p of L) for (const t of st[p[p.length - 1]]) N.push([...p, t]);
      L = N;
    }
    throw Error('not found: ' + n);
  },

  // PDAsephone
  'hello-pdasephone.pdasephone': literals(/"(.)\./),

  // 嘭！哐！叮！呲！咣！+
  'hello-peng-kuang-ding-ci-guang-plus.pkdcg': accumulator({
    increment: '嘭', decrement: '哐', square: '叮', print: '咣', skip: '！'
  }),

  // Pep & Chz
  'hello-pep-and-chz.pepandchz': dialect(
    { rebeca: '>', petey: '<', peep: '+', chaz: '-', gery: '.', peeper: '[', plopers: ']' },
    'word'
  ),

  // Pepe
  'hello-pepe.pepe': source => {
    let saved = '', out = '';
    for (const word of source.split(/\s+/)) {
      if (word === 'reee') {
        out += saved;
        continue;
      }
      const m = mustMatch(word, /^r([eE])e([eE]{7})$/);
      const letter = String.fromCharCode(parseInt(m[2].replace(/E/g, '1').replace(/e/g, '0'), 2));
      if (m[1] === 'E') saved = letter;
      else out += letter;
    }
    return out;
  },

  // Pewlang
  'hello-pewlang.pewlang': dialect({ pew: '>', Pew: '<', pEw: '+', peW: '-', pEW: '.', PeW: '[', PEW: ']' }, 'word'),

  // PhD
  'hello-phd.txt': source => {
    const s = source.replace(/\s/g, '');
    let out = '';
    const st = [];
    for (const x of s) {
      if (x === '0') st.push(0);
      else if (x === '~') st.push(1 - st.pop());
      else if (x === '*') {
        if (st.pop() !== 1) throw Error('unexpected input');
        out += st.pop();
      } else throw Error('unexpected ' + x);
    }
    return fromBits(out, 8, 1);
  },

  // Phi
  'hello-phi.phi': source => brainfuck(mustMatch(source, /^[-+.,<>[\]\s]+$/)[0]),

  // Pico
  'hello-pico.pico': source => {
    const table = {
      '[[[]][[]]]': '-', '[[[]][[[]]]]': '+', '[[[[]]][]]': '<', '[[[[[]]]][]]': '>',
      '[[[[[[]]]]][[[]]]]': '.', '[[[[[[[]]]]]][[[]]]]': ',', '[[][[[]][[]]': '[', ']]': ']'
    };
    let program = '';
    for (let i = 0; i < source.length;) {
      const word = Object.keys(table).find(x => source.startsWith(x, i));
      if (!word) throw Error('unknown brackets at ' + i);
      program += table[word];
      i += word.length;
    }
    return brainfuck(program);
  },

  // Pieces
  'hello-pieces.pieces': source => {
    // each piece of the puzzle is four rows high: its value counts the tabs and the hollows on its sides
    const width = Math.max(...source.split('\n').map(row => row.length));
    const rows = ['', ...source.split('\n'), '', ''].map(row => row.padEnd(width));
    // in the rows from 1 to 4 a piece is a run of the same character; spaces are hollows
    const [top, second, third, bottom] = rows.slice(1, 5).map(row => {
      const runs = [];
      [...row].forEach((character, x) => {
        if (character === ' ') return;
        const last = runs.at(-1);
        if (last?.character === character) {
          last.right = x;
          last.count++;
        } else runs.push({ character, left: x, right: x, count: 1 });
      });
      return runs;
    });
    const commands = [[4, '>'], [6, '<'], [8, '+'], [10, '-'], [12, '.'], [14, ','], [16, '['], [20, ']']];
    let previous = -1;
    return brainfuck(
      top.map(({ character, left, right, count }, i) => {
        const sides = [second[i], third[i]], size = right - left + 1;
        if ([...sides, bottom[i]].some(run => run?.character !== character))
          throw Error('mixed characters in piece ' + i);
        if (bottom[i].left !== left || bottom[i].right !== right || left !== previous + 1)
          throw Error('uneven base of piece ' + i);
        if (sides.some(run => run.count !== run.right - run.left + 1)) throw Error('hole in piece ' + i);
        previous = right;
        const tabs = row => [...rows[row].slice(left, right + 1)].filter(x => x === character).length;
        const value =
          sides.filter(run => run.left !== left).length +
            2 * (size - count + tabs(0)) +
            3 * sides.filter(run => run.right !== right).length +
            4 * (size - bottom[i].count + tabs(5));
        const command = value > 0 && commands.find(([limit]) => value <= limit);
        if (!command) throw Error('unexpected value of piece ' + i);
        return command[1];
      }).join('')
    );
  },

  // pigs
  'hello-pigs-warzokernst135.pigs': source => {
    const u = [0];
    let k = 0, o = {};
    for (const x of source.replace(/\s/g, '')) {
      if (x === 'p') u[k] += 10;
      else if (x === 'i') u[k]--;
      else if (x === 'g') {
        u.push(0);
        k++;
      } else if (x === 's') o[k] = String.fromCharCode(u[k]);
      else throw Error('unexpected ' + x);
    }
    return u.map((v, i) => o[i] === undefined ? String(v) : o[i]).join('');
  },

  // PIGS
  'hello-pigs.pigs': sequence(/#([01]+)((?:P0)+)/, m =>
    String.fromCharCode(parseInt(m[1], 2)).repeat(m[2].length / 2)),

  // Pineapple on Pizza
  'hello-pineapple-on-pizza.pineappleonpizza': dialect(
    {
      'Pineapple and Ham': '>', 'Cheese and Ham': '<', 'Mushrooms and Sauce': '+',
      'Pineapple and Cheese': '-', 'Pineapple and Mushrooms': '.', 'Sauce and Ham': ',',
      'Cheese and Sauce': '[', 'Mushrooms and Ham': ']'
    },
    'line'
  ),

  // PingPong
  'hello-pingpong.pingpong': source => {
    const s = [];
    let out = '';
    for (let i = 0; i < source.length; i++) {
      const x = source[i];
      if (x === '$') s.push(source[++i]);
      else if (x === '.') {
        if (!s.length) throw Error('empty stack');
        out += s.pop();
      } else if (x === '@') return out;
      else if (x === ' ');
      else if (/[a-zA-Z]/.test(x)) s.push(x);
      else throw Error('unexpected ' + x);
    }
    throw Error('missing @');
  },

  // Piquant
  'hello-piquant.piquant': source => {
    const m = mustMatch(source, /^\[(.*)\]\n\{A0 == 72; qA0:(\d+); A0 = 0\}$/);
    return codeList(m[1]).slice(0, +m[2] + 1);
  },

  // Pit
  'hello-pit.pit': source => {
    const m = [0, 0, 0, 0];
    const S = [];
    let end = false;
    for (const l of source.split('\n')) {
      const t = l.trim();
      if (!t || t[0] === '~') continue;
      const [a, b] = t.split(/\s+/);
      if (end) throw Error('code after OFF');
      if (a === 'NOT') m[+b] ^= 1;
      else if (a === 'SND') S.push([+b, m[+b]]);
      else if (a === 'OFF') end = true;
      else throw Error('unexpected ' + a);
    }
    if (!end) throw Error('missing OFF');
    let out = '', i = 0;
    const ex = (p, v) => {
      const x = S[i++];
      if (!x || x[0] !== p || x[1] !== v) throw Error('unknown signal ' + i + ' ' + JSON.stringify(x));
    };
    while (i < S.length) {
      ex(1, 1);
      ex(0, 0);
      ex(0, 0);
      ex(0, 0);
      let b = '';
      for (let k = 0; k < 8; k++) {
        ex(1, 1);
        const x = S[i++];
        if (x[0] !== 2) throw Error('unexpected data at ' + i);
        b += x[1];
      }
      ex(0, 0);
      out += String.fromCharCode(parseInt(b, 2));
    }
    return out;
  },

  // pith
  'hello-pith.ph': source => {
    const N = [];
    let out = '';
    for (const m of source.matchAll(/:(\d+)|&(\d*)|(\|)|(\S)/g)) {
      if (m[1]) N.push(+m[1]);
      else if (m[3]) out += String.fromCharCode(N.pop());
      else if (m[4]) throw Error('unknown command ' + m[4]);
      else {
        const t = N[N.length - 1];
        for (let i = 0; i < +(m[2] || 1); i++) N.push(t);
      }
    }
    return out;
  },

  // Pizza Delivery
  'hello-pizza-delivery.pizzadelivery': source => {
    const G = {};
    let x = 0, y = 0, out = '';
    for (let i = 0; i < source.length; i++) {
      const a = source[i];
      if (/[0-9A-F]/.test(a)) {
        let j = i;
        while (/[0-9A-F]/.test(source[j] || '')) j++;
        const v = parseInt(source.slice(i, j), 16);
        if (v > 255) throw Error('unexpected value');
        G[x + ',' + y] = v;
        i = j - 1;
        continue;
      }
      const mv = ({ w: [0, -1], a: [-1, 0], s: [0, 1], d: [1, 0], q: [-1, -1], e: [1, -1], z: [-1, 1], c: [1, 1] })[a];
      if (mv) {
        x += mv[0];
        y += mv[1];
        if (x < 0 || y < 0 || x > 15 || y > 15) throw Error('out of range');
      } else if (a === '`') out += String.fromCharCode(G[x + ',' + y] || 0);
      else if (a === '.') return out;
      else if (/[\/\\\s]/.test(a));
      else throw Error('unknown command ' + a);
    }
    throw Error('missing .');
  },

  // Planes
  'hello-planes.planes': source => {
    const s = [];
    let out = '';
    for (let i = 0; i < source.length; i++) {
      const x = source[i];
      if (x === "'") s.push(source.charCodeAt(++i));
      else if (x === '.') {
        if (!s.length) throw Error('empty stack');
        out += String.fromCharCode(s.pop());
      } else if (x === '-') {
        const b = s.pop(), a = s.pop();
        s.push(a - b);
      } else if (x === '(') s.push(40);
      else if (x === 'H') return out;
      else throw Error('unexpected ' + x);
    }
    throw Error('unexpected end');
  },

  // Plea
  'hello-plea.plea': source => {
    const M = [];
    let n;
    for (const m of source.matchAll(/let (?:h(?:@(\d+))? = (\d+)|lng of h\[\] = (\d+)) then/g)) {
      if (m[3]) n = +m[3];
      else M[+(m[1] || 0)] = +m[2];
    }
    if (M.length !== n) throw Error('unexpected length');
    return M.map(x => String.fromCharCode(x)).join('');
  },

  // plts
  'hello-plts.plts': source => literals(/\?(.)/)(mustMatch(source, /^(.*)#$/)[1]),

  // ±
  'hello-plus-minus.plusminus': repeated(/(\d+)(\?+)\s*(?:\*0\+)?/),

  // PlusOrOutput
  'hello-plusoroutput.plusoroutput': source => brainfuck(mustMatch(source, /^[+.]+$/)[0]),

  // ++brainfuck++
  'hello-plusplus-brainfuck-plusplus.ppbfpp': dialect({
    '>': '>', '<': '<', '+': '+', '-': '-', '.': '.', '{': '[', '}': ']'
  }),

  // ++Ↄ
  'hello-plusplus-reversed-c.pprc': source => {
    const t = source.trim().split(/\s+/).reverse().join('\n');
    const m = mustMatch(t, /^#include<iostream>\nint\nmain\(\)\{\nstd::cout<<"((?:[^"\\]|\\.)*)";\n\}$/);
    const s = m[1];
    let out = '';
    for (let i = 0; i < s.length; i++) {
      if (s[i] !== '\\') {
        out += s[i];
        continue;
      }
      i++;
      if (s[i] === 'n') out += '\n';
      else if (s[i] === 'x') {
        let h = '';
        while (/[0-9a-fA-F]/.test(s[i + 1] || '')) h += s[++i];
        if (h.length !== 2) throw Error('unexpected hexadecimal number ' + h);
        out += String.fromCharCode(parseInt(h, 16));
      } else throw Error('unexpected ' + s[i]);
    }
    return out;
  },

  // PoGo
  'hello-pogo.pogo': builtIn('wo'),

  // PointerB
  'hello-pointerb.pointerb': source => {
    const M = [...source].map(x => x.codePointAt(0));
    let ip = 0, out = '';
    const s = [];
    const pop = () => {
      if (!s.length) throw Error('empty stack');
      return s.pop();
    };
    for (let k = 0; k < 1e5; k++) {
      if (ip >= M.length) throw Error('out of range');
      const x = String.fromCodePoint(M[ip++]);
      if (x === '0' || x === '1') s.push(+x);
      else if (x === '4') {
        const a = ip + pop();
        if (M[a] === undefined) throw Error('out of memory');
        s.push(M[a]);
      } else if (x === '8') s.push(pop() + pop());
      else if (x === 'e') {
        const a = pop();
        s.push(a, a);
      } else if (x === 'O') ip += pop();
      else if (x === 'W') out += String.fromCodePoint(pop());
      else if (x === '#') {
        const j = M.indexOf(10, ip);
        if (j < 0) throw Error('missing line feed');
        ip = j + 1;
      } else if (x === 'P') {
        if (pop() !== 0) throw Error('unexpected output');
        return out;
      } else throw Error('unknown instruction ' + x);
    }
    throw Error('step limit');
  },

  // *lang
  'hello-pointerlang.pointerlang': sequence(/(?:new \*.;|out (.);)\s*/, m => m[1] || ''),

  // PointerTape
  'hello-pointertape.pointertape': source => {
    const A = [];
    const re = /p(\d+)|"(.)"/y;
    const s = source.slice(1, -1);
    let i = 0;
    while (i < s.length) {
      re.lastIndex = i;
      const m = re.exec(s);
      if (!m) throw Error('unexpected ' + s.slice(i, i + 5));
      A.push(m[1] !== undefined ? { p: +m[1] } : m[2]);
      i = re.lastIndex;
      if (i < s.length) {
        if (s[i] !== ',') throw Error('missing comma');
        i++;
      }
    }
    return A.filter(x => x.p !== undefined).map(x => A[x.p]).join('');
  },

  // Pointing
  'hello-pointing.pointing': sequence(/outputChar\((\d+)\) \[(.)\]\s*/, m => {
    if (String.fromCharCode(+m[1]) !== m[2]) throw Error('unexpected ' + m[0]);
    return m[2];
  }),

  // Pointless.
  'hello-pointless.pointless': source => {
    const b = mustMatch(source, /^([01\s]+)_\.$/)[1].replace(/\s/g, '');
    if (b.length % 8) throw Error('unexpected content at the end');
    return b.match(/.{8}/g).map(x => String.fromCharCode(parseInt([...x].reverse().join(''), 2))).join('');
  },

  // Pointstack
  'hello-pointstack.pointstack': source => {
    const s = [];
    let out = '';
    const pop = () => {
      if (!s.length) throw Error('empty stack');
      return s.pop();
    };
    for (const x of source) {
      if (x === '!') s.push(0);
      else if (x === '^') s.push(pop() + 1);
      else if (x === '_') s.push(pop() - 1);
      else if (x === '+') s.push(pop() + pop());
      else if (x === '*') s.push(pop() * pop());
      else if (x === '.') out += String.fromCharCode(pop());
      else if (x === ':') {
        const a = pop();
        s.push(a, a);
      } else if (/\s/.test(x));
      else throw Error('unexpected ' + x);
    }
    if (s.length) throw Error('unexpected content at the end');
    return out;
  },

  // Pointy
  'hello-pointy.pointy': source => {
    const m = {};
    let out = '';
    for (const l of source.split('\n')) {
      let x;
      if (x = l.match(/^CPY (\d+) (\d)$/)) m[x[2]] = +x[1];
      else if (x = l.match(/^OUT \*(\d)$/)) out += String.fromCodePoint(m[x[1]]);
      else if (x = l.match(/^OUT (\d+)$/)) out += String.fromCodePoint(+x[1]);
      else throw Error('unknown command ' + l);
    }
    return out;
  },

  // Poohbear
  'hello-poohbear.pb': source => {
    const m = {};
    let p = 0, q = 0, out = '', steps = 0;
    const st = [], J = {};
    for (let i = 0; i < source.length; i++) {
      if (source[i] === 'W') st.push(i);
      if (source[i] === 'E') {
        const a = st.pop();
        if (a === undefined) throw Error('unmatched E');
        J[a] = i;
        J[i] = a;
      }
    }
    if (st.length) throw Error('unmatched W');
    const g = () => m[p] || 0;
    const s = v => {
      m[p] = (Math.trunc(v) % 256 + 256) % 256;
    };
    for (let i = 0; i < source.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = source[i];
      if (x === '+') s(g() + 1);
      else if (x === '-') s(g() - 1);
      else if (x === '>') p++;
      else if (x === '<') {
        if (--p < 0) throw Error('left end of the tape');
      } else if (x === 'c') q = g();
      else if (x === 'p') s(q);
      else if (x === 'W') {
        if (!g()) i = J[i];
      } else if (x === 'E') {
        if (g()) i = J[i];
      } else if (x === 'P') out += String.fromCharCode(g());
      else if (x === 'N') out += g();
      else if (x === 'T') s(g() * 2);
      else if (x === 'Q') s(g() * g());
      else if (x === 'U') s(Math.sqrt(g()));
      else if (x === 'L') s(g() + 2);
      else if (x === 'I') s(g() - 2);
      else if (x === 'V') s(g() / 2);
      else if (x === 'A') s(g() + q);
      else if (x === 'B') s(g() - q);
      else if (x === 'Y') s(g() * q);
      else if (x === 'D') s(g() / q);
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // PopFuck
  'hello-popfuck.popfuck': source => {
    let n = 0, out = '';
    for (const x of source) {
      if (x === '0') n += 10;
      else if (x === '5') n += 5;
      else if (x === '+') n++;
      else if (x === '>') {
        out += String.fromCharCode(n);
        n = 0;
      } else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // Pops Are Overrated
  'hello-pops-are-overrated.popsareoverrated': sequence(/€(\d+)(%?)(O+)/, m => {
    if (m[3].length !== (m[2] ? 2 : 1)) throw Error('empty stack');
    return String.fromCharCode(+m[1]).repeat(m[3].length);
  }),

  // Ports
  'hello-ports.ports': source => {
    let b = '', n = 0;
    const s = source.replace(/#.*$/gm, '').replace(/\s/g, '');
    const m = mustMatch(s, /^m\*(.*)of-(\d+)\.\2\*$/);
    const re = /o([01])-(\d+)\.(\d+)\*/y;
    let i = 0;
    while (i < m[1].length) {
      re.lastIndex = i;
      const q = re.exec(m[1]);
      if (!q || +q[2] !== ++n || +q[3] !== n) throw Error('unknown port ' + n);
      b += q[1];
      i = re.lastIndex;
    }
    return b.match(/.{8}/g).map(x => String.fromCharCode(parseInt(x, 2))).join('');
  },

  // Posthumousfuck
  'hello-posthumousfuck.posthumousfuck': dialect({ 文: '>', 武: '<', 德: '+', 景: '-', 纣: '.', 怀: '[', 炀: ']' }),

  // PRG
  'hello-prg.prg': source => {
    const m = { TEN: 10, TWO: 2, ONE: 1, SIX: 6 };
    const L = source.split('\n');
    const ev = t => {
      const x = t.shift();
      const f = ({
        SUB: (a, b) => a - b,
        ADD: (a, b) => a + b,
        MUL: (a, b) => a * b,
        POW: (a, b) => a ** b,
      })[x];
      if (f) {
        const a = ev(t), b = ev(t);
        return f(a, b);
      }
      if (!(x in m)) throw Error('unknown command ' + x);
      return m[x];
    };
    let out = '', arr = false;
    for (const l of L) {
      const t = l.trim().split(/\s+/);
      if (t[0] === 'SET') {
        t.shift();
        const k = t.shift();
        m[k] = ev(t);
      } else if (t[0] === 'PUT') arr = true;
      else if (t[0] === 'END') arr = false;
      else if (arr) out += String.fromCodePoint(ev(t));
    }
    return out;
  },

  // Print Function Deluxe
  'hello-print-function-deluxe.pfd': source => source.replace(/p/g, ''),

  // Print
  'hello-print.print': source => source.replace(/p/g, ''),

  // Protogen
  'hello-protogen.protogen': source => {
    let value = 0;
    return sequence(/(02|41|2E|00) ([0-9A-F]{2}) 00 00(?:\n|$)/, ([, operation, operand]) => {
      if (operation === '41') value = parseInt(operand, 16);
      return operation === '2E' ? String.fromCharCode(value) : '';
    })(source);
  },

  // PSTF
  'hello-pstf.pstf': source =>
    brainfuck(mustMatch(source, /^=== -Change to \[BFInfinity\]- ===\n([-+.<>[\]\s]*)\n=== END ===$/)[1]),

  // Punctuation
  'hello-punctuation.punctuation': source => {
    const m = {};
    let out = '';
    const s = source.replace(/#[^#]*#/g, '');
    if (s.includes('#')) throw Error('unclosed comment');
    for (const t of s.split(';').map(x => x.trim()).filter(Boolean)) {
      let r;
      if (r = /^\[(\d+)\] << (-+)$/.exec(t)) m[r[1]] = 2 ** (r[2].length - 1);
      else if (r = /^\[(\d+)\] < (-+)$/.exec(t)) m[r[1]] += 2 ** (r[2].length - 1);
      else if (r = /^\[(\d+)\] << \[(\d+)\]$/.exec(t)) m[r[1]] = m[r[2]];
      else if (r = /^\[(\d+)\] >$/.exec(t)) out += String.fromCharCode(m[r[1]]);
      else throw Error('unexpected ' + t);
    }
    return out;
  },

  // Punktuation
  'hello-punktuation.punktuation': reversedString(/^:>”([^”]*)”(\.+);$/),

  // Purl
  'hello-purl.purl': source => {
    // each row is a character, where knit stitches are ones and purl stitches are zeros
    const rows = source.split('\n'), drops = mustMatch(rows.pop(), /^DROP(?: DROP)*$/)[0].split(' ');
    if (drops.length !== rows.length) throw Error('unexpected number of prints');
    return rows.reverse().map(row => {
      const stitches = mustMatch(row, /^((?:[KP]\d )+)EOR$/)[1];
      return String.fromCharCode(
        parseInt(sequence(/([KP])(\d)(?: |$)/, m => (m[1] === 'K' ? '1' : '0').repeat(m[2]))(stitches), 2)
      );
    }).join('');
  },

  // PUSH
  'hello-push.txt': source => {
    const q = [];
    const s = source.replace(/\[[^\]]*\]/g, '').replace(/\s/g, '');
    const m = mustMatch(s, /^((?:PUSH:\d+;)+)DO;PULL;WHILE;$/);
    for (const x of m[1].matchAll(/PUSH:(\d+);/g)) q.push(+x[1]);
    let out = '';
    do {
      out += String.fromCharCode(q.shift());
    } while (q.length);
    return out;
  },

  // PZAB
  'hello-pzab.pzab': source => {
    const m = new Uint8Array(256);
    let P0 = 0, P1 = 0, Z = 0, A = 0, B = 0, out = '';
    for (const x of source) {
      if (x === '+') {
        if (P0 < 255) P0++;
      } else if (x === '-') {
        if (P0) P0--;
      } else if (x === '<') {
        if (P1 < 7) P1++;
      } else if (x === '>') {
        if (P1) P1--;
      } else if (x === 'A') A = (m[P0] >> P1) & 1;
      else if (x === 'B') B = (m[P0] >> P1) & 1;
      else if (x === 'a') A = Z;
      else if (x === 'b') B = Z;
      else if (x === 'Z') m[P0] = Z ? m[P0] | (1 << P1) : m[P0] & ~(1 << P1);
      else if (x === '!') Z ^= 1;
      else if (x === '&') Z = A & B;
      else if (x === '|') Z = A | B;
      else if (x === '_') Z = A ^ B;
      else if (x === ';') out += String.fromCharCode(m[P0]);
      else if (/\s/.test(x));
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // P1eq
  'hello-p1eq.p1eq': source => {
    // the assembly of Subleq: a colon after the name of an address, a question mark or nothing for the next one, a dot before the data
    const words = [], names = {};
    for (const line of source.split('\n').map(line => line.replace(/^\s*#.*$/, '').trim()).filter(Boolean)) {
      const parts = line.match(/(?:\w+:)?(?:"[^"]*"|\([^)]*\)|\S+)/g), isData = parts[0] === '.';
      if (isData) parts.shift();
      for (const part of parts) {
        const [, name, value] = mustMatch(part, /^(?:(\w+):)?(.*)$/);
        if (name) names[name] = words.length;
        if (value[0] === '"') words.push(...[...value.slice(1, -1).replaceAll('\\n', '\n')].map(x => x.charCodeAt(0)));
        else if (value) words.push(value);
      }
      if (!isData && parts.length === 2) words.push(words.length + 1);
    }
    const evaluate = (word, at) => {
      if (typeof word === 'number') return word;
      const [, base, change = 0] = mustMatch(word.replace(/[()]/g, ''), /^(-?\w+)([+-]\d+)?$/);
      return (/^-?\d+$/.test(base) ? +base : names[base] ?? mustMatch(base, /^$/)) + +change;
    };
    const memory = words.map(evaluate);
    let out = '';
    for (let i = 0, steps = 0; i >= 0; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      const [a, b, c] = memory.slice(i, i + 3);
      if (b === -1) out += String.fromCharCode(memory[a]);
      const same = b >= 0 && memory[b] === memory[a] + 1;
      if (b >= 0) memory[b] = memory[a] + 1;
      i = same ? c : i + 3;
    }
    return out;
  },

  // Path
  'hello-path.path': source => {
    const lines = source.split('\n'), stack = [];
    let cache = '';
    for (const x of lines[0]) {
      if (/\d/.test(x)) stack.push(+x);
      else if (x === 'q') cache += lines[stack.pop()]; // the lines are counted from zero
      else if (x === '@') return cache;
      else throw Error('unknown command ' + x);
    }
    throw Error('the program never ends');
  },

  // Platts
  'hello-platts.platts': source => {
    // a tag system: the first symbol chooses what to add at the end, then the first two are removed
    const [count, ...lines] = source.trimEnd().split('\n'), rules = {};
    for (const line of lines.slice(0, +count)) rules[line[0]] = [line[1], line.slice(2)];
    let text = lines.slice(+count).join('\n'), printing = false, out = '';
    for (let steps = 0; text.length >= 2; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      const [operator, added] = rules[text[0]] ?? ['|', ''];
      if (operator === '!') break;
      if (operator === '>') printing = !printing;
      else if (printing) out += added;
      text = text.slice(2) + added;
    }
    return out;
  },

  // PNID
  'hello-pnid.pnid': source => {
    const [, text, code] = mustMatch(source, /^"([^"]*)"\^(.*)\n?$/), cells = [...text].map(x => x.charCodeAt(0));
    // after ^ the pointer is again on the first cell
    const commands = code.replaceAll('n', '>').replaceAll('p', '<').replaceAll('(', '[').replaceAll(')', ']').replaceAll('w', '.');
    const jumps = matchBrackets([...commands]);
    let pointer = 0, out = '';
    for (let i = 0; i < commands.length; i++) {
      const x = commands[i];
      if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '.') out += String.fromCharCode(cells[pointer]);
      else if (x === '[' && !cells[pointer] || x === ']' && cells[pointer]) i = jumps[i];
      else if (!'[]'.includes(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // Point
  'hello-point.pnt': source => {
    const [, text, body] = mustMatch(source, /^"([^"]*)"\[([^\]]*)\]\n?$/);
    // the text is pushed from its end, over a zero, and the loop stops there
    const stack = [0, ...[...text].reverse().map(x => x.charCodeAt(0))], pop = popFrom(stack);
    let out = '';
    while (stack.at(-1)) for (const x of body) {
      if (x !== '.') throw Error('unknown command ' + x);
      out += String.fromCharCode(pop());
    }
    return out;
  },

  // PocketBF
  'hello-pocketbf.pocketbf': source => {
    let forward = true, program = '';
    for (const [token] of source.matchAll(/;|=|[+>|]/g)) {
      if (token === '=') forward = !forward;
      else if (token === ';') program += '.';
      else program += { '+': '-+', '>': '<>', '|': '][' }[token][Number(forward)];
    }
    return brainfuck(program);
  },

  // ProgFk
  'hello-progfk.progfk': source => {
    const cells = Array(8 * source.length).fill('0');
    let pointer = 0, out = '';
    for (const x of source.trim()) {
      if (x === '1') pointer++;
      else if (x === '2') pointer--;
      else if (x === '3') cells[pointer] = '0';
      else if (x === '4') cells[pointer] = '1';
      else if (x === '7') out += fromBits(cells.slice(pointer, pointer + 8).join(''), 8);
      else throw Error('unsupported instruction ' + x);
    }
    return out;
  },

  // PlusOrMinus
  'hello-plusorminus.plusorminus': source => {
    let value = 0, out = '';
    for (const x of source) {
      if (x === '+') value = (value + 1) % 256;
      else if (x === '-') {
        out += String.fromCharCode(value);
        value = (value + 255) % 256;
      }
    }
    return out;
  },

  // pP
  'hello-pp-esolang.pp': builtIn('p'),

  // PTotE
  'hello-ptote.ptote': sequence(/([A-Z][a-z]?)\s*/, m => String.fromCharCode(atomicNumber(m[1]) + 9)),

  // ++C+=C++ + ++C;
  'hello-plusplus-c-plus-equals.cpluseq': source => {
    let mode = 0, program = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === 'C') mode = 1 - mode;
      else if (x === '+') program += '-+'[mode];
      else if (x === '=') program += '<>'[mode];
      else if (x === ',') program += '.,'[mode];
      else throw Error('unsupported command ' + x);
    }
    return brainfuck(program);
  },

  // Prelude
  'hello-prelude.prelude': source => {
    // A program with a single voice.
    const stack = [], pop = () => stack.pop() || 0;
    let out = '';
    for (const x of source.replace(/\n$/, '')) {
      if (/\d/.test(x)) stack.push(Number(x));
      else if (x === '+') stack.push(pop() + pop());
      else if (x === '-') stack.push(-pop() + pop());
      else if (x === '!') out += String.fromCharCode(pop());
      else throw Error('unsupported instruction ' + x);
    }
    return out;
  },

  // Purple
  'hello-purple.purple': source => {
    const memory = [...source.replace(/\n$/, '')].map(x => x.charCodeAt(0)), registers = { a: 0, b: 0, i: 0 };
    const read = name => {
      if (name === '1') return 1;
      if (name in registers) return registers[name];
      if (name === 'A' || name === 'B') return memory[registers[name.toLowerCase()]] || 0;
      return undefined;
    };
    let out = '';
    for (let steps = 0; steps < STEP_LIMIT; steps++) {
      const [x, y, z] = [0, 1, 2].map(n => String.fromCharCode(memory[registers.i + n] || 0));
      if (!'abiABo'.includes(x) || read(y) === undefined || read(z) === undefined) return out;
      const value = read(y) - read(z);
      if (x === 'o') out += value > 0 && value < 256 ? String.fromCharCode(value) : '';
      else if (x in registers) registers[x] = value;
      else memory[registers[x.toLowerCase()]] = value;
      registers.i += 3;
    }
    throw Error('step limit');
  },

  // Persistent brainfuck
  'hello-persistent-brainfuck.persistentbf': source => brainfuck(mustMatch(source, /^[^!]*$/)[0]),

  // ++Brainfuck
  'hello-plusplus-brainfuck.ppbf': source => brainfuck(mustMatch(source, /^[-+.\s]*$/)[0]),

  // Poetic
  'hello-poetic-esolang.ptc': source => {
    // words longer than 9 letters give more than one digit
    const digits = [...source.match(/[a-z']+/gi).map(word => {
      const { length } = word.replaceAll("'", '');
      return length === 10 ? '0' : String(length);
    }).join('')].map(Number);
    let program = '';
    for (let i = 0; i < digits.length && digits[i]; i++) {
      if (digits[i] === 9) throw Error('unexpected random value');
      program += '[]+-><.,'[digits[i] - 1].repeat(digits[i] >= 3 && digits[i] <= 6 ? digits[++i] || 10 : 1);
    }
    return brainfuck(program);
  },

  // PNPL
  'hello-pnpl.pnpl': source => {
    let number = BigInt(source.replace(/\s/g, '')), program = '';
    for (let prime = 2n; number > 1n; prime++) {
      let composite = false, exponent = 0;
      for (let i = 2n; i * i <= prime; i++) composite ||= prime % i === 0n;
      if (composite) continue;
      for (; number % prime === 0n; exponent++) number /= prime;
      if (exponent) program += ['>', '<', '+', '-', '[', ']', ',', '.'][exponent - 1];
    }
    return brainfuck(program);
  },

  // PocketFuck
  'hello-pocketfuck.png': file => dialect(
    { '000': '+', '001': '-', '010': '>', '011': '<', 100: ',', 101: '.', 110: '[', 111: ']' }, 3,
  )(readPng(file).pixels.flat().map(color => parseInt(color, 16).toString(2).padStart(24, '0')).join('')),

  // PawPatroler
  'hello-pawpatroler.pawpatroler': builtIn('A'),

  // %
  'hello-percent.percent': builtIn('%%'),

  // Pu
  'hello-pu.pu': builtIn('p'),

  // Pu++
  'hello-pu-plus-plus.pupp': builtIn('p'),

  // ‰
  'hello-per-mille.permille': captured(/^"(.*)"\.\n$/),

  // Psychopaths
  'hello-psychopaths.psychopaths': captured(/^print\("(.*)"\)\n$/),

  // PISW
  'hello-pisw.pisw': captured(/^Fun:\nStr:\n  (.*)\n$/),

  // Passet
  'hello-passet.passet': captured(/^royal_ \/ "(.*)"\nprint\(royal_\)\n$/),

  // PrimeFuck
  'hello-primefuck.primefuck': source => {
    const primes = [];
    for (let i = 2; primes.length < 2000; i++) if (primes.every(prime => i % prime)) primes.push(i);
    let cell = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === 'p') cell = primes[cell];
      else if (x === 'd') cell >>= 1;
      else if (x === '.') out += String.fromCharCode(cell);
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // PaidFuck
  'hello-paidfuck.paidfuck': source => brainfuck(source),

  // PERPLEX
  'hello-perplex.perplex': captured(/^10 EPC\n20 INSCRIBE "(.*)"\n30 CONCLUDE\n$/),

  // Plis
  'hello-plis.plis': captured(/^\?"(.*)"\.\n$/),

  // %m
  'hello-percent-m.percentm': captured(/^([^%]*)$/),

  // Position
  'hello-position.position': captured(/^\^\n(.*)\n$/),

  // 'Python' is not recognized
  'hello-python-is-not-recognized.pinr': literals(/\|(.)/),

  // ParrBF
  'hello-parrbf.parrbf': source => {
    const cells = [];
    let out = '';
    for (const line of source.trimEnd().split('\n')) {
      [...line].forEach((x, column) => {
        const cell = cells[column] ?? 0;
        if (x === '+') cells[column] = (cell + 1) % 256;
        else if (x === '.') out += String.fromCharCode(cell);
        else if (x !== ' ') throw Error('unknown command ' + x);
      });
    }
    return out;
  },

  // Pește mort+
  'hello-peste-mort-plus.pestemortplus': accumulator({ increment: 'c', decrement: 's', print: 'd' }),

  // Plus+
  'hello-plus-plus-variant.plusplusv': source => fromBits(BigInt(source).toString(2).padStart(8 * Math.ceil(BigInt(source).toString(16).length / 2), '0'), 8),

  // Policy Policy
  'hello-policy-policy.policypolicy': captured(/^⒉R\n(.*)\n$/),

  // Pylongolf
  'hello-pylongolf.pylongolf': captured(/^"(.*)"\)\n$/),

  // Python but it's trash
  'hello-python-but-its-trash.pytrash': source => {
    const strings = mustMatch(source, /^print\((.*)\)\n$/)[1].split('+').map(x => mustMatch(x, /^"([^"]*)"$/)[1]);
    if (strings.some(x => /\S\s|\s\S/.test(x))) throw Error('whitespace next to other characters');
    return strings.join('');
  },

  // Πie
  'hello-pi-e.pie': dialect({ 1: '>', 0: '<', 'Π': '+', i: '-', e: '.', ',': ',', '[': '[', ']': ']' }),

  // Pico Scheme
  'hello-pico-scheme.picoscheme': captured(/^\(display "(.*)"\)\n\(newline\)\n$/),

  // Pycone
  'hello-pycone.pycone': captured(/^\[0\]: print\("(.*)"\)\n$/),

  // 嘭！哐！叮！呲！咣！
  'hello-peng-kuang-ding-ci-guang.pkdcg': accumulator({ increment: '嘭', decrement: '哐', square: '叮', print: '咣', skip: '！' }),

  // Python But WORST
  'hello-python-but-worst.pyworst': captured(/^print\('(.*)'\)\n1\/0\n$/),

  // %^2^-1
  'hello-percent-square-reciprocal.simplent': source => {
    // The accumulator is always a power of ten: only its exponent is needed.
    let exponent = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === 's') exponent -= 2;
      else if (x === 'i') exponent -= 3;
      else if (x === 'm') exponent *= 2;
      else if (x === 'p') exponent = -exponent;
      else if (x === 'e') out += String.fromCharCode(exponent);
      else if (x === "'") exponent = 0;
      else throw Error('unknown command ' + x);
      if (Math.abs(exponent) > 3003) exponent = 0;
    }
    return out;
  },

  // Peyo
  'hello-peyo.peyo': captured(/^10 PRINT "(.*)"\n$/),

  // PlainCore
  'hello-plaincore.plaincore': captured(/^set a "(.*)"\nout a\n$/),

  // Pyline
  'hello-pyline.pyline': captured(/^print\("(.*)"\)\n$/),

  // Pyline Classic
  'hello-pyline-classic.pylineclassic': captured(/^print\("(.*)"\)\n$/),

  // Parse this sic
  'hello-parse-this-sic.parsethissic': captured(/^\((.*)&\)\*=\n$/),

  // ParScript
  'hello-parscript.parscript': captured(/^\((.*)\)p\n$/),

  // PIKOlang
  'hello-pikolang.pikolang': captured(/^#"(.*)"&;\n$/),

  // Prompt
  'hello-prompt.prompt': captured(/^Print "(.*)" to the screen and halt\.\n$/),

  // 'Python' is not recognized as an internal or external command, operable program or batch file.
  'hello-python-is-not-recognized-as-a-command.pinrc': literals(/\\(.)/),

  // +++
  'hello-plus-plus-plus.plusplusplus': decimals(/(\d+) !\$ ?/),

  // Pointer Calculus
  'hello-pointer-calculus.pointercalculus': decimals(/out &(\d+)\.;\n?/),

  // Powder
  'hello-powder.powder': source => {
    const { output } = JSON.parse(source);
    return Object.keys(output).map((key, i) => {
      if (+key !== i + 1) throw Error('unexpected key ' + key);
      return String.fromCharCode(output[key]);
    }).join('');
  },

  // Printscript
  'hello-printscript.printscript': captured(/^print "(.*)"\n$/),

  // Pancakes
  'hello-pancakes.pancakes': captured(/^"(.*)\\n" putstring\n$/),

  // Parking lot
  'hello-parking-lot.parkinglot': source => {
    const [, columns, cars] = mustMatch(source, /^The parking lot has 1 rows and (\d+) columns\n([^]*)$/);
    const places = Array(+columns).fill('');
    sequence(/There's a car at \(1,(\d+)\)\nThe car pays \$(\d+) to park\n?/, ([, place, code]) => {
      places[place - 1] = String.fromCharCode(code);
      return '';
    })(cars);
    return places.join('') + '\n';
  },
};
