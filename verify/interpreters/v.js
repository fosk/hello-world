'use strict';
// Interpreters for the programs in esolang/v. The README links the page with the rules of each language.
const { mustMatch, reversedString } = require('../lib/helpers.js');

module.exports = {
  // Varnand
  'hello-varnand.varnand': source => {
    const s = source.replace(/[^!%POI0-9A-Fa-z=]/g, '');
    let i = 0, out = '';
    const v = {};
    const ex = () => {
      const x = s[i++];
      if (x === undefined) throw Error('unexpected end');
      if (x === '!') {
        const a = ex(), b = ex();
        return 255 & ~(a & b);
      }
      if (x === '%') {
        const a = ex(), b = ex() % 8;
        return 255 & ((a << b) | (a >> (8 - b)));
      }
      if (x === 'P') {
        const a = ex();
        out += String.fromCharCode(a);
        return a;
      }
      if (x === 'O') {
        const a = ex();
        out += a;
        return a;
      }
      if (x === '=') {
        const n = s[i++];
        if (!/[a-z]/.test(n)) throw Error('unexpected name');
        return v[n] = ex();
      }
      if (/[0-9A-F]/.test(x)) return parseInt(x, 16);
      if (/[a-z]/.test(x)) return v[x] || 0;
      throw Error('unexpected ' + x);
    };
    while (i < s.length) ex();
    return out;
  },

  // Verbose
  'hello-verbose.verbose': source => {
    const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    const push = /^PUT THE NUMBER ([IVXLCDM]+) ONTO THE TOP OF THE PROGRAM STACK$/;
    const print =
      'GET THE TOP ELEMENT OF THE STACK AND CONVERT IT TO AN ASCII CHARACTER AND OUTPUT IT ' +
        'FOR THE CURRENT PERSON USING THIS PROGRAM TO SEE';
    let value = 0, out = '';
    for (const line of source.split('\n')) {
      if (line === print) out += String.fromCharCode(value);
      else {
        const digits = [...mustMatch(line, push)[1]].map(x => values[x]);
        value = digits.reduce((sum, digit, i) => sum + (digits[i + 1] > digit ? -digit : digit), 0);
      }
    }
    return out;
  },

  // Virgo
  'hello-virgo.virgo': source => {
    const m = source.match(/^((?:push \S+\n)+)alloc myStr\npoparr myStr\npush myStr\ncall cout\.\s*$/);
    return m[1].trim()
      .split('\n')
      .map(l => {
        const w = l.slice(5);
        const k = w.match(/^_ch(\d+)$/);
        return k ? String.fromCharCode(+k[1]) : w;
      })
      .join('');
  },

  // VirtualGameCard
  'hello-virtualgamecard.virtualgamecard': source => {
    const sw = {}, ac = {};
    let inv = [], out = '';
    for (const l of source.split('\n')) {
      let m;
      if (m = l.match(/^mkcard (.)$/)) inv.push(m[1]);
      else if (m = l.match(/^buysw (\w+)$/)) sw[m[1]] = [];
      else if (m = l.match(/^insert (.) (\w+)$/)) {
        const i = inv.indexOf(m[1]);
        if (i < 0) throw Error('unknown command ' + l);
        inv.splice(i, 1);
        sw[m[2]].push(m[1]);
      } else if (m = l.match(/^register (\w+)$/)) ac[m[1]] = [];
      else if (m = l.match(/^link (\w+) (\w+)$/)) ac[m[2]].push(m[1]);
      else if (m = l.match(/^playsw (\w+)$/)) out += ac[m[1]].map(x => sw[x].join('')).join('');
      else throw Error('unknown command ' + JSON.stringify(l));
    }
    return out;
  },

  // Vitsy
  'hello-vitsy.vt': reversedString(/^"([^"]*)"Z$/),

  // Voclex
  'hello-voclex.voclex': source =>
    mustMatch(source, /^main\{\n(?:rem\(.*\);\n)*outputln\((.*)\);\n\}$/)[1].replace(/\$COM\$/g, ',') + '\n',

  // vowels
  'hello-vowels.vowels': source => {
    let v = 0, out = '';
    for (let l of source.split('\n')) {
      l = l.trim();
      if (!l || l[0] === ':' || l === 'point') continue;
      const m = l.match(/^ass(i+)gn$/);
      if (m) v = m[1].length - 1;
      else if (l === 'charprint') out += String.fromCharCode(v);
      else throw Error('unexpected ' + l);
    }
    return out;
  },
};
