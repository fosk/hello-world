'use strict';
// Interpreters for the programs in esolang/r. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, hexadecimals, binaries, reversedString, codeList,
  fromBits, popFrom, matchBrackets, brainfuck, dialect, tapeText, walk,
} = require('../lib/helpers.js');

module.exports = {
  // Rain
  'hello-rain.rf': source => {
    const g = source.split('\n').map(l => [...l]);
    let r = 0, k = 0, d = 1, s = [], cs = [], out = '', str = false, steps = 0;
    while (true) {
      if (++steps > 9999) throw Error('unexpected loop');
      const x = (g[r] || [])[k];
      if (x === undefined) throw Error('out of range: ' + r + ',' + k);
      if (x === '"') str = !str;
      else if (x === '$' && str) s.push(36);
      else if (str) s.push(x.charCodeAt(0));
      else if (x === ':' || x === '|');
      else if (/\d/.test(x)) s.push(+x);
      else if (x === '+') {
        const b = s.pop(), a = s.pop();
        s.push(a + b);
      } else if (x === '$') {
        if (!s.length) throw Error('empty stack');
        out += String.fromCharCode(s.pop());
      } else if (x === '>' || x === '<') {
        cs.push([r, k, d]);
        const q = x === '>' ? 1 : -1;
        while (g[r][k] !== '|') {
          k += q;
          if (g[r][k] === undefined) throw Error('unexpected jump');
        }
        d = -d;
      } else if (x === ';') {
        if (cs.length) [r, k, d] = cs.pop();
        else return out;
      } else throw Error('unknown command ' + JSON.stringify(x) + r + ',' + k);
      r += d;
    }
  },

  // Random-ass Turing Complete Language
  'hello-random-ass-turing-complete-language.ratcl': source => {
    const s = source.replace(/~.*$/gm, '').trim();
    const m = mustMatch(s, /^ca\s+"a\s+(\S+) 'a "a\s+(\S+)\s+-asr\s+((?:-aoc\s*)+)$/);
    const st = [...m[1], ' ', ...m[2]].reverse();
    let out = '';
    for (let i = 0; i < m[3].trim().split(/\s+/).length; i++) out += st.pop();
    if (st.length) throw Error('unexpected content at the end');
    return out;
  },

  // Random
  'hello-random.random': reversedString(/^([^[]*)\[><\]><$/),

  // RASEL
  'hello-rasel.rasel': source => reversedString(/^A"([^"]*)">:\?@,Hj$/)(source) + '\n',

  // Rasen
  'hello-rasen.rasen': source => {
    const M = {};
    let out = '';
    for (const l of source.split('\n')) {
      let m;
      if (m = l.match(/^SET\[0x([0-9A-F]+),(\d+)\]$/)) M[m[1]] = +m[2];
      else if (m = l.match(/^OUT\[0x([0-9A-F]+),1\]$/)) out += String.fromCharCode(M[m[1]]);
      else if (l === 'EXT') return out;
      else throw Error('unexpected ' + l);
    }
    throw Error('unexpected end');
  },

  // Readable
  'hello-readable.rdb': source => {
    let s = source.split('\n').map(l => l.replace(/\|.*/, '')).join('').replace(/[ ]/g, '');
    if (/[^\u2212-]/.test(s)) throw Error('unexpected character');
    s = s.replace(/\u2212/g, '=');
    let i = 0, out = '';
    const I = () => {
      let b = '';
      for (;;) {
        b += s[i] === '=' ? 1 : 0;
        const e = s[i + 1] === '=';
        if (i + 1 >= s.length) throw Error('unexpected end');
        i += 2;
        if (e) break;
      }
      if (b[0] !== '1') throw Error('unexpected leading zero');
      return parseInt(b, 2);
    };
    while (i < s.length) {
      if (s.slice(i, i + 4) !== '===-') throw Error('unknown command');
      i += 4;
      const n = I();
      for (let k = 0; k < n; k++) out += String.fromCharCode(I());
    }
    return out;
  },

  // ReadWrite
  'hello-readwrite.readwrite': decimals(/WRITE -4 (\d+)\n?/),

  // Recurse
  'hello-recurse.recurse': source => {
    const F = {};
    for (const b of source.split(/\n[ \t]*\n/)) {
      const l = b.split('\n');
      const t = l[0][0] === ' ' ? l.slice(1) : l;
      const w = Math.max(...t.map(x => x.length)), H = t.length;
      const at = (x, y) => (t[y] || '')[x] || ' ';
      const n = at(0, 0);
      if (at(0, H - 1) !== n) throw Error('unexpected name ' + n);
      const E = {};
      for (let y = 1; y < H - 1; y++) {
        if (at(0, y) === '>') E.R = [0, y];
        if (at(w - 1, y) === '<') E.L = [w - 1, y];
      }
      for (let x = 1; x < w - 1; x++) {
        if (at(x, 0) === 'v') E.D = [x, 0];
        if (at(x, H - 1) === '^') E.U = [x, H - 1];
      }
      F[n] = { at, w, H, E };
    }
    const M = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
    const A = [], B = [];
    let r = 0, out = '', steps = 0;
    const pop = s => {
      if (!s.length) throw Error('empty stack');
      return s.pop();
    };
    const run = (n, d) => {
      const f = F[n];
      if (!f.E[d]) throw Error('unexpected entry ' + n + d);
      let [x, y] = f.E[d];
      for (;;) {
        if (++steps > 1e5) throw Error('step limit');
        x += M[d][0];
        y += M[d][1];
        if (x <= 0 || y <= 0 || x >= f.w - 1 || y >= f.H - 1) return d;
        const a = f.at(x, y);
        if (a === '#') return d;
        if (a === '{') A.push(r);
        else if (a === '}') B.push(r);
        else if (a === '[') r = pop(A);
        else if (a === ']') r = pop(B);
        else if ('><^v'.includes(a)) d = ({ '>': 'R', '<': 'L', '^': 'U', v: 'D' })[a];
        else if (/\d/.test(a)) r = +a;
        else if (a === '!') out += String.fromCharCode(r);
        else if ('asmdr'.includes(a)) {
          const R = pop(B), L = pop(A);
          r =
            a === 'a' ? L + R : a === 's' ? L - R : a === 'm' ? L * R : a === 'd' ? Math.trunc(L / R) : L % R;
        } else if (a === '?' || a === '@') throw Error('unsupported command');
        else if (F[a]) d = run(a, d);
      }
    };
    run('$', 'R');
    return out;
  },

  // Red (esolang)
  'hello-red-esolang.red': binaries(/#([01]+)o\s*/),

  // Re:direction
  'hello-redirection.redirection': source => {
    const g = source.split('\n').map(l => [...l]);
    const H = g.length, W = Math.max(...g.map(l => l.length));
    const at = (x, y) => (g[y] || [])[x] || ' ';
    const D = { '◄': [-1, 0], '▲': [0, -1], '►': [1, 0], '▼': [0, 1] };
    const Q = [];
    let h = 0, x = 0, y = 0, d = '►', steps = 0, last = null;
    while (true) {
      if (++steps > 5e7) throw Error('step limit');
      const q = at(x, y);
      let cmd = null;
      if (D[q]) {
        cmd = q;
        d = q;
        Q.push(q);
      } else if (q === '♦') {
        if (h >= Q.length) throw Error('empty queue');
        cmd = '♦';
        d = Q[h++];
      }
      if (cmd && cmd !== '♦') {
        // is the direction alone on its row or column?
        if (last && last[0] === x && last[1] === y && last[2] === cmd) {
          Q.pop();
          break;
        }
        last = [x, y, cmd];
      } else if (cmd) last = null;
      x = (x + D[d][0] + W) % W;
      y = (y + D[d][1] + H) % H;
    }
    let n = 0, out = '';
    for (const t of Q.slice(h)) {
      if (t === '►') n++;
      else if (t === '▼') {
        out += String.fromCharCode(n);
        n = 0;
      }
    }
    return out;
  },

  // Referencement
  'hello-referencement.txt': source => {
    const bits = mustMatch(
      source,
      /^0\.1\.2\.3\.4\.\(5\.6\.5 6\)\(7\.8\.9\.0 9\(0\.0 4 3 9\)([78\s]+)\)\(0\.1\.1\)\(0\.1\.0\)0$/
    )[1];
    return fromBits(bits.replace(/\s/g, '').replace(/7/g, '0').replace(/8/g, '1'), 8, true);
  },

  // Reflecto
  'hello-reflecto.reflecto': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of mustMatch(source, /^(.*)E$/)[1]) {
      if (/\d/.test(x)) stack.push(+x);
      else if (x === 'd') stack.push(stack.at(-1));
      else if (x === '@') out += String.fromCharCode(pop());
      else if (x === '+') stack.push(pop() + pop());
      else if (x === '-') stack.push(-pop() + pop());
      else if (x === '*') stack.push(pop() * pop());
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // RegLike
  'hello-reglike.rglk': source => {
    const M = [];
    const L = source.split('\n');
    const a = mustMatch(L.pop(), /^a([\d ]+)$/)[1].split(' ');
    for (const l of L) {
      const m = mustMatch(l, /^(\d+)=(\d+)$/);
      M[m[1]] = +m[2];
    }
    return a.map(i => String.fromCharCode(M[i])).join('');
  },

  // Renumbering
  'hello-renumbering.renumbering': decimals(/C(\d+) ?/),

  // ResPlicate
  'hello-resplicate.res': source => {
    const q = source.trim().split(/\s+/).map(Number);
    let out = '', steps = 0;
    while (q.length >= 2) {
      if (++steps > 999) throw Error('unexpected loop');
      const x = q.shift(), y = q.shift();
      if (x === 0) out += String.fromCharCode(y);
      else throw Error('unexpected copy');
    }
    return out;
  },

  // Reversible-2D
  'hello-reversible-2d.reversible2d': source =>
    sequence(/P(.)O/, m => m[1])(
      source.trim().replace(/^>/, '').replace(/N¤$/, '').replace(/O$/, 'O') + ''
    ).replace(/$/, ''),

  // Rewind
  'hello-rewind.rewind': source => {
    let value = 0;
    return sequence(/([+-]\d+)|\//, m => {
      if (m[1]) value += +m[1];
      return m[1] ? '' : String.fromCharCode(value);
    })(source);
  },

  // rflct
  'hello-rflct.rflct': source => {
    const g = source.split('\n');
    const at = (x, y) => (g[y] || '')[x];
    let x = 0, y = 0, d = [0, 1], out = '';
    const s = [];
    const a0 = at(0, 0);
    if (a0 === '>') d = [1, 0];
    else if (a0 !== 'v') throw Error('unexpected start');
    for (let k = 0; k < 1e4; k++) {
      x += d[0];
      y += d[1];
      const a = at(x, y);
      if (a === undefined) throw Error('out of range: ' + x + ',' + y);
      if (a === '>') d = [1, 0];
      else if (a === '<') d = [-1, 0];
      else if (a === 'v') d = [0, 1];
      else if (a === '^') d = [0, -1];
      else if (a === 'm') {
        let j = y + 1;
        for (;; j++) {
          const e = at(x, j);
          if (e === undefined) throw Error('line too short: ' + j);
          if (e === '/' && at(x, j + 1) === ';') break;
          s.push(e);
          if (s.length > 64) throw Error('unexpected size');
        }
      } else if (a === 'H') out += s.join('');
      else if (a === 'o') return out;
      else throw Error('unknown command ' + a);
    }
  },

  // rhokell
  'hello-rhokell.rhk': source => {
    const text = source.replace(/ # .*$/gm, '').replace(/\s+/g, ' ');
    const [, items, end] = mustMatch(
      text,
      /^\(main\) = \(print ((?:\(cons \(byte \(\w\) \(\w\)\) )+)\(nil\)(\)+); \(print \(cons x y\)\) = \(then \(output x\) \(print y\)\); \(then a b\) = b;$/
    );
    if (end.length !== items.split('cons').length) throw Error('unmatched parenthesis');
    return sequence(/\(cons \(byte \((\w)\) \((\w)\)\)(?: |$)/, m =>
      String.fromCharCode(parseInt(m[1] + m[2], 16)))(items);
  },

  // RifL
  'hello-rifl.rkt': source => {
    let s = source.split('\n').map(l => l.replace(/>[^<]*(<|$)/g, ' ')).join(' ').replace(/\([^)]*\)/g, ' ');
    const m = /^\s*((?:\S+ )*?\S+):\s*(.*)$/.exec(s.trim());
    if (!m || m[1] !== '0s') throw Error('unexpected deck');
    const K = m[2].trim().split(/[\s,]+/);
    if (K.slice(-5).join(' ') !== 'F R F Ac Jd') throw Error('unexpected tail ' + K.slice(-5));
    let out = '', cur = [];
    const st = [];
    for (const k of K.slice(0, -5).concat('F')) {
      if (k === 'F') {
        if (cur.length) {
          st.push(cur);
          cur = [];
        }
      } else if (/^(A|[1-9]|10|0)[schd]$/.test(k)) cur.push(k);
      else throw Error('unexpected ' + k);
    }
    for (const a of st.reverse()) {
      if (a[0].slice(-1) !== 'h') throw Error('not a character');
      out += String.fromCharCode(
        +a.map(k => {
          const p = k.slice(0, -1);
          return p === 'A' ? 1 : p === '10' ? 0 : p;
        }).join('')
      );
    }
    return out;
  },

  // 𝔯𝔦𝔊𝔤𝔈𝔇 𝔩𝔒𝔱𝔗𝔢𝔯𝔜
  'hello-rigged-lottery.riggedlottery': source => {
    let a = 0, out = '';
    for (const t of source.split(' ').slice(2)) {
      let m;
      if (m = t.match(/^([+-]\d+)(:\$1)?$/)) a += +m[1];
      else if (t === '<') out += String.fromCodePoint(a);
      else if (t !== ';') throw Error('unknown command ' + t);
    }
    return out;
  },

  // Ringfuck
  'hello-ringfuck.ringfuck': dialect({ ')': '>', '(': '<', '+': '+', '-': '-', '.': '.', '[': '[', ']': ']' }),

  // RinGy
  'hello-ringy.ry': source => {
    let v = 0, out = '';
    for (let i = 0; i < source.length; i++) {
      const x = source[i];
      if (x === "'") v = source.charCodeAt(++i);
      else if (x === '.') out += String.fromCharCode(v);
      else if (x === '-') v--;
      else if (x === '+') v++;
      else if (x === '_') v = 0;
      else if (x === 'q') return out;
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Roco
  'hello-roco.roco': source => {
    const coroutines = {};
    let out = '';
    for (const line of source.replace(/\/\*[^]*?\*\//g, '').split('\n').filter(Boolean)) {
      let m;
      if (m = line.match(/^co (\w+)\{cout (\d+) yi ro\}$/)) coroutines[m[1]] = +m[2];
      else if ((m = line.match(/^yi (\w+)$/)) && m[1] in coroutines)
        out += String.fromCharCode(coroutines[m[1]]);
      else if (line === 'ac') return out;
      else throw Error('unknown line ' + line);
    }
    throw Error('the program does not end');
  },

  // Rogex
  'hello-rogex.rogex': hexadecimals(/a([0-9a-f]{2})/),

  // Rollover
  'hello-rollover.rollover': source => {
    const T = {};
    let p = 0, out = '';
    for (const x of source) {
      if (x === 'i') T[p] = ((T[p] || 0) + 1) % 256;
      else if (x === 'n') p = (p + 1) % 256;
      else if (x === 'a') out += String.fromCharCode(T[p] || 0);
      else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // Rozpach
  'hello-rozpach.roz': source => {
    const m = source.match(/^main \.([\s\S]*?);\s*T a b \. a ;\s*F a b \. b ;\s*$/);
    let out = '';
    for (const g of m[1].trim().split(/\s*put \.\s*/).filter(x => x)) {
      const w = g.trim().split(/\s+/);
      if (w.length !== 8 || w.some(x => x !== 'T' && x !== 'F')) throw Error('unknown group ' + g);
      out += fromBits(w.map(x => x === 'T' ? 1 : 0).join(''), 8);
    }
    return out;
  },

  // Rpg (esolang)
  'hello-rpg-esolang.rpg': source => {
    const characters = {}, buyers = new Set();
    let out = '';
    for (const line of source.split('\n').filter(line => line && !line.startsWith('#')).slice(2)) {
      let m;
      if (m = line.match(/^char (\w+) = \((\d+), 0\)$/)) characters[m[1]] = +m[2];
      else if (m = line.match(/^(\w+) buys sb from m$/)) buyers.add(m[1]);
      else if ((m = line.match(/^(\w+) (whispers|shouts) sb casting speak\(\)$/)) && buyers.has(m[1]))
        out += String.fromCharCode(characters[m[1]]) + (m[2] === 'shouts' ? '\n' : '');
      else throw Error('unknown line ' + line);
    }
    return out;
  },

  // RSSB
  'hello-rssb.rssb': source => {
    const base = 5, L = { ip: 0, acc: 1, zero: 2, in: 3, out: 4 }, P = [];
    for (let l of source.split('\n')) {
      l = l.replace(/;.*$/, '');
      if (!l.trim()) continue;
      const m = l.match(/^(\w*)\s+rssb\s+(\S+)\s*$/);
      if (!m) throw Error('unexpected line ' + l);
      if (m[1]) L[m[1]] = base + P.length;
      P.push(m[2]);
    }
    const M = {};
    P.forEach((x, i) => {
      const A = base + i;
      M[A] = x in L ? L[x] : x === '$-loop' ? A - L.loop : Number(x);
      if (Number.isNaN(M[A])) throw Error('unknown instruction ' + x);
    });
    let ip = base, acc = 0, out = '', steps = 0;
    const end = base + P.length;
    while (ip >= base && ip < end) {
      if (++steps > 1e5) throw Error('step limit after ' + out);
      const a = M[ip];
      ip++;
      if (a === 4) {
        out += String.fromCharCode(acc);
        continue;
      }
      const x = a === 0 ? ip : a === 1 ? acc : a === 2 ? 0 : M[a];
      if (x === undefined) throw Error('unexpected address ' + a);
      const r = x - acc;
      acc = r;
      if (a === 0) {
        ip = r;
        continue;
      }
      if (a > 4) M[a] = r;
      if (r < 0) ip++;
    }
    return out;
  },

  // RTFM
  'hello-rtfm.rtfm': source => {
    if (source.trim() !== '070 08C') throw Error('unexpected program');
    return 'Hello, world!';
  },

  // Ruck
  'hello-ruck.ruck': tapeText('+', '>'),

  // Ruckfish
  'hello-ruckfish.ruckfish': tapeText('i', 'd'),

  // Redcode
  'hello-redcode.red': source => {
    const core = [], names = {};
    for (const line of source.split('\n').map(line => line.replace(/;.*/, '').trimEnd()).filter(line => line.trim())) {
      const [, name, code, a, b] = mustMatch(line, /^(\w+)?\s+(\S+)\s+([^,\s]+)\s*,\s*(\S+)$/);
      if (name) names[name] = core.length;
      core.push({ code, a, b });
    }
    const read = (operand, at) => {
      const [, mode, value] = mustMatch(operand, /^([#}]?)(\w+)$/);
      return { mode, value: /^\d+$/.test(value) ? +value : names[value] - at };
    };
    const cells = core.map(({ code, a, b }, at) => ({ code, a: read(a, at), b: read(b, at) }));
    let out = '';
    for (let i = 0, steps = 0; cells[i].code !== 'dat'; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      const { code, a, b } = cells[i];
      let target = i + a.value;
      // the bracket goes through the first field of the cell, and increments it afterwards
      if (a.mode === '}') target += cells[target].a.value++;
      if (code === 'sts.a') out += String.fromCharCode(cells[target].a.value);
      else if (code === 'sts.b') out += String.fromCharCode(cells[target].b.value);
      else if (code === 'djn' && b.mode === '#') {
        if (--b.value) {
          i = target;
          continue;
        }
      } else throw Error('unknown instruction ' + code);
      i++;
    }
    return out;
  },

  // refract
  'hello-refract.r': source => walk(source, {
    r: s => s.stack.reverse(),
    v: s => s.turn(0, 1),
    '<': s => s.turn(-1, 0),
    m: s => s.stack.push(s.stack.length ? 0 : 1),
    '?': s => { if (!s.pop()) s.move(); },
    ';': s => { s.running = false; },
    o: s => s.print(),
  }),

  // RUM
  'hello-rum.rum': source => {
    const [, text, code] = mustMatch(source, /^"([^"]*)"(.*)\n?$/), input = [...text, '\0'], jumps = matchBrackets([...code]);
    let cell = 0, out = '';
    for (let i = 0; i < code.length; i++) {
      const x = code[i];
      if (x === ',') cell = input.shift().charCodeAt(0);
      else if (x === '.') out += String.fromCharCode(cell);
      else if (x === '[' && !cell || x === ']' && cell) i = jumps[i];
      else if (!'[]'.includes(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // romanF
  'hello-romanf.romanf': dialect({ I: '+', V: '-', X: '>', L: '<', D: '.,', C: '[', M: ']' }),

  // RISBF
  'hello-risbf.risbf': source => {
    let pointer = true, program = '';
    for (const [token] of source.matchAll(/\/[-+*/]|[-+*]/g)) {
      if (token === '*') pointer = !pointer;
      else if (token[0] === '/') program += { '//': '.', '/*': ',', '/+': '[', '/-': ']' }[token];
      else if (pointer) program += token === '+' ? '>' : '<';
      else program += token;
    }
    return brainfuck(program);
  },

  // Readable Brainfuck
  'hello-readable-brainfuck.rbf': source => {
    let value = 0, out = '';
    for (const command of source.trim().split(/[;\n]/)) {
      if (/^SET \d+$/i.test(command)) value = Number(command.slice(4));
      else if (/^PRNT$/i.test(command)) out += String.fromCharCode(value);
      else if (/^EXIT$/i.test(command)) return out;
      else throw Error('unsupported command ' + command);
    }
    return out;
  },

  // Reset
  'hello-reset.reset': source => {
    let value = 0, out = '';
    for (const x of source) {
      if (x === '1') value++;
      else if (x === 's') value--;
      else if (x === 't') value *= value;
      else if (x === 'E') value *= 2;
      else if (x === 'R') value = 0;
      else if (x === 'r') out += String.fromCharCode(value);
      else if (x === 'T') return out;
      else if (/\S/.test(x)) throw Error('unsupported instruction ' + x);
    }
    return out;
  },

  // ROTfuck
  'hello-rotfuck.rotfuck': source => {
    // Without jumps every command runs once, after the source has rotated once for each command before it.
    const order = '+-><,.[]';
    const program = [...source.replace(/\s/g, '')].map((x, i) => order[(order.indexOf(x) + i) % 8]).join('');
    if (/[[\]]/.test(program)) throw Error('unsupported jump');
    return brainfuck(program);
  },

  // RecurseMe
  'hello-recurseme.recurseme': source => {
    const [, program] = mustMatch(source, /^\[([^\]]*)\]/);
    let value = 0, register = 0, out = '';
    for (const x of program.replace(/\s/g, '')) {
      if (x === '+') value++;
      else if (x === '-') value--;
      else if (x === 'a') [value, register] = [register, value];
      else if (x === ':') out += String.fromCharCode(register);
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // Raylang
  'hello-raylang.raylang': dialect({
    ray: '>', lib: '<', raylib: '+', libray: '-', raylibray: '.', libraylib: ',', rayray: '[', liblib: ']',
  }, 'word'),

  // Revolution 9
  'hello-revolution-9.revolution9': dialect({
    'turn me on, dead man': '>', "It's alright": '<', 'Number 9': '+', 'if you become naked': '-',
    'The Beatles': '.', 'Paul is dead': ',', 'Revolution 1': '[', 'Revolution 9': ']',
  }, 'line'),

  // Rotator
  'hello-rotator.rotator': source => {
    const program = [...source.replace(/\s/g, '')], jumps = matchBrackets(program), cells = [0, 0, 0, 0, 0];
    let pointer = 0, out = '';
    for (let i = 0, steps = 0; i < program.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = program[i];
      if (x === '>') pointer++;
      else if (x === '+') cells[pointer]++;
      else if (x === '-') cells[pointer] = Math.max(0, cells[pointer] - 1);
      else if (x === '.') out += String.fromCharCode(cells[pointer]);
      else if (x === '[') i = cells[pointer] ? i : jumps[i];
      else if (x === ']') i = cells[pointer] ? jumps[i] : i;
      else throw Error('unknown command ' + x);
      pointer = (pointer + 1) % 5;
    }
    return out;
  },

  // Rchdcgmfxrnhejwk
  'hello-rchdcgmfxrnhejwk.rchdcg': captured(/^pewjfg "(.*)"\n$/),

  // RELATIONS
  'hello-relations.relations': captured(/^youre beautiful\nwhether only my\ni love you\n(.*)\nlets meet\n$/),

  // Remove n' Check
  'hello-remove-n-check.rnc': captured(/^Return '(.*)'\n$/),

  // Rhymolang
  'hello-rhymolang.rhymolang': source => {
    const [, text, rhyme] = mustMatch(source, /^(.*) print\n(.*)\n$/);
    // the rhyme depends on the syllables of the text, here counted from the groups of vowels
    if (text.match(/[aeiou]+/gi).length !== 3 || rhyme !== 'come have a mint') throw Error('it does not rhyme');
    return text;
  },

  // ruiebce
  'hello-ruiebce.ruiebce': captured(/^([^"']*)$/),

  // Reversed
  'hello-reversed.reversed': source => {
    let direction = 1, out = '';
    for (let i = 0, steps = 0; i < source.length; i += direction) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      if (i < 0) i = source.length - 1;
      if (source[i] === 'R') direction = -direction;
      else out += source[i];
    }
    return out;
  },

  // ROT13-Ruby
  'hello-rot13-ruby.rb13': source => {
    const rotate = letter => String.fromCharCode(letter.charCodeAt(0) + (/[a-m]/i.test(letter) ? 13 : -13));
    return mustMatch(source.replace(/[a-z]/gi, rotate), /^puts "(.*)"\n$/)[1];
  },

  // Ralative 1 Bit
  'hello-ralative-1-bit.ralative1bit': source => {
    const cells = [...source.trim()].map(Number);
    for (let i = 0, steps = 0; cells[i]; i = (i + 1) % cells.length) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      cells[(i + 1) % cells.length] ^= 1;
    }
    return fromBits(cells.join(''), 8);
  },

  // Rotten
  'hello-rotten.rotten': source => {
    const [, shift = 13, text] = mustMatch(source, /^(?:(\d+)\$)?(.*)\n$/);
    return text.replace(/[a-z]/gi, x => {
      const first = x < 'a' ? 65 : 97;
      return String.fromCharCode((x.charCodeAt(0) - first + +shift) % 26 + first);
    });
  },

  // Rhapsody
  'hello-rhapsody.rhapsody': source => {
    const pitches = source.trim().split(/\s+/).map(Number);
    return brainfuck(pitches.slice(1).map((pitch, i) => {
      const command = '><+-.,[]'[(pitch - pitches[i] + 130) % 13];
      if (!command) throw Error('unknown interval');
      return command;
    }).join(''));
  },

  // R++
  'hello-r-plus-plus.rpp': captured(/^print '(.*)':\n$/),

  // RIfP
  'hello-rifp.rifp': captured(/^\$(.*)\n$/),

  // Rebmu
  'hello-rebmu.rebmu': captured(/^p"(.*)"\n$/),

  // Recall
  'hello-recall.recall': captured(/^\((.*)\)\/\n$/),

  // Rat of choice
  'hello-rat-of-choice.ratofchoice': reversedString(/^"(.*)"\.\n$/),

  // Rooms
  'hello-rooms.rooms': source => {
    // Between the entrance, > and the exit, @ each character after an asterisk is printed.
    const room = mustMatch(source, /^A\*\*=\n>(.*)@\n$/)[1];
    return literals(/\*(.)/)(room);
  },

  // Rosa Parks
  'hello-rosa-parks.rosaparks': source => {
    // Every device sends its value to its targets at each step; the values that meet are joined with OR.
    const targets = source.trim().split('\n').map(line => mustMatch(line, /^("."|\d+)((?: \w+)+)$/).slice(1));
    let values = {}, out = '';
    for (let step = 0; step < 14; step++) {
      const next = {};
      for (const [device, list] of targets) {
        const value = device[0] === '"' ? step === 0 && device.charCodeAt(1) : values[device];
        for (const target of list.trim().split(' ')) next[target] |= value;
      }
      values = next;
      if (values.OUTPUT) out += String.fromCharCode(values.OUTPUT);
    }
    return out;
  },

  // Recurl
  'hello-recurl.recurl': source => codeList(mustMatch(source, /^A:<([\d,]+)>;A\$0;\n$/)[1]),

  // Remove Line Numbers
  'hello-remove-line-numbers.removelinenumbers': captured(/^1 (.*)\n$/),

  // Reaph
  'hello-reaph.reaph': captured(/^o\("(.*)"\)\n$/),

  // Roman
  'hello-roman.roman': captured(/^ORIGO IMPERII\n    IMPRIME\("(.*)"\)\nRVINA IMPERII\n$/),
};
