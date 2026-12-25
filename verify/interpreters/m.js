'use strict';
// Interpreters for the programs in esolang/m. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, reversedString, codeList, fromBits, popFrom,
  builtIn, atomicNumber, matchBrackets, brainfuck, dialect, accumulator, tapeText, walk, chicken,
} = require('../lib/helpers.js');

module.exports = {
  // Macmac
  'hello-macmac.macmac': decimals(/put\((\d+)\)\n?/),

  // Malfunge
  'hello-malfunge.malfunge': source => {
    const g = source.split('\n');
    const W = Math.max(...g.map(l => l.length));
    const G = g.map(l => [...l.padEnd(W)]);
    let x = 0, y = 0, dx = 1, dy = 0, s = [], out = '', str = false, steps = 0;
    const pop = () => s.length ? s.pop() : 0;
    while (true) {
      if (++steps > 9999) throw Error('unexpected loop');
      if (!G[y] || G[y][x] === undefined) throw Error('out of range');
      const q = G[y][x];
      if (str) {
        if (q === '"') str = false;
        else s.push(q.charCodeAt(0));
      } else if (q === '"') str = true;
      else if (/\d/.test(q)) s.push(+q);
      else if (q === 'o') {
        x += dx;
        y += dy;
      } else if (q === 'd') {
        const t = pop();
        s.push(t, t);
      } else if (q === ';') out += String.fromCharCode(pop());
      else if (q === '@') return out;
      else if ('><^v'.includes(q)) {
        const P = ({ '>': [1, 0], '<': [-1, 0], '^': [0, -1], v: [0, 1] })[q];
        if (dx === P[0] && dy === P[1]) {
          dx = -dx;
          dy = -dy;
        } else if (dx === -P[0] && dy === -P[1]) {
          const t = pop();
          if (P[1] === 0) {
            dx = 0;
            dy = t ? -1 : 1;
          } else {
            dy = 0;
            dx = t ? -1 : 1;
          }
        } else {
          dx = P[0];
          dy = P[1];
        }
      } else if (q !== ' ') throw Error('unexpected ' + q);
      x += dx;
      y += dy;
    }
  },

  // Mang
  'hello-mang.mang': source => {
    const table = mustMatch(source, /^return \{\n((?:\{\d\d(?:,\d\d)*\},\n)+)\}$/)[1].trim();
    const rows = table.split('\n').map(row => row.match(/\d\d/g).map(Number));
    let x = 0, y = 0, direction = 1, value = 0, out = '';
    for (let steps = 0; steps < STEP_LIMIT; steps++) {
      const command = rows[y]?.[x];
      if (command === undefined) return out;
      if (command === 2) value++;
      else if (command === 3) value--;
      else if (command === 9) direction = value ? direction : 1;
      else if (command === 16) direction = value ? -1 : direction;
      else if (command === 17) direction = value ? 1 : direction;
      else if (command === 11) out += String.fromCharCode(value);
      else if (command !== 18 && command !== 20) throw Error('unknown command ' + command);
      else if (!value) {
        y++;
        x = command === 18 ? -1 : 1;
      }
      x += direction;
    }
    throw Error('step limit');
  },

  // Manufactoria
  'hello-manufactoria.manufactoria': source => {
    const m = source.trim().match(/^@([br]+)\$$/);
    return fromBits(m[1].replace(/b/g, '1').replace(/r/g, '0'), 7);
  },

  // Mariofuck
  'hello-mariofuck.mariofuck': dialect({ M: '>', L: '<', Y: '+', C: '-', K: '.', D: '[', B: ']' }),

  // Mascarpone
  'hello-mascarpone.mascarpone': reversedString(/^\[([^\]]*)\]\$(\.+)\$?$/),

  // MASL
  'hello-masl.masl': source => {
    const M = {};
    let out = '';
    for (const l of source.split('\n')) {
      if (!l.trim() || l[0] === '#') continue;
      let m;
      if (m = l.match(/^psh (\d),(\d),0x([0-9a-f]+)$/)) M[m[1] + m[2]] = parseInt(m[3], 16);
      else if (m = l.match(/^cnt (\d),(\d),ch$/)) {
        if (M[m[1] + m[2]] === undefined) throw Error('empty cell at line ' + l);
        out += String.fromCharCode(M[m[1] + m[2]]);
      } else throw Error('unexpected ' + l);
    }
    return out;
  },

  // Matag
  'hello-matag.matag': source => codeList(mustMatch(source, /^\[\[(.*)\]\]\n\n>$/)[1]),

  // Mathlang
  'hello-mathlang.mathlang': source => {
    const variables = {};
    return sequence(/([A-Z])(?:(≤)|=(\d*))\n?/, ([, name, push, value]) => {
      if (push) variables[name] = 0;
      else if (value) variables[name] = +value;
      else return String.fromCharCode(variables[name]);
      return '';
    })(source.replace(/\{[^}]*\}\n?/g, ''));
  },

  // Matrexp
  'hello-matrexp.matrexp': source => {
    let out = '';
    for (const l of source.split('\n'))
      if (!/^[(\[][=-]+[)\]]$/.test(l))
        for (const q of mustMatch(l, /^\[(.*)\]$/)[1].split('|')) {
          const m = q.match(/^O (\d+) *$/);
          if (m) out += String.fromCharCode(+m[1]);
          else if (!/^0 *$/.test(q)) throw Error('unexpected ' + q);
        }
    return out;
  },

  // Memfuck
  'hello-memfuck.memfuck': source =>
    [...literals(/'(.)\\/)(mustMatch(source, /^(.*) \[\.\/\]$/)[1])].reverse().join(''),

  // Mеmоrу
  'hello-memory.memory': source => {
    let P = source.split('\n').map(l => {
      const m = mustMatch(l, /^(\d+)\. (Do nothing)$/);
      return { n: +m[1], k: 'no' };
    });
    let mem = P.map((_, i) => i === 0), old = P.map(() => false), out = '', steps = 0;
    while (true) {
      if (++steps > 99) throw Error('unexpected loop');
      while (true) {
        const nm = mem.slice();
        P.forEach((p, i) => {
          if (mem[i] && !old[i]) {
            old[i] = true;
            if (p.k === 'rem')
              P.forEach((q, j) => {
                if (q.n === p.x) {
                  nm[j] = !nm[j];
                  old[j] = false;
                }
              });
            else if (p.k === 'sopra')
              for (let j = 0; j < i; j++) {
                nm[j] = !nm[j];
                old[j] = false;
              }
          }
        });
        const same = nm.every((x, i) => x === mem[i]);
        mem = nm;
        if (same) break;
      }
      const f = P.filter((_, i) => !mem[i]);
      if (!f.length) return out;
      out += f.map(p => String.fromCharCode(p.n)).join('');
      let n = 1;
      while (P.some(p => p.n === n)) n++;
      P.push(f.length === 1 ? { n, k: 'rem', x: f[0].n } : { n, k: 'sopra' });
      mem.push(true);
      old.push(false);
    }
  },

  // MEMORYLEEK
  'hello-memoryleek.meml': source => {
    let r = 0, out = '';
    const L = source.replace(/\[[^\]]*\]/g, '').split(/[;\n]/).map(x => x.trim()).filter(x => x);
    if (L.shift() !== 'point print') throw Error('unexpected start');
    for (const l of L) {
      let m;
      if (m = l.match(/^print (=|~~) +(\d+)$/)) r = +m[2];
      else if (l === '?print') out += String.fromCharCode(r);
      else if (l !== '#print' && l !== ':print') throw Error('unexpected ' + l);
    }
    return out;
  },

  // Mendeleev
  'hello-mendeleev.mendeleev': source =>
    source.split('\n').map((line, i) => {
      const [, number, symbols] = mustMatch(line, /^H(\d+): Share the discovery of ((?:[A-Z][a-z]?)+)\.$/);
      if (+number !== i + 1) throw Error('unexpected number ' + number);
      return String.fromCharCode(
        symbols.match(/[A-Z][a-z]?/g).reduce((sum, symbol) => sum + atomicNumber(symbol), 0)
      );
    }).join(''),

  // Mention
  'hello-mention.mention': source => {
    const variables = {};
    let value = 0, out = '';
    for (const line of source.split('\n')) {
      const m = mustMatch(line, /^(?:v ([01]+)(?: ([01]{8}))? \/\/ \S+|o 1)$/);
      if (!m[1]) out += String.fromCharCode(value);
      else if (m[2]) value = variables[m[1]] = parseInt(m[2], 2);
      else if (m[1] in variables) value = variables[m[1]];
      else throw Error('undefined ' + m[1]);
    }
    return out;
  },

  // Meowlang
  'hello-meowlang.meow': source => {
    const n = source.split(';')
      .map(x => x.trim())
      .filter(x => x)
      .map(x => {
        if (!/^(Meow)+$/.test(x)) throw Error('unexpected ' + x.slice(0, 20));
        return x.length / 4;
      });
    let out = '', s = [];
    for (let i = 0; i < n.length;) {
      const k = n[i++];
      if (k === 2) s.push(n[i++]);
      else if (k === 10) out += String.fromCharCode(s.pop());
      else throw Error('unknown instruction ' + k);
    }
    return out;
  },

  // mep
  'hello-mep.mep': source => {
    const s = [];
    let out = '';
    for (const l of source.trim().split('\n')) {
      const w = l.trim().split(' ');
      if (!w.every(x => /^mep[.?!,]$/.test(x))) throw Error('unexpected ' + l);
      const p = w.map(x => x[3]).join('');
      if (p === ',,!') out += String.fromCharCode(s.pop());
      else if (p === '!..') s.push(s[s.length - 1]);
      else if (p === '.?') {
        const a = s.pop(), b = s.pop(), z = s.pop();
        if (a === undefined || b === undefined || z === undefined) throw Error('empty stack');
        if (a === b) {
          if (z === 0) return out;
          throw Error('unexpected jump');
        }
      } else if (p.startsWith('..') && p.endsWith('.') && p.length >= 4)
        s.push([...p.slice(2, -1)].reduce((a, x) => a * 3 + '.?!'.indexOf(x), 0));
      else throw Error('unexpected line ' + l);
    }
    return out;
  },

  // Meq
  'hello-meq.meq': source => {
    const t = {};
    let p = 0, out = '';
    const A = { '+': 1, '-': -1, '=': 10, _: -10, '.': 50, ',': -50, ':': 100, ';': -100 };
    const s = source.trim();
    const run = (a, b) => {
      for (let i = a; i < b; i++) {
        const x = s[i];
        if (x in A) t[p] = (t[p] || 0) + A[x];
        else if (x === '>') p++;
        else if (x === '<') p--;
        else if (x === 'r') p = 0;
        else if (x === 't') t[p] = 0;
        else if (x === 'p') out += String.fromCharCode(t[p] || 0);
        else if (x === '!') return true;
        else if (x === '[') {
          const j = s.indexOf(']', i);
          const n = t[p - 1] || 0;
          for (let k = 0; k < n; k++) run(i + 1, j);
          i = j;
        } else throw Error('unexpected ' + x);
      }
    };
    if (!run(0, s.length)) throw Error('missing !');
    return out;
  },

  // Metatape
  'hello-metatape.mt': source => {
    // each cell can hold another tape: "e" goes into it and "x" comes back
    const subroutines = {};
    const main = source.replace(/\/\/.*$/gm, '').replace(/^@ (\S) \{ (\S+) \}$/gm, (all, name, commands) => {
      subroutines[name] = commands;
      return '';
    });
    const newTape = outer => ({ cells: {}, pointer: 0, outer });
    let tape = newTape(), bits = '';
    const run = commands => {
      for (const [command, name] of commands.replace(/\s/g, '').matchAll(/!(.)|[^!]/g)) {
        if (name) run(subroutines[name]);
        else if (command === '<') tape.pointer--;
        else if (command === '>') tape.pointer++;
        else if (command === 'o') bits += tape.cells[tape.pointer] ? 1 : 0;
        else if (command === 'e') tape = tape.cells[tape.pointer] ??= newTape(tape);
        else if (command === 'x') {
          if (!tape.outer) {
            tape.outer = newTape();
            tape.outer.cells[0] = tape;
          }
          tape = tape.outer;
        } else throw Error('unknown command ' + command);
      }
    };
    run(main);
    return fromBits(bits, 8);
  },

  // Methemetics
  'hello-methemetics.methemetics': source => {
    let a, out = '';
    for (const l of source.split('\n')) {
      let m;
      if (m = l.match(/^a = (\d+);$/)) a = +m[1];
      else if (l === '_o = a;') out += String.fromCharCode(a);
      else throw Error('unexpected ' + l);
    }
    return out;
  },

  // MewMew
  'hello-mewmew.mewmew': source => {
    const m = /^::\$(.*);$/s.exec(source.trim());
    if (!m) throw Error('unexpected program');
    return m[1].split(',').map(e => {
      const ev = t => {
        t = t.trim();
        if (t === '####(mew)') return 10;
        if (!/^(mew)+$/.test(t)) throw Error('unexpected term ' + t);
        return t.length / 3;
      };
      let r = 0, sg = 1;
      for (const p of e.trim().split(/ ([+-]) +/).map(x => x)) {
        if (p === '+') sg = 1;
        else if (p === '-') sg = -1;
        else r += sg * p.trim().split('*').map(ev).reduce((a, b) => a * b, 1);
      }
      return String.fromCharCode(r);
    }).join('');
  },

  // Mice in a maze
  'hello-mice-in-a-maze.miceinamaze': source => {
    // a mouse starts from 1, goes up and turns right when it meets a wall. K is a wall unless the cell is 0
    const rows = source.split('\n'), directions = [[0, -1], [1, 0], [0, 1], [-1, 0]], cells = {};
    let y = rows.findIndex(row => row.includes('1')),
      x = rows[y].indexOf('1'),
      turns = 0,
      pointer = 0,
      out = '';
    for (let steps = 0; steps < STEP_LIMIT; steps++) {
      const command = rows[y]?.[x], cell = cells[pointer] || 0;
      if (command === 'E') return out;
      if (command === '+') cells[pointer] = cell + 1;
      else if (command === '-') cells[pointer] = cell - 1;
      else if (command === '>') pointer++;
      else if (command === '<') pointer--;
      else if (command === '.') out += String.fromCharCode(cell);
      else if (!/^[1K ]$/.test(command)) throw Error('unknown command ' + command);
      const wall = cells[pointer] ? 'WK' : 'W';
      const canMove = ([dx, dy]) => !wall.includes(rows[y + dy]?.[x + dx] ?? ' ');
      if (!directions.some(canMove)) throw Error('the mouse is trapped');
      while (!canMove(directions[turns % 4])) turns++;
      x += directions[turns % 4][0];
      y += directions[turns % 4][1];
    }
    throw Error('step limit');
  },

  // Microscript
  'hello-microscript.microscript': reversedString(/^"([^"]*)"anh$/),

  // Mierda
  'hello-mierda.mierda': source =>
    dialect(
      { Mas: '+', Menos: '-', Derecha: '>', Izquierda: '<', Decir: '.', IniciarBucle: '[', TerminarBucle: ']' },
      'word'
    )(source.replace(/\s+Bucle/g, 'Bucle')),

  // Migol 11
  'hello-migol-11.migol11': source => {
    const cells = {};
    const control = ['!#<handler', '!<20', '\\<1?<>[2]', '#<$-1?<>[2]', '#<30000', '2<1:handler', '#!<[*#]'];
    for (const line of source.replace(/\/\/.*$/gm, '').split('\n').map(x => x.trim()).filter(Boolean)) {
      if (control.includes(line)) continue;
      for (const assignment of line.split(/,(?=\d+<)/)) {
        const [, address, character, number] = mustMatch(assignment, /^(\d+)<(?:'(.)|(\d+))$/);
        cells[address] = character ?? +number;
      }
    }
    // cell 20 is the operation (11 = write), 21 the handle (2 = standard output), 22 the address, 23 the length
    if (cells[20] !== 11 || cells[21] !== 2) throw Error('unexpected operation');
    return Array.from({ length: cells[23] }, (_, i) => cells[cells[22] + i]).join('');
  },

  // MiLambda
  'hello-milambda.milambda': source => {
    let G = source.replace(/^\n+|\n+$/g, '').split('\n').map(r => [...r]);
    const W = Math.max(...G.map(r => r.length));
    let x = 0, y = 0, dx = 1, dy = 0, v = 0, out = '';
    for (let k = 0; k < 1e5; k++) {
      if (y < 0 || y >= G.length || x < 0 || x >= W) throw Error('out of range: ' + x + ',' + y);
      const e = G[y][x] || ' ';
      if (e === '>') {
        dx = 1;
        dy = 0;
      } else if (e === '<') {
        dx = -1;
        dy = 0;
      } else if (e === '^') {
        dx = 0;
        dy = -1;
      } else if (e === 'v') {
        dx = 0;
        dy = 1;
      } else if (e === 'Δ') v++;
      else if (e === 'δ') v--;
      else if (e === 'E') v += 10;
      else if (e === 'ε') v -= 10;
      else if (e === 'ς') v = 0;
      else if (e === 'Θ') out += String.fromCharCode(v);
      else if (e === 'λ') return out;
      else if (e !== ' ') throw Error('unexpected character ' + e);
      x += dx;
      y += dy;
    }
    throw Error('step limit');
  },

  // MineFriff
  'hello-minefriff.mf': source => {
    const l = source.split('\n');
    let out = '';
    const S = [];
    let r = null, op = '+';
    const push = () => {
      if (r !== null) S.push(r);
      r = null;
      op = '+';
    };
    let s = l[0];
    if (s[0] !== 'C') throw Error('unknown mode');
    for (const x of s.slice(1)) {
      if (/[0-9a-f]/.test(x)) {
        const v = parseInt(x, 16);
        r = r === null ? v : op === '+' ? r + v : op === '*' ? r * v : NaN;
        op = '+';
      } else if (x === '*') op = '*';
      else if (x === ',') {
        push();
      } else if (x === ':') {
        S.push(S[S.length - 1]);
      } else if (x === '`') break;
      else throw Error('unknown command ' + x);
    }
    if (l[1].trim() !== '>l?#;o~') throw Error('unexpected second line');
    while (S.length) out += String.fromCharCode(S.pop());
    return out;
  },

  // Mineso
  'hello-mineso.mineso': source => {
    let v = 0, out = '';
    for (const l of source.split('\n').slice(1)) {
      if (l[0] === '=') v = l.length - 1;
      else if (l === '>111111') out += String.fromCodePoint(v);
    }
    return out;
  },

  // Minez
  'hello-minez.minez': source => {
    source = source.replace(/\/\/.*$/gm, '').replace(/\s/g, '');
    let out = '', r = 0, m;
    const re = /([+-])(\d+)|(##?)|(;)/y;
    let i = 0;
    while (i < source.length) {
      re.lastIndex = i;
      m = re.exec(source);
      if (!m) throw Error('unexpected syntax ' + source.slice(i, i + 5));
      i = re.lastIndex;
      if (m[1]) r += (m[1] === '+' ? 1 : -1) * m[2];
      else if (m[3]) out += String.fromCharCode(r).repeat(m[3].length);
      else return out;
    }
    return out;
  },

  // Minimal-2D
  'hello-minimal-2d.minimal2d': source => {
    const G = source.replace(/^\n+/, '').split('\n');
    let x = 0, y = 0, dx = 1, dy = 0, p = 0, out = '';
    const t = {};
    for (let k = 0; k < 1e6; k++) {
      const e = (G[y] || '')[x];
      if (e === undefined) return out;
      const v = t[p] || 0;
      if (e === '+') t[p] = (v + 1) & 255;
      else if (e === '-') t[p] = (v - 1) & 255;
      else if (e === '>') p++;
      else if (e === '<') p--;
      else if (e === '.') out += String.fromCharCode(v);
      else if (e === 'U') {
        dx = 0;
        dy = -1;
      } else if (e === 'D') {
        dx = 0;
        dy = 1;
      } else if (e === 'L') {
        dx = -1;
        dy = 0;
      } else if (e === 'R') {
        dx = 1;
        dy = 0;
      } else if (e === '/') {
        if (!v) {
          x += dx;
          y += dy;
        }
      } else if (e !== ' ') throw Error('unexpected ' + e);
      x += dx;
      y += dy;
    }
    throw Error('step limit');
  },

  // Minimalbf
  'hello-minimalbf.mbf': source => {
    let a = 0, out = '';
    for (const x of source) {
      if (x === '+') a++;
      else if (x === '.') out += String.fromCodePoint(a);
      else if (x === '0') a = 0;
    }
    return out;
  },

  // Minimialized Programming Language
  'hello-minimialized-programming-language.mpl': source => {
    const m = mustMatch(
      source,
      /^let string = "(.*)"\nlet i = 0\nwhile i < length\(string\) do\n    printch string\[i\]\n    let i = i \+ 1\nend$/
    );
    let out = '', i = 0;
    while (i < m[1].length) {
      out += m[1][i];
      i = i + 1;
    }
    return out;
  },

  // Minimized BF
  'hello-minimized-bf.minimizedbf': tapeText('+', '>'),

  // Minimized Binary
  'hello-minimized-binary.minbin': source => {
    // digits 1-9 are runs of ones, "0" is a single zero and a control character n is a run of n + 1 zeros
    let bits = '';
    for (const x of source) {
      const code = x.charCodeAt(0);
      if (x === '0') bits += '0';
      else if (code >= 49 && code <= 57) bits += '1'.repeat(code - 48);
      else if (code < 32) bits += '0'.repeat(code + 1);
      else throw Error('unknown character ' + x);
    }
    return fromBits(bits, 8);
  },

  // MiniStringFuck
  'hello-ministringfuck.ministringfuck': source => brainfuck(mustMatch(source, /^[+.]+$/)[0]),

  // Minitable
  'hello-minitable.minitable': source => brainfuck(mustMatch(source.replace(/\s/g, ''), /^[-+.]+$/)[0]),

  // miniUSPL
  'hello-miniuspl.miniuspl': source => {
    let v = '', out = '';
    for (let i = 0; i < source.length; i++) {
      if (source[i] === '>') v = source[++i];
      else if (source[i] === '=') out += v;
      else throw Error('unexpected program');
    }
    return out;
  },

  // --C-=C-C--
  'hello-minusminus-c-c-cminusminus.mccc': source => {
    const variables = {};
    let out = '';
    for (const line of mustMatch(
      source,
      /^#include <stdio\.h>\nvoid main\(\) \{\n([^]*)\n\treturn 0;\n\};$/
    )[1].split('\n')) {
      const m = mustMatch(line, /^\t(?:void (.*)|putchar\((\w+)\));$/);
      if (m[1]) {
        for (const declaration of m[1].split(', ')) {
          const [, name, value] = mustMatch(declaration, /^(\w) = (\d+)$/);
          variables[name] = +value;
        }
      } else out += String.fromCharCode(variables[m[2]] ?? +m[2]);
    }
    return out;
  },

  // --yay
  'hello-minusminus-yay.minusminusyay': source => {
    const st = [];
    let r = 0, out = '';
    for (let i = 0; i < source.length; i++) {
      const x = source[i];
      if (x === '#') {
        const j = source.indexOf(';', i);
        r = parseInt(source.slice(i + 1, j), 16);
        i = j;
      } else if (x === 'p') st.push(r);
      else if (x === ':') st.push(st[st.length - 1]);
      else if (x === '.') {
        if (!st.length) throw Error('empty stack');
        out += String.fromCharCode(st.pop());
      } else if (x !== '\n') throw Error('unexpected ' + x);
    }
    return out;
  },

  // MIRROR
  'hello-mirror.mirror': source => {
    const s = [];
    let out = '';
    const pop = () => {
      if (!s.length) throw Error('empty stack');
      return s.pop();
    };
    for (const x of source.trim()) {
      if (/\d/.test(x)) s.push(+x);
      else if (x === '+') {
        const a = pop(), b = pop();
        s.push(a + b);
      } else if (x === '-') {
        const a = pop(), b = pop();
        s.push(b - a);
      } else if (x === 'x') {
        const a = pop(), b = pop();
        s.push(a * b);
      } else if (x === '*') {
        const a = pop();
        s.push(a, a);
      } else if (x === '&') {
        const b = pop(), a = pop();
        s.push(+('' + a + b));
      } else if (x === "'") out += String.fromCharCode(pop());
      else if (x === '@') return out;
      else throw Error('unexpected ' + x);
    }
    throw Error('missing @');
  },

  // Мне с тобою так повезло
  'hello-mne-s-toboyu-tak-povezlo.txt': source => {
    const s = source.replace(/\s/g, '');
    if (!/^(1[01])+\.$/.test(s)) throw Error('unexpected program');
    return fromBits([...s.slice(0, -1)].filter((_, i) => i % 2).join(''), 8, 1);
  },

  // MNNBFSL
  'hello-mnnbfsl.mnnbfsl': source => {
    const d = [], r = [];
    let out = '', steps = 0;
    const pop = s => {
      if (!s.length) throw Error('empty stack');
      return s.pop();
    };
    for (let i = 0; i < source.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = source[i];
      if (x === '"') {
        const a = pop(d);
        d.push(a, a);
      } else if (x === '+') d.push(pop(d) + 1);
      else if (x === '-') d.push(pop(d) - 1);
      else if (x === '>') r.push(pop(d));
      else if (x === '<') d.push(pop(r));
      else if (x === '[') r.push(i);
      else if (x === ']') {
        const a = pop(d), b = pop(r);
        if (a !== 0) i = b - 1;
      } else if (x === '.') out += String.fromCharCode(pop(d) & 255);
    }
    return out;
  },

  // Moaiscript
  'hello-moaiscript.moaiscript': source => {
    const s = [];
    let out = '';
    const pop = () => {
      if (!s.length) throw Error('empty stack');
      return s.pop();
    };
    for (const l of source.split('\n')) {
      const n = [...l].filter(x => x === '🗿').length;
      if (n !== [...l].length) throw Error('unexpected character');
      if (!n) continue;
      if (n === 2) {
        if (!s.length) throw Error('empty stack');
        out += String.fromCodePoint(s[s.length - 1]);
      } else if (n === 5) {
        const a = pop(), b = pop();
        s.push(b - a);
      } else if (n === 6) s.push(pop() + pop());
      else if (n === 7) s.push(pop() * pop());
      else if (n >= 10) s.push(n - 10);
      else throw Error('unknown command ' + n);
    }
    return out;
  },

  // Monicelli
  'hello-monicelli.monicelli': source =>
    decimals(/tarapiatapioco come se fosse (\d+), tarapiatapioco a posterdati +#.*\n?/)(
      mustMatch(source, /^Lei ha clacsonato\nvoglio la tarapiatapioco, Mascetti\n([^]*\n)vaffanzum!$/)[1]
    ),

  // Monotonic Boolfuck
  'hello-monotonic-boolfuck.mb': source => {
    const t = {};
    let p = 0, b = '';
    for (const x of source) {
      if (x === '1') t[p] = 1;
      else if (x === '>') p++;
      else if (x === '<') p--;
      else if (x === ';') b += t[p] || 0;
      else if (/[,[\]]/.test(x)) throw Error('unexpected program');
    }
    return fromBits(b, 8, true);
  },

  // Mostawesomeprogramminglanguage
  'hello-mostawesomeprogramminglanguage.mapl': source =>
    chicken(
      source.split('\n').map(line => {
        const words = line.trim().split(/\s+/).filter(Boolean);
        for (const word of words)
          if (word !== 'thisisthemostawesomeprogramminglanguageeverthateveryoneshoulduseseriouslyitisthatgood')
            throw Error('unknown word ' + word);
        return words.length;
      })
    ),

  // Mouse
  'hello-mouse.mouse': source => {
    const m = source.match(/^"([^"!]*)" (\d+) !'\n\$\$\s*$/);
    return m[1] + String.fromCharCode(+m[2]);
  },

  // Muppp
  'hello-muppp.muppp': source => {
    const w = source.trim().split(/\s+/).map(x => x.length);
    const s = [];
    let out = '';
    for (let i = 0; i < w.length; i++) {
      const x = w[i];
      if (x === 4) s.push(w[++i]);
      else if (x === 3) s.pop();
      else if (x === 8) s.push(s.pop() + w[++i]);
      else if (x === 9) s.push(s.pop() - w[++i]);
      else if (x === 10) s.push(s.pop() * w[++i]);
      else if (x === 14) {
        if (!s.length) throw Error('empty stack');
        out += String.fromCharCode(s[s.length - 1]);
      } else if (x === 15) s.push(s[s.length - 1]);
      else if (x === 16) return out;
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // MagiStack
  'hello-magistack.magistack': source => {
    // a skip goes on to the next character of the list, or to the end of the program
    const skip = (s, direction, stops) => {
      do s.x += direction; while (s.x >= 0 && s.at(s.x, 0) !== ' ' && !stops.includes(s.at(s.x, 0)));
    };
    return walk(source.trimEnd(), {
      '~': s => s.stack.reverse(),
      '|': () => {},
      ',': s => s.print(),
      '?': s => s.stack.push(s.stack.length),
      0: s => s.stack.push(0),
      '=': s => { if (s.pop() !== s.pop()) s.x++; },
      '#': s => skip(s, 1, '#|]'),
      '@': s => skip(s, -1, '@|['),
    }, { wrap: false });
  },

  // Marbelous
  'hello-marbelous.mbl': source => {
    let marbles = [], out = '';
    const rows = source.trimEnd().split('\n').filter(line => !line.startsWith('#')).map(line => line.split(' '));
    rows.forEach((row, y) => row.forEach((cell, x) => {
      if (cell !== '..') marbles.push({ x, y, value: parseInt(mustMatch(cell, /^[\dA-F]{2}$/)[0], 16) });
    }));
    // at each tick all the marbles fall by one row, and those that leave the board are printed from the left
    while (marbles.length) {
      for (const marble of marbles) marble.y++;
      const fallen = marbles.filter(marble => marble.y >= rows.length).sort((a, b) => a.x - b.x);
      out += String.fromCharCode(...fallen.map(marble => marble.value));
      marbles = marbles.filter(marble => marble.y < rows.length);
    }
    return out;
  },

  // Memescript
  'hello-memescript.memescript': source => {
    const words = [
      'frick frack', 'diddily dack', 'patty wack', 'snick snack', 'crack pack', 'slack mack', 'quarterback', 'crackerjack', 'biofeedback',
      'backtrack', 'thumbtack', 'sidetrack', 'tic tac',
    ];
    const text = mustMatch(source, /^what the\s([^]*)$/)[1];
    const values = text.match(RegExp(words.join('|'), 'g')).map(x => words.indexOf(x) + 1);
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (let i = 0; i < values.length; i++) {
      const command = values[i];
      if (command === 6) pop();
      else {
        const next = values[++i];
        if (command === 1) stack.push(next);
        else if (command === 2) stack.push(pop() + next);
        else if (command === 3) stack.push(pop() - next);
        else if (command === 4) stack.push(pop() * next);
        else if (command === 7 && next === 2) out += String.fromCharCode(stack.at(-1));
        else throw Error('unsupported command ' + words[command - 1]);
      }
    }
    return out;
  },

  // Mindcrap
  'hello-mindcrap.mindcrap': source => {
    let value = 0, out = '';
    for (const [token] of source.replace(/~[^~]*~/g, '').matchAll(/\d+|\S/g)) {
      if (/\d/.test(token)) value = Number(token);
      else if (/[A-Za-z]/.test(token)) value = token.charCodeAt(0);
      else if (token === '.') out += String.fromCharCode(value);
      else if (token === '+') value++;
      else if (token === '-') value--;
      else throw Error('unsupported command ' + token);
    }
    return out;
  },

  // Minil
  'hello-minil.minil': accumulator({ increment: '+', decrement: '-', print: '%', zero: 'r' }),

  // Mot
  'hello-mot.mot': source => {
    let value = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === ')') value++;
      else if (x === '+') value %= 256;
      else if (x === '≠') out += String.fromCharCode(value);
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // Matrixfuck
  'hello-matrixfuck.matrixfuck': source => {
    // Two turns of 45 degrees make the pointer go down instead of right. The reader never turns.
    const cells = {}, jumps = matchBrackets([...source]), steps = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
    let x = 0, y = 0, direction = 0, out = '';
    for (let i = 0; i < source.length; i++) {
      const command = source[i], cell = x + ',' + y, value = cells[cell] || 0, move = '< >'.indexOf(command) - 1;
      if (command === '}') direction = (direction + 1) % 8;
      else if (command === '{') direction = (direction + 7) % 8;
      else if (command === '<' || command === '>') {
        x += move * steps[direction][0];
        y += move * steps[direction][1];
      } else if (command === '+') cells[cell] = value + 1;
      else if (command === '-') cells[cell] = value - 1;
      else if (command === '.') out += String.fromCharCode(value);
      else if (command === '[' && !value || command === ']' && value) i = jumps[i];
    }
    return out;
  },

  // Malbrain
  'hello-malbrain.malbrain': source => {
    let command = 0, program = '';
    for (const x of source) {
      if (x === '>') command = (command + 1) % 8;
      if (x === '.') program += '><+-.,[]'[command];
    }
    return brainfuck(program);
  },

  // Microscript II
  'hello-microscript-ii.microscript2': captured(/^"(.*)"\n$/),

  // maybe
  'hello-maybe.maybe': captured(/^"(.*)" println \.\n$/),

  // Methesis
  'hello-methesis.methesis': captured(/^main\(output\(string\(“(.*)”\)\)\)\n$/),

  // MIG
  'hello-mig.mig': captured(/^0"(.*)"\n$/),

  // mdown
  'hello-mdown.mdown': captured(/^([^*_#`>]*)$/),

  // Moescript
  'hello-moescript.moescript': captured(/^\[OWO\/main\]\n<UWU\/main>\n\[nya~\/(.*)\]\n<\\UWU>\n$/),

  // Made up grammar rules
  'hello-made-up-grammar-rules.grammar': captured(/^a sentence ends with "(.*)"\n$/),

  // M?!
  'hello-m-question-bang.mqb': source => {
    let mode = 0;
    return brainfuck([...source.replace(/\s/g, '')].map(x => {
      if (x === 'm') mode = (mode + 1) % 4;
      return x === 'm' ? '' : ['+-', '><', '[]', '.,'][mode]['?!'.indexOf(x)];
    }).join(''));
  },

  // Messyscript
  'hello-messyscript.messyscript': dialect({
    "20ri-4;t[5;t'[y;e'teu;354y;;56;'5lu;y65l'ytyl';ry;rtly;t'yl'r;y'": '+',
    "];ae][flw[er.[w;r';ew.'rt;e';,erf/r;t.e'.fre.f'r;.rg;el[rw][p43p3": '-',
    "930pl[wer;lr[p[lwetl[erwltrewt[er;t3l.t;43.';w]er\\e]e;g[er.][.rt[.e[w]r[": '<',
    "\\];[]lr[plp[r[pelpr[,gp[lsp[glr[pt,g[pr,g[lsg[plfsdgdsfpl[erlt[lwt[43[]5l4[;.tr.": '>',
    "][][e[w]prepf][eg]rpe[t]lre[]lgr]o320wr89`]2l1]p`l23pr2o4]2lf]2;r][32;r][2``]234;][23": '.',
    "]\\]p][l[weo[p4o40ti40er0iteotp[r]23;[rle[wptlo34wtp[rel[1;`][l3[l[rplew[fl[`1[l[wlr[pewlr[p": ',',
    "\\];[]fl[roeotp[ore][gper][g;rw][;g][r;eg][le]f[el]f]w[r][wper][pwtlregl]erl][;]e;][e;t[erpt][p": '[',
    "\\[]pe[3202-432o-0rkepk[1[pwplwpflerp[glep[r[er[pe[tpre][]t\\][p[0-=30-323-=232[r[ept[erg[erpt]": ']',
  }, 'line'),

  // Mox
  'hello-mox.mox': source => {
    const lines = source.trim().split('\n'), cells = [0];
    let pointer = 0, out = '';
    for (let i = 0, steps = 0; i < lines.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const [, command, a, b] = mustMatch(lines[i], /^(m|i|(?=!)|(?=g))(?:!(\d+)|g(\d+,\d+))?$/);
      if (command === 'm') cells[++pointer] ??= 0;
      else if (command === 'i') cells[pointer]++;
      else if (a) out += String.fromCharCode(cells[a]);
      else {
        const [line, limit] = b.split(',').map(Number);
        if (cells[pointer] <= limit) i = line - 2;
      }
    }
    return out;
  },

  // Mail
  'hello-mail-esolang.mail': captured(/^"(.*)" @ ;\n$/),

  // MinskyX
  'hello-minskyx.minskyx': decimals(/c0 = (\d+)\noutputascii\(c0\)\n?/),

  // Mindwhipper
  'hello-mindwhipper.mindwhipper': source => {
    const steps = { '+': 1, '-': -1, ']': 10, '[': -10 };
    let cell = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '.') out += String.fromCharCode(cell);
      else if (x in steps) cell += steps[x];
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // moar cheese :3
  'hello-moar-cheese-3.moarcheese': literals(/\((.)\) ?/),

  // Meow (tommyaweosme)
  'hello-meow-tommyaweosme.meowt': captured(/^meow\("(.*)"\)\n$/),

  // ->
  'hello-minusgreater.minusgreater': captured(/^\\p(.*)\n$/),

  // Multiline
  'hello-multiline.multiline': captured(/^print\("(.*)"\)\n$/),

  // mihaieso esomixup
  'hello-mihaieso-esomixup.esomixup': builtIn('w'),

  // Moditape
  'hello-moditape.mt': literals(/([^[\]|_:#&?])\]?/),

  // MarkupL
  'hello-markupl.markupl': captured(/^"(.*)"\n$/),

  // Minipy
  'hello-minipy.minipy': captured(/^p\("(.*)"\)\n$/),

  // MUSYS
  'hello-musys.musys': captured(/^"(.*)" \$\n$/),

  // MatrixLang
  'hello-matrixlang.matrixlang': captured(/^trace "(.*)"\n$/),

  // Manuever
  'hello-manuever.manuever': captured(/^P\((.*)\)\n$/),

  // Minic
  'hello-minic.minic': captured(/^main\(\)\{puts\("(.*)"\);\}\n$/),

  // Minkolang
  'hello-minkolang.minkolang': captured(/^"(.*)"\(O\)\.\n$/),

  // Merucik
  'hello-merucik.merucik': captured(/^"(.*)"\[\.<\]\n$/),

  // MultiScript
  'hello-multiscript.multiscript': source => {
    const main = mustMatch(source, /^@PROGRAM_NAME\n[\s\S]*\n@main\n([\s\S]*)\n\n@cleanup\n$/)[1];
    return mustMatch(main, /^->A: \{\n    print "(.*)"\n    end\n\}$/)[1];
  },

  // MacroBeep
  'hello-macrobeep.macrobeep': source => mustMatch(source, /^macro main\n  pr (\S+)\n$/)[1].replace(/\[\]/g, ' '),

  // -string
  'hello-minus-string.minusstring': source => {
    // Each word starts with a hyphen; a hyphen alone is a space.
    const words = mustMatch(source, /^-out = (.*)\n$/)[1].split(' ');
    return words.map(word => mustMatch(word, /^-(.*)$/)[1] || ' ').join('');
  },

  // MeawLang
  'hello-meawlang.meaw': (() => {
    let value = 0;
    return sequence(/M([iye])(a+)w\s*/, ([, command, count]) => {
      if (command === 'e') return String.fromCharCode(value).repeat(count.length);
      value += command === 'i' ? count.length : -count.length;
      return '';
    });
  })(),

  // MikuLang
  'hello-mikulang.mikulang': source => {
    let value = 0, out = '';
    const lines = mustMatch(source, /^([^]*)\nZundamon\n$/)[1].split('\n');
    for (const line of lines) {
      const [, command, number] = mustMatch(line, /^(Miku|Teto|Gumi)(?: (\d+))?$/);
      if (command === 'Gumi') out += String.fromCharCode(value);
      else value += command === 'Miku' ? +number : -number;
    }
    return out;
  },

  // MetaGolfScript
  'hello-metagolfscript.metagolfscript': captured(/^'(.*)'\n$/),

  // Morse-Assembly-Language
  'hello-morse-assembly-language.morseasm': source => {
    const letters = { '.-': 'A', '--': 'M', '---': 'O', '..-': 'U', '-': 'T', '...-': 'V', '-..-': 'X', '--..--': ',' };
    const digits = ['-----', '.----', '..---', '...--', '....-', '.....', '-....', '--...', '---..', '----.'];
    const decode = word => word.split(' ').map(x => letters[x] || digits.indexOf(x)).join('');
    const lines = source.trim().split('\n').map(line => line.split(' / ').map(decode).join(' '));
    return decimals(/MOV AX, (\d+)\nOUT AX\n?/)(lines.join('\n'));
  },
};
