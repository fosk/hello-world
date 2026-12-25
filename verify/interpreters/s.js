'use strict';
// Interpreters for the programs in esolang/s. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, sequence, literals, decimals, reversedString, repeated, codeList, fromBits, popFrom,
  builtIn, brainfuck, dialect, accumulator, befunge, walk, subleq,
} = require('../lib/helpers.js');

// Self-modifying Brainfuck: the tape also holds the program, that starts from cell 0.
const selfModifyingBrainfuck = (source, start) => {
  const cells = Object.fromEntries([...source].map((x, i) => [i, x.charCodeAt(0)]));
  const at = i => String.fromCharCode(cells[i] || 0);
  let pointer = start, next = 0, out = '';
  // from a bracket to the one that closes or opens the same pair
  const jump = direction => {
    let depth = 0;
    do {
      if (next < 0 || next >= source.length) throw Error('unmatched bracket');
      if (at(next) === '[') depth++;
      if (at(next) === ']') depth--;
      if (depth) next += direction;
    } while (depth);
  };
  for (let steps = 0; next < source.length; steps++) {
    if (steps > STEP_LIMIT) throw Error('step limit');
    const x = at(next), cell = cells[pointer] || 0;
    if (x === '+') cells[pointer] = (cell + 1) % 256;
    else if (x === '-') cells[pointer] = (cell + 255) % 256;
    else if (x === '>') pointer++;
    else if (x === '<') pointer--;
    else if (x === '.') out += String.fromCharCode(cell);
    else if (x === '[' && !cell) jump(1);
    else if (x === ']' && cell) jump(-1);
    next++;
  }
  return out;
};

