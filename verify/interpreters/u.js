'use strict';
// Interpreters for the programs in esolang/u. The README links the page with the rules of each language.
const { mustMatch, sequence, decimals, popFrom, brainfuck, dialect } = require('../lib/helpers.js');

module.exports = {
  // Ueck
  'hello-ueck.ueck': source => {
    let s = source.replace(/\s/g, '');
    let out = '';
    const m = mustMatch(s, /^(\(+)\+@\/\)((?:\/0\)@\d+\))*)$/);
    if (m[1].length !== (s.match(/\)/g) || []).length) throw Error('unmatched parenthesis');
    for (const x of m[2].matchAll(/@(\d+)/g)) out += String.fromCharCode(+x[1]);
    return out;
  },

  // ULEX
  'hello-ulex.txt': source => {
    let i = 0;
    const e = () => {
      if (source[i] === '(') {
        i++;
        const a = e();
        if (source[i++] !== '|') throw Error('unexpected |');
        const b = e();
        if (source[i++] !== ')') throw Error('missing )');
        return a + b;
      }
      const m = source.slice(i).match(/^\d+/);
      if (!m) throw Error('unexpected number');
      i += m[0].length;
      return String.fromCharCode(+m[0]);
    };
    const r = e();
    if (i !== source.length) throw Error('unexpected content at the end');
    return r;
  },

  // Unasm
  'hello-unasm.unasm': source => {
    let r = 0, out = '';
    for (const t of source.split(/[;\n]/).map(x => x.trim()).filter(x => x)) {
      const m = t.match(/^r1 (\d+)$/);
      if (m) r = +m[1];
      else if (t === 'outc') out += String.fromCharCode(r);
      else throw Error('unexpected ' + t);
    }
    return out;
  },

  // UNBABTIZED
  'hello-unbabtized.unbabtized': decimals(/:(\d+)(?:\.|$)/),

  // unc
  'hello-unc.unc': source => {
    const q = mustMatch(source, /\n +chgf\[L'(.*)'\]:\n/)[1];
    return [...q].map(x =>
      x >= 'a' && x <= 'm' ? String.fromCharCode(x.charCodeAt(0) + 13)
        : x >= 'N' && x <= 'Z' ? String.fromCharCode(x.charCodeAt(0) - 13 + 32)
        : x >= 'n' && x <= 'z' ? String.fromCharCode(x.charCodeAt(0) - 13 - 32)
        : x >= 'A' && x <= 'M' ? String.fromCharCode(x.charCodeAt(0) + 13)
        : x === '~' ? ','
        : x === '#' ? '!'
        : x).join('');
  },

  // UndetailedFuck
  'hello-undetailedfuck.udf': dialect(
    {
      'DON\'T MOVE THE MEMORY POINTER ONE CELL TO THE RIGHT': '>',
      'DON\'T MOVE THE MEMORY POINTER ONE CELL TO THE LEFT': '<',
      'DON\'T INCREMENT THE CELL UNDER THE MEMORY POINTER BY ONE': '+',
      'DON\'T DECREMENT THE CELL UNDER THE MEMORY POINTER BY ONE': '-',
      'DON\'T PRINT THE CELL UNDER THE MEMORY POINTER\'S VALUE AS AN ASCII CHARACTER': '.',
      'IF THE CELL UNDER THE MEMORY POINTER\'S VALUE IS ZERO INSTEAD OF READING THE NEXT COMMAND IN THE PROGRAM DON\'T JUMP TO THE CORRESPONDING COMMAND EQUIVALENT TO THE ] COMMAND IN BRAINFUCK': '[',
      'IF THE CELL UNDER THE MEMORY POINTER\'S VALUE IS NOT ZERO INSTEAD OF READING THE NEXT COMMAND IN THE PROGRAM DON\'T JUMP TO THE CORRESPONDING COMMAND EQUIVALENT TO THE [ COMMAND IN BRAINFUCK': ']'
    },
    'line'
  ),

  // Юᓂ곧⎔
  'hello-unicode-obfuscated.uo': source => {
    const d = '☰☱☲☳☴☵☶☷';
    return [...source.matchAll(/⁌([^⁍]+)⁍/g)].map(m =>
      String.fromCodePoint([...m[1]].reduce((a, x) => a * 8 + d.indexOf(x), 0))).join('');
  },

  // Unifuck
  'hello-unifuck.unifuck': dialect({ 3: '>', 2: '<', 0: '+', 1: '-', 4: '.', 6: '[', 7: ']' }),

  // Unsidue
  'hello-unsidue.unsidue': source => decimals(/i\[3\]#(\d+)O/)(source.replace(/\s/g, '')),

  // URSL
  'hello-ursl.ursl': sequence(/v0(\d+)-((?:w0)+)/, m => String.fromCharCode(+m[1]).repeat(m[2].length / 2)),

  // User:A (USERA)
  'hello-usera.usera': source =>
    mustMatch(source, /^a ([\d ]+)$/)[1].split(' ').map(x => String.fromCharCode(+x)).join(''),

  // Uzumaki
  'hello-uzumaki.uzu': source => {
    const rows = source.split('\n'), size = rows.length;
    if (rows.some(row => row.length !== size)) throw Error('the program is not a square');
    // the pointer goes right, down, left, up and so on along a spiral whose turns are one cell apart
    let path = rows[0], x = size - 1, y = 0;
    for (let length = size - 1, turn = 0; length > 0; turn++) {
      const [dx, dy] = [[0, 1], [-1, 0], [0, -1], [1, 0]][turn % 4];
      for (let i = 0; i < length; i++) path += rows[y += dy][x += dx];
      if (turn % 2) length -= 2;
    }
    return mustMatch(path, /^#([^#]*)#D*$/)[1];
  },

  // Undecimal
  'hello-undecimal.undecimal': source => {
    const digits = source.replace(/\n$/, '').replaceAll(' ', 'A').split('').map(digit => BigInt(parseInt(digit, 11)));
    const number = digits.reduce((value, digit) => value * 11n + digit, 0n);
    const bits = number.toString(2).slice(1);
    return dialect({ '000': '>', '001': '<', '010': '+', '011': '-', 100: '.', 101: ',', 110: '[', 111: ']' }, 3)(bits);
  },

  // Uncomment
  'hello-uncomment.uncomment': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const token of source.match(/[0-9a-f]{2}|x|\S+/g)) {
      if (/^[0-9a-f]{2}$/.test(token)) stack.push(parseInt(token, 16));
      else if (token !== 'x' || pop() !== 1) throw Error('unsupported function');
      else out += pop() ? pop() : String.fromCharCode(pop());
    }
    return out;
  },

  // UGGA
  'hello-ugga.ugga': source => sequence(/\[(.)@\s*/, m => m[1])(source),

  // Uhidklol
  'hello-uhidklol.uhidklol': source => {
    const [, register, value, printed] = mustMatch(source, /^#1c(\$ds[1-4]),(\S+) #2o(\$ds[1-4])\s*$/);
    if (register !== printed) throw Error('empty register ' + printed);
    return decodeURIComponent(value);
  },

  // Unsquare
  'hello-unsquare.unsquare': source => {
    const stack = [], pop = popFrom(stack);
    let value = 0, out = '';
    for (const x of source) {
      if (x === 'O') stack.push(0);
      else if (x === 'I') stack.push(1);
      else if (x === 'A') value = pop();
      else if (x === 'P') stack.push(value);
      else if (x === '+') value += 2;
      else if (x === '-') value -= 2;
      else if (x === 'x') value *= 2;
      else if (x === 'o') out += String.fromCharCode(stack.at(-1));
      else if (/\S/.test(x)) throw Error('unsupported instruction ' + x);
    }
    return out;
  },

  // UserNo
  'hello-userno.userno': source => {
    let value = 0, out = '';
    for (const user of source.trim().split(/\s+/)) {
      if (user === 'User:No') value++;
      else if (user === 'User:Yes') value--;
      else if (user === 'User:Zero') out += value;
      else out += String.fromCharCode(value);
    }
    return out;
  },

  // Unreadable
  'hello-unreadable.unreadable': source => {
    // Every command has a single argument, so the last one runs first and gives its result to the one before it.
    const commands = mustMatch(source, /^((?:'"+)+)\s*$/)[1].match(/"+/g).map(quotes => quotes.length).reverse();
    if (commands.shift() !== 3) throw Error('the program does not end with a 1');
    let value = 1, out = '';
    for (const command of commands) {
      if (command === 1) out += String.fromCodePoint(value);
      else if (command === 2) value++;
      else if (command === 8) value--;
      else throw Error('unsupported command ' + command);
    }
    return out;
  },

  // Unicodefuck
  'hello-unicodefuck.unicodefuck': source => {
    const bits = [...Buffer.from(source.replace(/\n$/, ''))].map(byte => byte.toString(2).padStart(8, '0')).join('');
    return brainfuck(bits.match(/.../g).map(code => '+-><.,[]'[parseInt(code, 2)]).join(''));
  },
};
