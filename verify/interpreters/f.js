'use strict';
// Interpreters for the programs in esolang/f. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, reversedString, fromBits, popFrom, builtIn,
  matchBrackets, brainfuck, dialect, accumulator, walk,
} = require('../lib/helpers.js');

// Func: the program is a single expression made of calls. In Func++ each character is also a function
// that prints itself and returns its code.
const functional = characters => source => {
  const functions = {
    zero: () => 0,
    one: () => 1,
    add: (a, b) => a + b,
    do: (a, b) => b,
    output: code => {
      out += String.fromCharCode(code);
      return 0;
    },
  };
  let i = 0, out = '';
  const evaluate = () => {
    if (characters && source.startsWith('()', i + 1)) {
      const character = source[i];
      out += character;
      i += 3;
      return character.charCodeAt(0);
    }
    const name = mustMatch(source.slice(i, i + 8), /^(zero|one|add|do|output)\(/)[1], values = [];
    i += name.length;
    while (source[i] !== ')') {
      if (source[i++] !== (values.length ? ',' : '(')) throw Error('unexpected syntax at ' + i);
      if (source[i] !== ')') values.push(evaluate());
    }
    i++;
    if (values.length !== functions[name].length) throw Error('wrong number of arguments of ' + name);
    return functions[name](...values);
  };
  evaluate();
  if (i !== source.length) throw Error('unexpected content at the end');
  return out;
};

module.exports = {
  // F!
  'hello-f-bang.fbang': accumulator({ increment: 'F', decrement: 'U', square: 'C', print: 'K', skip: '!' }),

  // F-PULSE
  'hello-f-pulse.fpulse': dialect(
    { NXT: '>', LST: '<', PLS: '+', MNS: '-', OUT: '.', PTN: ',', 'CBGN[': '[', ']CEND': ']' },
    'word'
  ),

  // F! U! C! K! What do we appreciate!
  'hello-f-u-c-k-what-do-we-appreciate.fuckwdwa': source => {
    const P = {
      'F!': '+', 'U!': '-', 'C!': ',', 'K!': '.', 'What do we appreciate!': '>', 'Fuck!': '<', 'Brain!': '[',
      'Brainfuck!': ']'
    };
    const K = Object.keys(P).sort((a, b) => b.length - a.length);
    let s = source.trim(), b = '';
    if (/\n/.test(s)) throw Error('missing line break');
    while (s) {
      const k = K.find(x => s.startsWith(x) && (s.length === x.length || s[x.length] === ' '));
      if (!k) throw Error('unknown sentence ' + s.slice(0, 20));
      b += P[k];
      s = s.slice(k.length + 1);
    }
    return brainfuck(b);
  },

  // Face
  'hello-face.face': source => {
    const digits = { ':)': 1, ':(': 2, ':]': 3, ';(': 4, ':P': 5, ';P': 6, XD: 7, ':D': 8, ';D': 9, ':O': 0 };
    let value = 0;
    return sequence(/(\S+)((?: \S+)*?) =\((?: |$)/, ([, command, faces]) => {
      const number = faces.split(' ')
        .slice(1)
        .map(face => {
          if (!(face in digits)) throw Error('unknown face ' + face);
          return digits[face];
        })
        .join('');
      if (command === ':P') value = +number;
      else if (command === ':)') return String.fromCharCode(+number);
      else if (command === ';P' && !number) return String.fromCharCode(value);
      else if (command === ':D') return String.fromCharCode(+number) + '\n';
      else throw Error('unknown command ' + command);
      return '';
    })(source);
  },

  // Fackward
  'hello-fackward.fackward': source =>
    mustMatch(source, /^([\d ]+) H$/)[1].split(' ').map(x => String.fromCharCode(+x)).join(''),

  // Factor (esolang)
  'hello-factor-esolang.fact': source => {
    // the program is a product of primes: the remainder of each one divided by 11 is a command
    const isPrime = n => {
      for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
      return n > 1;
    };
    let rest = BigInt(source.trim()), program = '';
    for (let prime = 2; rest > 1n; prime++) {
      if (prime > 200000) throw Error('cannot factor the number');
      if (!isPrime(prime)) continue;
      while (rest % BigInt(prime) === 0n) {
        program += ' ><+-.,[]'[prime % 11]?.trim() ?? '';
        rest /= BigInt(prime);
      }
    }
    return brainfuck(program);
  },

  // Factory
  'hello-factory.claw': source => {
    // a crane takes a bit from a place and leaves it in another one: 0 gives ones, 5 is the output and 7 inverts
    const lines = source.split('\n').map(line => line.replace(/\/.*$/, '')),
      places = Array.from({ length: 9 }, () => []);
    let position = 0, held, out = '';
    for (const x of lines.slice(lines.indexOf('BOOT') + 1).join('')) {
      if (x === '<') position = Math.max(0, position - 1);
      else if (x === '>') position = Math.min(8, position + 1);
      else if (x === 'O') out += fromBits(places[5].splice(0).join(''), 8);
      else if (x !== 'v') throw Error('unknown command ' + x);
      else if (held === undefined) {
        held = position ? places[position].pop() : 1;
        if (held === undefined) throw Error('empty place ' + position);
      } else {
        places[position].push(position === 7 ? 1 - held : held);
        held = undefined;
      }
    }
    return out;
  },

  // FakeC
  'hello-fakec.fakec': source =>
    dialect(
      {
        '++p;': '>', '--p;': '<', '++tape[p];': '+', '--tape[p];': '-', 'putchar(tape[p]);': '.',
        'while(tape[p]){': '[', '}': ']'
      },
      'line'
    )(
      mustMatch(
        source,
        /^#include<stdio\.h>\nchar tape\[1000000\];\nint p;\nint main\(\)\{\n([^]*)\nreturn 0;\n\}$/
      )[1]
    ),

  // FAR
  'hello-far-float-array.far': source =>
    mustMatch(source, /^([\d ]+) \$$/)[1].split(' ').map(x => String.fromCharCode(+x)).join(''),

  // Far
  'hello-far.far': source => {
    const lines = source.split('\n');
    const prints = mustMatch(lines.pop(), /^(?:od)+$/)[0].length / 2;
    const stack = lines.map(line => {
      const m = mustMatch(line, /^p (?:'(.)|x([0-9a-f]{2}))$/);
      return m[1] ?? String.fromCharCode(parseInt(m[2], 16));
    });
    let out = '';
    for (let i = 0; i < prints; i++) out += stack.pop() ?? '?';
    if (stack.length) throw Error('values left on the stack');
    return out;
  },

  // Fastlane
  'hello-fastlane.fastlane': source => brainfuck(mustMatch(source, /^([-+.]+)\$$/)[1]),

  // Fear
  'hello-fear.fear': source => {
    let v = 32, out = '';
    for (const x of source.trim()) {
      if (x === '+') v++;
      else if (x === '-') v--;
      else if (x === 'o') out += String.fromCharCode(v);
      else if (x === 'r') v = 32;
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // ferNANDo
  'hello-fernando.fernando': source => {
    const M = {};
    const g = v => M[v] || 0;
    let out = '';
    for (const l of source.split('\n')) {
      const w = l.trim().split(/\s+/).filter(x => x);
      if (!w.length) continue;
      if (w.length === 3) M[w[0]] = g(w[1]) & g(w[2]) ? 0 : 1;
      else if (w.length === 2) M[w[0]] = g(w[0]) & g(w[1]) ? 0 : 1;
      else if (w.length === 8) out += String.fromCharCode(parseInt(w.map(g).join(''), 2));
      else throw Error('unexpected line ' + l);
    }
    return out;
  },

  // Ferntape
  'hello-ferntape.ferntape': source => {
    const t = source.trim().split(/\s+/);
    let q = [], r = 0, out = '', steps = 0;
    for (let i = 0; i < t.length; i++) {
      if (++steps > 9999) throw Error('unexpected loop');
      const x = t[i];
      if (x === 'push') {
        q.unshift(r);
        r = 0;
      } else if (x === 'inc') {
        if (/^\d+$/.test(t[i + 1] || '')) r += +t[++i];
        else r++;
      } else if (x === 'pull') q.unshift(q.pop());
      else if (x === 'asci') out += String.fromCharCode(q[0]);
      else if (x === '[') {
        if (!q[q.length - 1]) while (t[i] !== ']') i++;
      } else if (x === ']') {
        if (q[q.length - 1]) while (t[i] !== '[') i--;
      } else throw Error('unexpected ' + x);
    }
    return out;
  },

  // FFM/FFB
  'hello-ffm-ffb.ffm': source => {
    const S = {};
    let first;
    for (let l of source.split('\n')) {
      l = l.replace(/\s/g, '');
      if (!l || l[0] === '#') continue;
      const m = l.match(/^([^;]+);(\w{3});(\d+);([^:]+):(.+)$/);
      if (!m) throw Error('unexpected ' + l);
      if (S[m[1]]) throw Error('defined twice');
      S[m[1]] = m;
      first = first || m[1];
    }
    let s = first, p = 0, out = '', steps = 0;
    const t = {};
    for (;;) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const m = S[s];
      if (!m) throw Error('unknown state ' + s);
      const q = m[2].toLowerCase();
      if (q === 'inc') t[p] = ((t[p] || 0) + 1) & 255;
      else if (q === 'dec') t[p] = ((t[p] || 0) - 1) & 255;
      else if (q === 'lft') p--;
      else if (q === 'rgt') p++;
      else if (q === 'out') out += String.fromCharCode(t[p] || 0);
      else if (q === 'hlt') return out;
      else if (q !== 'nop') throw Error('unexpected ' + q);
      s = (t[p] || 0) >= +m[3] ? m[5] : m[4];
    }
  },

  // FILO
  'hello-filo.filo': source => {
    // FILO: h is the stack of the bits of the whole text, from the least significant one;
    // the last 0 is the bottom of the stack
    const m = source.replace(/\s/g, '').match(/^\[h=([0@*]+)\]h\*h0\*0\*0,0,-0$/);
    const e = m[1].split('*');
    if (e.pop() !== '0') throw Error('bottom of the stack');
    // h receives 0*0 as its argument, which is not empty: @ is 1
    return fromBits(e.map(x => x === '@' ? 1 : x === '0' ? 0 : NaN).join(''), 8, true);
  },

  // Finite-state mach... wait, WHAT!?
  'hello-finite-state-mach-wait-what.txt': source => brainfuck(mustMatch(source, /^;1([-+.]+)$/)[1]),

  // First
  'hello-first.first': source => {
    // a queue of numbers switched on or off: S prints the current one
    const S = [];
    let out = '';
    for (const l of source.trim().split('\n')) {
      const m = l.match(/^(I|F) (\d+)$/);
      if (l === 'S') {
        if (S.length !== 1) throw Error('more than one value');
        out += String.fromCharCode(S[0]);
      } else if (m) {
        const n = +m[2], i = S.indexOf(n);
        if (m[1] === 'I') S.push(n);
        else if (i >= 0) S.splice(i, 1);
        else S.push(n);
      } else throw Error('unexpected ' + l);
    }
    return out;
  },

  // Fish Code
  'hello-fish-code.fishcode': source => decimals(/\(\((\d+)\)\)\./)(mustMatch(source, /^<(.*)><$/)[1]),

  // Fit
  'hello-fit.fit': source => {
    let v = 59, d = 0, out = '';
    for (const x of source.trim()) {
      if (x === '+') d = d === 2 ? -2 : d + 1;
      else if (x === '-') d = d === -2 ? 2 : d - 1;
      else if (x === ',') v += d;
      else if (x === "'") v *= 2;
      else if (x === '_') v = 0;
      else if (x === ';') out += String.fromCharCode(v);
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // FJ
  'hello-fj.fj': dialect({ jfj: '>', jff: '<', fff: '+', ffj: '-', fjj: '.', jjf: '[', jjj: ']' }, 3),

  // flag
  'hello-flag.flag': source => {
    let out = '';
    for (let i = 0; i < source.length; i++) {
      const x = source[i];
      if (x === '_') out += source[++i];
      else if ('?!*:;'.includes(x)) throw Error('unknown special character ' + x);
      else out += x;
    }
    return out;
  },

  // Floor
  'hello-floor.floor': source => {
    let n = BigInt(mustMatch(source, /^f: -> (\d+)$/)[1]), s = '';
    while (n) {
      s += String.fromCharCode(Number(n % 256n));
      n /= 256n;
    }
    return s;
  },

  // Flowchart
  'hello-flowchart.flowchart': source => {
    const G = source.replace(/^\n+|\s+$/g, '').split('\n');
    let reg = '', b = '', end = false;
    G.forEach((r, i) => {
      const last = i === G.length - 1;
      let s = r;
      if (i === 0) {
        if (!s.startsWith('( )─')) throw Error('unexpected start');
      } else {
        const l = s[3];
        if (s.slice(0, 3) !== '   ' || l !== (i % 2 ? '┌' : '└'))
          throw Error('unmatched left side at line ' + i + l);
      }
      if (last) {
        if (!s.endsWith('─(( ))')) throw Error('unexpected end');
      } else if (s[s.length - 1] !== (i % 2 ? '┘' : '┐')) throw Error('unmatched right side at line ' + i);
      if (s.length !== G[0].length && !last) throw Error('unexpected width at line ' + i);
      s = i ? s.slice(4) : s.slice(4);
      s = last ? s.slice(0, -6) : s.slice(0, -1);
      let k = s.split('─');
      if (i % 2) k.reverse();
      for (const n of k) {
        if (n === '{ ]') reg = '0';
        else if (n === '[ }') reg = '1';
        else if (n === '\\ \\') b += reg;
        else throw Error('unknown node ' + JSON.stringify(n));
      }
      if (last) {
        if (i % 2) throw Error('wrong direction');
        end = true;
      }
    });
    if (!end) throw Error('unexpected end');
    return fromBits(b, 8, 1);
  },

  // Fluffle Puff
  'hello-fluffle-puff.flufflepuff': source => {
    const table = { b: '>', t: '<', pf: '+', bl: '-', '!': '.', '?': ',', '*gasp*': '[', '*pomf*': ']' };
    return brainfuck(sequence(/\*gasp\*|\*pomf\*|pf|bl|[bt!?]/, ([token]) => table[token])(source));
  },

  // Fn
  'hello-fn.fn': source => {
    let i = 0;
    const expect = x => {
      if (source[i++] !== x) throw Error('missing ' + x + ' at ' + i);
    };
    // c joins two texts, u gives the character of a number, s adds one
    const parse = () => {
      const name = source[i++];
      if (name === '0') return 0;
      expect('(');
      let value = parse();
      if (name === 'c') {
        expect(',');
        value += parse();
      } else if (name === 's') value++;
      else if (name === 'u') value = String.fromCharCode(value);
      else throw Error('unknown function ' + name);
      expect(')');
      return value;
    };
    const out = parse();
    if (i !== source.length) throw Error('unexpected content at the end');
    return out;
  },

  // Fob
  'hello-fob.fob': source => {
    let acc = '', m = 0, st = [], out = '';
    const a = [...source];
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      if (m === 0) {
        if (x === '$') m = 1;
        else if (x === '<') st.push(acc);
        else if (x === '>') {
          if (!st.length) throw Error('empty stack');
          out += st.pop();
        } else if (x === '&') acc = '';
      } else {
        if (x === '#') m = 0;
        else if (x === ':') acc += a[++i];
        else acc += x;
      }
    }
    return out;
  },

  // Folat
  'hello-folat.f': source => {
    let out = '';
    for (const l of source.split('\n')) {
      if (!l || l[0] === '#') continue;
      if (l.length < 11) throw Error('line too short: ' + l);
      const k = l.slice(0, 3), a = l.slice(4, 7), b = l.slice(8, 11);
      if (k === 'out') out += [...a + b].map(x => x === '-' ? '' : x === '\\' ? '\n' : x).join('');
      else if (k === 'ext') {
        if (+b) out += '\n';
        return out;
      } else throw Error('unexpected ' + k);
    }
    throw Error('missing ext');
  },

  // FolderCode
  'hello-foldercode.foldercode': decimals(/[┏┣┗] TXTPRN (\d+)\n?/),

  // Foldy
  'hello-foldy.foldy': source => {
    const s = [];
    let out = '';
    for (const x of source.trim()) {
      if (/\d/.test(x)) s.push(+x);
      else if ('+-*'.includes(x)) {
        const b = s.pop(), a = s.pop();
        if (a === undefined || b === undefined) throw Error('empty stack');
        s.push(x === '+' ? a + b : x === '-' ? a - b : a * b);
      } else if (x === '&') s.push(s[s.length - 1]);
      else if (x === '!') {
        if (!s.length) throw Error('empty stack');
        out += String.fromCharCode(s.pop());
      } else if (x === '@') return out;
      else throw Error('unexpected ' + x);
    }
    throw Error('missing @');
  },

  // For The Worthy
  'hello-for-the-worthy.fortheworthy': source => {
    const t = source.trim().split(/\s+/);
    if (t.shift() !== '0010' || t.shift() !== '00') throw Error('unexpected start');
    const n = parseInt(t.shift(), 2);
    if (n !== t.length) throw Error('unexpected length');
    return t.map(b => String.fromCharCode(parseInt(b, 2))).join('');
  },

  // Forbin
  'hello-forbin.forbin': source =>
    sequence(/\s*out ((?:[01],){7}[01]);\s*/, m => String.fromCharCode(parseInt(m[1].replace(/,/g, ''), 2)))(
      mustMatch(source, /^main \{([^]*)\}$/)[1]
    ),

  // Foreach
  'hello-foreach.forx': source => {
    const rows = mustMatch(source, /^0 := \[\]; 1 := \[0\]; main _ i := \[\n([^]*)\n\] => io\.out i;$/)[1];
    return fromBits(rows.replace(/\/\/.*$/gm, '').replace(/[;\s]/g, ''), 16);
  },

  // Forget
  'hello-forget.forget': source => {
    const m = {};
    let out = '';
    for (const l of source.split('\n')) {
      let x;
      if (x = l.match(/^const (0x\w) (\d+);$/)) m[x[1]] = +x[2];
      else if (x = l.match(/^cleanse (0x\w);pop;out;$/)) out += String.fromCodePoint(m[x[1]]);
      else throw Error('unexpected program');
    }
    return out;
  },

  // Forþ
  'hello-forth-thorn.forththorn': source => {
    const stack = [];
    let out = '';
    for (const x of mustMatch(source, /^([0-9A-F+*]+)\[\.\]$/)[1]) {
      if (x === '*') stack.push(stack.pop() * stack.pop());
      else if (x === '+') stack.push(stack.pop() + stack.pop());
      else stack.push(parseInt(x, 16));
    }
    while (stack.at(-1)) out += String.fromCharCode(stack.pop());
    return out;
  },

  // Free Esolang
  'hello-free-esolang.free.fe.freso.big.crazy': builtIn('Σ'),

  // Fromage
  'hello-fromage.fromage': source => {
    let b = 0, t = 0, out = '';
    for (const x of source) {
      if (x === '>') t++;
      else if (x === '<') t--;
      else if (x === ':') {
        if (t === 8) out += String.fromCodePoint(b);
        else if (t < 8 && t >= 0) b ^= 1 << (7 - t);
        else throw Error('unknown command ' + t);
      } else if (/[()[\]{};]/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // FU
  'hello-fu.fu': source => {
    const t = Array(4096).fill(0);
    let k = 0, p = 0, out = '';
    for (const x of source) {
      if (x === 'F') k = (k + 1) % 256;
      else if (x === 'U') {
        if (k === 0) p++;
        else if (k === 1) p--;
        else if (k === 2) t[p] = (t[p] + 1) & 255;
        else if (k === 3) t[p] = (t[p] - 1) & 255;
        else if (k === 4) out += String.fromCharCode(t[p]);
        else throw Error('unknown interrupt ' + k);
      } else if (/\S/.test(x)) throw Error('unexpected ' + x);
    }
    return out;
  },

  // Fuck4
  'hello-fuck4.fuck4': source => {
    // eight cells of 7 bits: when the pointer leaves the second one and it holds 1, the first one is printed
    const program = [...source.replace(/\n/g, '')],
      jumps = matchBrackets(program, 'u', 'k'),
      cells = Array(8).fill(0);
    let pointer = 0, out = '';
    for (let i = 0, steps = 0; i < program.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = program[i];
      if (x === 'f') cells[pointer] = (cells[pointer] + 1) % 128;
      else if (x === 'u') i = cells[pointer] ? i : jumps[i];
      else if (x === 'k') i = cells[pointer] ? jumps[i] : i;
      else if (x === 'c') {
        if (pointer === 1 && cells[1] === 1) out += String.fromCharCode(cells[0]);
        if (pointer === 1) cells[1] = 0;
        pointer = (pointer + 1) % 8;
      } else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Fueue
  'hello-fueue.fueue': source =>
    mustMatch(source, /^([\d ]+) H$/)[1].split(' ').map(x => String.fromCharCode(+x)).join(''),

  // Full 0
  'hello-full-0.full0': source => {
    const q = source.replace(/\s/g, m => m === ' ' ? ' ' : '');
    let p = 0, d = 1, out = '', a = '';
    for (const m of q.matchAll(/\{(\d)\}|~|\[\(a0\)\(\?(.)\)\]|\[a0\]/g)) {
      if (m[1]) p = (p + d * m[1] + 70) % 7;
      else if (m[0] === '~') d = -d;
      else if (m[2]) {
        if (p !== 6) throw Error('unexpected position for a value: ' + p);
        a = m[2];
        p = (p + d + 7) % 7;
      } else {
        if (p !== 3) throw Error('unexpected position for a print: ' + p);
        out += a;
        p = (p + d + 7) % 7;
      }
    }
    return out;
  },

  // Func
  'hello-func.func': functional(false),

  // Func++
  'hello-funcplusplus.funcpp': functional(true),

  // Functionable
  'hello-functionable.functionable': source =>
    literals(/'(.)',?/)(mustMatch(source, /^output\(list\((.*)\),1\)$/)[1]),

  // Functional()
  'hello-functional.txt': source => {
    const m = source.match(/^0,1,2,3,4,5,6,7,4\(2,5 0\(7 0,2\)\)([01\s]+)$/);
    const b = m[1].trim().split(/\s+/);
    if (b.some(x => x.length > 1)) throw Error('missing separator');
    return fromBits(b.join(''), 8, true);
  },

  // Fishing
  'hello-fishing.fishing': source => {
    const lines = source.trimEnd().split('\n'), dock = { D: 1, C: 1, '+': 1, '-': 1, v: 1, '^': 1 };
    let length = 0, down = 0, text = false, cell = '', out = '';
    for (let x = 0; dock[lines[0][x]]; x++) {
      const piece = lines[0][x];
      if (piece === '+') length++;
      else if (piece === '-') length--;
      else if (piece === 'v') down = 1;
      else if (piece === '^') down = -1;
      else if (piece === 'C') {
        const fish = lines[down * length]?.[x] ?? ' ';
        if (fish === '`') text = !text;
        else if (text) cell += fish;
        else if (fish === 'P') out += cell;
        else if (fish === 'N') out += cell + '\n';
        else throw Error('unknown fish ' + fish);
      }
    }
    return out;
  },

  // Fission
  'hello-fission.fission': source => {
    // one atom, that starts from the R
    const start = source.indexOf('R');
    let printing = false;
    return walk(source, {
      R: s => s.turn(1, 0),
      '"': () => { printing = !printing; },
      N: s => { s.out += '\n'; },
      ';': s => { s.running = false; },
      ...Object.fromEntries([...new Set(source.replace(/[RN";\n]/g, ''))].map(x => [x, s => {
        if (!printing) throw Error('unknown component ' + x);
        s.out += x;
      }])),
    }, { quote: null, x: start });
  },

  // Flkl
  'hello-flkl.flkl': source => {
    let data = '', out = '';
    let rest = source.trimEnd();
    while (rest) {
      const [all, text] = mustMatch(rest, /^(?:f([^|]*)\|a|p)/);
      if (text === undefined) out += data;
      else data = text;
      rest = rest.slice(all.length);
    }
    return out;
  },

  // ForWhile
  'hello-forwhile.forwhile': source => {
    const parts = source.trimEnd().match(/"[^"]*"|\d+|./g), stack = [], loops = [], pop = popFrom(stack);
    let out = '';
    for (let i = 0; i < parts.length; i++) {
      const x = parts[i];
      if (x[0] === '"') stack.push(...[...x.slice(1, -1)].map(c => c.charCodeAt(0)), x.length - 2);
      else if (x === '(') {
        const counter = pop();
        if (counter < 1) i = parts.indexOf(')', i);
        else {
          loops.push({ start: i, counter });
          stack.push(counter);
        }
      } else if (x === ')') {
        const loop = loops.at(-1);
        if (pop() && --loop.counter > 0) {
          i = loop.start;
          stack.push(loop.counter);
        } else loops.pop();
      } else if (x === ',') { // brings the nth value from the top to the top
        const n = pop();
        if (n < 1 || n > stack.length) throw Error('wrong rotation');
        stack.push(...stack.splice(-n, 1));
      } else if (x === '#') out += String.fromCharCode(stack.at(-1) % 256);
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Freestajlo
  'hello-freestajlo.freestajlo': source => {
    const [, text, body] = mustMatch(source, /^"([^"]*)"@\{([^{}]*)\}\n?$/);
    // the text is pushed from its end, over a zero; the loop goes on until the top is zero, without popping it
    const stack = [0, ...[...text].reverse().map(x => x.codePointAt(0))], pop = popFrom(stack);
    let out = '';
    while (stack.at(-1)) for (const x of body) {
      if (x !== '.') throw Error('unknown command ' + x);
      out += String.fromCodePoint(pop());
    }
    return out;
  },

  // FrainBuck--
  'hello-frainbuck-minusminus.frainbuck': source => {
    let value = 0;
    return walk(source, {
      '+': () => { value = (value + 1) % 256; },
      '~': state => state.turn(-state.dy, state.dx),
      $: state => { state.out += String.fromCharCode(value); },
    }, { wrap: false });
  },

  // FastBrain
  'hello-fastbrain.fastbrain': source => {
    const axes = '><^Vabcdefghijklmnopqrstuvwxyz', cells = {}, position = Array(15).fill(0), jumps = matchBrackets([...source]);
    let out = '';
    for (let i = 0; i < source.length; i++) {
      const x = source[i], cell = position.join(), value = cells[cell] || 0, axis = axes.indexOf(x);
      if (axis >= 0) position[axis >> 1] += axis % 2 ? -1 : 1;
      else if (x === '+') cells[cell] = value + 1;
      else if (x === '-') cells[cell] = value - 1;
      else if (x === '.') out += String.fromCharCode(value);
      else if (x === '[' && !value || x === ']' && value) i = jumps[i];
    }
    return out;
  },

  // FuckBrain
  'hello-fuckbrain.fuckbrain': source => brainfuck(mustMatch(source, /^[^#()]*$/)[0]),

  // Farm
  'hello-farm.farm': source => {
    const [, program] = mustMatch(source, /^cock a doodle doo\n([\s\S]*)\nhowl\n$/);
    return dialect(
      { moo: '>', quack: '<', woof: '+', meow: '-', grunt: '.', gloup: ',', hiss: '[', blat: ']' }, 'word',
    )(program);
  },

  // Fumber
  'hello-fumber.fumber': source => {
    const cells = {};
    let pointer = 0, out = '';
    for (const [, letter, command] of source.trim().matchAll(/9([^])|(.)/g)) {
      if (letter) cells[pointer] = (cells[pointer] ?? 0) + letter.charCodeAt(0);
      else if (command === '1') pointer++;
      else if (command === '5') out += String.fromCharCode(cells[pointer]);
      else throw Error('unknown command ' + command);
    }
    return out;
  },

  // Free2Edit
  'hello-free2edit.f2e': literals(/p(.)/),

  // FuSS
  'hello-fuss.fuss': captured(/^<sysio>\nsysio\.print\("(.*)"\)\n$/),

  // 💾
  'hello-floppy-disk.floppy': captured(/^Insert disk into drive A and press any key\nWRITE “(.*)” diska\.txt\nREAD diska\.txt\n$/),

  // F,u,c,k.
  'hello-f-u-c-k.fuckdot': builtIn('f'),

  // Falsebrain9Q+Fishload
  'hello-falsebrain9q-plus-fishload.fb9qf': builtIn('H'),

  // FuckTheBit
  'hello-fuckthebit.fuckthebit': captured(/^(.*)\n$/),

  // Fishheads
  'hello-fishheads.fishheads': accumulator({ increment: 'i', decrement: 'd', print: 'c' }),

  // FrancePROG
  'hello-franceprog.franceprog': source => {
    const [first, ...lines] = source.trimEnd().split('\n'), last = lines.pop();
    if (first !== 'Alors en gros, on va commencer un programme.') throw Error('missing start');
    if (last !== "Après, on arrête le programme un instant! C'est bien ça.") throw Error('missing end');
    return lines.map(line => mustMatch(line, /^Ce serait bien si on écrivait «(.*)»\.$/)[1]).join('\n');
  },

  // FHC
  'hello-fhc.fhc': builtIn('H'),

  // FileSys
  'hello-filesys.filesys': captured(/^mkdir \/var\nout "(.*)" > \/var\/message\.a\necho \/var\/message\.a\n$/),

  // Functional deadfish~
  'hello-functional-deadfish-tilde.fdeadfish': builtIn('w'),

  // Funicoton
  'hello-funicoton.funicoton': decimals(/=1,(\d+) '1\n?/),

  // Fist
  'hello-fist.fist': captured(/^\.(.*)\n$/),

  // Functional (2008)
  'hello-functional-2008.functional': captured(/^print\("(.*)"\)\n$/),

  // Frosty
  'hello-frosty.frosty': captured(/^\+0\/(.*)\/!0\/\n$/),

  // Fun Craft
  'hello-fun-craft.funcraft': captured(/^say (.*)\nexit\n$/),

  // Flux (Esolangist)
  'hello-flux-esolangist.fluxesolangist': reversedString(/^>0"(.*)"l,e@\n$/),

  // Fallacy
  'hello-fallacy.fallacy': source => {
    const list = mustMatch(source, /^startscr\n\nout ([\d ]+) ascii end\n\nendscr\n$/)[1];
    return String.fromCharCode(...list.split(' '));
  },
};
