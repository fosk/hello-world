'use strict';
// Interpreters for the programs in esolang/l. The README links the page with the rules of each language.
const {
  mustMatch, captured, sequence, literals, decimals, binaries, fromBits, popFrom, builtIn, brainfuck, dialect,
  accumulator, walk,
} = require('../lib/helpers.js');

module.exports = {
  // La Weá
  'hello-la-wea.lawea': source => {
    const M = {
      weón: '+', aweonao: '++', maraco: '--', maricón: '-', puta: '>', chucha: '<', pichula: '[', tula: ']',
      ctm: '.'
    };
    return brainfuck(
      source.trim()
        .split(/\s+/)
        .map(w => {
          if (!M[w]) throw Error('unexpected ' + w);
          return M[w];
        })
        .join('')
    );
  },

  // LAMPA
  'hello-lampa.lampa': source => {
    const modules = { '': [] }, variables = {};
    let name = '', out = '';
    for (const statement of source.replace(/--.*$/gm, '').split('.').map(x => x.trim()).filter(Boolean)) {
      const m = statement.match(/^module (\w+) where$/);
      if (m) modules[name = m[1]] = [];
      else modules[name].push(statement);
    }
    const run = module => {
      for (const statement of modules[module]) {
        const m = mustMatch(statement, /^(?:let (\S+) (\d+)|type as (\S+)|as (\w+)|hiding -1|rec proc)$/);
        if (m[1]) variables[m[1]] = +m[2];
        else if (m[3]) out += String.fromCharCode(variables[m[3]]);
        else if (m[4]) run(m[4]);
      }
    };
    run('');
    return out;
  },

  // LayerUpon
  'hello-layerupon.layerupon': source => {
    let out = '', s = [];
    source = source.replace(/[^()\[\]{}<> ]/g, '');
    let i = 0;
    while (i < source.length) {
      if (source[i] === '(') {
        const j = source.indexOf(')', i);
        let n = 0;
        for (const x of source.slice(i + 1, j)) {
          if (x === '[') n = n * 2 + 1;
          else if (x === ']') n = n * 2;
        }
        s.push(n);
        i = j + 1;
      } else if (source.startsWith(')(', i)) {
        out += String.fromCodePoint(s.pop());
        i += 2;
      } else throw Error('unknown token ' + source.slice(i, i + 3));
    }
    return out;
  },

  // Lazy Bird
  'hello-lazy-bird.lazybird': source => {
    const m = mustMatch(source, /^(`+)((?:\..)+)i$/);
    if (m[1].length !== m[2].length / 2) throw Error('wrong number of applications');
    return literals(/\.(.)/)(m[2]);
  },

  // Lazy K
  'hello-lazy-k.lazyk': source => {
    // graph reduction: application nodes are { f, a }, evaluated nodes become { to } or { number }
    const S = { name: 's' }, K = { name: 'k' }, I = { name: 'i' }, increment = { name: '+' };
    const apply = (f, a) => ({ f, a });
    let steps = 0;
    const reduce = node => {
      const stack = [];
      for (;;) {
        if (++steps > 3e7) throw Error('step limit');
        if (node.to) node = node.to;
        else if (node.f) {
          stack.push(node);
          node = node.f;
        } else if (node.name === 'i' && stack.length) {
          const x = stack.pop();
          x.to = x.a;
          node = x;
        } else if (node.name === 'k' && stack.length > 1) {
          const x = stack.pop(), y = stack.pop();
          y.to = x.a;
          node = y;
        } else if (node.name === 's' && stack.length > 2) {
          const x = stack.pop(), y = stack.pop(), z = stack.pop();
          z.to = apply(apply(x.a, z.a), apply(y.a, z.a));
          node = z;
        } else if (node.name === '+' && stack.length) {
          const x = stack.pop();
          x.to = { number: reduce(x.a).number + 1 };
          node = x;
        } else if (stack.length) throw Error('a number was applied');
        else return node;
      }
    };
    const program = source.replace(/\s/g, '');
    let i = 0;
    const parse = () => {
      const x = program[i++];
      if (x === '`') return apply(parse(), parse());
      if (x === 's') return S;
      if (x === 'k') return K;
      if (x === 'i') return I;
      throw Error('unexpected character ' + x);
    };
    let tree = parse();
    while (i < program.length) tree = apply(tree, parse());
    // the input is an endless list of the number 256; the output ends with a number over 255
    let list = apply(tree, apply(K, apply(K, I))), out = '';
    for (let length = 0; length < 400; length++) {
      const { number } = reduce(apply(apply(apply(list, K), increment), { number: 0 }));
      if (number === undefined || Number.isNaN(number)) throw Error('not a number');
      if (number >= 256) return out;
      out += String.fromCharCode(number);
      list = apply(list, apply(K, I));
    }
    throw Error('the program does not end');
  },

  // LCCBED
  'hello-lccbed.lccbed': decimals(/p\((\d+)\)of?/),

  // Leafuck
  'hello-leafuck.leafuck': literals(/\.(.)/),

  // Left-Right March
  'hello-left-right-march.lrm': source => {
    // the part of the LSCEF character set that the program uses
    const characters = { '01': ' ', '09': 'H', 31: 'd', 32: 'e', 39: 'l', 42: 'o', 45: 'r', 50: 'w', 64: '!', 88: ',' };
    let value = '';
    return sequence(/c(\d\d)|p00/, m => {
      if (m[1]) value = characters[m[1]];
      return m[1] ? '' : value;
    })(source);
  },

  // Length
  'hello-length.length': source => {
    const L = source.split('\n').map(l => l.length);
    const s = [];
    let out = '';
    for (let i = 0; i < L.length; i++) {
      const n = L[i];
      const pop = () => {
        if (!s.length) throw Error('empty stack');
        return s.pop();
      };
      if (n === 25) s.push(L[++i]);
      else if (n === 10) {
        const a = pop();
        s.push(pop() + a);
      } else if (n === 11) {
        const a = pop();
        s.push(pop() - a);
      } else if (n === 12) s.push(s[s.length - 1]);
      else if (n === 16) out += String.fromCharCode(pop());
      else if (n === 20) {
        const a = pop();
        s.push(pop() * a);
      } else if (n === 0 && i === L.length - 1);
      else throw Error('unexpected length: ' + n);
    }
    return out;
  },

  // ( ͡° ͜ʖ ͡°)fuck
  'hello-lennyfuck.lennyfuck': source => {
    const table = {
      '( ͡° ͜ʖ ͡°)': '+', '(> ͜ʖ<)': '-', '(♥ ͜ʖ♥)': '.', 'ᕙ( ͡° ͜ʖ ͡°)ᕗ': ',', '(∩ ͡° ͜ʖ ͡°)⊃━☆ﾟ.*': '<',
      'ᕦ( ͡°ヮ ͡°)ᕥ': '>', '( ͡°(': '[', ') ͡°)': ']'
    };
    const faces = Object.keys(table).sort((a, b) => b.length - a.length);
    let rest = mustMatch(source.replace(/\n/g, ''), /^(.*)ಠ_ಠ$/)[1], program = '';
    while (rest) {
      const face = faces.find(x => rest.startsWith(x));
      if (!face) throw Error('unknown face ' + rest.slice(0, 12));
      program += table[face];
      rest = rest.slice(face.length);
    }
    return brainfuck(program);
  },

  // Lenta
  'hello-lenta.lenta': source => {
    let value = '';
    return sequence(/"(.)|'| /, m => {
      if (m[1]) value = m[1];
      return m[0] === "'" ? value : '';
    })(mustMatch(source, /^\$ (.*) #$/)[1]);
  },

  // LIMITED
  'hello-limited.limited': decimals(/ASC (\d+)\n?/),

  // 靈符
  'hello-lingfu.lingfu': dialect({ 移: '>', 靈: '<', 增: '+', 減: '-', 輸: '.', 若: '[', 則: ']' }),

  // Linguine
  'hello-linguine.linguine': source => {
    const m = {};
    let out = '';
    for (const x of source.slice(2, -2).split(',')) {
      let y;
      if (y = x.match(/^(\d)([=+-])(\d+)$/))
        m[y[1]] = y[2] === '=' ? +y[3] : m[y[1]] + (y[2] === '+' ? 1 : -1) * y[3];
      else if (y = x.match(/^(\d)\$$/)) out += String.fromCodePoint(m[y[1]]);
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // ListLang
  'hello-listlang.ll': source => {
    // the loop ["], prints the stack down to the 0 at its bottom
    const stack = [], pop = popFrom(stack);
    for (const x of mustMatch(source, /^0(.*)\["\],$/)[1]) {
      if (/\d/.test(x)) stack.push(+x);
      else if (x === '*') stack.push(pop() * pop());
      else if (x === '+') stack.push(pop() + pop());
      else stack.push(x.charCodeAt(0));
    }
    return String.fromCharCode(...stack.reverse());
  },

  // LLL
  'hello-lll.lll': source => {
    // the pulse goes along the row of the trigger; above it, each column sets the bits after its "o"s, and the
    // character that they make is printed below
    const rows = source.split('\n'), trigger = rows.findIndex(row => row.startsWith(' I**>>*]'));
    const [, columns] = mustMatch(rows[trigger] ?? '', /^ I\*\*>>\*\]((?:\*{3}>>)+)\*{3}O0$/);
    let out = '';
    for (let x = 9; x < 9 + columns.length; x += 5) {
      if (rows[trigger + 1][x] !== 'O' || rows[trigger + 2][x] !== '1') throw Error('missing output at ' + x);
      const bits = rows.slice(0, trigger).map(row => mustMatch(row.slice(x, x + 5), /^\*(?:o(\d))? *$/)[1]);
      out += String.fromCharCode(bits.filter(Boolean).reduce((code, bit) => code | (1 << bit), 0));
    }
    return out;
  },

  // Loadstring
  'hello-loadstring.loadstring': source =>
    decimals(/load (\d+) 0\nprint 1 0\n?/)(mustMatch(source, /^set_length 1 0\n([^]*)$/)[1]),

  // LogicGate
  'hello-logicgate.lgeso': source => binaries(/([01]+)(?:---|$)/)(source.replace(/\n/g, '')),

  // LOLSUS
  'hello-lolsus.lolsus': source =>
    decimals(/INNOCENT CYAN (\d+)\n?/)(mustMatch(source, /^([^]*\n)INNOCENT BLACK ! End the program$/)[1]),

  // LOLZ
  'hello-lolz.lolz': source => {
    const t = [...source.trim()].map(x => 'olz'.indexOf(x));
    if (t.includes(-1)) throw Error('unexpected character');
    let i = 0, out = '';
    const num = m => {
      let n = 0, k = 0;
      while (i < t.length && k < m) {
        if (t[i] === 2) {
          i++;
          break;
        }
        n = n * 2 + t[i];
        i++;
        k++;
      }
      return n;
    };
    const rune = () => {
      const y = num(2);
      const A = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz', '0123456789', ' \n.,:!?'][y];
      const len = [5, 5, 4, 3][y];
      return A[num(len) % A.length];
    };
    const st = () => {
      const y = num(3);
      if (y === 2) {
        const f = num(2);
        if (f !== 0) throw Error('unexpected function');
        const v = st();
        out += v;
        return '';
      }
      if (y === 4) {
        let v = '';
        while (i < t.length && t[i] !== 2) v += rune();
        i++;
        return v;
      }
      throw Error('unexpected type ' + y);
    };
    while (i < t.length) st();
    return out;
  },

  // Long2
  'hello-long2.long2': source =>
    brainfuck(mustMatch(source, /^INTERPETTHENEXTLINEASCODEFROM\S+BRAINF\*\*K\S+\n([-+<>.[\]]+)$/)[1]),

  // Lost
  'hello-lost.lost': source => {
    // the pointer can start from any place in any direction, and the text has to be the same
    const rows = source.split('\n'), width = Math.max(...rows.map(row => row.length)), height = rows.length;
    const directions = { '>': [1, 0], '<': [-1, 0], v: [0, 1], '^': [0, -1] };
    const run = (x, y, [dx, dy]) => {
      const grid = rows.map(row => [...row.padEnd(width)]), stack = [], scope = [];
      let safe = true, quoted = false;
      const pop = () => stack.pop() ?? 0;
      const move = () => {
        x = (x + dx + width) % width;
        y = (y + dy + height) % height;
      };
      for (let steps = 0; steps < 20000; steps++) {
        const command = grid[y][x];
        if (command === '"') quoted = !quoted;
        else if (quoted) stack.push(command.charCodeAt(0));
        else if (command in directions) [dx, dy] = directions[command];
        else if (command === '\\') [dx, dy] = [dy, dx];
        else if (command === '/') [dx, dy] = [-dy, -dx];
        else if (command === '|') dx = -dx;
        else if (command === '[' && dx) {
          dx = -1;
          grid[y][x] = ']';
        } else if (command === ']' && dx) {
          dx = 1;
          grid[y][x] = '[';
        } else if (command === '!' || (command === '?' && pop())) move();
        else if (command === ':') stack.push(...Array(2).fill(pop()));
        else if (command === '$') stack.push(pop(), pop());
        else if (command === '(') scope.push(pop());
        else if (command === ')') stack.push(scope.pop() ?? 0);
        else if (/\d/.test(command)) stack.push(+command);
        else if (command === '+') stack.push(pop() + pop());
        else if (command === '*') stack.push(pop() * pop());
        else if (command === '-') stack.push(-pop());
        else if (command === '%') safe = false;
        else if (command === '#') safe = true;
        else if (command === '@' && !safe) return String.fromCharCode(...stack);
        move();
      }
      throw Error('the program does not end');
    };
    const outputs = rows.flatMap((_, y) =>
      [...Array(width).keys()].flatMap(x => Object.values(directions).map(direction => run(x, y, direction))));
    return [...new Set(outputs)];
  },

  // LS Basic
  'hello-ls-basic.lsbasic': source => {
    const sc = w =>
      [...w.toLowerCase()].reduce((a, x) => a + (x >= 'a' && x <= 'z' ? x.charCodeAt(0) - 96 : 0), 0);
    const K = {};
    for (const w of [
      'let', 'equal', 'done', 'plus', 'minus', 'times', 'divide', 'mod', 'print', 'printchar', 'input', 'if',
      'goto', 'lbl', 'end'
    ])
      K[sc(w)] = w;
    const W = source.trim().split(/\s+/).map(sc);
    const M = { [sc('zero')]: 0, [sc('one')]: 1, [sc('ten')]: 10 };
    let out = '', i = 0;
    while (i < W.length) {
      const k = K[W[i++]];
      if (k === 'let') {
        const t = W[i++];
        if (K[W[i++]] !== 'equal') throw Error('unexpected equal');
        const s = [];
        for (;;) {
          const w = W[i++];
          const q = K[w];
          if (q === 'done') break;
          if (['plus', 'minus', 'times'].includes(q)) {
            const b = s.pop(), a = s.pop();
            if (a === undefined || b === undefined) throw Error('empty stack');
            s.push(q === 'plus' ? a + b : q === 'minus' ? a - b : a * b);
          } else {
            if (!(w in M)) throw Error('undefined variable ' + w);
            if (q) throw Error('ambiguous word ' + w);
            s.push(M[w]);
          }
        }
        if (s.length !== 1) throw Error('unexpected content at the end');
        if (K[t]) throw Error('unexpected name ' + t + K[t]);
        M[t] = s[0];
      } else if (k === 'printchar') {
        const w = W[i++];
        if (!(w in M)) throw Error('undefined variable');
        out += String.fromCharCode(M[w]);
      } else throw Error('unknown command ' + k);
    }
    return out;
  },

  // <stack> (LstackG)
  'hello-lstackg.lsg': source => {
    let S = [0], out = '';
    for (const x of source) {
      if (x === 's') S.push(0);
      else if (x === 'a') S[S.length - 1] = (S[S.length - 1] + 1) % 256;
      else if (x === 'c') {
        if (S.length >= 2) out += String.fromCharCode(S.pop());
      } else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // :g+*^n
  'hello-lusaste.lusaste': source => {
    const rules = {};
    const program = source.replace(/\s/g, '').replace(/@(\d)(.*?)@\1/g, (all, name, rule) => {
      rules[name] = rule;
      return '';
    });
    return decimals(/\}(\d+);/)(program.replace(/\*(\d)/g, (all, name) => rules[name]));
  },

  // Ly
  'hello-ly.ly': source => {
    const loops = [];
    return walk(source, {
      r: s => s.stack.reverse(),
      o: s => s.print(),
      '[': s => {
        if (s.stack.at(-1)) loops.push(s.x);
        else while (s.at(s.x, 0) !== ']') s.x++;
      },
      ']': s => {
        if (s.stack.at(-1)) s.x = loops.at(-1);
        else loops.pop();
      },
    }, { wrap: false });
  },

  // LolKek
  'hello-lolkek.lolkek': source => brainfuck(source.replace(/([-+])1/g, '$1')),

  // L00P
  'hello-l00p.l00p': source => {
    let value = 0, out = '';
    for (let i = 0; ; i = (i + 1) % source.length) {
      const x = source[i];
      if (x === '0') value = 0;
      else if (x === '+') value++;
      else if (x === '-') value--;
      else if (x === '*') value *= 2;
      else if (x === '_') value *= -1;
      else if (x === '.') out += String.fromCharCode(value);
      else if (x === '&') return out;
    }
  },

  // Lossia
  'hello-lossia.lossia': source => {
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const [, x] of source.replace(/\s/g, '').matchAll(/l(.)/g)) {
      if (x === '-') stack.push(-1);
      else if (x === 's') stack.push(pop() - pop());
      else if (x === 'x') stack.push(pop(), pop());
      else if (x === '[') stack.push(stack.at(-1));
      else if (x === 'i') out += String.fromCodePoint(stack.at(-1));
      else throw Error('unsupported command l' + x);
    }
    return out;
  },

  // Left Curly Brace Symbol
  'hello-left-curly-brace-symbol.leftcurlybrace': source => {
    const [, path] = mustMatch(source, /^a\{(.*)\n?$/);
    let accumulator = 0, cell = 0, out = '';
    for (const x of path) {
      if (/\d/.test(x)) accumulator = Number(x);
      else if (x !== '}') throw Error('unsupported character ' + x);
      else if (accumulator === 1) cell++;
      else if (accumulator === 2) cell--;
      else if (accumulator === 5) out += String.fromCharCode(cell);
      else if (accumulator === 9) return out;
      else throw Error('unsupported function ' + accumulator);
    }
    throw Error('unexpected end of file');
  },

  // Lazyfuck
  'hello-lazyfuck.lazyfuck': dialect({ e: '>', t: '<', a: '+', n: '-', s: '.', r: ',', o: '[', i: ']' }),

  // LETTER
  'hello-letter-esolang.letter': source => {
    const [, program] = mustMatch(source, /^Dear, Reader\n([\s\S]*)\nLove, Programer\n$/);
    return dialect({
      'You might thinking,': '>', 'But,': '<', 'Very great news!': '+', 'Unpleasent news.': '-',
      "Well, that's that.": '.', 'I would like to hear from you!': ',', 'So hello!': '[',
      "Let's move on parhaps?": ']',
    }, 'line')(program);
  },

  // Luathon
  'hello-luathon.luathon': captured(/^print\("(.*)"\)\n$/),

  // LinuxLang
  'hello-linuxlang.linuxlang': captured(/^linux (.*)\n$/),

  // localhost
  'hello-localhost.localhost': captured(/^say\("(.*)"\)\n$/),

  // langlang
  'hello-langlang.langlang': captured(/^say "(.*)" to the console\.\n$/),

  // LambdaWreck
  'hello-lambdawreck.lambdawreck': captured(/^func hello =:\n  lambda\.str x: \n    pass: "(.*)"\n  end\nend\nout:\n  func\.hello \(x\)\nend\n$/),

  // 가축 농장 (Livestock farm)
  'hello-livestock-farm.farm': accumulator({ increment: '양', decrement: '닭', print: '소' }),

  // Luke's Box Pseudocode
  'hello-lukes-box-pseudocode.lbp2': sequence(/PRINTC\[ZERO\]\((?:ADD\[NUM\{(\d+),(\d+)\}\]\()?NUM\{(\d+),(\d+)\}\)?\)\n?/,
    ([, a = 0, b = 0, c, d]) => String.fromCharCode(a * b + c * d)),

  // Licorne
  'hello-licorne.licorne': captured(/^hurler\.\$\.aux licornes; \$(.*)\ns'arrêter discrétos\n$/),

  // LOLScript
  'hello-lolscript.lolscript': captured(/^LOL "(.*)"\n$/),

  // lol waht i cant edit talk pages
  'hello-lol-waht-i-cant-edit-talk-pages.lolwaht': source => {
    const lines = source.trim().split('\n'), values = {};
    let out = '';
    if (lines.pop() !== 'waht i got banned') throw Error('missing end');
    for (const line of lines) {
      const [command, name] = mustMatch(line, /^.*?(?:user:|talk:|this )(\w+)/);
      const edit = line.match(/^edit user talk:\w+ to (remove|change) (\d+) messages?$/);
      if (/^user:\w+$/.test(line)) values[name] = 0;
      else if (!(name in values)) throw Error('unknown user ' + name);
      else if (edit) values[name] += edit[1] === 'change' ? +edit[2] : -edit[2];
      else if (command === line && line.startsWith('grr why u do this')) out += String.fromCharCode(values[name]);
      else throw Error('unknown command ' + line);
    }
    return out;
  },

  // 蓝牙设备已准备连接
  'hello-lanya-shebei.lanya': captured(/^开机。\n设备已配对至"(.*)"。\n关机。\n$/),

  // Lunchable
  'hello-lunchable.lunchable': source => {
    const lines = source.trim().split('\n'), stack = [], pop = popFrom(stack);
    const amounts = { 'a little cheese': 1, 'a handful of cheese': 10, sauce: 100 };
    let sign = 1, out = '';
    if (lines.shift() !== 'open lunchable') throw Error('missing start');
    for (const line of lines) {
      const amount = amounts[line.match(/^put (.*) on$/)?.[1]];
      if (amount) stack.push(pop() + sign * amount);
      else if (line === 'place dough') stack.push(0);
      else if (line === 'put pepporoni on') sign = -sign;
      else if (line === 'take bite of pizza') out += String.fromCharCode(stack.at(-1));
      else if (line === 'eat pizza') pop();
      else throw Error('unknown command ' + line);
    }
    return out;
  },

  // Lightlang
  'hello-lightlang.lightlang': source => {
    let bit = 0, bits = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '^') bit = 1 - bit;
      else if (x === '!') bits += bit;
      else throw Error('unknown command ' + x);
    }
    return fromBits(bits, 7);
  },

  // L (esolang)
  'hello-l-esolang.lesolang': source => {
    let first = 0, second = 0, out = '';
    for (const x of source) {
      if (x === 'l') first++;
      else if (x === 'L') second++;
      else if (x === 'w') first *= second;
      else if (x === '\n') {
        out += String.fromCharCode(first);
        first = 0;
      } else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Lorem ipsum dolor sit amet, … KUMQUATS
  'hello-lorem-ipsum-kumquats.kumquats': source => {
    const lines = source.trim().split('\n'), kumquats = {};
    let pointer = 1, out = '';
    if (lines.shift() !== 'Lorem ipsum dolor sit amet') throw Error('missing start');
    for (const line of lines) {
      const [, command, number] = mustMatch(line, /^(Quattor|Quinque|Bundle KUMQUAT!!!!!|Kumquatland)(?: (\d+))?$/);
      if (command === 'Quattor') kumquats[pointer] = (kumquats[pointer] || 0) + +number;
      else if (command === 'Quinque') kumquats[pointer] = (kumquats[pointer] || 0) - number;
      else if (command === 'Kumquatland') out += String.fromCharCode(...Object.values(kumquats));
      else pointer = +number;
    }
    return out;
  },

  // Lookie lookie for cookie
  'hello-lookie-lookie-for-cookie.cookie': sequence(/👀◀️((?:🍪)+)\n👀▶️🍪\n?/, m => String.fromCharCode([...m[1]].length)),

  // Loader
  'hello-loader.loader': captured(/^printf "(.*)"\n$/),

  // Luasm
  'hello-luasm.luasm': captured(/^function main\(PE_CONSOLE\)\n printf\("(.*)"\)\nend\n$/),

  // Luminol
  'hello-luminol.luminol': captured(/^prints\("(.*)"\);\n$/),

  // Leocode
  'hello-leocode.leocode': literals(/→?'(.)\./),

  // Linecode
  'hello-linecode.linecode': source => {
    // Write 13 values: c and a character, or ss for the space; sl ends the line.
    const [, count, list] = mustMatch(source, /^w(\d\d)(.*)sl\n$/), values = list.match(/ss|c./g);
    if (values.join('') !== list || values.length !== +count) throw Error('unexpected values');
    return values.map(value => value === 'ss' ? ' ' : value[1]).join('') + '\n';
  },

  // LRIP
  'hello-lrip.lrip': source => {
    const stack = [0];
    return sequence(/([LRIP+])/, ([, command]) => {
      if (command === 'P') return String.fromCharCode(stack.at(-1));
      if (command === '+') stack.push(0);
      else if (command === 'I') stack.push(stack.pop() + 1);
      else stack.push(command === 'L' ? stack.pop() << 1 : stack.pop() >> 1);
      return '';
    })(source);
  },

  // Losescript
  'hello-losescript.losescript': builtIn('H'),

  // LLvlN
  'hello-llvln.llvln': decimals(/(?:RECIPE\n)?SET SOUP (\d+)\nSERVE SOUP CHAR\n?/),

  // Lack
  'hello-lack.lack': decimals(/L(\d+) P \.\n?/),

  // LTMCBCBYCII
  'hello-ltmcbcbycii.ltmcbcbycii': source => {
    const shelf = [], lines = source.trim().split('\n');
    const size = mustMatch(lines[1], /^DO MATERIALIZE \$1 \^(\d+)$/)[1];
    for (const line of lines.slice(2, -1)) {
      const [, place, code] = mustMatch(line, /^DO \$1 \^(\d+): (\d+)$/);
      if (+place > size) throw Error('the shelf is too small');
      shelf[place - 1] = String.fromCharCode(code);
    }
    if (lines[0] !== 'DO ACQUIRE "lib.std"' || lines.at(-1) !== 'DO WRITE "<sout>" $1') throw Error('unexpected program');
    return shelf.join('');
  },
};
