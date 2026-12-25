'use strict';
// Interpreters for the programs in esolang/t. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, hexadecimals, codeList, fromBits, popFrom,
  builtIn, matchBrackets, brainfuck, dialect, chicken,
} = require('../lib/helpers.js');
const readPng = require('../lib/png.js');

module.exports = {
  // Tag
  'hello-tag.tag': source => {
    const R = {};
    for (const l of source.trim().split('\n')) {
      const m = l.match(/^\w+:(.)(\d)(!?)\((.*)\)$/);
      R[m[1]] = [+m[2], m[3], m[4]];
    }
    let q = 'aa', out = '', steps = 0;
    while (q && q[0] !== '#') {
      if (++steps > 999) throw Error('unexpected loop');
      const r = R[q[0]];
      if (!r) throw Error('unknown rule ' + q[0]);
      const d = q.slice(0, r[0]);
      q = q.slice(r[0]) + r[2];
      if (r[1]) out += d.slice(1);
    }
    return out;
  },

  // TAPASM
  'hello-tapasm.tapasm': source => {
    const b = [...source.matchAll(/^ db ([0-9A-F]{2})$/gm)].map(x => parseInt(x[1], 16));
    const n = +mustMatch(source, /#Repeat (\d+)/)[1];
    if (b.length !== n + 1) throw Error('unexpected repetitions');
    return b.map(x => String.fromCharCode(x)).join('');
  },

  // Tau-Alpha-Upsilon
  'hello-tau-alpha-upsilon.taualphaupsilon': builtIn('h;'),

  // Tedius
  'hello-tedius.tds': source => {
    let value = 0;
    return sequence(/(?:INC|SHF (\d+)|OUT (\d+));\s*/, m => {
      if (m[2]) return String.fromCharCode(value).repeat(m[2]);
      value = (m[1] ? value << m[1] : value + 1) & 255;
      return '';
    })(source);
  },

  // Tercet
  'hello-tercet.trc': source => {
    const M = [0];
    let out = '';
    for (const l of source.trim().split('\n')) {
      const m = l.match(/^A (-?\d+)$/);
      M[0] = ((M[0] + +m[1]) % 256 + 256) % 256;
      if (M[0]) out += String.fromCharCode(M[0]);
    }
    return out;
  },

  // TextGarbage
  'hello-textgarbage.textgarbage': sequence(/oc(.)/, m => m[1]),

  // thaM
  'hello-tham.tham': source => [...codeList(mustMatch(source, /^([\d,]+)\[B\^O\]=$/)[1])].reverse().join(''),

  // The Temporary Stack
  'hello-the-temporary-stack.tts': source => {
    const stack = [];
    let out = '';
    // a value goes out, decreased by one, as soon as half the sum of those above it is greater
    const push = value => {
      stack.push(value);
      while (stack.slice(1).reduce((a, b) => a + b, 0) / 2 > stack[0])
        out += String.fromCharCode(stack.shift() - 1);
    };
    for (const word of mustMatch(source, /^o (.*)$/)[1].split(' ')) {
      if (word[0] === '*') [...word.slice(1)].forEach(x => push(x.charCodeAt(0)));
      else push(+mustMatch(word, /^v(\d+)$/)[1]);
    }
    return out;
  },

  // This esolang is not a push-down automata
  'hello-this-esolang-is-not-a-push-down-automata.tei': source => {
    const S = [];
    let out = '';
    for (const x of source) {
      if (/\d/.test(x)) S.push(+x);
      else if (x === '+') {
        const a = S.pop(), b = S.pop();
        S.push(b + a);
      } else if (x === '-') {
        const a = S.pop(), b = S.pop();
        S.push(b - a);
      } else if (x === '*') {
        const a = S.pop(), b = S.pop();
        S.push(b * a);
      } else if (x === '!') out += String.fromCharCode(S.pop());
      else S.push(x.charCodeAt(0));
    }
    return out;
  },

  // this
  'hello-this.this': source => {
    const T = {};
    let p = 0, out = '';
    for (const x of source) {
      if (x === '3') T[p] = (T[p] || 0) + 1;
      else if (x === '1') p++;
      else if (x === '8') out += String.fromCharCode(T[p] || 0);
      else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // ThreadFuck
  'hello-threadfuck.threadfuck': source => brainfuck(source),

  // ???
  'hello-three-question-marks.tqm': source => {
    const table = { ';': '>', '-': '<', '.': '+', ',': '-', '!': '.', '"': '[', '\'"': ']' };
    return brainfuck(sequence(/'"|[";\-.,!]/, ([token]) => table[token])(source));
  },

  // Thrillodendron
  'hello-thrillodendron.thrillodendron': source => {
    const un = s => {
      let out = '';
      for (let i = 0; i < s.length; i++) {
        if (s[i] === '^') {
          const n = s[++i];
          if (n !== '"' && n !== '^') throw Error('unknown escape ' + n);
          out += n;
        } else if (s[i] === '"') throw Error('stray quotation marks');
        else out += s[i];
      }
      return out;
    };
    const t = source.trim();
    if (t[0] !== '"' || t.slice(-1) !== '"') throw Error('out of range');
    const m = /^MG:"(.*)";$/s.exec(un(t.slice(1, -1)));
    if (!m) throw Error('unknown method');
    const l = un(m[1]);
    if (l[0] !== 'L') throw Error('unexpected list');
    return l.slice(1)
      .split(',')
      .map(e => {
        const r = /^"I(\d+)"$/.exec(e);
        if (!r) throw Error('unexpected element ' + JSON.stringify(e));
        return String.fromCharCode(+r[1]);
      })
      .join('');
  },

  // Tick
  'hello-tick.tick': dialect({ '+': '+', '*': '.', '>': '>' }),

  // Tiltedc
  'hello-tiltedc.tiltedc': source => {
    // the program is written in columns
    const rows = source.split('\n'), width = Math.max(...rows.map(row => row.length));
    const lines = Array.from({ length: width }, (_, x) => rows.map(row => row[x] ?? ' ').join('').trim());
    return mustMatch(lines.join('\n'), /^int main\(void\)\n\{\nprintf\("([^"\\]*)\\n"\);\nreturn 0;\n\}$/)[1] +
      '\n';
  },

  // TinCan
  'hello-tincan.tincan': sequence(/# -(\d+), [A-Z], -1 *#\n?/, m => String.fromCharCode(+m[1])),

  // TISolang
  'hello-tisolang.tisolang': source => {
    const registers = {};
    return sequence(/(?:SND (\S+) (\d)|CTA (\d)|OUT (\d))(?:\n|$)/, ([, value, register, code, print]) => {
      if (value) registers[register] = value;
      else if (code) registers[code] = String.fromCharCode(+registers[code]);
      return print ? registers[print] : '';
    })(source);
  },

  // TLWNN
  'hello-tlwnn.tlwnn': sequence(/(\d+)(\*?)(!+) ?/, m => {
    if (m[3].length !== (m[2] ? 2 : 1)) throw Error('empty stack');
    return String.fromCharCode(+m[1]).repeat(m[3].length);
  }),

  // Tonnyi
  'hello-tonnyi.ton': source => {
    const M = {};
    let out = '';
    for (let l of source.split('\n')) {
      l = l.replace(/\/\/.*$/, '').trim();
      if (!l) continue;
      let m;
      if (m = l.match(/^0b0000100 0x(\w+) #(\d+)$/)) M[parseInt(m[1], 16)] = +m[2];
      else if (m = l.match(/^0b0101000 0x(\w+)$/)) {
        let a = parseInt(m[1], 16);
        while (M[a]) {
          out += String.fromCharCode(M[a]);
          a++;
        }
        if (M[a] !== 0) throw Error('unexpected zero');
      } else if (l === '0b0000000') return out;
      else throw Error('unexpected ' + l);
    }
    throw Error('unexpected end');
  },

  // Tonoco
  'hello-tonoco.tonoco': decimals(/SQ(\d+)/),

  // Too Many Variables!
  'hello-too-many-variables.toomanyvariables': decimals(/0=0(\d+)\+000\n?/),

  // Topline
  'hello-topline.topline': source =>
    mustMatch(source, /^(.*)=_$/)[1].split('=~').map(x => String.fromCharCode(+x)).join(''),

  // Trajedy
  'hello-trajedy.trajedy': source => {
    const g = source.split('\n').map((l, r, A) => l + (r < A.length - 1 ? '\n' : ''));
    const W = Math.max(...g.map(l => l.length)), H = g.length;
    const G = g.map(l => [...l.padEnd(W)]);
    const at = (x, y) => G[y] && G[y][x];
    let x = 0, y = 0, dx = 1, dy = 1, mode = '', out = '', cx = 0, cy = 0, steps = 0;
    const E = 1e-9;
    while (true) {
      if (++steps > 500) throw Error('unexpected loop');
      const q = at(cx, cy);
      if (q === undefined) return out;
      if (mode === '.') {
        out += q;
        mode = '';
      } else if (q === ' ');
      else if (q === '.') mode = '.';
      else if (q === '/' || q === '\\') {
        if (dx && dy) throw Error('slanted mirror');
        x = cx + .5;
        y = cy + .5;
        [dx, dy] = q === '/' ? [-dy || 0, -dx || 0] : [dy, dx];
      } else if (q === ',' || q === '?') throw Error('unexpected ' + q);
      else {
        let best = null, tie = false;
        for (let r = 0; r < H; r++)
          for (let s = 0; s < W; s++)
            if (G[r][s] === q && !(r === cy && s === cx)) {
              const px = Math.min(Math.max(x, s), s + 1),
                py = Math.min(Math.max(y, r), r + 1),
                D = Math.hypot(px - x, py - y);
              if (best && Math.abs(D - best[0]) < E) tie = true;
              else if (!best || D < best[0]) {
                best = [D, px, py];
                tie = false;
              }
            }
        if (best && !tie) {
          dx = best[1] - x;
          dy = best[2] - y;
        }
      }
      const tx = dx > 0 ? (cx + 1 - x) / dx : dx < 0 ? (cx - x) / dx : Infinity,
        ty = dy > 0 ? (cy + 1 - y) / dy : dy < 0 ? (cy - y) / dy : Infinity,
        t = Math.min(tx, ty);
      x += dx * t;
      y += dy * t;
      if (Math.abs(tx - t) < E) cx += Math.sign(dx);
      if (Math.abs(ty - t) < E) cy += Math.sign(dy);
    }
  },

  // Transio
  'hello-transio.transio': hexadecimals(/io <- \$([0-9A-F]+)\n?/),

  // Treadnil
  'hello-treadnil.treadnil': source => {
    const m = [...source.matchAll(/<Instruction ins="([^"]*)"/g)].map(x => x[1].replace(/\s/g, ''));
    if (m.length !== 2 || m[1] !== 'Extinction/Null') throw Error('unexpected instructions');
    const r = /^Nums\[Repeat\[Out\],([\d,]+)\]\/Null$/.exec(m[0]);
    if (!r) throw Error('unexpected numbers');
    const s = r[1].split(',').map(Number);
    const n = s.pop();
    let out = '';
    for (let i = 0; i < n; i++) {
      if (!s.length) throw Error('empty stack');
      out += String.fromCharCode(s.pop() % 256);
    }
    if (s.length) throw Error('unexpected content at the end');
    return out;
  },

  // Tree
  'hello-tree.tree': source => {
    // from every piece of branch the walk goes to the branches just above it: left, right, then straight on.
    // Whatever ends a branch is a leaf
    const rows = source.split('\n');
    const at = (row, column) => rows[row]?.[column] ?? ' ';
    const leaves = [];
    const climb = (row, column, steps) => {
      let ahead = false;
      for (const step of steps) {
        const x = at(row - 1, column + step);
        if (x === ' ' || (step && at(row, column) === '|' && x !== (step < 0 ? '\\' : '/'))) continue;
        ahead = true;
        if (x === '|') climb(row - 1, column + step, [-1, 1, 0]);
        else if (x === '\\') climb(row - 1, column + step, [-1]);
        else if (x === '/') climb(row - 1, column + step, [1]);
        else leaves.push(/\d/.test(x) ? +mustMatch(rows[row - 1].slice(column + step), /^\d+/)[0] : x);
      }
      if (!ahead) throw Error('bare branch at line ' + (row + 1));
    };
    climb(rows.length - 1, mustMatch(rows.at(-1), /^( *)\|$/)[1].length, [-1, 1, 0]);
    const stack = [];
    let out = '';
    for (const leaf of leaves) {
      if (leaf === '^') {
        const value = stack.pop();
        if (value === undefined) throw Error('empty stack');
        out += typeof value === 'number' ? String.fromCharCode(value) : value;
      } else if (leaf === '~') stack.push(stack.at(-1));
      else if (/^[-+*%@#v<>=!]$/.test(leaf) && leaf !== '!') throw Error('unexpected ' + leaf);
      else stack.push(leaf);
    }
    if (stack.length) throw Error('values left on the stack');
    return out;
  },

  // Trickcode
  'hello-trickcode.trickcode': source => {
    const m = Array(100).fill(0);
    let p = 0, a = 0, b = 0, r = 0, k = 0, out = '';
    for (const x of source) {
      if (x === '>') p++;
      else if (x === '<') p--;
      else if (x === '+') m[p]++;
      else if (x === '-') m[p]--;
      else if (x === 'c') k = m[p];
      else if (x === 'v') m[p] = k;
      else if (x === '/') a = m[p];
      else if (x === '\\') b = m[p];
      else if (x === '_') m[p] = r;
      else if (x === 'a') r = a + b;
      else if (x === 's') r = a - b;
      else if (x === 'm') r = a * b;
      else if (x === 'p') out += String.fromCharCode(m[p]);
      else if (/\s/.test(x));
      else throw Error('unexpected ' + x);
      if (p < 0 || p > 99) throw Error('cell out of range');
    }
    return out;
  },

  // Triforce
  'hello-triforce.triforce': dialect({ '▶': '>', '◀': '<', '▲': '+', '▼': '-', '⧏': '.', '◤': '[', '◥': ']' }),

  // Trigbf
  'hello-trigbf.tbf': source => {
    const t = {};
    let p = 0, out = '';
    for (const x of source) {
      if (x === 'c') t[p] = Math.cos(t[p] || 0);
      else if (x === 's') t[p] = Math.sin(t[p] || 0);
      else if (x === 't') t[p] = Math.tan(t[p] || 0);
      else if (x === '>') p++;
      else if (x === '<') p--;
      else if (x === '.') out += String.fromCodePoint(Math.max(0, Math.round(t[p] || 0)));
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Trilangle
  'hello-trilangle.trilangle': source => {
    // the triangle is read along its diagonals, from the top to the bottom
    const rows = source.split('\n').map(row => row.trim().split(' ')), stack = [], pop = popFrom(stack);
    const program = rows.flatMap((_, start) => rows.slice(start).map(row => row[start]));
    let out = '';
    for (let i = 0; i < program.length; i++) {
      const x = program[i];
      if (x === '"') stack.push(program[++i].charCodeAt(0));
      else if (x === "'") stack.push(+program[++i]);
      else if (x === 'o') out += String.fromCharCode(stack.at(-1));
      else if (x === '(') stack.push(pop() - 1);
      else if (x === ':') {
        const divisor = pop();
        stack.push(Math.floor(pop() / divisor));
      } else if (x === '@') return out;
      else throw Error('unknown command ' + x);
    }
    throw Error('the program does not end');
  },

  // !!!Batch
  'hello-triple-bang-batch.tbb': source => {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz& ?!%/.:0123456789=+-<>@*';
    const batch = source.replace(/\?(!+)(\+?)\?/g, (_, marks, upper) => {
      const x = alphabet[marks.length - 1];
      return upper ? x.toUpperCase() : x;
    });
    return mustMatch(batch, /^@echo off\necho (.*)$/)[1];
  },

  // ⫸fuck
  'hello-triple-chevron-fuck.tcf': dialect({ '⫸': '>', '⫷': '<', '⁜': '+', '⌁': '-', '⁕': '.', '⟬': '[', '⟭': ']' }),

  // Tru
  'hello-tru.tru': source => {
    const codes = mustMatch(source, /^\(0\)((?:\(\d+\))+)>><<\[<><>><<>><<\]>>><<$/)[1];
    return [...decimals(/\((\d+)\)/)(codes)].reverse().join('');
  },

  // 退！退！退！
  'hello-tui-tui-tui.tuituitui': source =>
    chicken(source.split('\n').map(line => mustMatch(line, /^(?:退！)*$/)[0].length / 2)),

  // Tupilled
  'hello-tupilled.tup': source => {
    const m = source.match(/^main = ([()\s,]+)$/);
    if (!m) throw Error('unexpected program');
    const s = m[1].replace(/\s/g, '');
    let i = 0;
    const tup = () => {
      if (s[i] !== '(') throw Error('expected ( at ' + i);
      i++;
      const r = [];
      if (s[i] === ')') {
        i++;
        return r;
      }
      while (true) {
        r.push(tup());
        if (s[i] === ',') {
          i++;
          continue;
        }
        if (s[i] === ')') {
          i++;
          return r;
        }
        throw Error('unexpected character ' + s[i]);
      }
    };
    let t = tup();
    if (i !== s.length) throw Error('unexpected content at the end: ' + (s.length - i));
    let b = '';
    while (t.length === 2) {
      b += t[0].length ? 1 : 0;
      t = t[1];
    }
    const o = [];
    for (let j = 0; j < b.length; j += 8) o.push(parseInt(b.slice(j, j + 8).padEnd(8, '0'), 2));
    return Buffer.from(o).toString('utf8');
  },

  // Turimg
  'hello-turimg.turimg': source => {
    const S = {};
    let first = null;
    for (const l of source.split('\n')) {
      if (!l.trim() || l.trim().startsWith(';')) continue;
      const a = l.split('\t');
      if (a.length < 4 || a.length > 5) throw Error('unexpected line ' + JSON.stringify(l));
      if (S[a[0]]) throw Error('defined twice: ' + a[0]);
      S[a[0]] = a;
      if (!first) first = a[0];
    }
    let q = first, p = 0, t = {}, b = '', steps = 0;
    while (q !== 'halt') {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const a = S[q];
      if (!a) throw Error('unknown state ' + q);
      const v0 = t[p] || 0;
      if (a[2] === '.') b += v0;
      else if (a[2] === '0' || a[2] === '1') t[p] = +a[2];
      else if (a[2] !== '') throw Error('unexpected set ' + a[2]);
      if (a[1] === '>') p++;
      else if (a[1] === '<') p--;
      else if (a[1] !== '') throw Error('unknown direction');
      if (p < 0) throw Error('out of range');
      q = a.length === 5 ? a[3 + v0] : a[3];
    }
    if (b.length % 8) throw Error('unexpected number of bits: ' + b.length);
    return b.match(/.{8}/g).map(x => String.fromCharCode(parseInt(x, 2))).join('');
  },

  // Turina
  'hello-turina.turina': source =>
    codeList(mustMatch(source, /^t\.!([\d,]+)!\.0\ni\.>0\.outa\ng\.2\n\$[^$]*\$$/)[1]),

  // Turmin
  'hello-turmin.tm': source => {
    const T = [];
    let p = 0;
    for (let i = 0; i < source.length; i++) {
      const x = source[i];
      if (x === 's') T[p] = source[++i];
      else if (x === 'r') p++;
      else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return T.join('');
  },

  // Two variable language
  'hello-two-variable-language.tvl': source => {
    let v = '', out = '';
    for (let i = 0; i < source.length; i++) {
      if (source[i] === '$') v = source[++i];
      else if (source[i] === ':') out += v;
      else throw Error('unexpected program');
    }
    return out;
  },

  // TwoFiftyFive
  'hello-twofiftyfive.twofiftyfive': source => {
    const I = source.split(' ');
    let ip = 0, out = '', steps = 0;
    while (true) {
      const w = I[ip];
      if (!w || ++steps > 99) throw Error('out of range');
      const a = w.slice(0, 2), v = parseInt(w.slice(2), 16);
      if (a === 'FA') {
        out += String.fromCharCode(v);
        ip++;
      } else if (a === 'FF') {
        if (v === ip) return out;
        ip = v;
      } else throw Error('unexpected ' + w);
    }
  },

  // TwoStep
  'hello-twostep.twostep': source => {
    let m = 0, out = '';
    for (let i = 0; i < source.length; i += 2) {
      const k = source[i], d = source[i + 1];
      const n = +d;
      if (k === ' ') continue;
      if (k === '+') m += n;
      else if (k === '-') m -= n;
      else if (k === '*') m *= n;
      else if (k === '/') {
        if (n) m = Math.floor(m / n);
      } else if (k === '[') out += String.fromCharCode(m);
      else if (k === '.') return out;
      else throw Error('unknown command ' + k + ' a ' + i);
      m &= 255;
    }
    return out;
  },

  // Typefuck
  'hello-typefuck.typefuck': dialect({ I: '>', F: '<', D: '+', L: '-', S: '.', B: '[', V: ']' }),

  // Typespam
  'hello-typespam.typespam': source => {
    let v = '', out = '';
    for (let i = 3; i < source.length; i++) {
      if (source[i] === '{') v = source[++i];
      else if (source[i] === '-') out += v;
      else throw Error('unexpected program');
    }
    return out;
  },

  // Taglate
  'hello-taglate.taglate': source => {
    const [text, ...code] = source.trimEnd().split('\n'), queue = [...text];
    let out = '';
    for (const x of code.join('')) {
      if (x === 'i') out += queue.shift();
      else if (x === 'e') queue.push(queue.shift());
      else if (x === 'f') queue.shift();
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // TEPCS
  'hello-tepcs.tepcs': source => {
    // a command ends at its last exclamation mark; the first one starts the program
    const [first, ...lines] = source.trimEnd().split('\n');
    mustMatch(first, /^~~~!$/);
    return lines.map(line => mustMatch(line, /^~\^(.*)!$/)[1]).join('\n');
  },

  // Tetanus
  'hello-tetanus.tet': source => {
    const [pattern, replacement, ...data] = source.split('\n');
    const group = +mustMatch(replacement, /\\(\d)~/)[1], text = replacement.replaceAll('~', '').replace(/\\(\d)/g, '$$$1');
    let string = data.join('\n').trimEnd(), out = '';
    for (let match, steps = 0; (match = string.match(RegExp(pattern))); steps++) {
      if (steps > 1000) throw Error('step limit');
      out += match[group];
      string = string.replace(RegExp(pattern, 'g'), text);
    }
    return out;
  },

  // Trampolines
  'hello-trampolines.tramp': source => {
    const lines = source.trimEnd().split('\n'), away = v => Math.sign(v) * Math.ceil(Math.abs(v));
    let y = lines.findIndex(line => line.includes('o')), x = lines[y].indexOf('o'), vx = 0, vy = 0, out = '';
    for (let steps = 0; steps < 1000; steps++) {
      vy += 0.5;
      x += away(vx);
      y += away(vy);
      const command = lines[y]?.[x];
      if (command === '|') vx = -vx;
      else if (command === '-') vy = -vy;
      else if (command === '.') out += lines[y].slice(x + 1).match(/^"([^"]*)"/)?.[1] ?? '\n';
      else if (command === '#') return out;
      else if (command !== ' ') throw Error('unknown command ' + command);
    }
    throw Error('the program never ends');
  },

  // Tri
  'hello-tri.tri': source => {
    let out = '';
    const code = source.replace(/^\/\/.*\/\/$/m, '').trim();
    for (const part of code.match(/\([^)]*\)|\S+/g)) {
      if (part[0] === '(') out += part.slice(1, -1);
      else if (part === 'lin') out += '\n';
      else throw Error('unknown command ' + part);
    }
    return out;
  },

  // tinyBF
  'hello-tinybf.tinybf': source => {
    let forward = true, program = '';
    for (const [token] of source.matchAll(/==|=|[+>|]/g)) {
      if (token === '=') forward = !forward;
      else if (token === '==') program += '.';
      else program += { '+': '-+', '>': '<>', '|': '][' }[token][Number(forward)];
    }
    return brainfuck(program);
  },

  // Tttt
  'hello-tttt.tttt': dialect({ a: '++', b: '-', c: '>', d: '<<', e: '.', h: ',', i: '[', j: ']' }),

  // TinyF
  'hello-tinyf.tinyf': source => {
    const cells = {};
    let pointer = 0, out = '';
    for (const x of source) {
      const value = cells[pointer] || 0;
      if (x === '+') cells[pointer] = value + 1;
      else if (x === '-') cells[pointer] = value - 1;
      else if (x === '*') cells[pointer] = value * (cells[pointer + 1] || 0);
      else if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '.') out += String.fromCharCode(value);
    }
    return out;
  },

  // THRAT
  'hello-thrat.thrat': source => {
    let operation = 0, program = '';
    for (const x of source) {
      if (x === ';') operation = (operation + 1) % 10;
      else if (x === ':') program += ' +-><[] .,'[operation];
    }
    return brainfuck(program);
  },

  // This esolang is a brainfuck derivative
  'hello-this-esolang-is-a-brainfuck-derivative.thisesolang': source => {
    const sentence = 'This esolang is a brainfuck derivative';
    return brainfuck(source.split('\n').filter(line => line.length === sentence.length).map(line => {
      return '+-,.><[]'[[...line].filter((x, i) => x !== sentence[i]).length % 8];
    }).join(''));
  },

  // Toadskin
  'hello-toadskin.toadskin': source => {
    const words = {}, stack = [0];
    const text = source.replace(/:(.)([^;]*);/g, (_, name, body) => {
      words[name] = body;
      return '';
    });
    let out = '';
    for (const x of [...text].map(x => words[x] || x).join('')) {
      if (x === '+') stack.push(stack.pop() + 1);
      else if (x === '-') stack.push(stack.pop() - 1);
      else if (x === '>') stack.push(0);
      else if (x === '<') stack.pop();
      else if (x === '.') out += String.fromCharCode(stack.at(-1));
      else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // ~
  'hello-tilde-esolang.tilde': source => {
    const [, pushes] = mustMatch(source, /^((?:! \d+ \d+ \d+ \|\s*)+)\{ \$ \}\s*$/), queue = [];
    for (const [, x, y, z] of pushes.matchAll(/! (\d+) (\d+) (\d+) \|/g)) {
      if (Number(x) === Number(y)) queue.unshift(Number(z));
      else queue.pop();
    }
    let out = '';
    while (queue[0]) out += String.fromCharCode(queue.shift());
    return out;
  },

  // ~X
  'hello-tilde-x.tildex': source => {
    const lines = source.trim().split('\n').map(line => Number(mustMatch(line, /^~ (\d+)/)[1])), cells = {};
    let pointer = 0, out = '';
    for (let i = 0; i < lines.length; i++) {
      const mode = i % 4, value = cells[pointer] || 0;
      if (mode === 0) cells[pointer] = (value + lines[i]) % 256;
      else if (mode === 1) pointer += lines[i];
      else if (mode === 2 && lines[i] === 0) out += String.fromCharCode(value);
      else if (mode === 2) throw Error('unsupported input');
      else if (value === 0) i = lines[i] - 2;
    }
    return out;
  },

  // The Code of the Seven
  'hello-the-code-of-the-seven.seven': dialect({
    Father: '>', Mother: '<', Maiden: '+', Crone: '-', Warrior: '.', Smith: ',', Stranger: '[', "R'hllor": ']',
  }, 'word'),

  // There Once was a Fish Named Fred
  'hello-there-once-was-a-fish-named-fred.fred': dialect({ once: '>', there: '<', was: '+', a: '-', fish: '.', named: '[', Fred: ']' }, 'word'),

  // Tahled
  'hello-tahled.tahled': source => {
    const digits = source.match(/[a-z']+/gi).map(word => word.replaceAll("'", '').length % 10);
    let program = '';
    for (let i = 0; i < digits.length && digits[i]; i++) {
      if (digits[i] === 9) throw Error('unexpected random value');
      program += '[]+-><.,'[digits[i] - 1].repeat(digits[i] >= 3 && digits[i] <= 6 ? digits[++i] || 10 : 1);
    }
    return brainfuck(program);
  },

  // TapeFuck
  'hello-tapefuck.tapefuck': source => {
    // the same loops move both tapes: the command tape goes back to its place at the end of each cycle
    const program = [...source.replace(/\s/g, '')], jumps = matchBrackets(program), cells = {};
    let pointer = 0, command = 0, out = '';
    for (let i = 0, steps = 0; i < program.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = program[i], cell = cells[pointer] ?? 0;
      if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === 'v') command = (command + 1) % 8;
      else if (x === '^') command = (command + 7) % 8;
      else if (x === '[') i = cell ? i : jumps[i];
      else if (x === ']') i = cell ? jumps[i] : i;
      else if (x !== 'x') throw Error('unknown command ' + x);
      else if (command === 2) cells[pointer] = (cell + 1) % 256;
      else if (command === 3) cells[pointer] = (cell + 255) % 256;
      else if (command === 4) out += String.fromCharCode(cell);
      else throw Error('unexpected command');
    }
    return out;
  },

  // tictactoe
  'hello-tictactoe.tictactoe': source => {
    // each bit is a game: 1 if the first player wins, 0 if the second one does
    const bits = sequence(/(176849|14283)\s*/, m => m[1] === '14283' ? '1' : '0')(source);
    return dialect({ '000': '+', '001': '-', '010': '>', '011': '<', 100: '.', 101: ',', 110: '[', 111: ']' }, 3)(bits);
  },

  // 🍉🍉🍉🍌🍌🍌🍍🍍🍍
  'hello-triple-salad.triplesalad': source => {
    const triplets = [...source.replace(/\s/g, '')].map(fruit => '🍉🍌🍍'.indexOf(fruit) / 2).join('').match(/.{3}/g);
    const baskets = [0, 0, 0];
    let out = '';
    for (const [a, b, basket] of triplets) {
      if (a + b === '00') baskets[basket]++;
      else if (a + b === '01') baskets[basket]--;
      else if (a + b === '02') out += String.fromCodePoint(baskets[basket]);
      else throw Error('unexpected verb ' + a + b);
    }
    return out;
  },

  // Triple Threat
  'hello-triple-threat.tt': source => {
    const program = source.trim().split(/[-\n]/), jumps = matchBrackets(program, '10', '30');
    const stacks = [[], [], [], []];
    const pop = i => stacks[i].pop() ?? 0;
    let out = '';
    for (let i = 0, steps = 0; program[i] !== '00'; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const command = program[i];
      if (command === '11') stacks[1].push(0);
      else if (command === '22') stacks[2].push(1);
      else if (command === '33') pop(3);
      else if (command === '12') stacks[2].push(pop(1));
      else if (command === '23') stacks[3].push(pop(2));
      else if (command === '31') stacks[1].push(...Array(2).fill(pop(3)));
      else if (command === '13') stacks[3].push(pop(1) + pop(3));
      else if (command === '21') stacks[1].push(-pop(2) + pop(1));
      else if (command === '32') {
        out += String.fromCharCode(pop(2));
        stacks[2].push(pop(3));
      } else if (command === '10') i = pop(1) ? i : jumps[i];
      else if (command === '30') i = pop(3) ? jumps[i] : i;
      else throw Error('unknown command ' + command);
    }
    return out;
  },

  // Tr (esolang)
  'hello-tr-esolang.tiro': builtIn('2'),

  // ***
  'hello-three-asterisks.asterisks': captured(/^P\*(.*)\*\n$/),

  // TVM&OBJECT
  'hello-tvm-and-object.tvmobject': source => {
    const [, name, text, said] = mustMatch(source, /^OBJECT CREATE (\w+) CONTAINING "(.*)"\nSAY (\w+)\n$/);
    if (name !== said) throw Error('unknown object ' + said);
    return text;
  },

  // 2 bytes :^)
  'hello-two-bytes-smile.2bytes': source => source,

  // 2 bytes B)
  'hello-two-bytes-sunglasses.2bytesb': source => source,

  // Textile (HQ9+)
  'hello-textile-hq9.textilehq9': captured(/^([^/]*)$/),

  // True (Ractangle)
  'hello-true-ractangle.trueract': captured(/^"(.*)"\.\|\n$/),

  // The Formal Letter
  'hello-the-formal-letter.formal': captured(/^Dear program,\n[^]*phrase "(.*)" for[^]*Sincerely,\nThe Programmer\.\n$/),

  // t3rc+
  'hello-t3rc-plus.t3rcp': source => {
    const [, moves, text] = mustMatch(source, /^\\;([←↑→↓↖↗↘↙]+)\n\n(.*)\n$/s);
    const grid = text.split('\n');
    // the pointer starts at the bottom right
    let y = grid.length - 1, x = grid[y].length - 1, out = grid[y][x];
    for (const move of moves) {
      x += { '←': -1, '↖': -1, '↙': -1, '→': 1, '↗': 1, '↘': 1 }[move] ?? 0;
      y += { '↑': -1, '↖': -1, '↗': -1, '↓': 1, '↘': 1, '↙': 1 }[move] ?? 0;
      out += grid[y][x];
    }
    return out;
  },

  // Turth-machine
  'hello-turth-machine.turth': captured(/^Output "(.*)"\n$/),

  // Trans-dimensional
  'hello-trans-dimensional.transdimensional': captured(/^dimension X;\nput \[X:1\] -> "(.*)";\noutput get \[X:1\];\n$/),

  // Tyit
  'hello-tyit.tyit': source => {
    const rows = [];
    let x = 0, y = 0;
    for (const command of source.replace(/\s/g, '')) {
      rows[y] ??= Array(8).fill(0);
      if (command === '>') x++;
      else if (command === '<') x--;
      else if (command === 'v') y++;
      else if (command === '^') y--;
      else if (command === '!') rows[y][x] ^= 1;
      else if (command === '_') x = x ? 0 : 7;
      else if (command === '|') return fromBits(rows.flat().join(''), 8);
      else throw Error('unknown command ' + command);
      if (x < 0 || x > 7 || y < 0) throw Error('outside the grid');
    }
    throw Error('missing end of program');
  },

  // Threads
  'hello-threads.threads': captured(/^o\."(.*)"\n$/),

  // Traxler
  'hello-traxler.traxler': source => {
    // The program is framed by pipes: from B up to the string and down to the end, which prints the stack.
    const [top, text, middle, last, bottom] = source.split('\n').map(line => mustMatch(line, /^ [|\/\\](.*)[|\/\\]$|^$/)[1]);
    if (![top, bottom].every(line => /^-+$/.test(line))) throw Error('missing frame');
    if (!/^  \| +\|  $/.test(middle) || !/^  B +_  $/.test(last)) throw Error('missing pipes');
    return mustMatch(text, /^  \/"(.*)"\\  $/)[1];
  },

  // Texter
  'hello-texter.texter': source => {
    // a^b reverses a and appends b; the backslash escapes the symbol after it.
    const [, first, second] = mustMatch(source, /^([\w, ]+)\^((?:[\w, ]|\\\S)+)\n$/);
    return [...first].reverse().join('') + second.replace(/\\(.)/g, '$1');
  },

  // Trail
  'hello-trail.trail': sequence(/([<>ˇ]+)\)?\n?/, ([, trail]) => {
    if (/<>|></.test(trail)) throw Error('the trail collides with itself');
    const bits = trail.replace(/ˇ/g, '').replace(/</g, '1').replace(/>/g, '0');
    return String.fromCharCode(parseInt(bits, 2));
  }),

  // Testnamefornow
  'hello-testnamefornow.testnamefornow': literals(/b(.)/),

  // tq
  'hello-tq.tq': captured(/^'(.*)'\n$/),

  // The Bluetooth Device Is Ready To Pair (TBDIRTP)
  'hello-the-bluetooth-device-is-ready-to-pair-tbdirtp.tbdirtp': captured(/^Power on\.\nDevice paired "(.*)"\.\nPower off\.\n$/),

  // TernLSB
  'hello-ternlsb.png': file => {
    // Each channel holds a command in its last two ternary digits, up to 22.
    const channels = readPng(file).pixels.flat().join('').match(/../g).map(x => parseInt(x, 16) % 9);
    if (!channels.includes(8)) throw Error('missing end');
    return brainfuck(channels.slice(0, channels.indexOf(8)).map(command => '+-,.<>[]'[command]).join(''));
  },

  // Tekst
  'hello-tekst.tekst': captured(/^print\("(.*)"\)\n$/),

  // Tri-Tru-Eso
  'hello-tri-tru-eso.trueso': captured(/^OUT TXT (.*)\n$/),

  // T-Regs
  'hello-t-regs.tregs': captured(/^10 \/\.\*\/(.*)\/\n$/),

  // Trow
  'hello-trow.trow': captured(/^- (.*)\n$/),

  // ~This=That
  'hello-tilde-this-that.thisthat': captured(/^x=(.*)\nx=\\o\n$/),

  // ~Ω₁
  'hello-tilde-omega-1.omega1': captured(/^"(.*)"¶\n$/),

  // Telegram (esolang)
  'hello-telegram-esolang.telegram': captured(/^START SET X TO STRING (.*) PRINT STRING X STOP END\n$/),

  // Total LISTP
  'hello-total-listp.listp': captured(/^\[display "(.*)"\]\n$/),

  // The bluetooth device is ready to pair
  'hello-the-bluetooth-device-is-ready-to-pair.tbdirp': source => {
    const lines = source.trim().split('\n'), text = mustMatch(lines.splice(2, 1)[0], /^Helloworld bluetooth device is "(.*)"\.$/)[1];
    const frame = [
      'Power on.',
      'Helloworld bluetooth device is ready to pair.',
      'Helloworld bluetooth device is connected successfully.',
      'Power off.',
    ];
    if (lines.join('|') !== frame.join('|')) throw Error('unexpected program');
    return text;
  },

  // Teacher
  'hello-teacher.teacher': source => {
    const lines = source.trim().split('\n'), text = mustMatch(lines.splice(3, 1)[0], /^OK CLASS, (.*)$/)[1];
    const frame = [
      'TIME FOR CLASS',
      'Ihavetocreatethisvariableoritwillthrowanerror Enters the school',
      'Ihavetocreatethisvariableoritwillthrowanerror IS 0 YEARS OLD',
      'CLASS IS DISMISSED',
    ];
    if (lines.join('|') !== frame.join('|')) throw Error('unexpected program');
    return text;
  },

  // Twoee
  'hello-twoee.twoee': source => {
    const lines = source.trim().split('\n'), start = mustMatch(lines.pop(), /^;;=(.*)$/)[1];
    const rules = lines.map(line => mustMatch(line, /^(.+?)::=(.*)$/).slice(1));
    return rules.reduce((text, [from, to]) => text.replace(from, to), start);
  },

  // Tueue
  'hello-tueue.tueue': decimals(/ASC (\d+)\n?/),

  // Threi
  'hello-threi.threi': source => {
    // o> leaves a 0 and moves on, ho> leaves a 1.
    return fromBits(sequence(/(h?)o>\n?/, ([, one]) => one ? '1' : '0')(source), 8);
  },

  // Turin
  'hello-turin.turin': source => {
    // In the only state, on a 0, it writes the bits and moves after each of them.
    const moves = mustMatch(source, /^OUT ASCII\nIN ASCII\nSTART~0:((?:[01]>)+)\n$/)[1];
    return fromBits(moves.replace(/>/g, ''), 8);
  },

  // Tina
  'hello-tina.tina': captured(/^\.zstr MSG "(.*)\\n"\n\nstart:\n  OUTZ MSG\n  HALT\n$/),

  // T^
  'hello-t-caret.tcaret': captured(/^\^ "TA" "(.*)"\n\$\n$/),

  // The maniacs in Montana
  'hello-the-maniacs-in-montana.montana': captured(/^protest\("(.*)"\)\n$/),

  // Turi
  'hello-turi.turi': builtIn('h'),

  // TCC (esolang)
  'hello-tcc-esolang.tccesolang': source => {
    const rows = mustMatch(source, /^CREATE hello_world\n([^]*)\nIN     hello_world CHOOSE 1\n$/)[1];
    return literals(/INSERT hello_world VALUES \("(.)"\)\n?/)(rows);
  },
};
