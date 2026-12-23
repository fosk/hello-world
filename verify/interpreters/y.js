'use strict';
// Interpreters for the programs in esolang/y. The README links the page with the rules of each language.
const { mustMatch, hexadecimals } = require('../lib/helpers.js');

module.exports = {
  // Yaren
  'hello-yaren.yaren': source => {
    const m = {};
    let p = 0, out = '';
    for (const x of source) {
      if (x === '+') {
        m[p] = 1 - (m[p] || 0);
        p++;
      } else if (x === '-') p--;
      else if (x === '.') {
        let v = 0;
        for (let i = 0; i < 8; i++) v |= (m[p + i] || 0) << i;
        out += String.fromCharCode(v);
      } else if ('[]<>,'.includes(x)) throw Error('unsupported command');
    }
    return out;
  },

  // YASBL
  'hello-yasbl.yasbl': source =>
    source.split('\n').map(l => {
      const m = l.match(/^0(i+)o$/);
      return String.fromCodePoint(m[1].length);
    }).join(''),

  // YEOOIIOOIOA
  'hello-yeooiiooioa.yeooiiooioa': source => hexadecimals(/([0-9a-f]{2})/)(mustMatch(source, /^H1(.*)$/)[1]),

  // Yes/No
  'hello-yes-no.yesno': source => {
    const w = source.trim().split(/\s+/);
    let a = 0, out = '';
    for (let i = 0; i + 1 < w.length; i += 2) {
      const k = (w[i] === 'Yes' ? '1' : '0') + (w[i + 1] === 'Yes' ? '1' : '0');
      if (k === '11') a++;
      else if (k === '10') {
        out += String.fromCharCode(a);
        a = 0;
      } else if (k === '00') return out;
      else throw Error('unexpected jump');
    }
    throw Error('the program does not end');
  },
};
