'use strict';
// Interpreters for the programs in esolang/x. The README links the page with the rules of each language.
const { mustMatch, captured, sequence, literals, builtIn, brainfuck } = require('../lib/helpers.js');

module.exports = {
  // x-D
  'hello-x-d.xd': source => {
    const t = [...source.replace(/#[^#]*#/g, '').matchAll(/;([.^_~-]*)([><DP|N*])/g)];
    if (t.map(x => x[0]).join('') !== source.replace(/\s/g, '')) throw Error('unexpected program');
    const m = {};
    let p = 0, out = '';
    for (const [, n, x] of t) {
      let k = 1;
      for (const y of n) k += ({ '.': 38416, '^': 2744, _: 196, '~': 14, '-': 1 })[y];
      if (x === '>') m[p] = (m[p] || 0) + k;
      else if (x === '<') m[p] = (m[p] || 0) - k;
      else if (x === 'D') p += k;
      else if (x === '|') p -= k;
      else if (x === 'P') out += String.fromCharCode(m[p] || 0).repeat(k);
      else if (x === 'N') m[p] = 0;
      else return out;
      if (p < 0) throw Error('left end of the tape');
    }
    return out;
  },

  // X strike
  'hello-x-strike.xstrike': source => {
    let out = '', n = 0;
    for (const m of source.split('\nX').map((x, i) => i ? 'X' + x : x)) {
      const q = mustMatch(m, /^X!×(\d+)\nx\^-1×(\d+)×-1$/);
      if (+q[2] !== n++) throw Error('index out of range');
      out += String.fromCharCode(+q[1]);
    }
    return out;
  },

  // xⁿxₙ
  'hello-xnxn.xnxn': source => {
    const m = mustMatch(source, /^((?:\|.\])+)> (\$+)P$/);
    if (m[1].length / 3 !== m[2].length) throw Error('unexpected length');
    return literals(/\|(.)\]/)(m[1]);
  },

  // XOR
  'hello-xor.xor': source => {
    const variables = {};
    return sequence(/(?:([sc])"(\w)"|([SC])\.(\w)\.(\S+)|p_([sc]_\w))(?: |$)/, m => {
      if (m[1]) variables[m[1] + '_' + m[2]] = '';
      else if (m[3])
        variables[m[3].toLowerCase() + '_' + m[4]] = m[3] === 'C' ? String.fromCharCode(+m[5]) : m[5];
      return m[6] ? variables[m[6]] : '';
    })(source);
  },

  // XRay
  'hello-xray.xray': builtIn('H;'),

  // Xt
  'hello-xt.xt': source => {
    const lines = source.split('\n').map(line => [...line]), end = lines.findIndex(line => line.length < 8);
    let program = '';
    for (let i = 0; i + 1 < end; i += 2) program += lines[i + 1].map(x => '><+-.,[]'[lines[i].indexOf(x)] || '').join('');
    return brainfuck(program);
  },

  // XBF
  'hello-xbf.xbf': source => {
    let value = 0, out = '';
    for (const x of source.trim()) {
      if (/[0-9A-F]/.test(x)) value = (value % 16) * 16 + parseInt(x, 16);
      else if (x === '.') out += String.fromCharCode(value);
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Xjansk
  'hello-xjansk.xjansk': source => sequence(/(\d+)s ?/, m => String.fromCharCode(Number(m[1])))(source),

  // XFuck
  'hello-xfuck.xfuck': source => brainfuck(source.replace(/\(([<>+-])(\d+)\)/g, (_, command, n) => command.repeat(n))),

  // XSVL
  'hello-xsvl.xsvl': source => {
    let cell = 0, out = '';
    for (const x of source.trim()) {
      if (x === '+') cell++;
      else if (x === '-') cell--;
      else if (/\d/.test(x)) cell *= +x;
      else if (x === '.') out += String.fromCharCode(cell);
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // 隰有苌楚
  'hello-xi-you-chang-chu.xycc': captured(/^言 (.*)\n$/),

  // X(y)
  'hello-x-y.xy': captured(/^helloWorld\(\) -> "(.*)"\n$/),

  // 哮 (English version)
  'hello-xiao-english.xiaoen': captured(/^乒乓 "(.*)"\n$/),

  // XPML17
  'hello-xpml17.xpml17': captured(/^<program>\n    <main>\n        <print literal="(.*)"\/>\n    <\/main>\n<\/program>\n$/),

  // XMLang
  'hello-xmlang.xmlang': captured(/^<program>\n    <import id="!std" \/>\n    <call id="println">\n        <str>(.*)<\/str>\n    <\/call>\n<\/program>\n$/),
};
