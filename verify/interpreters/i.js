'use strict';
// Interpreters for the programs in esolang/i. The README links the page with the rules of each language.
const { mustMatch, sequence, literals, decimals, hexadecimals, fromBits, brainfuck, dialect, accumulator } = require('../lib/helpers.js');

module.exports = {
  // ΙΧΘΥΣ
  'hello-ichthys.ichthys': accumulator({ increment: 'ι', decrement: 'χ', square: 'θ', print: 'Υ', zero: 'Χ' }, true),

  // Immutable Brainfuck
  'hello-immutable-brainfuck.ib': sequence(/((?:[01]>){7}[01])<{6}\. ?/, m =>
    String.fromCharCode(parseInt(m[1].replace(/>/g, ''), 2))),

  // INCAL
  'hello-incal.incal': source => {
    const L = source.trim().split('\n').map(x => x.trim());
    if (L[1] !== 'die' || L.length !== 2 || !L[0].startsWith('send,')) throw Error('unexpected program');
    const s = [];
    let t = L[0].slice(5);
    while (t) {
      const m = /^(\d+)#/.exec(t);
      if (m) {
        s.push(+m[1]);
        t = t.slice(m[0].length);
      } else if (t[0] === '<') {
        s.push(s[s.length - 1]);
        t = t.slice(1);
      } else throw Error('unexpected ' + t);
    }
    return s.map(x => String.fromCharCode(x ^ 10)).join('');
  },

  // InfiniTick
  'hello-infinitick.infinitick': source =>
    dialect({ '+': '+', '-': '-', '*': '.' })(mustMatch(source, /^([-+*]+)&$/)[1]),

  // Integ
  'hello-integ.int': decimals(/\]\((\d+)\)\n?/),

  // Integral
  'hello-integral.integral': source => {
    // a polynomial: the coefficient of x^(p-1), divided by p, is the command at position p counting from the end
    const terms = source.replace(/\s/g, '').split('+').map(term => {
      const m = mustMatch(term, /^(\d+)(?:x\^(\d+))?$/);
      const position = +(m[2] ?? 0) + 1;
      const command = '><+-.,[]'[m[1] / position - 1];
      if (!command) throw Error('unknown term ' + term);
      return { position, command };
    });
    terms.forEach((term, i) => {
      if (term.position !== terms.length - i) throw Error('missing term before ' + term.position);
    });
    return brainfuck(terms.map(term => term.command).join(''));
  },

  // Interlude
  'hello-interlude.interlude': source => {
    const act = source.split('|')[0];
    const q = [];
    let out = '';
    const dq = () => q.shift() ?? 0;
    for (let i = 0; i < act.length; i++) {
      const x = act[i];
      if (x === '*') {
        const y = act[i + 1];
        if (/\d/.test(y)) {
          q.push(+y);
          i++;
        } else if (/[a-z]/i.test(y)) {
          q.push(y.charCodeAt(0));
          i++;
        } else dq();
      } else if (x === '+') {
        const n = dq();
        if (n > 0) {
          let s = 0;
          for (let k = 0; k < n; k++) s += dq();
          q.push(s);
        } else out += String.fromCodePoint(dq());
      } else if (/\w/.test(x)) out += x;
      else if (x === '$') {
        if (dq() !== 2) throw Error('unexpected program');
      } else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Interstack
  'hello-interstack.interstack': source => {
    let v = 0, out = '', st = [];
    const run = (a, b) => {
      for (let i = a; i < b; i++) {
        const x = source[i];
        if (x === '+') {
          st.push(v);
          v = 0;
        } else if (x === '^') {
          if (!st.length) throw Error('empty stack');
          v = st.pop();
        } else if (x === '@') {
          if (!st.length) throw Error('empty stack');
          v = st[st.length - 1];
        } else if (x === '%') {
          const t = st[st.length - 1];
          st[st.length - 1] = v;
          v = t;
        } else if (x === '~') st.reverse();
        else if (x === '*') v = 0;
        else if (x === '#') v = 65;
        else if (x === '!') out += String.fromCharCode(v);
        else if (x === '<') v--;
        else if (x === '>') v++;
        else if (x === '(') {
          let d = 1, j = i;
          while (d) {
            j++;
            if (source[j] === '(') d++;
            if (source[j] === ')') d--;
          }
          const n = v;
          for (let k = 0; k < n; k++) run(i + 1, j);
          i = j;
        } else if (x === '.') return;
        else if (/[_?&);\/:]/.test(x)) throw Error('unexpected ' + x);
        v = (v % 256 + 256) % 256;
      }
    };
    run(0, source.length);
    return out;
  },

  // Introduce yourself
  'hello-introduce-yourself.iy': sequence(/Hi, I am (.{4}), I am (\d+) years old\.\nHow old are you in character, \1\?\n?/, m =>
    String.fromCharCode(+m[2])),

  // IPAfuck
  'hello-ipafuck.ipafuck': literals(/ɶ\['(.)'\]ɛ/),

  // IRCIS
  'hello-ircis.ircis': source => {
    let G = source.replace(/^\n+/, '').split('\n');
    const W = Math.max(...G.map(r => r.length));
    G = G.map(r => r.padEnd(W));
    let x = 0, y = 0, dx = 1, dy = 0, q = false, out = '';
    const s = [];
    for (let k = 0; k < 1e5; k++) {
      if (y < 0 || y >= G.length || x < 0 || x >= W) return out;
      const e = G[y][x];
      if (q) {
        if (e === '"') q = false;
        else s.push(e);
      } else if (e === '"') q = true;
      else if (e === '>') {
        dx = 1;
        dy = 0;
      } else if (e === '<') {
        dx = -1;
        dy = 0;
      } else if (e === '^') {
        dx = 0;
        dy = -1;
      } else if (e === 'v') {
        dx = 0;
        dy = 1;
      } else if (e === '#') {
        if (!s.length) return out;
        out += s.pop();
      } else if (e === '$') out += '\n';
      else if (e === '!') return out;
      else if (e !== ' ' && e !== '.') throw Error('unexpected ' + e);
      x += dx;
      y += dy;
    }
    throw Error('step limit');
  },

  // Iterate
  'hello-iterate.it': source => {
    const s = source.replace(/\/\/.*$/gm, '').replace(/\s/g, '');
    let p = 0;
    const parse = () => {
      const L = [];
      while (p < s.length && s[p] !== '>') {
        let m;
        if (m = s.slice(p).match(/^(?:\((\d*)\*\))?\*?(~n|\d+)?</)) {
          const r = m[0];
          p += r.length;
          const lab = m[1];
          const b = parse();
          if (s[p] !== '>') throw Error('unmatched closing at ' + p);
          p++;
          L.push({ t: 'loop', lab, amt: m[2], b });
        } else if (m = s.slice(p).match(/^&(\d+)/)) {
          p += m[0].length;
          L.push({ t: 'cont', l: m[1] });
        } else if (s.startsWith('~@', p)) {
          p += 2;
          L.push({ t: 'out' });
        } else if (s[p] === '!') {
          p++;
          L.push({ t: 'brk' });
        } else throw Error('unknown command ' + s.slice(p, p + 9));
      }
      return L;
    };
    const A = parse();
    if (p !== s.length) throw Error('unexpected content at the end: ' + s.slice(p, p + 20));
    let out = '';
    const run = (B, fr) => {
      for (const n of B) {
        if (n.t === 'out') out += String.fromCharCode(fr.i);
        else if (n.t === 'brk') return { k: 'brk' };
        else if (n.t === 'cont') return { k: 'cont', l: n.l };
        else {
          const cnt = n.amt === undefined ? 1 : n.amt === '~n' ? fr.n - fr.i : +n.amt;
          const f = { n: cnt, i: 0, lab: n.lab };
          for (f.i = 1; f.i <= cnt; f.i++) {
            const r = run(n.b, f);
            if (r) {
              if (r.k === 'brk') break;
              if (r.k === 'cont') {
                if (r.l === n.lab) continue;
                return r;
              }
            }
          }
        }
      }
      return null;
    };
    run(A, { n: 0, i: 0 });
    return out;
  },

  // Ivory
  'hello-ivory.ivory': source => {
    const amounts = { passion: 10, heartbreak: -10, adore: 1, miss: -1 };
    let value = 0, out = '';
    for (const word of mustMatch(source, /^([^]*)\sfade$/)[1].split(/\s+/)) {
      if (word in amounts) value += amounts[word];
      else if (word === 'whisper') out += String.fromCharCode(value);
      else throw Error('unknown command ' + word);
    }
    return out;
  },

  // Ixux
  'hello-ixux.ixux': source =>
    hexadecimals(/(..)/)(
      mustMatch(
        source,
        /^\?CLASS\? @\w+@\n {4}\?METHOD\? @\w+@\n {8}\{ECHO\} \[([0-9A-F]+)\] => \[2F6465762F7374646F7574\]$/
      )[1]
    ),

  // Inline
  'hello-inline.inline': source => {
    const memory = [], [, first, text, second] = mustMatch(source, /^\$s\[(\d+):h\]\((.*):a\)\*s\[(\d+):h\]\/\/\n?$/);
    [...text, '\0'].forEach((x, i) => { memory[parseInt(first, 16) + i] = x; });
    let out = '';
    for (let i = parseInt(second, 16); memory[i] !== '\0'; i++) out += memory[i];
    return out;
  },

  // Interrobang
  'hello-interrobang.itr': source => {
    const [, text, body] = mustMatch(source, /^"([^"]*)"\{([^{}]*)\}\n?$/);
    // the text is written from its end, so the pointer stops on its first character
    const cells = [...text].reverse().map(x => x.charCodeAt(0));
    let pointer = cells.length - 1, out = '';
    while (cells[pointer]) for (const x of body) {
      if (x === '!') out += String.fromCharCode(cells[pointer]);
      else if (x === 'l') pointer--;
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // ImTooLazyToMakeAnActuallyGoodEsolang
  'hello-imtoolazytomakeanactuallygoodesolang.imtoolazy': source => {
    let bit = 0, queue = '', out = '';
    for (const x of source) {
      if (x === '-') bit = 1 - bit;
      else if (x === '.') queue += bit;
      else if (x === ',') {
        out += fromBits(queue, queue.length);
        queue = '';
      }
    }
    return out;
  },

  // Inverted
  'hello-inverted.inverted': source => dialect({ dec: '+', inc: '-', left: '>', right: '<', text: '.', while: '[', end: ']' }, 'line')(source),
};
