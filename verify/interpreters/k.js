'use strict';
// Interpreters for the programs in esolang/k. The README links the page with the rules of each language.
const { mustMatch, captured, sequence, builtIn, brainfuck, dialect } = require('../lib/helpers.js');

module.exports = {
  // Kalgarn
  'hello-kalgarn.kalgarn': source => {
    const N = { 零: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
    const m = {};
    let out = '';
    const val = x => x in N ? N[x] : m[x] || 0;
    for (const l of source.split('\n')) {
      const [a, b, d] = [...l.trim()];
      if (a === '赋' && b === '出') out += String.fromCodePoint(val(d));
      else if (a === '赋') m[b] = val(d);
      else if (a === '加') m[b] = val(b) + val(d);
      else throw Error('unknown command ' + l);
    }
    return out;
  },

  // Keg
  'hello-keg.keg': source => {
    const st = [];
    let i = 0, out = '';
    while (i < source.length) {
      if (source[i] === '\\') {
        st.push(source[i + 1]);
        i += 2;
      } else if (source[i] === '^') {
        st.reverse();
        i++;
      } else if (source.startsWith('(!|,)', i)) {
        let n = st.length;
        while (n--) out += st.pop();
        i += 5;
      } else if (/[A-Za-z ]/.test(source[i])) st.push(source[i++]);
      else throw Error('unexpected ' + source[i]);
    }
    return out;
  },

  // KEMURI
  'hello-kemuri.kemuri': builtIn('`|'),

  // Kepler
  'hello-kepler.kepler': source => {
    const Q = [];
    let out = '';
    for (let i = 0; i < source.length; i++) {
      const x = source[i];
      if (x === '!') {
        if (i + 1 >= source.length) throw Error('missing argument');
        Q.unshift(source[i + 1]);
      } else if (x === ':') Q.push(source[i + 1]);
      else if (x === '?') {
        if (!Q.length) throw Error('empty stack');
        Q.shift();
      } else if (x === ';') Q.pop();
      else if (x === 'u')
        out += source[i + 1] === 'H' && source[i + 2] === 'W' ? 'Hello, world!' : source[i + 1];
      else out += x;
    }
    return out;
  },

  // KonamiCode
  'hello-konamicode.kc': source => {
    // numbers are digits separated by >, each one written as that many ^
    let value = 0;
    return sequence(/v\((\^{0,9}(?:>\^{0,9})*)\)|<<(?!<)/, m => {
      if (m[1] === undefined) return String.fromCharCode(value);
      value = +m[1].split('>').map(digit => digit.length).join('');
      return '';
    })(source.replace(/\[[^\]]*\]|\s/g, ''));
  },

  // Kpcaaeths
  'hello-kpcaaeths.kpcaaeths': source => {
    const H = [], S = [];
    let out = '';
    for (const l of source.split(';').map(x => x.trim()).filter(x => x)) {
      const [k, ...a] = l.split(/\s+/);
      const v = x => x[0] === '*' ? { p: +x.slice(1) } : { n: +x };
      if (k === 'mk') H.push(a[0] === '1' ? { L: 0, d: [] } : { d: [] });
      else if (k === 'len') H[v(a[0]).p].L = +a[1];
      else if (k === 'sto') {
        const h = H[v(a[0]).p];
        if (h.d.length >= h.L) throw Error('memory already in use');
        h.d.push(+a[1]);
      } else if (k === 'psh') S.push(v(a[0]));
      else if (k === 'op') {
        const q = S.pop();
        if (q.n !== 0) throw Error('unknown instruction');
        const p = S.pop();
        if (p.p === undefined) throw Error('unexpected pointer');
        out += H[p.p].d.map(x => String.fromCharCode(x)).join('');
      } else throw Error('unexpected ' + k);
    }
    return out;
  },

  // 锟斤拷烫烫烫fuck
  'hello-kunjinkao-tangtangtang-fuck.ktf': dialect({ 龘: '>', 齉: '<', 爨: '+', 靐: '-', 麤: '.', 鬱: '[', 亹: ']' }),

  // Kkipple
  'hello-kkipple.kkipple': source => {
    const stacks = {};
    let out = '', rest = source.trimEnd();
    while (rest) {
      const [all, text, to, name] = mustMatch(rest, /^(?:"([^"]*)">([a-zA-Z@&_]+)|\s*([a-zA-Z@&_]*)\*)/);
      if (to) (stacks[to] ??= []).push(...[...text].reverse());
      const special = name || to;
      if (all.endsWith('*') || rest[all.length] === '*') {
        if (special !== 'o') throw Error('not the output stack');
        out += stacks.o.splice(0).reverse().join('');
      }
      rest = rest.slice(all.length + (rest[all.length] === '*' ? 1 : 0));
    }
    return out;
  },

  // Klaus
  'hello-klaus.klaus': source => {
    const [, statements, register, expected, value] =
      mustMatch(source, /^\w+:(.*;)\?\?equ:(\w),(\d+);\n1:R,(\d+)!\n?$/), registers = {};
    let out = '';
    // the track goes on until its condition is true
    for (let steps = 0; steps < 100; steps++) {
      for (const [, name, number, text, printed] of statements.matchAll(/LO(\w),(\d+);|O'(.)';|O(\w);/g)) {
        if (name) registers[name] = number;
        else out += text ?? registers[printed];
      }
      if (registers[register] === expected && value) return out;
    }
    throw Error('the track never ends');
  },

  // KAGAWA
  'hello-kagawa.kagawa': dialect(
    { Weu: '>', 'Wē': '<', 'Θa': '+', 'Θauzawa': '-', Lo: '.', La: ',', Zwa: '[', Zwazawa: ']' }, 'word',
  ),

  // 彁
  'hello-ka.kafuck': dialect({ 妛: '>', 挧: '<', 暃: '+', 椦: '-', 槞: '.', 蟐: ',', 駲: '[', 墸: ']', 壥: '' }),

  // K-on Fuck
  'hello-k-on-fuck.keionfuck': source => dialect(
    { AAA: '>', AAB: '<', ABA: '+', ABB: '-', BBA: '[', BBB: ']', BAA: '.', BAB: ',' }, 3,
  )(source.replaceAll('うん', 'A').replaceAll('たん', 'B')),

  // Kate
  'hello-kate.kate': captured(/^Kate Kate\n(.*)\nKate\n$/),

  // Kcufniarb (Buckets)
  'hello-kcufniarb-buckets.kcufbuckets': source => {
    let current = 0;
    return brainfuck([...source.trimEnd()].map(x => {
      const code = x.charCodeAt(0), distance = code - current;
      if (code > 126) throw Error('unknown command ' + x);
      current = code;
      return (distance > 0 ? '+' : '-').repeat(Math.abs(distance)) + '.';
    }).join(''));
  },

  // Keep-It-Simple-Syntax
  'hello-keep-it-simple-syntax.kiss': captured(/^PR "(.*)"\nHT\n$/),

  // Kylin
  'hello-kylin.kylin': captured(/^class HelloWorld \{\n    main\(\) \{\n        print\("(.*)"\);\n    \}\n\}\n$/),

  // 坑Q9+
  'hello-keng-q9-plus.kengq9': builtIn('H'),

  // Kentarg
  'hello-kentarg.ke': captured(/^print \[(.*)\]\n$/),
};
