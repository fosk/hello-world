'use strict';
// Interpreters for the programs in esolang/n. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, hexadecimals, binaries, reversedString, repeated,
  fromBits, popFrom, builtIn, brainfuck, dialect, phrases, runJavaScript,
} = require('../lib/helpers.js');

module.exports = {
  // 脑操
  'hello-naocao.naocao': dialect({ '》': '>', '《': '<', 十: '+', 一: '-', '。': '.', '（': '[', '）': ']' }),

  // 脑蛇
  'hello-naoshe.naoshe': source => {
    let n = 0, s = '', out = '';
    for (const x of source) {
      if (x === '脑') n++;
      else if (x === '蛇') {
        s += String.fromCharCode(n);
        n = 0;
      } else if (x === '蟲') {
        out += s;
        s = '';
      } else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // 脑子爆掉
  'hello-naozi-baodiao.naozibaodiao': dialect({ 右: '>', 左: '<', 上: '+', 下: '-', 写: '.', 始: '[', 终: ']' }),

  // naz
  'hello-naz.naz': source => {
    let out = '', r = 0;
    source = source.replace(/\s/g, '');
    for (let i = 0; i < source.length; i += 2) {
      const n = +source[i], k = source[i + 1];
      if (k === 'a') r += n;
      else if (k === 's') r -= n;
      else if (k === 'm') r *= n;
      else if (k === 'd') r = Math.floor(r / n);
      else if (k === 'o') {
        if (r < 32 || r > 126) throw Error('unexpected value ' + r);
        out += String.fromCharCode(r).repeat(n);
      } else throw Error('unexpected ' + k);
      if (r > 127 || r < -127) throw Error('out of range: ' + r);
    }
    return out;
  },

  // NB
  'hello-nb.nb': source =>
    source.trim()
      .split('\n')
      .map(l => {
        const m = /^N ((?:NB)+)$/.exec(l.trim());
        if (!m) throw Error('unexpected ' + l);
        return String.fromCharCode(m[1].length / 2);
      })
      .join(''),

  // Nevermind
  'hello-nevermind.neverm': source => source.match(/^print,(.*)$/)[1].replace(/\*44/g, ','),

  // Ni
  'hello-ni.nic': repeated(/#([0-9a-f]{1,2})(!+)/, x => parseInt(x, 16)),

  // Nine
  'hello-nine.nine': source => {
    const m = mustMatch(source, /^#(\w+)\.(\S+) >\$\1\$ end$/);
    return m[2].replace(/_/g, ' ') + '\n';
  },

  // ~-~!
  'hello-no-comment.ncmnt': source => literals(/@\|(.)\|:/)(source.replace(/^#!.*\n/, '')),

  // NO WAY? NO WAY!
  'hello-no-way.noway': source => {
    const pushes = mustMatch(source, /^push 0\n([^]*\n)dup\nque\nif\n {2}out 1\n {2}jmp 1110\nend\nhalt$/)[1];
    return [...binaries(/push ([01]{8})(?:\n|$)/)(pushes)].reverse().join('');
  },

  // NoComment
  'hello-nocomment.noc': source => {
    const t = {};
    let p = 0, out = '';
    for (const x of source) {
      const v = t[p] || 0;
      if (x === 'i') t[p] = (v + 1) & 255;
      else if (x === 'd') t[p] = (v - 1) & 255;
      else if (x === 'c') t[p] = 0;
      else if (x === 'l') p--;
      else if (x === 'r') p++;
      else if (x === 'o') out += String.fromCharCode(v);
      else throw Error('unknown command ' + JSON.stringify(x));
      if (p < 0) throw Error('left end of the tape');
    }
    return out;
  },

  // NoError
  'hello-noerror.noerror': source => {
    // a stack with a string mode; then the loop ",$!07-#" prints until it finds 0
    const S = [];
    let out = '', i = 0, str = 0, steps = 0;
    const pop = () => S.length ? S.pop() : 0;
    while (i < source.length) {
      if (++steps > 9999) throw Error('unexpected loop');
      const x = source[i];
      if (x === '"') {
        str ^= 1;
        i++;
        continue;
      }
      if (str) {
        S.push(x.charCodeAt(0));
        i++;
        continue;
      }
      if (/\d/.test(x)) S.push(+x);
      else if (x === ',') out += String.fromCharCode(pop() % 128);
      else if (x === '$') {
        const a = pop();
        S.push(a, a);
      } else if (x === '!') S.push(pop() === 0 ? 1 : 0);
      else if (x === '-') {
        const a = pop(), b = pop();
        S.push(b - a);
      } else if (x === 'a') S.push(pop() + 1);
      else if (x === '#') {
        const b = pop(), a = pop();
        if (a === 0) {
          i += b + 1;
          continue;
        }
      } else throw Error('unknown command ' + x);
      i++;
    }
    return out;
  },

  // Nondescript
  'hello-nondescript.ndsc': decimals(/1 (\d+)\n?/),

  // Nope!
  'hello-nope-bang.nopebang': source =>
    brainfuck(
      source.trim()
        .split('!')
        .slice(0, -1)
        .map(x => {
          const w = (x + '!').trim().split(/\s+/);
          if (!w.every((y, i) => y === (i === w.length - 1 ? 'Nope!' : 'Nope.')))
            throw Error('unexpected ' + x);
          return '+-<>,.[]'[w.length - 1];
        })
        .join('')
    ),

  // nope
  'hello-nope.nope': source => {
    const m = {};
    let out = '';
    for (const l of source.split('\n')) {
      const x = l.split(' ');
      if (x[0] === 'store') m[x[1]] = +x[2];
      else if (x[0] === 'peek') out += String.fromCodePoint(m[x[1]]);
      else throw Error('unexpected program');
    }
    return out;
  },

  // Nor-Graf
  'hello-nor-graf.norgraf': source => {
    const N = {};
    let n = 0, out = '', a = null;
    for (const x of source.replace(/\s/g, '')) {
      if (x === '0' || x === '1') N[n] = x;
      else if (x === '+') n++;
      else if (x === '-') n--;
      else if (x === '>') {
        if (a === null) a = n;
        else {
          let b = '';
          for (let i = a; i <= n; i++) {
            if (N[i] === undefined) throw Error('unknown node ' + i);
            b += N[i];
          }
          if (b.length !== 7) throw Error('unexpected number of bits: ' + b.length);
          out += String.fromCharCode(parseInt(b, 2));
          a = null;
        }
      } else throw Error('unexpected ' + x);
      if (n < 0) throw Error('negative value');
    }
    return out;
  },

  // NoRAL
  'hello-noral.noral': source => {
    const M = [];
    for (const l of source.split('\n')) {
      if (l[0] === '#') continue;
      if (l === 'brk') return M.map(x => String.fromCharCode(x)).join('');
      const m = mustMatch(l, /^sto ([0-9a-f]{4}) ([0-9a-f]{2})$/);
      M[parseInt(m[1], 16) - 0x100] = parseInt(m[2], 16);
    }
    throw Error('unexpected end');
  },

  // Nqubl
  'hello-nqubl.nqubl': reversedString(/^"([^"]*)"ex$/),

  // NTCM
  'hello-ntcm.ntcm': source => {
    let value = '';
    return sequence(/P(.)|DI/, m => {
      if (m[1]) value = m[1];
      return m[1] ? '' : value;
    })(mustMatch(source, /^\[a\[#:(.*)HA:a\]\]\[0=#;ims=a;nd;nh;etFecF;t1\]$/)[1]);
  },

  // NULL-NONE NOTHING
  'hello-null-none-nothing.nullnonenothing': dialect(
    {
      'NULL-NONE-NONE': '>', 'NULL-NONE-NULL': '<', 'NULL-NULL-NULL': '+', 'NULL-NULL-NONE': '-',
      'NONE-NULL-NULL': '.', 'NONE-NONE-NULL': '[', 'NONE-NONE-NONE': ']'
    },
    'word'
  ),

  // Numberfuck
  'hello-numberfuck.numberfuck': dialect({ 1: '>', 2: '<', 3: '+', 4: '-', 5: '.', 7: '[', 8: ']' }),

  // Numberix
  'hello-numberix.numberix': source => {
    // a grid of 13 columns. Each instruction prints its last byte added to a cell, then goes on in the direction
    // given by its first digit: here the cells are always 0
    const instructions = source.replace(/\n/g, '').match(/.{6}/g),
      directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    if (instructions[0] !== 'A00001') throw Error('unexpected start ' + instructions[0]);
    let x = 0, y = 1, out = '';
    for (let steps = 0; steps < instructions.length; steps++) {
      const instruction = instructions[y * 13 + x] ?? '';
      if (instruction === 'FF0000') return out;
      const [, direction, code] = mustMatch(instruction, /^([0-9A-F])900([0-9A-F]{2})$/);
      out += String.fromCharCode(parseInt(code, 16));
      const [dx, dy] = directions[parseInt(direction, 16) >> 2];
      x += dx;
      y += dy;
      if (x < 0 || x > 12) throw Error('out of the grid');
    }
    throw Error('the program does not end');
  },

  // Numbers
  'hello-numbers.nums': source => {
    const t = source.split(' ');
    let s = [], out = '';
    for (let i = 0; i < t.length; i++) {
      const x = t[i];
      if (x[0] === '*') s.push(+x.slice(1));
      else if (x === '45') {
        const f = s.pop();
        if (f !== 20) throw Error('unexpected function');
        while (t[++i] !== '45') {
          if (t[i] === undefined) throw Error('unexpected end');
          s.push(+t[i]);
        }
      } else if (x === '33') {
        out += s.map(v => String.fromCharCode(v)).join('');
        s = [];
      } else throw Error('unexpected ' + x);
    }
    return out;
  },

  // Numeric Batch
  'hello-numeric-batch.bat': source => {
    const letters = {
      eighteen: 'a', five: 'b', one: 'c', nineteen: 'd', two: 'e', four: 'f', twentythree: 'g', twenty: 'h',
      fourteen: 'i', sixteen: 'j', twentyfive: 'k', twentyfour: 'l', twentyone: 'm', nine: 'n',
      twentytwo: 'o', ten: 'p', twentysix: 'q', six: 'r', three: 's', eight: 't', thirteen: 'u', fifteen: 'v',
      seven: 'w', twelve: 'x', eleven: 'y', seventeen: 'z'
    };
    const batch = mustMatch(source, /^set str=(.*)$/)[1].replace(/\?([a-z]+)\?/g, (all, name) =>
      letters[name] ?? all);
    return mustMatch(batch, /^echo ([^?&%^<>|]*)$/)[1] + '\n';
  },

  // Numeric
  'hello-numeric.numeric': source => {
    const s = source.trim().split(/\s+/).map(x => String.fromCharCode(+x)).join('');
    return mustMatch(s, /^\(\(say "([^"]*)"\)\(stop "\[this script\]"\)\)$/)[1];
  },

  // NumSym
  'hello-numsym.numsym': source => {
    let out = '', s = [], a = [...source], i = 0, steps = 0, L = [];
    while (i < a.length) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const x = a[i];
      if (/\d/.test(x)) s.push(+x);
      else if (x === '!') s.push(s[s.length - 1]);
      else if (x === '@') s.reverse();
      else if ('+-*/%'.includes(x)) {
        const b = s.pop(), q = s.pop();
        if (b === undefined || q === undefined) throw Error('empty stack');
        s.push(x === '+' ? q + b : x === '-' ? q - b : x === '*' ? q * b : x === '/' ? q / b : q % b);
      } else if (x === ';') s.pop();
      else if (x === '$') out += String.fromCharCode(s.pop());
      else if (x === '[') {
        if (!s[s.length - 1]) {
          let d = 1;
          while (d) {
            i++;
            if (a[i] === '[') d++;
            if (a[i] === ']') d--;
          }
        } else L.push(i);
      } else if (x === ']') {
        if (s[s.length - 1]) i = L[L.length - 1];
        else L.pop();
      } else throw Error('unexpected ' + x);
      i++;
    }
    return out;
  },

  // nya~
  'hello-nya.nya': dialect({ n: '>', y: '+', a: '-', '~': '.' }),

  // NyaScript
  'hello-nyascript.nyascript': source =>
    brainfuck(
      source.trim()
        .split(/\s+/)
        .map(w => {
          const x = ({ Nya: '>', nyA: '<', NyA: '+', nYa: '-', NYa: '[', nYA: ']', NYA: '.', nya: ',' })[w];
          if (!x) throw Error('unexpected ' + w);
          return x;
        })
        .join('')
    ),

  // Nybbleist
  'hello-nybbleist.nybbleist': source => Buffer.from(source.slice(1, -1), 'hex').toString(),

  // Nymal
  'hello-nymal.nymal': source => {
    const [, line] = mustMatch(source, /^#\d+ (.*)\n?$/), stacks = [[]];
    let out = '';
    for (const part of line.match(/"[^"]*"|./g)) {
      const stack = stacks.at(-1);
      if (part === ':') stack.push([]);
      else if (part === ']') stacks.push(stack.at(-1));
      else if (part[0] === '"') stack.push(part.slice(1, -1));
      else if (part === '(') out += stack.at(-1);
      else if (part === '/') return out;
      else throw Error('unknown command ' + part);
    }
    throw Error('the program never ends');
  },

  // Nairb
  'hello-nairb.nairb': source => brainfuck(source.replace(/([-+<>])(\d+)/g, (_, command, times) => command.repeat(times))),

  // NestFuck
  'hello-nestfuck.nestfuck': source => {
    let level = 0, program = '';
    for (const x of source) {
      if (x === '(') level++;
      else if (x === ')') level--;
      else if (x === '.') program += '><+-.,[]'[level];
    }
    return brainfuck(program);
  },

  // Nah
  'hello-nah.nah': source => {
    const stack = [], pop = popFrom(stack);
    let out = '', count = 0;
    for (const word of source.trim().split(/\s+/)) {
      if (word === 'Nah') {
        count++;
        continue;
      }
      if (word !== 'Yeah') throw Error('unknown word ' + word);
      if (count < 10) stack.push(count);
      else if (count === 10) stack.push(pop() + pop());
      else if (count === 14) stack.push(stack.at(-1));
      else if (count === 15) out += String.fromCodePoint(pop());
      else throw Error('unsupported command ' + count);
      count = 0;
    }
    return out;
  },

  // NONE
  'hello-none.none': source => {
    const steps = { '++': 1, '--': -1, '+v': 5, '-v': -5, '+x': 10, '-x': -10, '+t': 20, '-t': -20 };
    const sum = text => (text.match(/[-+][-+vxt]/g) || []).reduce((value, step) => value + steps[step], 0);
    let index = 0, capital = false;
    return sequence(/[-+][-+vxt]|s\(([^)]*)\)|[_^pc]/, m => {
      if (m[1] !== undefined) return '_.!?,:()@#'[sum(m[1])];
      if (m[0] === '_') return ' ';
      if (m[0] === 'c') index = 0;
      else if (m[0] === '^') capital = true;
      else if (m[0] === 'p') {
        const letter = String.fromCharCode((capital ? 64 : 96) + index);
        capital = false;
        return letter;
      } else index += steps[m[0]];
      return '';
    })(source);
  },

  // Nagawooski
  'hello-nagawooski.nagawooski': phrases({ na: '>', ga: '<', woo: '+', ski: '-', an: '.', ag: ',', oow: '[', iks: ']' }),

  // Nyank
  'hello-nyank.nyank': dialect({
    'nyank?': '>', 'nyank!': '<', 'NYANK,': '+', 'nyank,': '-', 'Nyank!': '.', 'Nyank?': ',', 'NYANK?': '[',
    'NYANK!': ']',
  }, 'word'),

  // Numberwang (brainfuck derivative)
  'hello-numberwang-brainfuck.numberwang': dialect({ 0: '>', 1: '<', 9: '+', 2: '-', 3: '.', 8: ',', 4: '[', 7: ']' }),

  // No.js
  'hello-no-js.nojs': source => {
    let out = '';
    runJavaScript(source, { console: { log: () => { out += 'No.'; }, warn: text => { out += text; } } });
    return out;
  },

  // Numlist
  'hello-numlist.numlist': source => {
    const numbers = source.trim().split(' ').map(Number);
    let out = '', steps = 0;
    for (let i = 0; i < numbers.length;) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const next = i + numbers[i];
      if (next < 0) out += String.fromCodePoint(-next);
      i = next < 0 ? i + 1 : next;
    }
    return out;
  },

  // NONAME2
  'hello-noname2.noname2': captured(/^o\("(.*)"\)\n$/),

  // nimi pali
  'hello-nimi-pali.nimipali': captured(/^toki!\n  o toki e ni: (.*)\nmi tawa\n$/),

  // Normalized Fumber
  'hello-normalized-fumber.nfumber': literals(/%(.)\./),

  // NIAGOAVR
  'hello-niagoavr.niagoavr': source => {
    const [, track] = mustMatch(source, /^ v\n\(([I\- ]+)\]\n$/);
    return fromBits(track.replaceAll(' ', '').replaceAll('I', '0').replaceAll('-', '1'), 8);
  },

  // Nors
  'hello-nors.nors': source => {
    let state = [...source.replace(/\s/g, '')].map(Number);
    for (let steps = 0; state[0] !== 1; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      if (state.length % 2) state.push(0);
      state = Array.from({ length: state.length / 2 }, (_, i) => {
        const [a, b] = state.slice(2 * i, 2 * i + 2);
        return +!(a || b);
      });
    }
    return fromBits(state.slice(1).join(''), 8);
  },

  // NOB
  'hello-nob.nob': source => dialect({ 11: '+', 12: '-', 13: '>', 21: '<', 22: '[', 23: ']', 31: ',', 32: '.' }, 2)(BigInt(source).toString(4)),

  // NANDNZ
  'hello-nandnz.nandnz': source => {
    const memory = source.trim().split(/\s+/).map(Number);
    let next = 0, out = '';
    for (let steps = 0; next >= 0; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      const [a, b, jump] = memory.slice(next, next + 3);
      next += 3;
      if (b === -1) out += String.fromCharCode(memory[a]);
      else if (!(a in memory) || !(b in memory)) throw Error('unknown address');
      else {
        memory[a] = ~(memory[a] & memory[b]);
        if (memory[a]) next = jump;
      }
    }
    return out;
  },

  // NLRNIS
  'hello-nlrnis.nlrnis': captured(/^>#(.*)\n$/),

  // no fuck...
  'hello-no-fuck-dots.nofuckdots': builtIn('h'),

  // NoSubject
  'hello-nosubject.nosubject': captured(/^says "(.*)"\n$/),

  // Novar
  'hello-novar.novar': source => {
    const texts = { a: 'H', b: 'e', c: 'l', d: 'o', e: ',', f: ' ', g: 'w', h: 'r', i: 'd', j: '!' };
    return sequence(/([a-j])/, m => texts[m[1]])(source);
  },

  // Neoff
  'hello-neoff.neoff': captured(/^Display Text (.*)\n$/),

  // Noida
  'hello-noida.noida': captured(/^print : \[(.*)\]\n$/),

  // Nio
  'hello-nio.nio': captured(/^>"(.*)"O\n$/),

  // NotMarkup
  'hello-notmarkup.notmarkup': captured(/^<print>"(.*)"<\/print>\n$/),

  // NoGolfersLand
  'hello-nogolfersland.nogolfersland': reversedString(/^"(.*)"\{,\}\n$/),

  // Numberlang
  'hello-numberlang.numberlang': source => {
    const list = mustMatch(source, /^1\n10 4((?: \d{3})+)\n0\n$/)[1];
    return String.fromCharCode(...list.trim().split(' '));
  },

  // Nybble
  'hello-nybble.nybble': source => {
    // Command 00: prints the characters after it, six digits each, until the end of the line.
    const digits = mustMatch(source, /^00((?:[0-9A-F]{6})+)\n$/)[1];
    return hexadecimals(/([0-9A-F]{6})/)(digits);
  },

  // Nybble v2
  'hello-nybble-v2.nybblev2': source => {
    // Command 00: prints the characters after it, six digits each, until the end of the line.
    const digits = mustMatch(source, /^00((?:[0-9A-F]{6})+)\n$/)[1];
    return hexadecimals(/([0-9A-F]{6})/)(digits);
  },

  // Neucomp
  'hello-neucomp.neucomp': source => {
    const registers = {};
    return sequence(/(?:Let (\d+) (\d+)|Prt (\d+))\n?/, ([, register, value, print]) => {
      if (register) registers[register] = +value;
      else if (!(print in registers)) throw Error('unknown register ' + print);
      return print ? String.fromCharCode(registers[print]) : '';
    })(source);
  },
};
