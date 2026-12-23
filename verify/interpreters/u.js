'use strict';
// Interpreters for the programs in esolang/u. The README links the page with the rules of each language.
const { mustMatch, sequence, decimals, dialect } = require('../lib/helpers.js');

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
};