module.exports = {
  // S.B.M.F.B
  'hello-s-b-m-f-b.sbmfb': source => brainfuck(mustMatch(source, /^€\((.*)\)run$/)[1]),

  // SAS (esolang)
  'hello-sas-esolang.sas': source => {
    const m = {};
    let out = '';
    for (const l of source.split('\n')) {
      const [a, b, d] = l.split(' ');
      if (a === 'ADD') m[b] = (m[b] || 0) + (1 << d);
      else out += String.fromCodePoint(m[b]);
    }
    return out;
  },

  // Sashleyfuck
  'hello-sashleyfuck.sashleyfuck': dialect({ h: '+', l: '-', e: '.', s: '>', a: '<', y: ',', '[': '[', ']': ']' }),

  // Sayonara
  'hello-sayonara.txt': source =>
    sequence(/\((space|.)\)(?: |$)/, m => m[1] === 'space' ? ' ' : m[1])(
      mustMatch(source, /^\(main x \(output (.*)\)\) \(1\)$/)[1]
    ),

  // Sclipting
  'hello-sclipting.sclipting': source => {
    const s = [''];
    let i = 0;
    const C = [...source.trim()];
    while (i < C.length) {
      if (C[i] === '\u4e1f') {
        s.pop();
        i++;
        continue;
      }
      const w = [];
      while (i < C.length) {
        const k = C[i].codePointAt(0);
        if (k < 0xAC00 || k > 0xD7A3) break;
        w.push(k);
        i++;
      }
      if (!w.length) throw Error('unknown command ' + C[i]);
      const b = [];
      for (let j = 0; j < w.length; j += 2) {
        const a = w[j] - 0xAC00;
        if (j + 1 === w.length) {
          if (a & 15 || a > 0xFFF) throw Error('missing last value');
          b.push(a >> 4);
        } else if (w[j + 1] >= 0xBC00) {
          if (j + 2 !== w.length) throw Error('expected two values');
          b.push(a >> 4, ((a & 15) << 4) | (w[j + 1] - 0xBC00));
        } else {
          const e = w[j + 1] - 0xAC00;
          b.push(a >> 4, ((a & 15) << 4) | (e >> 8), e & 255);
        }
      }
      s.push(b.map(x => String.fromCharCode(x)).join(''));
    }
    return s.join('');
  },

  // Scratch is dumb
  'hello-scratch-is-dumb.scratchisdumb': dialect(
    { '05': '>', '04': '<', '00': '+', '01': '-', '03': '.', '06': '[', '07': ']' },
    'word'
  ),

  // SCREAMCODE
  'hello-screamcode.AUGH': dialect(
    { AAAH: '>', AAAAGH: '<', FUCK: '+', SHIT: '-', '!!!!!!': '.', OW: '[', OWIE: ']' },
    'word'
  ),

  // Screw
  'hello-screw.scw': source =>
    dialect({ '>': '>', '<': '<', '+': '+', '-': '-', '.': '.', '{': '[', '}': ']' })(
      mustMatch(source, /^(.*)~$/)[1]
    ),

  // ScripTur
  'hello-scriptur.scriptur': source => {
    const R = {};
    source.split('\n').forEach((l, i) => {
      const m = mustMatch(l, /^\((\d+),(\d+),1,(\d+)\)$/);
      R[i + 1] = [+m[1], +m[2], +m[3]];
    });
    let s = 1, out = '';
    while (s) {
      const [a, b, n] = R[s];
      if (a !== 0) throw Error('unexpected read');
      out += String.fromCharCode(b);
      s = n;
    }
    return out;
  },

  // SDOTOS
  'hello-sdotos.sdotos': source => {
    let H = 0, S = 0, out = '';
    for (let i = 0; i < source.length; i++) {
      const x = source[i];
      if (x === 'i' || x === 'n') {
        const n = source[++i];
        if (n === undefined) throw Error('unexpected end');
        const v = /\d/.test(n) ? +n : n.charCodeAt(0);
        H += x === 'i' ? v : -v;
      } else if (x === 'f') out += String.fromCharCode(H);
      else if (x === 't') H *= S;
      else if (x === 's') S++;
      else if (x === 'o') out += String.fromCharCode(S);
      else if (x === 'p') S = 0;
      else if (x === 'w') S *= 2;
      else if (x === 'a') S += H;
      else if (x === 'c') H = S;
      else if (x === '!') out += S;
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Seclusion
  'hello-seclusion.txt': source => codeList(mustMatch(source, /^!%#!\((.*)\)$/)[1]),

  // Seeker
  'hello-seeker.seeker': source => {
    const m = {};
    let out = '';
    for (const x of source.replace(/_$/, '').split('.')) {
      if (!x) continue;
      let y;
      if (y = x.match(/^@(\w+):(\d+)$/)) m[y[1]] = +y[2];
      else if (y = x.match(/^\$(\w+)$/)) out += String.fromCodePoint(m[y[1]]);
      else if (!/^!\w+$/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // SeeLlash
  'hello-seellash.seellash': source => {
    let a = 0, s = 0, out = '', steps = 0;
    const it = {}, J = {}, st = [];
    [...source].forEach((x, i) => {
      if (x === '(') st.push(i);
      if (x === ')') {
        const q = st.pop();
        J[q] = i;
        J[i] = q;
      }
    });
    for (let i = 0; i < source.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = source[i];
      if (x === '+') a++;
      else if (x === '-') a--;
      else if (x === '~') {
        s = a;
        a = 0;
      } else if (x === '`') {
        a = s;
        s = 0;
      } else if (x === '^') [a, s] = [s, a];
      else if (x === '.') out += String.fromCharCode(a);
      else if (x === '(') {
        it[i] = s;
      } else if (x === ')') {
        const q = J[i];
        if (--it[q] > 0) i = q;
      } else if (/\s/.test(x));
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // Self-modifying Brainfuck#
  'hello-self-modifying-brainfuck-sharp.smbfsharp': source => selfModifyingBrainfuck(source, 0),

  // Self-modifying Brainfuck
  'hello-self-modifying-brainfuck.smbf': source => selfModifyingBrainfuck(source, source.length),

  // Self-Recursive Brainfuck
  'hello-self-recursive-brainfuck.srb': source => brainfuck(mustMatch(source, /^[-+.,<>[\]\s]+$/)[0]),

  // Semiconkéfalos
  'hello-semiconkefalos.semiconkefalos': source => {
    const s = source.replace(/\s/g, '');
    if (/[^;\u037e]/.test(s) || s.length % 3) throw Error('unexpected program');
    const t = s.match(/.{3}/g).map(x => parseInt([...x].map(y => y === ';' ? 0 : 1).join(''), 2));
    const a = brainfuck(t.map(x => '><+-.,[]'[x]).join('')), b = brainfuck(t.map(x => '<>+-.,[]'[x]).join(''));
    if (a !== b) throw Error('the two readings give different outputs');
    return a;
  },

  // SendStuff
  'hello-sendstuff.sendstuff': source => {
    let value = 0;
    return source.split('\n').map(line => {
      const [, operation, number] = mustMatch(line, /^(?:>\((Add|Subtract) +(\d+))? +>\(Output\)$/);
      if (operation) value += operation === 'Add' ? +number : -number;
      return String.fromCharCode(value);
    }).join('');
  },

  // ser2
  'hello-ser2.ser2': source => {
    const m = mustMatch(source, /!'@run-:#: \/ print--:#:\n(.*)eol:$/);
    return literals(/--:'(.):/)(m[1]) + '\n';
  },

  // Set
  'hello-set.set': source => {
    const M = {};
    for (let i = 65; i < 91; i++) {
      M[String.fromCharCode(i)] = i;
      M[String.fromCharCode(i + 32)] = 0;
    }
    let out = '';
    for (const l of source.split('\n')) {
      const m = l.match(/^set ! (\d+|[A-Za-z])$/);
      if (!m) throw Error('unexpected ' + l);
      out += String.fromCharCode(/\d/.test(m[1]) ? +m[1] : M[m[1]]);
    }
    return out;
  },

  // Sey
  'hello-sey.sey': source => {
    let a = 0, s = [], out = '';
    for (const x of source.replace(/\n/g, '').matchAll(/-(\d+)(\*?)|(\^)|(&)|(.)/g)) {
      if (x[5]) throw Error('unexpected ' + x[5]);
      if (x[2]) a = a * -x[1];
      else if (x[1]) a -= +x[1];
      else if (x[3]) s.push(a);
      else if (s.length) out += String.fromCharCode(s.pop());
      else {
        out += String.fromCharCode(a);
        a = 0;
      }
    }
    return out;
  },

  // ▀▄█▌▐░▒▓
  'hello-shade.shade': source =>
    dialect({ '▓': '>', '▒': '<', '█': '+', '░': '-', '▌': '.', '▐': ',', '▀': '[', '▄': ']' })(
      mustMatch(source, /^SHADE v1\n---\n([^]*)$/)[1]
    ),

  // #b (Sharp flat)
  'hello-sharp-flat.sharpflat': dialect(
    { 'bb#': '>', '##b': '<', bbb: '+', '###': '-', '#b#': '.', '#bb': '[', 'b##': ']' },
    3
  ),

  // ShiftbB
  'hello-shiftbb.shiftbb': source => {
    const b = [];
    let p = 0, out = '';
    const g = i => b[i] ? 1 : 0;
    const by = q => {
      let v = 0;
      for (let i = 0; i < 8; i++) v = v * 2 + g(q + i);
      return v;
    };
    for (const x of source) {
      if (x === '.') p++;
      else if (x === ',') p--;
      else if (x === '1') for (let i = 0; i < 8; i++) b[p + i] = 0;
      else if (x === '2') for (let i = 0; i < 8; i++) b[p + i] = 1;
      else if (x === '_') {
        const n = by(p);
        if (n === 0) out += String.fromCharCode(by(p - 8));
        else if (n === 255) out += by(p - 8).toString(16);
        else throw Error('unexpected print ' + n);
      } else if (x === '/') return out;
      else if (/\s/.test(x));
      else throw Error('unexpected ' + x);
    }
    throw Error('missing /');
  },

  // ShiftEso
  'hello-shifteso.shifteso': decimals(/>0,(\d+)<0,0\./),

  // Shinda Sakana
  'hello-shinda-sakana.shindasakana': source => {
    let a = 0, out = '';
    for (const x of source) {
      if (x === '増') a++;
      else if (x === '減') a--;
      else if (x === '乗') a *= a;
      else if (x === '書') out += String.fromCodePoint(a);
      else if (x !== '\n') throw Error('unknown command ' + x);
      if (a === -1 || a === 256) a = 0;
    }
    return out;
  },

  // Shove
  'hello-shove.shove': source => {
    const G = {};
    source.split('\n').forEach((l, y) =>
      [...l].forEach((x, X) => {
        G[X + ',' + y] = x;
      }));
    let x = 0, y = 0, d = [1, 0], out = '';
    const s = [], pop = popFrom(s);
    const g = (a, b) => {
      const v = G[a + ',' + b];
      return v === undefined ? ' ' : v;
    };
    const box = () => {
      const k = Object.keys(G).map(z => z.split(',').map(Number));
      return [
        Math.min(...k.map(z => z[0])),
        Math.max(...k.map(z => z[0])),
        Math.min(...k.map(z => z[1])),
        Math.max(...k.map(z => z[1]))
      ];
    };
    for (let k = 0; k < 1e4; k++) {
      const [x0, x1, y0, y1] = box();
      if (x < x0 || x > x1 || y < y0 || y > y1) return out;
      const a = g(x, y);
      if (a === '"' || a === "'") {
        let t = '';
        const stk = [a];
        for (;;) {
          x += d[0];
          y += d[1];
          if (x < x0 || x > x1 || y < y0 || y > y1) throw Error('unclosed string');
          const e = g(x, y);
          if (e === stk[stk.length - 1]) {
            stk.pop();
            if (!stk.length) break;
          } else if (e === '"' || e === "'") stk.push(e);
          t += e;
        }
        s.push(t);
      } else if ('<v>^'.includes(a)) d = ({ '<': [-1, 0], '>': [1, 0], '^': [0, -1], v: [0, 1] })[a];
      else if ('AV()'.includes(a)) {
        const e = ({ A: [0, -1], V: [0, 1], '(': [-1, 0], ')': [1, 0] })[a];
        const t = pop();
        if ((e[0] === d[0] && e[1] === d[1]) || (e[0] === -d[0] && e[1] === -d[1]))
          throw Error('unsupported command');
        const sx = x + e[0], sy = y + e[1];
        const ray = [];
        for (let q = 0; q < 400; q++) {
          const K = sx + d[0] * q + ',' + (sy + d[1] * q);
          if (G[K] !== undefined) {
            ray.push([q, G[K]]);
            delete G[K];
          }
        }
        ray.forEach(([q, v]) => {
          G[sx + d[0] * (q + t.length) + ',' + (sy + d[1] * (q + t.length))] = v;
        });
        [...t].forEach((v, q) => {
          G[sx + d[0] * q + ',' + (sy + d[1] * q)] = v;
        });
      } else if (a === 'S') out += s.length ? s[s.length - 1] : '';
      else if (a === 'n') out += '\n';
      else if (a === ' ' || a === '!');
      else throw Error('unknown command ' + a);
      x += d[0];
      y += d[1];
    }
    throw Error('step limit');
  },

  // 硕鼠
  'hello-shuoshu.shuoshu': source => {
    let st = [0], r = 0, out = '';
    for (const l of source.split('\n')) {
      const n = l.length;
      if (n === 1) r = st.at(-1);
      else if (n === 4) out += String.fromCodePoint(r);
      else if (n === 7) r++;
      else if (n === 8) r--;
      else if (n === 2) st.push(r);
      else if (n >= 12) st.push(n - 12);
      else if (n) throw Error('unknown command ' + n);
    }
    return out;
  },

  // Sickfrog
  'hello-sickfrog.sfrgp': source =>
    source.split('\n').map(line => mustMatch(line, /^cr (.{1,5})$/)[1]).join(''),

  // Sipes
  'hello-sipes.sipes': source =>
    source.split('\n').map(l => {
      if (!/^[01]{8}100$/.test(l)) throw Error('unexpected program');
      return String.fromCodePoint(parseInt(l.slice(0, 8), 2));
    }).join(''),

  // 死鱼……吗？
  'hello-siyu-ma.siyuma': accumulator({ increment: '上', decrement: '下', square: '方', print: '写' }),

  // Skull
  'hello-skull.skull': source => {
    const m = mustMatch(source, /^:ASC:((?:\{\d\[\+\d+\]\})+)((?:\|\d\|)+)$/);
    const cells = Object.fromEntries([...m[1].matchAll(/(\d)\[\+(\d+)\]/g)].map(x => [x[1], +x[2]]));
    return sequence(/\|(\d)\|/, x => String.fromCharCode(cells[x[1]]))(m[2]);
  },

  // Skull+
  'hello-skullplus.skullp': source => {
    const m = mustMatch(source, /^:ASC:((?:\{\d\[\d+\]\})+)((?:<\d>)+)$/);
    const cells = Object.fromEntries([...m[1].matchAll(/(\d)\[(\d+)\]/g)].map(x => [x[1], +x[2]]));
    return sequence(/<(\d)>/, x => String.fromCharCode(cells[x[1]]))(m[2]);
  },

  // Slim
  'hello-slim.slim': source => {
    // "@" inverts the only bit on the stack and "^" sends it to the output
    let bit = 0, bits = '';
    for (const x of mustMatch(source, /^0([@^\n]+)$/)[1]) {
      if (x === '@') bit = 1 - bit;
      if (x === '^') bits += bit;
    }
    return fromBits(bits, 8);
  },

  // small s.c.r.i.p.t.
  'hello-small-s-c-r-i-p-t.smallscript': source => source.trim().replace(/\\(.)/g, '$1'),

  // Smellcode
  'hello-smellcode.smellcode': literals(/`(.)\./),

  // :)
  'hello-smile.smile': source => {
    const d = { ':)': 0, ':P': 1, ':]': 2, ':D': 3 };
    return source.split('\n').map(l => {
      const k = l.split(';')[0].trim().split(/\s+/);
      if (k[0] !== ':)' || k[1] !== ':>' || k.at(-1) !== ':O') throw Error('unexpected program');
      return String.fromCodePoint(k.slice(2, -1).reduce((a, x) => a * 4 + d[x], 0));
    }).join('');
  },

  // SMITHb
  'hello-smithb.smithb': source => {
    const [, times, stack] = mustMatch(source, /^(\d+)\(0 \*\) \* \*\n(.*)$/);
    const values = [];
    sequence(/(?:"(.)"|(\d+))(?: |$)/, m => {
      values.push(m[1] || String.fromCharCode(+m[2]));
      return '';
    })(stack);
    if (values.length !== +times) throw Error('unexpected number of prints');
    return values.reverse().join('');
  },

  // smotslang
  'hello-smotslang.smotslang': source =>
    sequence(/crumble (?:'(.)|\^(\d+)) retry(?:\n|$)/, m => m[1] || String.fromCharCode(+m[2]))(
      mustMatch(source, /^reload\n([^]*)$/)[1]
    ),

  // Snake Shit
  'hello-snake-shit.snakeshit': source =>
    sequence(/#(\\n|.)/, m => m[1] === '\\n' ? '\n' : m[1])(mustMatch(source, /^\$>(.*)$/)[1]),

  // Snub
  'hello-snub.snub': source => {
    let a = 0, out = '';
    source.split('\n').forEach((l, i) => {
      for (const x of l) {
        if (x === '&') {
          if (i % 2 === 0) a++;
        } else if (x === '/') {
          if (i % 2 === 1) a--;
        } else if (x === '!') out += String.fromCodePoint(a);
        else throw Error('unexpected program');
      }
    });
    return out;
  },

  // SOAP
  'hello-soap.soap': literals(/"(.)/),

  // Sokolang
  'hello-sokolang.sokolang': source => {
    const m = mustMatch(source, /\nh:10,(\d+),([\d,]+)\n/);
    const L = m[2].split(',');
    if (L.length !== +m[1]) throw Error('unexpected length');
    return codeList(m[2]);
  },

  // Something
  'hello-something.some': decimals(/ADD (\d+)\nCHR ?\nZER\n?/),

  // Somp
  'hello-somp.somp': source => {
    let out = '', s = [];
    for (const x of source.replace(/\s/g, '')) {
      if (x === '^') s.push(0);
      else if (/\d/.test(x)) s.push(s.pop() * 10 + +x);
      else if (x === '&') s.reverse();
      else if (x === '.') {
        if (!s.length) throw Error('empty stack');
        out += String.fromCharCode(s.pop());
      } else throw Error('unexpected ' + x);
    }
    return out;
  },

  // SOS
  'hello-sos.sos': source => {
    const cur = [];
    let b = '';
    for (const x of source) {
      if (x === '!') b += cur.length ? 1 : 0;
      else if (x === '+') cur.push([]);
      else if (x === '-') {
        if (!cur.length) return fromBits(b, 8);
        cur.pop();
      } else if (/[\sa-zA-Z0-9,.]/.test(x));
      else throw Error('unexpected ' + x);
    }
    if (b.length % 8) {
      const k = b.length % 8;
      b = b.slice(0, -k) + '0'.repeat(8 - k) + b.slice(-k);
    }
    return fromBits(b, 8);
  },

  // SPARCs Fly
  'hello-sparcs-fly.sparcsfly': decimals(/out (\d+) \{ \};\s*/),

  // Splaytime
  'hello-splaytime.txt': source => repeated(/\{\|(\d+)(\.+)/)(source),

  // Springboard
  'hello-springboard.springboard': source => brainfuck(source),

  // SQRT
  'hello-sqrt.sqrt': decimals(/o=(\d+)\+0\n?/),

  // SSBPL
  'hello-ssbpl.ssbpl': source => {
    let t = '', out = '';
    for (let i = 0; i < source.length; i++) {
      if (source[i] === "'") t = [...t || '', source[++i]];
      else if (source[i] === '$') t = [...t, t.at(-1)];
      else if (source[i] === '.') {
        t = [...t];
        out += t.pop();
      } else throw Error('unexpected program');
    }
    return out;
  },

  // StackCell
  'hello-stackcell.cel': reversedString(/^"([^"]*)":\[;:\]\.$/),

  // Stacker
  'hello-stacker.stacker': source => {
    const s = [], pop = popFrom(s);
    let out = '';
    for (const x of source) {
      if (/\d/.test(x)) s.push(+x);
      else if (x === '$') pop();
      else if (x === ':') {
        const a = pop();
        s.push(a, a);
      } else if (x === '_') {
        const a = pop(), b = pop();
        s.push(a, b);
      } else if (x === 'i') s.push(pop() + 1);
      else if (x === 'd') s.push(pop() - 1);
      else if (x === '+') s.push(pop() + pop());
      else if (x === '*') s.push(pop() * pop());
      else if (x === '.') out += String.fromCharCode(pop());
      else if (x === '!' || x === 'h') return out;
      else if (/\s/.test(x));
      else throw Error('unexpected ' + x);
    }
    throw Error('the program ends without !');
  },

  // Stackfuck
  'hello-stackfuck.stackfuck': source => {
    const m = source.trim().match(/^CS00000(.*)P010;O$/);
    return sequence(/Px(.)/, m => m[1])(m[1]) + '\n';
  },

  // Stacking
  'hello-stacking.stacking': source => reversedString(/^0"([^"]*)"\(lp\)\.ô\{lp\}@55\+\.§$/)(source) + '\n',

  // Stackish
  'hello-stackish.stk': reversedString(/^"([^"]*)",l15'$/),

  // Stæck
  'hello-staeck.staeck': source => fromBits(sequence(/(['"])\.?/, m => m[1] === '"' ? 1 : 0)(source), 8, true),

  // Staples
  'hello-staples.staples': source => {
    source = source.trim();
    const n = source.length / 2;
    const a = source.slice(0, n), z = source.slice(n);
    const mir = [...a].reverse().map(x => x === '[' ? ']' : x === '{' ? '}' : '?').join('');
    if (mir !== z) throw Error('failed check');
    const b = [...a].map(x => x === '{' ? 1 : 0).join('');
    if (b.length % 8) throw Error('unexpected number of bits: ' + b.length);
    const t = b.match(/.{8}/g).map(z => String.fromCharCode(parseInt(z, 2))).join('');
    const m = t.match(/^print\("([^"\\]*)"\)$/);
    if (!m) throw Error('unexpected Python ' + t);
    return m[1];
  },

  // Starry
  'hello-starry.starry': source => {
    // the number of spaces before a star chooses the operation
    const stack = [];
    let spaces = 0, out = '';
    for (const x of source) {
      if (x === ' ') spaces++;
      if (!'+*.'.includes(x)) continue;
      if (x === '+') {
        if (spaces >= 5) stack.push(spaces - 5);
        else if (spaces === 1) stack.push(stack.at(-1));
        else if (spaces === 2) stack.push(...stack.splice(-2).reverse());
        else if (spaces === 3) stack.push(...stack.splice(-1), ...stack.splice(-2));
        else if (spaces === 4) stack.pop();
        else throw Error('unexpected +');
      } else if (x === '*') {
        const b = stack.pop(), a = stack.pop();
        stack.push([a + b, a - b, a * b, Math.floor(a / b), a % b][spaces % 5]);
      } else out += spaces % 2 ? String.fromCharCode(stack.pop()) : stack.pop();
      spaces = 0;
    }
    return out;
  },

  // Stlang
  'hello-stlang.stlang': source => {
    const stack = [];
    for (const token of mustMatch(source, /^fn main\n {2}(.*) @\nefn$/)[1].split(' ')) {
      if (token === '+') {
        const b = stack.pop(), a = stack.pop();
        stack.push(a + b);
      } else stack.push(token === '\\s' ? ' ' : mustMatch(token, /^'(\S+)$/)[1]);
    }
    if (stack.length !== 1) throw Error('values left on the stack');
    return stack[0];
  },

  // StupidStackLanguage
  'hello-stupidstacklanguage.stupidstacklanguage': source => {
    const stack = [];
    let out = '';
    for (const x of source) {
      if (x === 'a') stack.push(0);
      else if (x === 'b') stack.pop();
      else if (x === 'v') stack.push(stack.pop() + 5);
      else if (x === 'w') stack.push(stack.pop() - 5);
      else if (x === 'i') stack.push(stack.pop() + 1);
      else if (x === 'd') stack.push(stack.pop() - 1);
      else if (x === 'q') stack.push(stack.at(-1));
      else if (x === 'f') out += String.fromCharCode(stack.at(-1));
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Subleq
  'hello-subleq.subleq': source => subleq(source.trim().split(/\s+/).map(Number)),

  // Subskin
  'hello-subskin.subskin': source => {
    const m = source.split('\n').map(x => parseInt(x, 16) || 0);
    let out = '', steps = 0;
    while (true) {
      if (++steps > 99999) throw Error('unexpected loop');
      if (m[1] >= 0) {
        if (m[1] >= 256) return out;
        out += String.fromCharCode(m[1]);
        m[1] = -1;
      }
      if (m[2] < 0) throw Error('unexpected input');
      const [a, b, d] = [m[m[0]], m[m[0] + 1], m[m[0] + 2]];
      if ([a, b, d, m[a], m[b]].some(v => v === undefined)) return out;
      const q = (m[d] = m[a] - m[b]) < 0 ? 6 : 3;
      m[0] += q;
    }
  },

  // Suffolk
  'hello-suffolk.suffolk': source => {
    const cells = [];
    let pointer = 0, register = 0, first, out = '';
    // the program starts again forever, but after the first time it prints nothing more
    for (let time = 0; time < 60; time++) {
      for (const x of source) {
        if (x === '>') pointer++;
        else if (x === '<') {
          register += cells[pointer] || 0;
          pointer = 0;
        } else if (x === '!') {
          cells[pointer] = Math.max(0, (cells[pointer] || 0) + 1 - register);
          register = pointer = 0;
        } else if (x === '.' && register) out += String.fromCharCode(register - 1);
      }
      first ??= out;
    }
    if (out !== first) throw Error('the program does not stop printing');
    return out;
  },

  // Suich
  'hello-suich.suich': source => dialect({ i: '+', d: '-', O: '.' })(mustMatch(source, /^([idO]+)h$/)[1]),

  // Super Stack!
  'hello-super-stack.superstack': source => {
    // the loop prints until it finds the 0 at the bottom of the stack
    const codes = mustMatch(source, /^0((?: \d+)+)\nif outputascii fi$/)[1];
    return [...decimals(/ (\d+)/)(codes)].reverse().join('');
  },

  // Suptiftam
  'hello-suptiftam.suptiftam': sequence(/term=(?:'(.)'|%-\['a'\]'A'%)(?:\nright\(:term:\)\n|$)/, m =>
    m[1] || ' '),

  // Sus
  'hello-sus-igottic.sus': source => {
    const m = {};
    let p = 0, out = '';
    const g = () => p in m ? m[p] : 97;
    for (const x of source) {
      if (x === '>') p++;
      else if (x === '<') p--;
      else if (x === '+') m[p] = g() + 1;
      else if (x === '-') m[p] = g() - 1;
      else if (x === '|') out += String.fromCharCode(g());
      else if (x === '$' || x === '!') throw Error('unsupported command');
      if (p < 0) throw Error('left end of the tape');
    }
    return out;
  },

  // $_$
  'hello-sus.sus': source => {
    let s = '', out = '';
    for (const r of source.match(/_+|\$+|\.+|&/g)) {
      if (r[0] === '_') s += String.fromCharCode(r.length);
      else if (r[0] === '$') {
        out += s;
        if (r.length % 2) s = '';
      } else if (r[0] === '.') return out;
    }
    return out;
  },

  // SusLang
  'hello-suslang.suslang': source => {
    let out = '', v = {}, sel = null;
    for (let l of source.split('\n')) {
      l = l.trim();
      if (!l || l.startsWith('//')) continue;
      let m;
      if (m = l.match(/^sus (\w+)$/)) sel = m[1];
      else if (l === 'emergencyMeeting') out += String.fromCharCode(v[sel] || 0);
      else if (m = l.match(/^(\w+) (killed|vented|wasWithMe|didVisual)$/)) {
        const q = m[1] === 'he' ? sel : m[1];
        v[q] = ((v[q] || 0) + ({ killed: 10, vented: 1, wasWithMe: -10, didVisual: -1 })[m[2]] + 256) % 256;
      } else throw Error('unexpected ' + l);
    }
    return out;
  },

  // SwitchCase
  'hello-switchcase.switchcase': source => {
    const M = { _: 0 };
    let out = '';
    const L = source.trim().split('\n');
    for (let i = 0; i < L.length; i += 2) {
      const v = L[i].match(/^\$(.)$/)[1];
      const m = L[i + 1].match(/^(\d+)\?([+-])(\d+)\.$/);
      if (M[v] !== +m[1]) continue;
      M[v] += m[2] === '+' ? +m[3] : -m[3];
      out += String.fromCharCode(M[v]);
    }
    return out;
  },

  // Symball
  'hello-symball.symball': source => {
    const s = source.replace(/\s/g, '');
    const M = {};
    for (let i = 0; i < 10; i++) M[i] = i;
    let out = '', i = 0;
    while (i < s.length) {
      const k = s[i];
      if (k === "'") {
        const md = s[i + 1], a = s[i + 2];
        if (md === '0') out += a === '_' ? ' ' : a;
        else if (md === '1') out += String.fromCharCode(M[a]);
        else throw Error('unknown mode ' + md);
        i += 3;
      } else if ('+-*'.includes(k)) {
        const a = M[s[i + 1]], b = M[s[i + 2]];
        if (a === undefined || b === undefined) throw Error('undefined variable');
        M[s[i + 3]] = k === '+' ? a + b : k === '-' ? a - b : a * b;
        i += 4;
      } else throw Error('unknown command ' + k + ' a ' + i);
    }
    return out;
  },

  // Symblicity
  'hello-symblicity.sym': source => {
    let out = '', A = 0;
    for (const x of source) {
      if (/\d/.test(x)) A = (A + [1, 2, 4, 8, 16, 32, 64, 128, -1, -2][+x] + 256) % 256;
      else if (x === '"') out += String.fromCharCode(A);
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // ():;+-#?! (Symbols)
  'hello-symbols.symbols': literals(/:([^])/),

  // Symch*r!c
  'hello-symch-r-c.symchrc': source => {
    const m = {};
    let p = 0, out = '';
    const DG = { '!': 1, '@': 2, '#': 3, '$': 4, '%': 5, '^': 6, '&': 7, '*': 8, '(': 9, ')': 0 };
    const s = source.replace(/\[[^\]]*\]/g, '').replace(/[\s\/]/g, '');
    for (let i = 0; i < s.length; i++) {
      const x = s[i];
      if (x === '+' || x === '>') {
        let j = i + 1, g = 1, n = '';
        if (s[j] === '_') {
          g = -1;
          j++;
        }
        while (s[j] !== ';') {
          if (!(s[j] in DG)) throw Error('unexpected digit ' + s[j]);
          n += DG[s[j++]];
        }
        const v = g * +n;
        if (x === '+') m[p] = (m[p] || 0) + v;
        else p += v;
        i = j;
      } else if (x === ',') for (const k in m) m[k] = 0;
      else if (x === '=') {
        for (let k = 0; k <= p; k++) out += String.fromCharCode(m[k] || 0);
      } else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Symesol
  'hello-symesol.symesol': decimals(/o(\d+)/),

  // SADOL
  'hello-sadol.sadol': source => {
    // Polish notation: a comma is a number, with the count of its digits before them, and a quote is a string, with its length first
    let i = 0, out = '';
    const evaluate = () => {
      const x = source[i++];
      if (/\d/.test(x)) return +x;
      if (x === ',') {
        const digits = evaluate();
        i += digits;
        return +source.slice(i - digits, i);
      }
      if (x === '"') {
        const length = evaluate();
        i += length;
        return source.slice(i - length, i);
      }
      if (x === '!') {
        const value = evaluate();
        out += value;
        return value;
      }
      throw Error('unknown function ' + x);
    };
    while (i < source.trimEnd().length) evaluate();
    return out;
  },

  // SMISC
  'hello-smisc.sm': source => {
    // the program is its own memory; a string takes one line for each character
    const lines = source.trimEnd().split('\n').flatMap(line => /^".*"$/.test(line) ? [...line.slice(1, -1)].map(x => x.charCodeAt(0)) : [line]);
    let out = '', active = true;
    for (let steps = 0; active; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      active = false;
      for (let i = 0; i < lines.length; i++) {
        if (typeof lines[i] === 'number') continue;
        const [, command, ...numbers] = mustMatch(lines[i], /^(output|copy) (\d+) (\d+)(?: (\d+))?$/), [n, a, b] = numbers.map(Number);
        active = true;
        const block = lines.slice(a - 1, a - 1 + n);
        if (command === 'output') out += String.fromCharCode(...block.map(x => typeof x === 'number' ? x : 0));
        else lines.splice(b - 1, n, ...block);
      }
    }
    return out;
  },

  // √Befunge
  'hello-sqrt-befunge.sqrtbefunge': source => {
    const line = source.trimEnd();
    return walk(line, {
      '⁒': () => {},
      '<': s => s.turn(-1, 0),
      ',': s => s.print(),
    }, { wrap: false, x: [...line].indexOf('⁒') });
  },

  // StackStacks
  'hello-stackstacks.stackstacks': source => {
    const code = source.replace(/\/\/.*$/gm, ''), [, body] = mustMatch(code, /^main\s*\{(.*)\}\s*$/s), stack = [];
    let out = '';
    for (const word of body.match(/'[^']*'|"[^"]*"|\S+/g)) {
      const characters = [...word.slice(1, -1).replaceAll('\\n', '\n')].reverse();
      if (word[0] === "'") stack.push(...characters);
      else if (word[0] === '"') stack.push(characters);
      else if (word === 'outa') out += stack.splice(0).reverse().join('');
      else if (word === 'outs') out += stack.pop().reverse().join('');
      else throw Error('unknown instruction ' + word);
    }
    return out;
  },

  // *><>
  'hello-starfish.starfish': source => {
    // after a dive only the commands that move the pointer work, until it rises
    let below = false;
    const above = run => s => { if (!below) run(s); };
    return walk(source, {
      '>': s => s.turn(1, 0),
      '|': s => s.turn(-s.dx, s.dy),
      O: () => { below = false; },
      u: above(() => { below = true; }),
      r: above(s => s.stack.reverse()),
      o: above(s => s.print()),
      l: above(s => s.stack.push(s.stack.length)),
      '?': above(s => { if (!s.pop()) s.move(); }),
      '!': above(s => s.move()),
      ';': above(s => { s.running = false; }),
    });
  },

  // Strelnokoff
  'hello-strelnokoff.strelnokoff': source => {
    const rules = source.split('\n').map(line => line.replace(/\bREM.*/, '').trim()).filter(Boolean)
      .map(line => mustMatch(line, /^(\w) = (.*)$/).slice(1));
    const runInOrder = shuffle => {
      const variables = {};
      let out = '';
      // each operator gets the rest of the expression from `words`; when `live` is false nothing is printed
      const evaluate = text => {
        const words = text.match(/PRINT CHAR|'.'|\w+|[-+*\/=>()]/g);
        const atom = live => {
          const word = words.shift();
          if (word === '(') {
            const value = comparison(live);
            words.shift();
            return value;
          }
          if (word === 'PRINT CHAR') {
            const value = atom(live);
            if (live) out += String.fromCharCode(value);
            return value;
          }
          return word[0] === "'" ? word.charCodeAt(1) : /^\d/.test(word) ? +word : variables[word] ?? 0;
        };
        const product = live => {
          let value = atom(live);
          while (words[0] === '*' || words[0] === '/') {
            const operator = words.shift(), right = atom(live && (operator === '/' || value !== 0));
            value = operator === '*' ? value * right : right ? Math.trunc(value / right) : 0;
          }
          return value;
        };
        const sum = live => {
          let value = product(live);
          while (words[0] === '+' || words[0] === '-') value += (words.shift() === '+' ? 1 : -1) * product(live);
          return value;
        };
        const comparison = live => {
          let value = sum(live);
          while (words[0] === '=' || words[0] === '>') value = +(words.shift() === '=' ? value === sum(live) : value > sum(live));
          return value;
        };
        return comparison(true);
      };
      // the rules run in any order; the program ends when none of them changes anything
      for (let rounds = 0; rounds < 5000; rounds++) {
        let changed = false;
        for (const [name, text] of shuffle(rules)) {
          const value = evaluate(text);
          changed ||= value !== (variables[name] ?? 0);
          variables[name] = value;
        }
        if (!changed) return out;
      }
      throw Error('step limit');
    };
    const rotate = n => rules => [...rules.slice(n), ...rules.slice(0, n)];
    return [rules => rules, rules => [...rules].reverse(), rotate(3), rotate(8), rotate(14)].map(runInOrder);
  },

  // Surtic
  'hello-surtic.surtic': source => {
    const strings = {};
    let out = '', rest = source.trimEnd();
    while (rest) {
      const [all, name, text, printed] = mustMatch(rest, /^(?:S(\d+)'((?:[^'\\]|\\.)*)'|OS(\d+))/);
      if (name) strings[name] = text.replace(/\\(.)/g, (m, x) => x === 'n' ? '\n' : x);
      else out += strings[printed];
      rest = rest.slice(all.length);
    }
    return out;
  },

  // Soallang
  'hello-soallang.sl': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const part of source.trimEnd().match(/"[^"]*"|./g)) {
      if (part[0] === '"') stack.push(part.slice(1, -1));
      else if (part === 'o') out += pop();
      else throw Error('unknown command ' + part);
    }
    return out;
  },

  // Symbolic Brainfuck
  'hello-symbolic-brainfuck.symbf': dialect(
    { '→': '>', '←': '<', '▲': '+', '▼': '-', '¡': '.', '¿': ',', '≤': '[', '≥': ']' },
  ),

  // 诗
  'hello-shi.shi': source => {
    const digits = source.trim().split('\n').map(line => line.match(/\p{Script=Han}/gu).length % 10).join(''), cells = {};
    let pointer = 0, out = '';
    for (let i = 0; i < digits.length; i++) {
      const operation = digits[i], count = Number(digits[i + 1]) || 10;
      if (operation === '3') cells[pointer] = (cells[pointer] || 0) + count;
      else if (operation === '4') cells[pointer] = (cells[pointer] || 0) - count;
      else if (operation === '5') pointer += count;
      else if (operation === '6') pointer -= count;
      else if (operation === '7') out += String.fromCharCode(cells[pointer]);
      else throw Error('unsupported instruction ' + operation);
      if ('3456'.includes(operation)) i++;
    }
    return out;
  },

  // Subtract
  'hello-subtract.subtract': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of source) {
      if (x === '!') stack.push(1);
      else if (x === '-') {
        const a = pop();
        stack.push(pop() - a);
      } else if (x === ':') stack.push(stack.at(-1));
      else if (x === '.') out += String.fromCharCode(pop());
      else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // Stacklan
  'hello-stacklan.stacklan': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of source) {
      if (x === '>') stack.push(1);
      else if (x === '<') pop();
      else if (x === '+') stack.push(pop() + pop());
      else if (x === '-') stack.push(-pop() + pop());
      else if (x === '.') out += String.fromCharCode(stack.at(-1));
    }
    return out;
  },

  // Segfuck
  'hello-segfuck.segfuck': source => {
    const cells = {};
    let pointer = 0, out = '';
    for (const x of source) {
      if (x === '0') cells[pointer] = 0;
      else if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '.') out += String.fromCharCode(cells[pointer]);
      else if (x === '+' || x === '-') {
        if (!(pointer in cells)) throw Error('uninitialized cell');
        cells[pointer] += x === '+' ? 1 : -1;
      }
    }
    return out;
  },

  // Stack Up
  'hello-stack-up.stackup': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const line of source.trim().split('\n')) {
      if (line === 'NEW') stack.push(0);
      else if (line === 'INC') stack.push(pop() + 1);
      else if (line === 'DEC') stack.push(pop() - 1);
      else if (line === 'CLN') stack.push(stack.at(-1));
      else if (line === 'ADD') stack.push(pop() + pop());
      else if (line === 'OUA') out += String.fromCharCode(pop());
      else if (line === 'END') return out;
      else throw Error('unsupported command ' + line);
    }
    throw Error('no END');
  },

  // ; ;;
  'hello-semicolons.semicolons': source => sequence(/`(.)|@[^]*|([^/\\`;#@! ])| /, m => m[1] || m[2] || '')(source),

  // SAY HELLO!!!
  'hello-say-hello.sayhello': builtIn('H'),

  // SMIL (Structured and Methodic and Innovative Language)
  'hello-smil-esolang.smileys': source => {
    mustMatch(source, /^<3\s*:B\s*<\/3\s*$/);
    return builtIn(':B')(':B');
  },

  // Spyrodecimal
  'hello-spyrodecimal.spyrodecimal': accumulator({ increment: '2', decrement: '3', print: '1', zero: '8' }),

  // 诗 (cleverxia)
  'hello-shi-cleverxia.shicleverxia': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const word of source.trim().split(/[\x00-\x7f]+/)) {
      const command = [...word].length % 10;
      if (command === 1) stack.push(1);
      else if (command === 2) stack.push(pop() + pop());
      else if (command === 3) out += String.fromCodePoint(stack.at(-1));
      else if (command === 4) stack.push(stack.at(-1));
      else if (command === 6) stack.push(pop() * pop());
      else throw Error('unsupported command ' + word);
    }
    return out;
  },

  // SGMJQFuck
  'hello-sgmjqfuck.sgmjqfuck': source => brainfuck(mustMatch(source, /^([^sgmjq]*)q\n$/)[1]),
};
