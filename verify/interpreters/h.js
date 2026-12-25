'use strict';
// Interpreters for the programs in esolang/h. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, hexadecimals, reversedString, fromBits, popFrom,
  builtIn, brainfuck, dialect, chicken,
} = require('../lib/helpers.js');

module.exports = {
  // 哈基米
  'hello-hajimi.hajimi': source => literals(/哈基米!(.)(?: 哈基米_哈 )?/)(mustMatch(source, /^耄耋_1:哈基米_哈 (.*)$/)[1]),

  // Half-Broken Car in Heavy Traffic
  'hello-half-broken-car-in-heavy-traffic.hbciht': source => {
    // the car can start in any of the four directions, and the text has to be the same
    const rows = source.split('\n').map(row => row.replace(/;.*$/, '')).filter(row => row[0] !== '@');
    const width = Math.max(...rows.map(row => row.length)), height = rows.length;
    const startY = rows.findIndex(row => row.includes('o')), startX = rows[startY].indexOf('o');
    const signs = '^>v<', moves = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    return moves.map((_, start) => {
      const cells = {};
      let x = startX, y = startY, direction = start, pointer = 0, steps = 0;
      for (;;) {
        if (++steps > STEP_LIMIT) throw Error('step limit');
        x = (x + moves[direction][0] + width) % width;
        y = (y + moves[direction][1] + height) % height;
        const sign = rows[y][x] ?? ' ', turn = signs.indexOf(sign), cell = cells[pointer] || 0;
        if (sign === '#') break;
        if (sign === '/' && cell === (cells[pointer - 1] || 0)) direction = (direction + 1) % 4;
        // the car cannot turn left
        if (turn < 0 || turn === (direction + 3) % 4) continue;
        direction = turn;
        if (sign === '>') pointer++;
        else if (sign === '<') pointer--;
        else cells[pointer] = sign === '^' ? cell + 1 : cell - 1;
      }
      const used = Object.keys(cells).map(Number).filter(i => cells[i]).sort((a, b) => a - b);
      return String.fromCharCode(...used.map(i => cells[i]));
    });
  },

  // Hanzifuck
  'hello-hanzifuck.hanzifuck': dialect({ 乐: '>', 蓝: '<', 音: '+', 你: '-', 还: '.', 咖: '[', 啡: ']' }),

  // HAPPA
  'hello-happa.hpa': source => {
    const rows = source.split('\n');
    if (rows[0] !== 'H') throw Error('missing start');
    let out = '';
    // the buggy goes down one row and right one column at a time
    for (let i = 1; i < rows.length; i++) {
      const x = rows[i][i];
      if (x === '~') out += rows[i][i + 1];
      else if (x === '`') out += rows[i][i - 1];
      else if (x === '#') return out;
      else throw Error('unknown command ' + x);
    }
    throw Error('the program does not end');
  },

  // Harmonii
  'hello-harmonii.harmonii': source => {
    const M = {}, s = [];
    let out = '', i = 0;
    const pop = () => {
      if (!s.length) throw Error('empty stack');
      return s.pop();
    };
    while (i < source.length) {
      const x = source[i++];
      if (/\s/.test(x)) continue;
      if (M[x] !== undefined) throw Error('command redefined: ' + x);
      if (x === ':') {
        const j = source.indexOf(';', i);
        s.push(source.slice(i, j));
        i = j + 1;
      } else if (x === '$') s.push(s[s.length - 1]);
      else if (x === '&') {
        const a = pop(), b = pop();
        s.push(b + a);
      } else if (x === '.') out += String.fromCharCode(pop().length % 256);
      else if (x === '=') {
        const a = pop(), b = pop();
        if (a.length !== 1) throw Error('unexpected name');
        M[a] = b;
      } else if (x === '+') {
        const a = pop();
        if (M[a] === undefined) throw Error('undefined ' + a);
        s.push(M[a]);
      } else if (x === '\\') s.push(pop().slice(1));
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // HARSH
  'hello-harsh.harsh': source => {
    let a = 0, out = '';
    for (const x of source.trim()) {
      if (x === 'a') a++;
      else if (x === 'd') a *= 2;
      else if (x === 'o') a = 0;
      else if (x === 'c') out += String.fromCharCode(a);
      else if (x === 'e') return out;
      else throw Error('unexpected ' + x);
    }
    throw Error('missing e');
  },

  // HeacunQ9+×
  'hello-heacunq9plus-times.heacunq9px': source => {
    let a = 0, out = '';
    const m = source.match(/C\d+C|N/g);
    if (m.join('') !== source) throw Error('unexpected program');
    for (const x of m) {
      if (x === 'N') out += String.fromCharCode(a);
      else a = +x.slice(1, -1);
    }
    return out;
  },

  // Headsecks
  'hello-headsecks.headsecks': source =>
    brainfuck([...source.replace(/^\n+|\n+$/g, '')].map(x => '+-<>.,[]'[x.codePointAt(0) % 8]).join('')),

  // Heck
  'hello-heck.heck': source => {
    const s = [];
    let out = '';
    const t = source.replace(/<[^>]*>/g, '').replace(/[^0-9A-F]/g, '');
    for (let i = 0; i < t.length;) {
      const x = t[i++];
      if (x === '6') {
        s.push(parseInt(t.slice(i, i + 2), 16));
        i += 2;
      } else if (x === '8') out += String.fromCharCode(s[s.length - 1]);
      else if (x === 'F') return out;
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // Hell.js
  'hello-hell-js.helljs': source => {
    const t = sequence(/\.(.)|\["(.)"\]/, m => m[1] || m[2])(source.replace(/^_/, ''));
    const m = t.match(/^console\.log\('([^']*)'\)$/);
    if (!m) throw Error('unexpected ' + t);
    return m[1];
  },

  // Help.
  'hello-help.help': source => hexadecimals(/ ([0-9a-f]{2})/)(mustMatch(source, /^out(.*)$/)[1]),

  // Hexadecimal Stacking Pseudo-Assembly Language
  'hello-hexadecimal-stacking-pseudo-assembly-language.hspal': source => {
    const pushes = mustMatch(source, /^((?:2000[0-9A-F]{2}\n400000\n)+)140000$/)[1];
    return [...hexadecimals(/2000(..)\n400000(?:\n|$)/)(pushes)].reverse().join('');
  },

  // Hexagony
  'hello-hexagony.hexagony': source => {
    const s = [...source.replace(/[\s`]/g, '')];
    let n = 1;
    while (3 * n * (n - 1) + 1 < s.length) n++;
    while (s.length < 3 * n * (n - 1) + 1) s.push('.');
    const G = {};
    let i = 0;
    for (let r = -n + 1; r < n; r++)
      for (let q = Math.max(-n + 1, -n + 1 - r); q <= Math.min(n - 1, n - 1 - r); q++) G[q + ',' + r] = s[i++];
    const DV = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]];
    const cw = ([q, r]) => [-r, q + r];
    const ccw = ([q, r]) => [q + r, -q];
    let p = [0, -n + 1], d = 0, e = 0, out = '';
    // directions: 0 E, 1 SE, 2 SW, 3 W, 4 NW, 5 NE
    const T = { '/': [4, 3, 2, 1, 0, 5], '\\': [2, 1, 0, 5, 4, 3], _: [0, 5, 4, 3, 2, 1], '|': [3, 2, 1, 0, 5, 4] };
    for (let k = 0; k < 1e5; k++) {
      const x = G[p.join(',')];
      if (x === '@') return out;
      if (/[a-zA-Z]/.test(x)) e = x.charCodeAt(0);
      else if (/\d/.test(x)) e = e * 10 + (e < 0 ? -x : +x);
      else if (x === ';') out += String.fromCharCode((e % 256 + 256) % 256);
      else if (x === '*') e = 0;
      else if (x === '.');
      else if (x in T) d = T[x][d];
      else if (x === '<') d = d === 0 ? e > 0 ? 1 : 5 : [0, 4, 3, 0, 3, 2][d];
      else if (x === '>') d = d === 3 ? e > 0 ? 4 : 2 : [3, 0, 5, 0, 1, 0][d];
      else throw Error('unknown command ' + x);
      const [q, r] = p, [dq, dr] = DV[d];
      let z = [q + dq, r + dr];
      if (Math.max(Math.abs(z[0]), Math.abs(z[1]), Math.abs(z[0] + z[1])) >= n) {
        let w = p;
        for (let j = 0; j < d; j++) w = ccw(w);
        const R = w[1];
        const nr = R < 0 ? R + n - 1 : R > 0 ? R - n + 1 : e > 0 ? n - 1 : -n + 1;
        w = [Math.max(-n + 1, -n + 1 - nr), nr];
        for (let j = 0; j < d; j++) w = cw(w);
        z = w;
      }
      p = z;
    }
    throw Error('step limit');
  },

  // Hexar
  'hello-hexar.hexar': source => {
    const M = {};
    let p = 0, out = '';
    for (const l of source.split('\n')) {
      for (const m of l.split(';')[0].matchAll(/\[([0-9A-F]+)\]|\(([0-9A-F]+)\)|(:)|(\S)/g)) {
        if (m[1]) p = parseInt(m[1], 16);
        else if (m[2]) M[p] = parseInt(m[2], 16);
        else if (m[3]) out += String.fromCharCode(M[p] || 0);
        else throw Error('unknown command ' + m[4]);
      }
    }
    return out;
  },

  // Hexdump
  'hello-hexdump.hexdump': hexadecimals(/([0-9A-F]{2}) ?/),

  // Hexssembly
  'hello-hexssembly.hexssembly': source => {
    let value = 0, out = '';
    for (const line of source.split('\n')) {
      const m = mustMatch(line, /^(?:(INC|DEC) ([0-9A-F]+) +\|.*\||OUT)$/);
      if (!m[1]) out += String.fromCharCode(value);
      else value += (m[1] === 'INC' ? 1 : -1) * parseInt(m[2], 16);
    }
    return out;
  },

  // HI35
  'hello-hi35.hi35': source => {
    let st = [], out = '';
    for (const l of source.split('\n')) {
      if (/^H+$/.test(l)) st.push(l.length);
      else if (l === 'I') out += String.fromCodePoint(st[0]);
      else if (l === '3') st = [];
    }
    return out;
  },

  // Hive
  'hello-hive.hive': decimals(/#(\d+) ?\.@\s*/),

  // HolyFuck
  'hello-holyfuck.hf': source => {
    const X = {};
    let out = '', on = false;
    const g = n => {
      if (!(n in X)) throw Error('undefined variable ' + n);
      return X[n];
    };
    for (const l of source.split('\n')) {
      let m;
      if (l.startsWith('†god')) {
        on = true;
        continue;
      }
      if (l.startsWith('†devil')) return out;
      if (l.startsWith('//') || !l.trim()) continue;
      if (!on) throw Error('statement before god');
      if (m = l.match(/^fuckint (\S+) = (\d+)$/)) X[m[1]] = +m[2];
      else if (m = l.match(/^printhishit\(([^)]+)\);?$/)) out += String.fromCharCode(g(m[1]));
      else throw Error('unexpected ' + l);
    }
    throw Error('missing devil');
  },

  // Home Row
  'hello-home-row.homerow': source => {
    let n = 0, out = '';
    for (const x of source) {
      if (x === 'a') n++;
      else if (x === 'k') {
        out += String.fromCharCode(n);
        n = 0;
      } else if (x === ';') return out;
      else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // Hydrogen
  'hello-hydrogen.hydrogen': decimals(/[⎡⎢⎣]\[(\d+)\] ?[⎤⎥⎦]\n?/),

  // Hyperheptefunge-98
  'hello-hyperheptefunge-98.hh98': source => {
    const M = new Map();
    for (const l of source.split('\n')) {
      if (!l.trim()) continue;
      const m = /^\s*\(?([1-7 ]*)\)?\s*:(.*)$/.exec(l);
      if (!m) throw Error('unexpected line ' + l);
      let r = m[2], x;
      if (/^[ \t]_/.test(r)) x = r[0];
      else x = r.trim()[0];
      M.set(m[1].replace(/ /g, ''), x);
    }
    let p = '', q = false, out = '';
    const s = [];
    for (let k = 0; k < 200; k++) {
      const x = M.has(p) ? M.get(p) : ' ';
      if (q) {
        if (x === '"') q = false;
        else s.push(x);
      } else if (x === '"') q = true;
      else if (x === ',') out += s.length ? s.pop() : '\0';
      else if (x === '@') return out;
      else if (x !== ' ') throw Error('unexpected ' + x);
      p += '1';
    }
    return out;
  },

  // HZCode
  'hello-hzcode.hzcode': source => {
    const numbers = { 零: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 百: 100 };
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of mustMatch(source, /^(.*)停$/)[1]) {
      if (x in numbers) stack.push(numbers[x]);
      else if (x === '加') stack.push(pop() + pop());
      else if (x === '写') out += String.fromCharCode(stack.at(-1));
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Horizontally spinning fish
  'hello-horizontally-spinning-fish.spinningfish': dialect(
    { '><>': '>', '<><': '<', '<+>': '+', '<->': '-', '<>': '.', '><': ',', '<<': '[', '>>': ']' }, 'word',
  ),

  // huf
  'hello-huf.huf': source => [...source.matchAll(/#([^#@]*)@/g)].map(([, segment]) => {
    let number = 0, multiplier = 0, out = '';
    for (const x of segment) {
      if (x === '+' && multiplier) multiplier++;
      else if (x === '+') number++;
      else if (x === '|') multiplier = 1;
      else if (x === '!') {
        number *= multiplier - 1;
        multiplier = 0;
      } else if (x === '>') {
        out += String.fromCodePoint(number);
        number = 0;
      }
    }
    return out;
  }).join(''),

  // Hanoiing
  'hello-hanoiing.hanoiing': sequence(/=(\d+)o\s*/, m => String.fromCodePoint(Number(m[1]))),

  // High ASM
  'hello-high-asm.highasm': source => {
    const [, name, text, printed] = mustMatch(source, /^VAR:\n\s+(\w+): "([^"]*)"\nEND VAR\nOUT (\w+)\nHLT\s*$/);
    if (name !== printed) throw Error('unknown variable ' + printed);
    return text;
  },

  // Heartfuck
  'hello-heartfuck.heartfuck': source => {
    const cells = {};
    let pointer = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      const value = cells[pointer] || 0;
      if (x === '+') cells[pointer] = value + 1;
      else if (x === '-') cells[pointer] = value - 1;
      else if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '/') cells[pointer - 1] = value;
      else if (x === '\\') cells[pointer + 1] = value;
      else if (x === '.') out += String.fromCharCode(value);
      else throw Error('unsupported instruction ' + x);
    }
    return out;
  },

  // Hargfak
  'hello-hargfak.hargfak': source => {
    const stack = [], pop = popFrom(stack);
    let value = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '+') value = (value + 1) % 256;
      else if (x === '-') value = (value + 255) % 256;
      else if (x === ';') stack.push(value);
      else if (x === ':') value = pop();
      else if (x === '.') out += String.fromCharCode(value);
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // Halt halt halt
  'hello-halt-halt-halt.hhh': source => brainfuck(mustMatch(source, /^[^?]*$/)[0]),

  // HuffPuff
  'hello-huffpuff.huffpuff': dialect({
    HUFFLEPUFFHUFFLEPUFF: '>', HUFFLEPUFFLETHUFFLEPUFFLET: '<', HUFFLEPUFF: '+', HUFFLEPUFFLET: '-',
    HUFFLEPUFFLETHUFFLEPUFFHUFFLEPUFFLET: '.', HUFFLEPUFFHUFFLEPUFFLETHUFFLEPUFF: ',',
    HUFFLEPUFFHUFFLEPUFFLET: '[', HUFFLEPUFFLETHUFFLEPUFF: ']',
  }, 'word'),

  // HTPF
  'hello-htpf.htpf': dialect({ '>': '>', '<': '<', '=': '+', '/': '-', '"': '.', '#': ',', '&': '[', ';': ']' }),

  // ! ! ! ! !?! ! ! Hello, world? !? ?!
  'hello-hello-world-question.hwq': source => source.trim() === 'Hello, world!' ? 'Hello, world?' : 'Hello, world!',

  // HQCF
  'hello-hqcf.hqcf': builtIn('H'),

  // H+-QCF
  'hello-h-plus-minus-qcf.hpmqcf': builtIn('H'),

  // hq9+ (lowercase)
  'hello-hq9-plus-lowercase.hq9p': builtIn('h'),

  // HQ9+-*/1234567890
  'hello-hq9-plus-minus-times-divide.hq9calc': builtIn('H'),

  // Hippopotomonstrosesquipedalian
  'hello-hippopotomonstrosesquipedalian.hippo': source => fromBits(source.trim().split(/\s+/).map(word => {
    if (word === 'hippopotomonstrosesquipedalian') return 0;
    return +(word === mustMatch(word, /^pneumonoultramicroscopicsilicovolcanoconiosis$/)[0]);
  }).join(''), 8),

  // HypertextingScript
  'hello-hypertextingscript.hts': captured(/^h1\("(.*)"\)\n$/),

  // Hummingmusic
  'hello-hummingmusic.hummingmusic': captured(/^"(.*)" deep bop\n$/),

  // Happy Ghast
  'hello-happy-ghast.happyghast': captured(/^hello<Happy Ghast>(.*)\n$/),

  // hoid
  'hello-hoid.hoid': builtIn('h'),

  // 🕳️
  'hello-hole.hole': captured(/^❓\*"(.*)"\*\n$/),

  // Hell69
  'hello-hell69.hell69': source => {
    // Each code is a hexadecimal number read as a decimal one and multiplied by 69; a final letter becomes the next one.
    const codes = {};
    for (let i = 32; i < 127; i++) {
      const [tens, units] = i.toString(16);
      const code = /\d/.test(units) ? 69 * (tens + units) : 69 * tens + String.fromCharCode(units.charCodeAt(0) + 1);
      codes[String(code).replaceAll('0', '69')] = String.fromCharCode(i);
    }
    return mustMatch(source, /^(.*)\/-\/31169\n$/)[1].split('/-/31169').slice(1).map(code => {
      const character = codes[mustMatch(code, /^69x(\w+)$/)[1]];
      if (!character) throw Error('unknown code ' + code);
      return character;
    }).join('');
  },

  // 🕳️Q9+
  'hello-hole-q9-plus.holeq9plus': builtIn('H'),

  // H̱
  'hello-h-macron-below.hmacron': source => {
    // Each opcode of Chicken is a binary number: its first digit is underlined, h is 0 and H is 1.
    const codes = source.replace(/\s/g, '').match(/(?:ẖ|H\u0331)(?:h|H(?!\u0331))*/g);
    return chicken(codes.map(code => {
      const digits = code.replace('ẖ', 'h').replace('H̱', 'H').replace(/h/g, '0').replace(/H/g, '1');
      return parseInt(digits, 2);
    }));
  },

  // H🌍+
  'hello-h-world-plus.hworldplus': builtIn('hwq'),

  // Hexagrid
  'hello-hexagrid.hexagrid': source => {
    // The pointer moves on a grid with the sixteen hexadecimal digits, four on each row.
    let x = 0, y = 0, digits = '';
    for (const command of mustMatch(source, /^stack\{!(.*)o\};\n$/)[1]) {
      if (command === '>') x++;
      else if (command === '<') x--;
      else if (command === 'v') y++;
      else if (command === '^') y--;
      else if (command === '+') digits += (4 * y + x).toString(16);
      else throw Error('unknown command ' + command);
      if (x < 0 || y < 0 || x > 3 || y > 3) throw Error('the pointer left the grid');
    }
    return hexadecimals(/(..)/)(digits);
  },

  // Hanoi Love
  'hello-hanoi-love.hanoilove': source => {
    // The first stack gives 1 when it is empty: ; adds it to the register and the backquote subtracts it.
    let register = 0;
    return sequence(/([;`]*)"'\n?/, ([, steps]) => {
      for (const x of steps) register += x === ';' ? 1 : -1;
      return String.fromCharCode(register);
    })(source);
  },

  // HakerScript
  'hello-hakerscript.hakerscript': captured(/^install "show"\nshow "(.*)"\n$/),

  // H++
  'hello-h-plus-plus.hplusplus': captured(/^main \{\n  print "(.*)";\n\}\n$/),

  // HolyPy
  'hello-holypy.holypy': captured(/^"(.*)\\n"\n$/),

  // Here's Some Predefined Stuff. Now Go Invent Everything Else
  'hello-hspsngiee.hspsngiee': captured(/^v "(.*)"\n$/),

  // Horse
  'hello-horse.horse': captured(/^HELLO WORLD <1:\[PRINT "(.*)"\]\[HALT\]>\n$/),

  // HTPL
  'hello-htpl.htpl': captured(/^<htpl>\n  <p>(.*)<\/p>\n<\/htpl>\n$/),

  // Human textlang
  'hello-human-textlang.humantextlang': captured(/^Say (.*)\n$/),

  // Headache
  'hello-headache.ha': captured(/^void main\(\) \{\n    @"(.*)\\n";\n\}\n$/),

  // HZfunge
  'hello-hzfunge.hzfunge': reversedString(/^＂(.*)＂右双桥写横终\n$/),

  // Hardasm
  'hello-hardasm.hardasm': source => {
    const memory = {};
    return sequence(/(?:add \[(\d+)\] '(.)'|putc \[(\d+)\]|halt)\n?/, ([, address, character, print]) => {
      if (address) memory[address] = character;
      return print ? memory[print] : '';
    })(source);
  },
};
