'use strict';
// Interpreters for the programs in esolang/e. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, decimals, fromBits, popFrom, builtIn, matchBrackets, brainfuck,
  dialect, phrases, accumulator,
} = require('../lib/helpers.js');

module.exports = {
  // Ebur
  'hello-ebur.ebur': source => mustMatch(source.replace(/\n/g, ''), /^\[([^[\]]*)\]$/)[1],

  // Ebur+
  'hello-eburplus.eburp': source => {
    const s = source.trim();
    const pi = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9];
    let i = 0, t = '';
    for (const n of pi) {
      if (i >= s.length) break;
      const w = s.slice(i, i + n);
      if (w.length < n) throw Error('word too short');
      t += w;
      i += n;
      if (i < s.length && s[i] !== ' ') throw Error('unexpected space at ' + i);
      i++;
    }
    const m = t.match(/^t(.*)bc\.+$/);
    if (!m) throw Error('unexpected ' + t);
    return m[1];
  },

  // Echo
  'hello-echo.echo': source => {
    let S = [], W = [], sum = 0, out = '';
    for (const l of source.split('\n')) {
      const [k, a, b, d] = l.trim().split(/\s+/);
      const nu = [];
      if (k === 'send')
        for (let i = 0; i < 4; i++)
          if ((+a >> i) & 1) {
            const w = { dir: i, at: +b, own: true };
            W.push(w);
            nu.push({ dir: i, p: 1, out: true, v: +d, w });
          }
      if (k === 'wall') for (let i = 0; i < 4; i++) if ((+a >> i) & 1) W.push({ dir: i, at: +b });
      if (k === 'print') out += String.fromCharCode(sum);
      if (!['send', 'wall', 'print'].includes(k)) throw Error('unexpected ' + k);
      sum = 0;
      for (const s of S) {
        if (s.out) {
          const h = W.find(w => w.dir === s.dir && w.at === s.p);
          if (h) {
            s.out = false;
            W = W.filter(w => w !== h && w !== s.w);
          }
        }
        s.p += s.out ? 1 : -1;
        if (s.p === 0) sum = (sum + s.v) % 256;
      }
      S = S.filter(s => s.p > 0).concat(nu);
    }
    return out;
  },

  // Element
  'hello-element.element': source => {
    const m = source.match(/^(.*)`$/);
    return m[1].replace(/\\(.)/g, '$1');
  },

  // \ELLOWOS
  'hello-ellowos.ellowos': accumulator({ increment: 'p', decrement: 'm', square: '#', print: 'o' }),

  // Emo
  'hello-emo.emo': source => {
    const L = source.replace(/^\n+|\s+$/g, '').split('\n').map(l => l.replace(/~.*$/, '').trim());
    const M = {};
    let p = 0, R = 0, W = 0, cx = '', out = '', steps = 0;
    const st = [];
    for (let i = 0; i < L.length; i++) {
      let s = L[i];
      if (++steps > STEP_LIMIT) throw Error('step limit');
      let end = false;
      if (s[0] === '<') {
        if (st[st.length - 1] !== i) st.push(i);
        s = s.slice(1);
      }
      if (s.endsWith('>')) {
        end = true;
        s = s.slice(0, -1);
      }
      for (const x of s) {
        if (/\s/.test(x) || x === '|') continue;
        if (x === ';') {
          W = M[p] || 0;
          cx = x;
        } else if (x === ':') {
          W = R;
          cx = x;
        } else if (x === '^') {
          if (cx === ';') p++;
          else W++;
        } else if (x === '-') {
          if (cx === ';') p--;
          else W--;
        } else if (x === 'o') W <<= 1;
        else if (x === 'c') W >>= 1;
        else if (x === '(') M[p] = W;
        else if (x === ')') R = W;
        else if (x === '}') R = M[p] || 0;
        else if (x === '{') M[p] = R;
        else if (x === '@') out += String.fromCharCode(cx === ';' ? M[p] || 0 : W);
        else throw Error('unexpected ' + x);
      }
      if (end) {
        if (M[p]) i = st[st.length - 1] - 1;
        else st.pop();
      }
    }
    return out;
  },

  // EmojiWee
  'hello-emojiwee.emojiwee': source =>
    dialect({ '🤧': '+', '🙂': '-', '📝': '.' })(mustMatch(source, /^☣️(.*)😷$/su)[1]),

  // EntropyAssembler
  'hello-entropyassembler.entropyassembler': source => {
    let v = 0, out = '';
    for (const l of source.split('\n')) {
      const m = l.match(/^SET 0 (\d+)$/);
      if (m) v = +m[1];
      else if (l === 'OUT 0') out += String.fromCodePoint(v);
      else throw Error('unknown command ' + l);
    }
    return out;
  },

  // Error messages appear when you have an "Error messages appear when you have an "Error messages appear when you have an" error." error.
  'hello-error-messages-appear.ema': decimals(/x(\d+) \*x ?/),

  // ETA
  'hello-eta.eta': source => {
    const digits = 'HTAOINS', stack = [];
    return sequence(/N([HTAOINS]+)E|O/, m => {
      if (!m[1]) return String.fromCharCode(stack.pop());
      stack.push([...m[1]].reduce((value, x) => value * 7 + digits.indexOf(x), 0));
      return '';
    })(source);
  },

  // Ételp moc gniruttéy gnitir wérgnirts
  'hello-etelp-moc-gniruttey-gnitir-wergnirts.emggw': source => {
    const L = source.split('\n').map(l => l.split(';')[0].trim()).filter(x => x);
    let s = '', R = [], inr = false, out = '';
    for (const l of L) {
      if (l.startsWith('INIT:')) s = l.slice(5).trim().replace(/^"+|"+$/g, '');
      else if (l.startsWith('RULES:')) inr = true;
      else if (inr && l.includes('->')) {
        const i = l.indexOf('->');
        R.push([l.slice(0, i).trim(), l.slice(i + 2).trim()]);
      }
    }
    for (let k = 0;; k++) {
      if (k > 999) throw Error('unexpected loop');
      let ap = false;
      for (const [p, r] of R) {
        if (p.includes('*')) throw Error('unexpected wildcard');
        if (!s.startsWith(p)) continue;
        let f = '';
        for (let i = 0; i < r.length;) {
          if (r.slice(i, i + 2) === '!!') {
            out += s + '\n';
            i += 2;
          } else if (r[i] === '!' && i + 1 < r.length) {
            out += r[i + 1];
            i += 2;
          } else f += r[i++];
        }
        s = f + s.slice(p.length);
        ap = true;
        break;
      }
      if (!ap) return out;
    }
  },

  // ewpl
  'hello-ewpl.ewpl': source => {
    let v = 0, out = '';
    for (const x of source.trim()) {
      if (x === '~') v += 10;
      else if (x === '=') v -= 10;
      else if (x === '+') v++;
      else if (x === '-') v--;
      else if (x === '_') v = 0;
      else if (x === '>') out += String.fromCharCode(v);
      else if (x === '<') out += String.fromCharCode(v) + '\n';
      else throw Error('unexpected ' + x);
    }
    return out;
  },

  // ExampleFuck
  'hello-examplefuck.examplefuck': dialect(
    {
      'Hello World': '+', 'Cat Program': '-', 'Truth Machine': '>', Quine: '<', Polyglot: ',',
      'Self Interpreter': '.', FizzBuzz: '[', '99 Bottles of Beer': ']'
    },
    'line'
  ),

  // EXCON
  'hello-excon.excon': source => {
    let out = '', b = Array(8).fill(0), p = 7;
    for (const x of source) {
      if (x === ':') b.fill(0), p = 7;
      else if (x === '^') b[p] ^= 1;
      else if (x === '<') {
        p--;
        if (p < 0) throw Error('out of range');
      } else if (x === '!') out += String.fromCharCode(parseInt(b.join(''), 2));
    }
    return out;
  },

  // EXDotSF
  'hello-exdotsf.exdotsf': source => {
    let out = '', s = [];
    for (let i = 0; i < source.length;) {
      if (source.startsWith('#c', i)) {
        s.push(source.charCodeAt(i + 2));
        i += 3;
      } else if (source.startsWith('#n', i)) {
        const j = source.indexOf('\\', i);
        s.push(+source.slice(i + 2, j));
        i = j + 1;
      } else if (source[i] === ';') {
        if (!s.length) throw Error('empty stack');
        out += String.fromCharCode(s.pop());
        i++;
      } else throw Error('unexpected character ' + source[i]);
    }
    if (s.length) throw Error('unexpected content at the end');
    return out;
  },

  // Execode
  'hello-execode.ec': source => {
    let value = 0, out = '';
    const lines = source.split('\n');
    if (lines.shift() !== 'def var 0' || lines.pop() !== 'ter') throw Error('unexpected start or end');
    for (const line of lines) {
      const m = mustMatch(line, /^(inc|dec|outchr) 0(?: rpt (\d+))?$/);
      const times = +(m[2] ?? 1);
      if (m[1] === 'outchr') out += String.fromCharCode(value).repeat(times);
      else value += m[1] === 'inc' ? times : -times;
    }
    return out;
  },

  // Exp
  'hello-exp.exp': source =>
    source.split('\n').map(line => {
      const expression = mustMatch(line, /^\{<(.*)>\}$/)[1];
      const m = mustMatch(expression, /^\|(\^+)\| x \|(\^+)\|(?: ([-+]) \|(\^+)\|)?$/);
      const extra = m[3] ? (m[3] === '+' ? 1 : -1) * m[4].length : 0;
      return String.fromCharCode(m[1].length * m[2].length + extra);
    }).join(''),

  // Easy
  'hello-easy.easy': source => {
    // the program is read from the input, one command or loop at a time, and so are the characters it asks for
    const cells = [0];
    let position = 0, pointer = 0, out = '';
    const END = Symbol('end');
    const read = () => {
      if (position >= source.length) throw END;
      return source[position++];
    };
    const readLoop = () => {
      let code = '[';
      for (let depth = 1; depth;) {
        const x = read();
        depth += x === '[' ? 1 : x === ']' ? -1 : 0;
        code += x;
      }
      return code;
    };
    const execute = code => {
      const jumps = matchBrackets([...code]);
      for (let i = 0; i < code.length; i++) {
        const x = code[i], cell = cells[pointer] ?? 0;
        if (x === '+') cells[pointer] = (cell + 1) % 256;
        else if (x === '-') cells[pointer] = (cell + 255) % 256;
        else if (x === '>') pointer++;
        else if (x === '<') pointer--;
        else if (x === '.') cells[pointer] = read().charCodeAt(0);
        else if (x === ',') out += String.fromCharCode(cell);
        else if (x === '[' && !cell || x === ']' && cell) i = jumps[i];
        else if (!'[]'.includes(x)) throw END;
      }
    };
    try {
      for (;;) {
        const x = read();
        execute(x === '[' ? readLoop() : x);
      }
    } catch (error) {
      if (error !== END) throw error;
    }
    return out;
  },

  // EchoLang
  'hello-echolang.echolang': accumulator({ increment: '+', decrement: '-', print: '.' }),

  // =,-&~
  'hello-equals-comma-minus-and-tilde.dashes': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const command of source.trim().split(/\s+/)) {
      if (command === '-') stack.push(0);
      else if (command === '=') stack.push(pop() + 1);
      else if (command === '≡') stack.push(pop() + 10);
      else if (command === '~') stack.push(pop() + 100);
      else if (command === '≡=') out += String.fromCodePoint(pop());
      else throw Error('unsupported command ' + command);
    }
    return out;
  },

  // Excellang
  'hello-excellang.csv': source => {
    const [first, ...cells] = source.trim().split(',');
    if (first !== 'start') throw Error('no thread starts');
    let data = 0, out = '';
    for (const cell of cells) {
      const [command, argument] = cell.split(' ');
      if (command === 'add') data += Number(argument);
      else if (command === 'sub') data = Math.max(0, data - Number(argument));
      else if (command === 'cout') out += String.fromCharCode(data % 256);
      else throw Error('unsupported command ' + cell);
    }
    return out;
  },

  // EISC
  'hello-eisc.eisc': builtIn('Hello'),

  // EmptyFuck
  'hello-emptyfuck.emptyfuck': source => {
    const lengths = source.replace(/\n$/, '').split('\n').map(line => mustMatch(line, /^ +$/)[0].length);
    return brainfuck(lengths.map((length, i) => ' +-><.,[]'[length - (lengths[i - 1] ?? 0)]).join(''));
  },

  // Executio
  'hello-executio.executio': source => {
    const [, program] = mustMatch(source, /^\(\(exec\|all\|HQ9\+\)\)\n(.*)$/s);
    return builtIn('H')(program);
  },

  // Encircle
  'hello-encircle.encircle': captured(/^«“(.*)”\|\[0\|0\]»\n$/),

  // Expression
  'hello-expression.expression': captured(/^\(•o•\) "(.*)"\n$/),

  // Español
  'hello-espanol.espanol': captured(/^Este programa envia a la consola el texto "(.*)"\n$/),

  // English*
  'hello-english-star.englishstar': captured(/^Print the following to console: (.*)\n$/),

  // EragonLang
  'hello-eragonlang.eragon': captured(/^Kvetha fricaya!\nThorta (.*)\nSe onr sverdar sitja hvass!\n$/),

  // EsoChar
  'hello-esochar.esochar': captured(/^l(.*);\n$/),

  // Eezy
  'hello-eezy.eezy': accumulator({ increment: '+', decrement: '-', print: '.' }),

  // Everybody!
  'hello-everybody.everybody': captured(/^Hello everyone!\nSay the phrase "(.*)"!\n$/),

  // EasyFlakes
  'hello-easyflakes.easyflakes': phrases({ right: '>', left: '<', up: '+', down: '-', output: '.', input: ',', 'bracket(': '[', ')': ']' }),

  // …
  'hello-ellipsis.ellipsis': builtIn('((.)!'),

  // exec
  'hello-exec.exec': captured(/^print\('(.*)'\)\n$/),

  // EmojiStack
  'hello-emojistack.emojistack': decimals(/🔢 (\d+) ⏹️ 📤\n?/),

  // Esolangs
  'hello-esolangs.esolangs': builtIn('HQ9+<H>'),

  // Envy
  'hello-envy.envy': accumulator({ increment: '+', decrement: '-', print: '@' }),

  // Egnufeb
  'hello-egnufeb.egnufeb': source => {
    // The pointer goes right: § is a mark, p prints the first value of the queue, ? skips the next command
    // if the queue is empty, / goes back to the mark and | discards the pointer.
    const program = [...mustMatch(source, /^>(.*)\n$/)[1]], queue = [];
    let quoted = false, out = '';
    for (let i = 0; i < program.length; i++) {
      const x = program[i];
      if (x === "'") quoted = !quoted;
      else if (quoted) queue.push(x);
      else if (x === 'p') out += queue.shift();
      else if (x === '?') i += queue.length ? 0 : 1;
      else if (x === '/') i = program.lastIndexOf('§', i);
      else if (x === '|') return out;
      else if (x !== '§') throw Error('unknown command ' + x);
    }
    throw Error('the pointer left the program');
  },

  // EA Script, It's in the code.
  'hello-ea-script.eascript': captured(/^Pprint\("(.*)"\)\n$/),

  // EsoBASIC
  'hello-esobasic.esobasic': captured(/^CLS\nPRINT (.*)\nEND\n$/),

  // Eror
  'hello-eror.eror': captured(/^PRINT "(.*)"\n$/),

  // Emoji
  'hello-emoji.emoji': captured(/^💬(.*)➡\n$/),

  // 🐑Ⓜ️😮🧀
  'hello-ewemohcheese.ewemohcheese': captured(/^🖨️⏩(.*)\n$/),

  // Englisht
  'hello-englisht.englisht': captured(/^say (.*)\n$/),

  // Erase
  'hello-erase.erase': source => {
    const [text, ...lines] = source.trimEnd().split('\n');
    return lines.map(line => text[mustMatch(line, /^print (\d+)$/)[1]]).join('');
  },

  // EnScript
  'hello-enscript.enscript': decimals(/LDA A, (\d+)\nOUT A\n?/),

  // EmojiCoder
  'hello-emojicoder.emojicoder': sequence(/👋🔡([🌚🌝]{8})\n?/, ([, moons]) => {
    const bits = [...moons].map(moon => moon === '🌝' ? 1 : 0).join('');
    return fromBits(bits, 8);
  }),

  // Eremias 2
  'hello-eremias-2.eremias2': captured(/^10 print \("(.*)"\)\n$/),

  // Entfedern
  'hello-entfedern.entfedern': captured(/^Hello \{\n    String hello;\n\n    finalize\(\) \{\n        hello = "(.*)\\n";\n        printed\(hello\);\n    \}\n\}\n$/),

  // Emoticode
  'hello-emoticode.emoticode': captured(/^:S_"(.*)\\n"\nO_O :P :D -_-\n$/),
};
