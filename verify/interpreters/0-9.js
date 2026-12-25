'use strict';
// Interpreters for the programs in esolang/0-9. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, reversedString, codeList, fromBits, popFrom,
  matchBrackets, dialect, accumulator, walk, runJavaScript,
} = require('../lib/helpers.js');

module.exports = {
  // 01_
  'hello-01.01': source =>
    mustMatch(source, /^hello=([01\s]+)\.$/)[1].replace(/\s/g, '')
      .match(/.{1,8}/g)
      .map(b => {
        if (b.length !== 8) throw Error('unexpected ' + b);
        return String.fromCharCode(parseInt(b, 2));
      })
      .join(''),

  // 0815
  'hello-0815.0815': source => {
    let x = 0, y = 0, z = 0;
    return sequence(/<:([0-9A-F]+):|~|\$/, ([command, value]) => {
      if (value) x = parseInt(value, 16);
      else if (command === '~') [x, y, z] = [y, z, x];
      return command === '$' ? String.fromCharCode(z) : '';
    })(source);
  },

  // 1=0
  'hello-1-equals-0.1equals0': decimals(/!(\d+)\s*/),

  // 1
  'hello-1.1': source => {
    const S = [];
    let out = '';
    for (const x of source) {
      if (x === '1') S.push(1);
      else if (x === '*') {
        const a = S.pop(), b = S.pop(), k = S.pop();
        const m = k % 4;
        S.push(m === 0 ? b + a : m === 1 ? Math.max(0, b - a) : m === 2 ? b * a : a ? b % a : 0);
      } else if (x === ',') {
        const a = S.pop();
        if (a % 4 === 0) out += String.fromCharCode(S.pop());
        else if (a % 4 === 1) out += S.pop();
        else throw Error('unexpected input');
      } else if (x === '\n') continue;
      else S.push(x.charCodeAt(0));
    }
    return out;
  },

  // 10 1
  'hello-10-1.101': dialect({ 巨: '>', 龙: '<', 东: '+', 方: '-', 正: '.', 崛: '[', 起: ']' }),

  // 100BF
  'hello-100bf.100': dialect({ '1OO': '>', '1O0': '<', 100: '+', '10O': '-', l0O: '.', lO0: '[', lOO: ']' }, 'word'),

  // 11CORTLANG
  'hello-11cortlang.11cortlang': source => {
    const L = source.split('\n');
    const st = L.filter(l => l[0] === '0').map(l => parseInt(l.slice(1), 2));
    return st.reverse().map(x => String.fromCodePoint(x)).join('');
  },

  // 123
  'hello-123.123': source => {
    const program = [...source].filter(x => '123'.includes(x)), cells = {};
    let pointer = 0, steps = 0, out = '';
    // the program starts again until it ends on a cell with a negative address
    do {
      for (let i = 0; i < program.length; i++) {
        if (++steps > STEP_LIMIT) throw Error('step limit');
        const cell = cells[pointer] || 0;
        if (program[i] === '1') {
          cells[pointer] = 1 - cell;
          pointer = pointer === -3 ? 0 : pointer - 1;
        } else if (program[i] === '2') {
          if (pointer === -2)
            out += fromBits([...Array(8).keys()].map(bit => cells[bit] || 0).join(''), 8, true);
          pointer = pointer < -1 ? 0 : pointer + 1;
        } else if (pointer >= 0 && cell) i = i ? program.lastIndexOf('3', i - 1) : -1;
        else if (pointer >= 0) i = program.includes('3', i + 1) ? program.indexOf('3', i + 1) : program.length;
      }
    } while (pointer >= 0);
    return out;
  },

  // 12345678
  'hello-12345678.12345678': dialect({ 四: '>', 三: '<', 一: '+', 二: '-', 六: '.', 七: '[', 八: ']' }),

  // 14
  'hello-14.14': source => {
    const c = source.replace(/\s/g, '');
    const st = [];
    let out = '', i = 0, steps = 0;
    const match = {};
    const s1 = [], s2 = [];
    [...c].forEach((x, k) => {
      if (x === '(') s1.push(k);
      if (x === ')') {
        const a = s1.pop();
        match[k] = a;
      }
      if (x === '/') s2.push(k);
      if (x === '\\') {
        const a = s2.pop();
        if (a !== undefined) match[a] = k;
      }
    });
    while (i < c.length && steps++ < 1e6) {
      const x = c[i];
      const top = () => st.length ? st[st.length - 1] : 0;
      if (x === '1') st.length ? st.push(st.pop() * 10 + 1) : st.push(1);
      else if (x === '4') st.length ? st.push(st.pop() * 10 + 4) : st.push(4);
      else if (x === ':') st.length ? st.push(top()) : st.push(0);
      else if (x === '-') {
        if (!st.length) st.push(0);
        else if (st.length === 1) st.push(-st.pop());
        else {
          const a = st.pop(), b = st.pop();
          st.push(b - a);
        }
      } else if (x === '/') {
        if (top() === 0) i = match[i];
      } else if (x === ')') i = match[i];
      else if (x === 'u') st.pop();
      else if (x === 'o') out += String.fromCodePoint(((st.pop() ?? 0) % 1114112 + 1114112) % 1114112);
      else if (x === 'O') out += st.pop();
      else if (x === '>') {
        if (st.length) st.unshift(st.pop());
      } else if (x === '<') {
        if (st.length) st.push(st.shift());
      }
      i++;
    }
    return out;
  },

  // 16 bits, 256 bytes
  'hello-16-bits-256-bytes.pasm': source => {
    const d = source.match(/ALLOC BYTE '([^']*)', 13, 10, 0/);
    if (!d) throw Error('unexpected data');
    const D = [...d[1]].map(x => x.charCodeAt(0)).concat(13, 10, 0);
    const L = source.slice(source.indexOf('CODE SEGMENT')).split('\n').map(x => x.trim()).filter(x => x);
    let i = 1, out = '', DP = 0, AX = 0, ZF = 0, steps = 0;
    const lab = {};
    L.forEach((x, j) => {
      const m = x.match(/^(\w+):$/);
      if (m) lab[m[1]] = j;
    });
    while (true) {
      if (++steps > 1e4) throw Error('step limit after ' + JSON.stringify(out.slice(0, 40)));
      const x = L[i++];
      let m;
      if (/^\w+:$/.test(x)) continue;
      if (x === 'MOV DP, 0') DP = 0;
      else if (x === 'MOV AX, DS') AX = D[DP];
      else if (x === 'WRT 1, AX') out += String.fromCharCode(AX);
      else if (x === 'INC DP') DP++;
      else if (x === 'CMP DS, 0') ZF = D[DP] === 0 ? 1 : 0;
      else if (m = x.match(/^(JEQ|JNE) (\w+)$/)) {
        if (m[1] === 'JEQ' === (ZF === 1)) i = lab[m[2]];
      } else if (x === 'HLT') return out;
      else throw Error('unknown instruction ' + x);
    }
  },

  // ^^_16h_35014ng_15_th15
  'hello-16h-35014ng-15-th15.16h': literals(/(.) minutes downstairs\.\n?/),

  // 1+
  'hello-1plus.1p': source => {
    const c = source.replace(/\[[^\]]*\]/g, '').replace(/\s/g, '');
    const subs = {};
    const st = [];
    let out = '';
    const ex = s => {
      for (let i = 0; i < s.length; i++) {
        const x = s[i];
        if (x === '(') {
          const e = s.indexOf(')', i);
          const b = s.slice(i + 1, e);
          const k = b.indexOf('|');
          if (k >= 0) {
            subs[b.slice(0, k)] = b.slice(k + 1);
            ex(b.slice(k + 1));
          } else ex(subs[b]);
          i = e;
        } else if (x === '1') st.push(1);
        else if (x === '+') st.push(st.pop() + st.pop());
        else if (x === '*') st.push(st.pop() * st.pop());
        else if (x === '"') st.push(st[st.length - 1]);
        else if (x === '/') st.unshift(st.pop());
        else if (x === '\\') st.push(st.shift());
        else if (x === '^') {
          const a = st.pop(), b = st.pop();
          st.push(a, b);
        } else if (x === ';') out += String.fromCodePoint(st.pop());
        else if (x === ':') out += st.pop();
        else throw Error('unknown command ' + x);
      }
    };
    ex(c);
    return out;
  },

  // 200
  'hello-200.200': dialect({ 200: '>', '002': '<', 202: '+', '020': '-', '022': '.', 222: '[', '000': ']' }, 3),

  // 22 (None1)
  'hello-22.22': source => {
    // five words make an instruction: 2 is the binary digit 0 and 22 is 1
    const digits = source.trim()
      .split(/\s+/)
      .map(word => mustMatch(word, /^22?$/)[0] === '22' ? 1 : 0)
      .join('');
    const stack = [];
    const pop = () => stack.pop() ?? 0;
    return sequence(/[01]{5}/, ([instruction]) => {
      if (instruction === '10001') stack.push(2);
      else if (instruction === '00000') stack.push(pop() + 2);
      else if (instruction === '00001') stack.push(pop() - 2);
      else if (instruction === '00011') stack.push(Math.floor(pop() / 2));
      else if (instruction === '00101') stack.push(pop() + 22);
      else if (instruction === '10101') {
        const mode = pop() % 22;
        if ([2, 4, 20].includes(mode)) throw Error('unexpected mode ' + mode);
        return String.fromCharCode(pop());
      } else throw Error('unknown instruction ' + instruction);
      return '';
    })(digits);
  },

  // 23
  'hello-23.23': decimals(/16,(\d+)(?:,|$)/),

  // 29
  'hello-29.29': source => {
    const body = mustMatch(source.replace(/\n/g, ' '), /^start (.*) end$/)[1];
    return sequence(/strat (\d+) ned Estr d((?: p d)+) ?/, m =>
      String.fromCharCode(+m[1]).repeat(m[2].length / 4))(body);
  },

  // 2DFuck
  'hello-2dfuck.2dfuck': source => {
    let a = 0, b = '';
    for (const x of source) {
      if (x === '!') a ^= 1;
      else if (x === '.') b += a;
      else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return fromBits(b, 8);
  },

  // 2ds
  'hello-2ds.2ds': source => {
    const stack = [];
    let out = '';
    for (const token of source.replace(/#.*$/gm, '').trim().split(/\s+/)) {
      const m = mustMatch(token, /^(?:'(.)x|(\d+)x|x\.)$/);
      if (token !== 'x.') stack.push(m[1] || String.fromCharCode(+m[2]));
      else if (stack.length) out += stack.pop();
      else throw Error('empty stack');
    }
    return out;
  },

  // 3.725254969642999e-321
  'hello-3-725254969642999e-321.373': source =>
    source.replace(/\nstop\s*$/, '')
      .split('\n')
      .map(l => {
        let m;
        if (m = l.match(/^push nan\/a'(.)\s+put\/char( --.*)?$/)) return m[1];
        if (m = l.match(/^push nan\/x'([0-9A-F]{2})\s+put\/char( --.*)?$/))
          return String.fromCharCode(parseInt(m[1], 16));
        throw Error('unexpected ' + l);
      })
      .join(''),

  // 3 (AndrewBayly)
  'hello-3.3': source => runJavaScript(source),

  // 4
  'hello-4.4': source => {
    const cells = {};
    const operations = [(a, b) => a + b, (a, b) => a - b, (a, b) => a * b, (a, b) => a / b];
    return sequence(/([0-3])(\d\d)(\d\d)(\d\d)|6(\d\d)(\d\d)|5(\d\d)/, m => {
      if (m[1]) cells[m[2]] = operations[m[1]](cells[m[3]], cells[m[4]]);
      else if (m[5]) cells[m[5]] = +m[6];
      return m[7] ? String.fromCharCode(cells[m[7]]) : '';
    })(mustMatch(source, /^3\.(\d+)4$/)[1]);
  },

  // 4DChess
  'hello-4dchess.4dchess': dialect({ '@': '>', '?': '<', '+': '+', '-': '-', '.': '.', '[': '[', ']': ']' }),

  // 4RL
  'hello-4rl.4rl': dialect({ e: '>', a: '<', 4: '+', r: '-', E: '.', l: '[', L: ']' }),

  // 5++
  'hello-5plusplus.5pp': source =>
    fromBits(
      source.split('\n')
        .map(l => l.replace(/\^\[.*$/, '').trim())
        .filter(l => !/^P/.test(l))
        .join('')
        .replace(/\s/g, '')
        .replace(/5/g, '1'),
      8
    ),

  // 6673846771
  'hello-6673846771.6673846771': source => {
    const m = {};
    let out = '';
    for (const l of source.split('\n')) {
      let x;
      if (x = l.match(/^push (\dc), (\d+)$/)) m[x[1]] = +x[2];
      else if (x = l.match(/^snd out, (\dc)$/)) out += String.fromCodePoint(m[x[1]]);
    }
    return out;
  },

  // 7-8
  'hello-7-8.78': dialect(
    {
      '7-8 7-8 7-8 7-8 7-8 7-8 7-8 7-8': '>', '7-8 7-8 7-8 7-8 7-8 7-8': '<', '7-8 7-8 7-8 7-8': '+',
      '7-8 7-8 7-8 7-8 7-8': '-', '7-8 7-8 7-8': '.', '7-8 7-8': '[', '7-8': ']'
    },
    'line'
  ),

  // 81
  'hello-81.81': source => {
    const D = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*+/|\\<>~`?=_';
    if (D.length !== 81) throw Error('unexpected number of digits: ' + D.length);
    return sequence(/OUT \[([^\]]+)\] +@ .*\n?/, m =>
      String.fromCharCode(
        [...m[1]].reduce(
          (a, x) => {
            const i = D.indexOf(x);
            if (i < 0) throw Error('unexpected ' + x);
            return a * 81 + i;
          },
          0
        )
      ))(mustMatch(source, /^([^]*)HLT$/)[1]);
  },

  // 96
  'hello-96.96': source => codeList(mustMatch(source, /^([\d,]+)"\n;/)[1]),

  // 0(nop^)
  'hello-0-nop.0nop': source => {
    const stack = [], strings = {}, pop = popFrom(stack);
    let pad = null, out = '';
    for (const x of source.trimEnd()) {
      // between the parentheses the characters go to the pad, and the quote saves it with the number on the stack
      if (pad !== null && x === ')') pad = null;
      else if (pad !== null && x === '"') strings[pop()] = pad;
      else if (pad !== null) pad += x;
      else if (/\d/.test(x)) stack.push(+x);
      else if (x === '$') stack.push(stack.at(-1));
      else if (x === '(') pad = '';
      else if (x === '`') out += strings[pop()];
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // 1><>
  'hello-1fish.1fish': source => {
    const loops = [];
    return walk(source, {
      r: s => s.stack.reverse(),
      o: s => s.print(),
      '(': s => {
        if (s.stack.length) loops.push(s.x);
        else while (s.at(s.x, 0) !== ')') s.x++;
      },
      ')': s => {
        if (s.stack.length) s.x = loops.at(-1);
        else loops.pop();
      },
    }, { wrap: false });
  },

  // 2dFish
  'hello-2dfish.2dfish': source => {
    let text = '';
    return walk(source, {
      '/': s => s.turn(1, 0),
      '\\': s => s.turn(-1, 0),
      v: s => s.turn(0, 1),
      '^': s => s.turn(0, -1),
      '(': s => {
        text = '';
        for (s.move(); s.at(s.x, s.y) !== ')'; s.move()) text += s.at(s.x, s.y);
      },
      '*': s => {
        s.out += text;
        text = '';
      },
      '@': s => { s.running = false; },
    });
  },

  // 33
  'hello-33.33': source => {
    const [, text] = mustMatch(source, /^"([^"]*)"p\n?$/);
    return text.replaceAll('\\n', '\n');
  },

  // 10Brainfuck
  'hello-10brainfuck.10bf': dialect({ 1: '>', 2: '<', 3: '+', 4: '-', 5: '.', 6: ',', 7: '[', 8: ']' }),

  // 36
  'hello-36.36': source => {
    const symbols = ['0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ', '(!@#$%^&*)abcdefghijklmnopqrstuvwxyz', ' .,:;?=_/|\\~©[]{}"\'+-<>'];
    let value = 0, out = '';
    for (const x of source.trim()) {
      if (x === '0') value = 0;
      else if (x === '+') value = (value + 1) % 36;
      else if (x === '5' || x === '7') value = value * Number(x) % 36;
      else if (x in { A: 1, a: 1, '!': 1 }) out += symbols['Aa!'.indexOf(x)][value];
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // 11
  'hello-11.11': source => {
    const [, program] = mustMatch(source, /^Eleven(.*)nevelE\s*$/), stack = [], pop = popFrom(stack);
    return sequence(/OneTwo-One|5Point5Times2|1One|11/, ([command]) => {
      if (command === '1One') return String.fromCharCode(stack.at(-1));
      if (command === '11') stack.push(11);
      else stack.push(command === 'OneTwo-One' ? pop() - 1 : pop() * 2);
      return '';
    })(program);
  },

  // 3 (islptng)
  'hello-3-islptng.3islptng': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '3') stack.push(3);
      else if (x === '=') stack.push(stack.at(-1));
      else if (x === '+') stack.push(pop() + pop());
      else if (x === '*') stack.push(pop() * pop());
      else if (x === '-') stack.push(-pop());
      else if (x === '/') stack.push(1 / pop() * pop());
      else if (x === '.') out += String.fromCodePoint(pop());
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // 10D Deadfish 7 with Time Travel and a Multiverse
  'hello-10d-deadfish-7.10ddf7': accumulator({ increment: 'i', decrement: 'd', print: 'u' }),

  // 6-5
  'hello-6-5.6-5': source => {
    const steps = { 6: 6, 5: 5, 9: -6, 2: -5 };
    let cell = 0;
    return sequence(/([6592])\n?|A\n?/, ([, digit]) => {
      cell += steps[digit] ?? 0;
      return digit ? '' : String.fromCharCode(cell);
    })(source);
  },

  // 1231
  'hello-1231.1231': captured(/^0 1 2 (.*)\n$/),

  // 2D imensional
  'hello-2d-imensional.2dimensional': captured(/^Sp"(.*)"\n$/),

  // 2484345508
  'hello-2484345508.2484345508': literals(/Never gonna spell a (.) or desert you\n?/),

  // 0x80070050
  'hello-0x80070050.0x80070050': captured(/^❮(.*)❯\n₫\n$/),

  // 8-Bit
  'hello-8-bit.8bit': source => {
    let bit = 0, bits = '';
    for (const x of source.replace(/[\s!]/g, '')) {
      if (x === 'f') bit = 1 - bit;
      else if (x === 'v') bits += bit;
      else throw Error('unknown command ' + x);
    }
    return fromBits(bits, 8);
  },

  // 2.+-
  'hello-2-plus-minus.2pm': accumulator({ increment: '+', decrement: '-', print: '.' }),

  // 12
  'hello-12.12': accumulator({ increment: '+', decrement: '-', print: ',' }),

  // 3chr
  'hello-3chr.3chr': reversedString(/^psh "(.*)"\nwhl len != 0:\n    pot\n$/),

  // 1nteger
  'hello-1nteger.1nteger': source => {
    let number = BigInt(mustMatch(source, /^PNT (\d+)\n$/)[1]), out = '';
    for (; number; number /= 256n) out = String.fromCharCode(Number(number % 256n)) + out;
    return out;
  },

  // 4Head
  'hello-4head.4head': source => {
    // Brainfuck on a hold register: @ loads the cell, ! stores it, and a number repeats the command after it.
    const program = source.replace(/(\d+)(\D)/g, (_, count, x) => x.repeat(count)).replace(/[^\[\]<>+\-.@!]/g, '');
    const commands = [...program], jumps = matchBrackets(commands), cells = {};
    let hold = 0, pointer = 0, out = '';
    for (let i = 0, steps = 0; i < commands.length; i++) {
      const x = commands[i];
      if (++steps > STEP_LIMIT) throw Error('step limit');
      if (x === '@') hold = cells[pointer] || 0;
      else if (x === '!') cells[pointer] = hold;
      else if (x === '+') hold++;
      else if (x === '-') hold--;
      else if (x === '>') pointer++;
      else if (x === '<') pointer--;
      else if (x === '.') out += String.fromCharCode(hold);
      else if (x === '[' ? !hold : hold) i = jumps[i];
    }
    return out;
  },

  // 95-98
  'hello-95-98.9598': source => {
    // x-y appends the numbers between x and y; if x is larger, it deletes the first number. The list starts with a 1.
    const list = [1];
    return sequence(/(\d+|[A-Z])-(\d+) ?/, ([, x, y]) => {
      if (y === '0' && /[A-Z]/.test(x)) return String.fromCharCode(...list);
      if (+x > +y) list.shift();
      for (let i = +x + 1; i < +y; i++) list.push(i);
      return '';
    })(source);
  },
};
