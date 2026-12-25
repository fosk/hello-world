'use strict';
// Interpreters for the programs in esolang/a. The README links the page with the rules of each language.
const {
  STEP_LIMIT, mustMatch, captured, sequence, literals, decimals, repeated, codeList, fromBits, popFrom, builtIn,
  atomicNumber, matchBrackets, brainfuck, dialect, accumulator, befunge, walk, subleq,
} = require('../lib/helpers.js');

// Assembler for Addleq. An instruction has three addresses: without the third one, it goes on to the next
// instruction. "?" is the address of the next cell and the lines that start with a period hold data.
const assemble = source => {
  const cells = [], labels = {};
  for (const line of source.replace(/#.*$/gm, '').split(/[\n;]/).map(x => x.trim()).filter(Boolean)) {
    const start = cells.length;
    sequence(/\.?\s*(?:(\w+):\s*)?(?:"([^"]*)"|\(?([-+?\w]+)\)?)\s*/, ([, label, text, expression]) => {
      if (label) labels[label] = cells.length;
      if (text) cells.push(...[...text.replace(/\\n/g, '\n')].map(x => String(x.charCodeAt(0))));
      else cells.push(expression);
      return '';
    })(line);
    const length = cells.length - start;
    if (line[0] !== '.' && length === 2) cells.push('?');
    else if (line[0] !== '.' && length !== 3) throw Error('unexpected instruction ' + line);
  }
  const valueOf = (name, address) => {
    const value = name === '?' ? address + 1 : /^\d/.test(name) ? +name : labels[name];
    if (value === undefined) throw Error('undefined ' + name);
    return value;
  };
  return cells.map((cell, address) => cell.match(/[-+]?(?:\w+|\?)/g).reduce((sum, term) =>
    sum + (term[0] === '-' ? -1 : 1) * valueOf(term.replace(/^[-+]/, ''), address), 0));
};

module.exports = {
  // A-DU
  'hello-a-du.adu': source => {
    const M = {};
    let cur = null, out = '';
    for (const l of source.split('\n').slice(1)) {
      if (!l.trim()) continue;
      const m = l.trim().match(
        /^(?:(?!BOS|OVIS|CAP|GRA|FIC|OLIV|VIN|OLE)(\S+)\s+)?(?:(BOS|OVIS|CAP|GRA|FIC|OLIV|VIN|OLE)\s+)?(\d+)\s*$/
      );
      if (!m) throw Error('unexpected line ' + l);
      const ku = m[1] === 'KU-RO';
      if (m[2]) cur = m[2];
      if (ku) {
        if (M[cur] !== +m[3]) throw Error('wrong total at line ' + l);
        out += String.fromCharCode(M[cur]);
      } else M[cur] = (M[cur] || 0) + +m[3];
    }
    return out;
  },

  // a-gram
  'hello-a-gram.agram': source => {
    // the commands are hexagrams: the number on the top of the stack stays there after it is printed
    const stack = [], pop = popFrom(stack);
    let out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '☰') stack.push(1);
      else if (x === '䷩') stack.push(pop() + 1);
      else if (x === '䷨') stack.push(pop() - 1);
      else if (x === '䷏') stack.push(pop() ** 2);
      else if (x === '䷀') stack.push(127);
      else if (x === '䷶') stack.push(stack.at(-1));
      else if (x === '⚌') out += String.fromCharCode(stack.at(-1));
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // A IS B
  'hello-a-is-b.aisb': sequence(/TERM IS (?:(\d+)|(.))(?:\n|$)/, m => m[2] || String.fromCharCode(+m[1])),

  // A?!
  'hello-a-question-bang.aquestionbang': source => {
    const M = {};
    let b = '', out = '';
    for (const l of source.split('\n').map(x => x.replace(/#.*$/, '').trim()).filter(x => x)) {
      let m;
      if (m = l.match(/^(\w)!$/)) M[m[1]] = !M[m[1]];
      else if (m = l.match(/^(\w)\.$/)) {
        b += M[m[1]] ? 1 : 0;
        if (b.length === 8) {
          out += String.fromCharCode(parseInt(b, 2));
          b = '';
        }
      } else throw Error('unexpected ' + l);
    }
    if (b) throw Error('bits left over');
    return out;
  },

  // a returns a
  'hello-a-returns-a.areturnsa': source =>
    mustMatch(source, /^str\[i\]\{(.*),0\}\nmain\{str\}$/)[1].split(', ').map((item, i) => {
      const [, index, code] = mustMatch(item, /^i=(\d+)>(\d+)$/);
      if (+index !== i) throw Error('unexpected index ' + index);
      return String.fromCharCode(+code);
    }).join(''),

  // A0A0
  'hello-a0a0.a0a0': decimals(/P(\d+)\s*/),

  // ABC (esolang)
  'hello-abc-esolang.abc': source => dialect({ a: '+', b: '-', c: '.' })(mustMatch(source, /^\$([abc]+)$/)[1]),

  // ABCDE
  'hello-abcde.abcde': source => {
    const m = { A: '+', B: '-', C: '.', D: ',', E: '[', F: ']', G: '>', H: '<' };
    return brainfuck([...source].map(x => m[x]).join(''));
  },

  // ABFC (Another BrainFuck Clone)
  'hello-abfc.abfc': source => {
    let value = '';
    return sequence(/#(.)|\.0/, m => {
      if (m[1]) value = m[1];
      return m[1] ? '' : value;
    })(source.slice(2));
  },

  // ABPLWNL
  'hello-abplwnl.abplwnl': source => {
    let front = 0, back = 0, out = '';
    for (const x of source) {
      if (x === '1') front++;
      else if (x === '2') {
        if (front) front--;
      } else if (x === '3') [front, back] = [back, front];
      else if (x === '7') out += String.fromCharCode(back);
      else throw Error('unknown command ' + x);
    }
    return out;
  },

  // Acc!!
  'hello-acc-double-bang.accdoublebang': decimals(/Write (\d+)\s*/),

  // ACCUMULATOR
  'hello-accumulator.accumulator': source => {
    let value = 0;
    return sequence(/[AMCRU]/, ([command]) => {
      if (command === 'A') value++;
      else if (command === 'M') value--;
      else if (command === 'C') value = +`${value}${value}`;
      else if (command === 'R') value = 0;
      return command === 'U' ? String.fromCharCode(value) : '';
    })(source);
  },

  // ACL
  'hello-acl.adcl': source => {
    // 3 inverts the bit, 4 adds it to the character and C prints it; a C alone ends the program
    let bit = 0;
    return sequence(/([34]+)C\s*/, m => {
      let bits = '';
      for (const x of m[1])
        if (x === '3') bit = 1 - bit;
        else bits += bit;
      return String.fromCharCode(parseInt(bits, 2));
    })(mustMatch(source, /^([34C\s]*C)C$/)[1]);
  },

  // ActionLang
  'hello-actionlang.actionlang': source => {
    const g = source.split('\n').map(l => l.split(',').map(x => x.trim()));
    const W = g[0].length;
    if (g.some(l => l.length !== W)) throw Error('lines of different lengths');
    let s = [], out = '';
    for (const l of g) {
      const r = [];
      l.forEach((w, i) => {
        r[i] = null;
        if (/^\d+$/.test(w)) {
          s.push(+w);
          r[i] = +w;
        } else if (w === 'write') out += String.fromCharCode(s.length ? s.pop() : 0);
        else if (w === 'left') {
          let j = i - 1;
          while (j >= 0 && r[j] === null) j--;
          if (j >= 0) {
            s.push(r[j]);
            r[i] = r[j];
          }
        } else if (w !== 'nop') throw Error('unexpected ' + w);
      });
    }
    return out;
  },

  // Addleq
  'hello-addleq.addleq': source => subleq(assemble(source), (b, a) => b + a),

  // AFTL
  'hello-aftl.aftl': source => {
    // the program edits itself: what is left when it gets to the period is the output
    const text = [...source].filter(x => '@.<>()^+-*/,"[]~'.includes(x)), stack = [], pop = popFrom(stack);
    for (let i = 0; i < text.length;) {
      const [command] = text.splice(i, 1);
      if (command === '.') return text.join('');
      if (command === '@') i = 0;
      else if (command === '~') i++;
      else if (command === ')') stack.push(text.splice(i, 1)[0].charCodeAt(0));
      else if (command === '"') stack.push(stack.at(-1));
      else if (command === '+') stack.push(pop() + pop());
      else if (command === '-') stack.push(pop() - pop());
      else if (command === '*') stack.push(pop() * pop());
      else if (command === '/') stack.push(pop() / pop());
      else if (command === '^') text.splice(i++, 0, String.fromCharCode(pop()));
      else throw Error('unknown command ' + command);
    }
    throw Error('the program does not end');
  },

  // Agony
  'hello-agony.agony': source => brainfuck(mustMatch(source, /^[-+.,<>[\]\s]+$/)[0]),

  // 啊！++
  'hello-ah-plusplus.ahpp': decimals(/啊，啊。\[(\d+)\]\s*/),

  // 啊！
  'hello-ah.ah': dialect({ '啊。啊？': '>', '啊？啊。': '<', '啊。啊。': '+', '啊！啊！': '-', '啊！啊。': '.', '啊！啊？': '[', '啊？啊！': ']' }, 4),

  // Aheui
  'hello-aheui.aheui': source => {
    // a syllable is made of a command, of a direction and of a final consonant, worth its number of strokes
    const rows = source.split('\n'), storages = Array.from({ length: 28 }, () => []), queue = storages[21];
    const strokes = [0, 2, 4, 4, 2, 5, 5, 3, 5, 7, 9, 9, 7, 9, 9, 8, 4, 4, 6, 2, 4, 1, 3, 4, 3, 4, 4, 3];
    const directions = { 0: [1, 0], 2: [2, 0], 4: [-1, 0], 6: [-2, 0], 8: [0, -1], 12: [0, -2], 13: [0, 1], 17: [0, 2] };
    const operations = {
      2: (a, b) => Math.floor(a / b),
      3: (a, b) => a + b,
      4: (a, b) => a * b,
      5: (a, b) => a % b,
      12: (a, b) => +(a >= b),
      16: (a, b) => a - b,
    };
    let storage = storages[0], x = 0, y = 0, dx = 0, dy = 1, out = '';
    const pop = () => storage === queue ? storage.shift() : storage.pop();
    for (let steps = 0; steps < STEP_LIMIT; steps++) {
      const code = rows[y][x] >= '가' && rows[y][x] <= '힣' ? rows[y].charCodeAt(x) - 0xAC00 : 11 * 588 + 28;
      const command = Math.floor(code / 588), vowel = Math.floor((code % 588) / 28), final = code % 28;
      if (vowel in directions) [dx, dy] = directions[vowel];
      if (vowel === 18 || vowel === 19) dy = -dy;
      if (vowel === 19 || vowel === 20) dx = -dx;
      // without enough values the command is skipped and the pointer goes back
      const needed = command in operations || command === 17 ? 2 : [6, 8, 10, 14].includes(command) ? 1 : 0;
      let back = storage.length < needed;
      if (command === 18) return out;
      else if (back);
      else if (command in operations) {
        const b = pop();
        storage.push(operations[command](pop(), b));
      } else if (command === 6) {
        const value = pop();
        if (final === 21) out += value;
        if (final === 27) out += String.fromCharCode(value);
      } else if (command === 7) storage.push(strokes[final]);
      else if (command === 8 && storage === queue) storage.unshift(storage[0]);
      else if (command === 8) storage.push(storage.at(-1));
      else if (command === 17 && storage === queue) storage.unshift(...storage.splice(0, 2).reverse());
      else if (command === 17) storage.push(...storage.splice(-2).reverse());
      else if (command === 9) storage = storages[final];
      else if (command === 10) storages[final].push(pop());
      else if (command === 14) back = pop() === 0;
      if (back) [dx, dy] = [-dx, -dy];
      // the grid has no ends
      y += dy;
      if (y < 0) y = rows.length - 1;
      if (y >= rows.length) y = 0;
      x += dx;
      if (x < 0) x = rows[y].length - 1;
      if (x >= rows[y].length) x = 0;
    }
    throw Error('step limit');
  },

  // AHQ9+-
  'hello-ahq9plusminus.ahq9pm': builtIn('H'),

  // Airline Food
  'hello-airline-food.airlinefood': source => {
    const variables = [];
    let current = -1;
    const find = name => {
      const position = variables.findLastIndex(variable => variable.name === name);
      if (position < 0) throw Error('undefined ' + name);
      return position;
    };
    const valueOf = name => variables[find(name)].value;
    const sentences = [
      'You ever notice ([^?]+)\\?',
      "What's the deal with ([^?]+)\\?",
      "Let's talk about ([^.]+)\\.",
      "It's kinda like ([^.]+)\\.",
      'Not like ([^.]+)\\.',
      'Just like ([^.]+)\\.',
      'Um,|Yeah,|See\\?'
    ];
    return sequence(
      RegExp(`(?:${sentences.join('|')})\\s*`),
      m => {
        const [sentence, created, chosen, resumed, added, subtracted, multiplied] = m;
        if (created || chosen) variables.push({ name: created || chosen, value: 1 });
        if (chosen) current = variables.length - 1;
        if (resumed) current = find(resumed);
        if (added) variables[current].value += valueOf(added);
        if (subtracted) variables[current].value -= valueOf(subtracted);
        if (multiplied) variables[current].value *= valueOf(multiplied);
        if (sentence.startsWith('Um')) current = Math.max(0, current - 1);
        if (sentence.startsWith('Yeah')) current = Math.min(variables.length - 1, current + 1);
        return sentence.startsWith('See') ? String.fromCharCode(variables[current].value) : '';
      }
    )(source);
  },

  // ALEFL
  'hello-alefl.alefl': decimals(/,\((\d+)\);\s*/),

  // Aleph-ZERO
  'hello-aleph-zero.alephzero': builtIn('H;'),

  // Alex
  'hello-alex.alex': sequence(/Say (\S+) - Alex\.\n?/, m =>
    (({ Space: ' ', LineFeed: '\n' })[m[1]] ?? mustMatch(m[1], /^\S$/)[0])),

  // ALLCAPS
  'hello-allcaps.allcaps': decimals(/PUSH INT (\d+)\nPRINT CHAR 1\n?/),

  // Alphab
  'hello-alphab.alphab': source =>
    source.trim()
      .split(/\s+/)
      .slice(1)
      .map(w => {
        if (w[0] !== 'a') throw Error('unexpected program');
        return String.fromCodePoint([...w.slice(1)].reduce((a, x, i) => a + (x === 'A' ? 1 << i : 0), 0));
      })
      .join(''),

  // Alphaprint
  'hello-alphaprint.alphaprint': source =>
    [...source].map((c, p) =>
      c.toLowerCase() !== String.fromCodePoint(97 + p % 26) ? '?'
        : c !== c.toLowerCase() ? String.fromCodePoint(p % 256)
        : '').join(''),

  // ALPL
  'hello-alpl.alpl': source => {
    const table = {};
    const lines = source.split('\n');
    const call = mustMatch(lines.pop(), /^(`+)([^`]+)$/);
    for (const line of lines) {
      const m = mustMatch(line, /^`=(.)\[x\.`{8}([01]{8})x\]$/);
      table[m[1]] = String.fromCharCode(parseInt(m[2], 2));
    }
    if (call[2].length !== call[1].length + 1) throw Error('wrong number of applications');
    return [...call[2].slice(0, -1)].map(x => {
      if (!(x in table)) throw Error('undefined ' + x);
      return table[x];
    }).join('');
  },

  // Amit
  'hello-amit.amit': repeated(/(\d+)(!+)/),

  // Among Us
  'hello-among-us.amongus': source => {
    let x = 0, st = [], out = '';
    for (const m of source.matchAll(/(\w+) SUS/g)) {
      const k = m[1];
      if (k === 'RED') x++;
      else if (k === 'WHITE') x--;
      else if (k === 'ORANGE') x += 10;
      else if (k === 'PINK') x = 0;
      else if (k === 'BLUE') st.push(x);
      else if (k === 'GREEN') out += String.fromCodePoint(st.at(-1));
      else throw Error('unexpected program');
    }
    return out;
  },

  // Andrei Machine 9000
  'hello-andrei-machine-9000.am9': source => {
    const prints = mustMatch(source, /^0,-;0,->1((?:-"."-4(?:-6)?)+)$/)[1];
    return literals(/-"(.)"-4(?:-6)?/)(prints);
  },

  // Apers Assembly
  'hello-apers-assembly.apersassembly': source => {
    let a = 0, out = '';
    for (const l of source.split('\n').map(x => x.replace(/;.*$/, '').trim()).filter(x => x)) {
      let m;
      if (m = l.match(/^parse a, #([0-9a-f]{2})$/)) a = parseInt(m[1], 16);
      else if (l === 'reaps a') out += String.fromCharCode(a);
      else if (l === 'spear') return out;
      else throw Error('unexpected ' + l);
    }
    return out;
  },

  // Apsw
  'hello-apsw.apsw': source => codeList(mustMatch(source, /^out (.*)$/)[1]),

  // Arepo
  'hello-arepo.arepo': literals(/"(.),/),

  // Argh!
  'hello-argh.argh': source => {
    // the pointer moves on a grid: p and P print the characters below and above it
    const rows = source.split('\n'), directions = { j: [0, 1], k: [0, -1], h: [-1, 0], l: [1, 0] };
    let x = 0, y = 0, dx = 1, dy = 0, out = '';
    for (;;) {
      const command = rows[y]?.[x];
      if (command in directions) [dx, dy] = directions[command];
      else if (command === 'p') out += rows[y + 1][x];
      else if (command === 'P') out += rows[y - 1][x];
      else if (command === 'q') return out;
      else throw Error('unknown command ' + command);
      x += dx;
      y += dy;
    }
  },

  // Arraything
  'hello-arraything.arraything': source =>
    brainfuck(mustMatch(source.replace(/\s/g, ''), /^’\{([-+<>.[\]]+)\}’$/)[1]),

  // Ascii²
  'hello-ascii2.ascii2': sequence(/([^`])`(\n`)?/, m => m[1]),

  // asdf
  'hello-asdf.asdf': source => {
    const program = [...mustMatch(source, /^[asdf]+$/)[0]],
      jumps = matchBrackets(program, 'd', 'f'),
      cells = {};
    let pointer = 3, flips = 0, bits = '';
    for (let i = 0, steps = 0; i < program.length; i++) {
      if (++steps > STEP_LIMIT) throw Error('step limit');
      const command = program[i], cell = cells[pointer] || 0;
      if (command === 'a') {
        cells[pointer] = 1 - cell;
        // cell 1, inverted twice in a row, prints cell 2
        if (++flips % 2 === 0 && pointer === 1) bits += cells[2] || 0;
        continue;
      }
      // after an "a" the pointer goes left, otherwise right
      if (command === 's') pointer += flips ? -1 : 1;
      else if (command === 'd' ? cell : !cell) i = jumps[i];
      flips = 0;
    }
    return fromBits(bits, 8);
  },

  // AsmFuck
  'hello-asmfuck.asmfuck': source => literals(/print\["(.)"\]\s*/)(source.slice(source.indexOf('end\n\n') + 5)),

  // AssemblerFuck
  'hello-assemblerfuck.assemblerfuck': source =>
    brainfuck(
      source.split('\n').map(line => {
        const command = line.trim();
        const m = command.match(/^(ADD|SUB) (\d+)$/);
        if (m) return (m[1] === 'ADD' ? '+' : '-').repeat(+m[2]);
        const symbol = ({
          'MOV RIGHT, P': '>', 'MOV LEFT, P': '<', 'MOV OUT, P': '.', 'UNTIL 0': '[', END: ']'
        })[command];
        if (!symbol) throw Error('unknown command ' + command);
        return symbol;
      }).join('')
    ),

  // Astridec
  'hello-astridec.adec': source => {
    const T = new Array(64).fill(0);
    let p = 0, out = '';
    for (const x of source.replace(/\*[^*\n]*\*/g, '')) {
      if (x === '1') T[p] = (T[p] + 1) % 256;
      else if (x === '8') out += String.fromCharCode(T[p]);
      else if (x === '3') p++;
      else if (/\S/.test(x)) throw Error('unknown command ' + x);
    }
    return out;
  },

  // Aubergine
  'hello-aubergine.aub': source => {
    // the program is also the memory. "a", "b" and "i" are registers, "A" and "B" the cells at their addresses
    const memory = [...source].map(x => x.charCodeAt(0)), registers = { a: 0, b: 0, i: 0 };
    let out = '';
    const get = name => {
      const value = ({ 1: 1, ...registers, A: memory[registers.a], B: memory[registers.b] })[name];
      if (value === undefined) throw Error('unexpected value ' + name);
      return value;
    };
    const set = (name, value) => {
      if (name in registers) registers[name] = value;
      else if (name === 'A' || name === 'B') memory[registers[name.toLowerCase()]] = value;
      else if (name === 'o') out += String.fromCharCode(value);
      else throw Error('unknown destination ' + name);
    };
    for (let steps = 0; registers.i in memory; steps++) {
      if (steps > STEP_LIMIT) throw Error('step limit');
      const [command, first, second] = [...String.fromCharCode(...memory.slice(registers.i, registers.i + 3))];
      if (command === '=') set(first, get(second));
      else if (command === '+') set(first, get(first) + get(second));
      else if (command === '-') set(first, get(first) - get(second));
      else if (command === ':') registers.i = get(second) ? get(first) : registers.i;
      else throw Error('unknown command ' + command);
      registers.i += 3;
    }
    return out;
  },

  // AuFI
  'hello-aufi.aufi': source =>
    source.split(' ').map(symbol => String.fromCharCode(atomicNumber(symbol) + 8)).join(''),

  // A Slow Language
  'hello-a-slow-language.aslowlanguage': source => walk(source, {
    r: s => s.turn(1, 0),
    l: s => s.turn(-1, 0),
    u: s => s.turn(0, -1),
    d: s => s.turn(0, 1),
    '~': s => s.stack.reverse(),
    _: s => s.turn(s.stack.length ? 1 : -1, 0),
    O: s => s.print(),
    x: s => { s.running = false; },
  }),

  // Abc!?
  'hello-abc-bang-question.abcbq': source => {
    const [data, code] = source.trimEnd().split('\nAbc!?\n');
    // the escape codes are a backslash and a number
    const memory = [...data.replace(/\\(\d+)/g, (m, code) => String.fromCharCode(code))].map(x => x.charCodeAt(0));
    const lines = code.split('\n').map(line => mustMatch(line, /^([^;]+);\s*(.*)$/).slice(1));
    const variables = {}, value = x => /^\d+$/.test(x) ? +x : variables[x] ?? 0;
    const jump = label => lines.findIndex(([name]) => name === label);
    let out = '';
    for (let i = 0, steps = 0; i < lines.length; i++) {
      if (steps++ > STEP_LIMIT) throw Error('step limit');
      const [, condition, target, from, to] = mustMatch(lines[i][1], /^(?:(?:\[(.*)\])?:(.+)|([^>]+)>(.))$/);
      if (target) {
        const [, a, b] = condition ? mustMatch(condition, /^(\w)=(\w+)$/) : [0, 0, 0];
        if (value(a) === value(b)) i = jump(target) - 1;
      } else {
        const [, star, a, b] = mustMatch(from, /^(\*?)(\w+)(?:\+(\w+))?$/);
        const result = star ? memory[value(a)] : value(a) + (b ? value(b) : 0);
        if (to === '!') out += String.fromCharCode(result);
        else if (to === '?') return out;
        else variables[to] = result;
      }
    }
    return out;
  },

  // ACIDIC
  'hello-acidic.acidic': source => {
    // the first line is the data, the second is the program, from right to left
    const [data, program] = source.trimEnd().split('\n');
    let out = '';
    for (const x of [...program].reverse()) {
      if ('*=Pcv'.includes(x)) out += data;
      else if ('+>Qdw'.includes(x)) return out;
      else throw Error('unknown command ' + x);
    }
    throw Error('the program never ends');
  },

  // A.T.A.L.
  'hello-a-t-a-l.atal': source => {
    const variables = {};
    let out = '', rest = source.trimEnd();
    while (rest) {
      const [all, text, name, printed] = mustMatch(rest, /^(?:"([^"]*)"\.(\w),|o\.(\w),)/);
      if (name) variables[name] = text;
      else out += variables[printed];
      rest = rest.slice(all.length);
    }
    return out;
  },

  // AGS
  'hello-ags.ags': source => {
    const stacks = {};
    let out = '', rest = source.trim();
    while (rest) {
      const [all, name, text, printed] = mustMatch(rest, /^(?:PUSH (\w+) "([^"]*)"|\)(\w+)\()\s*/);
      if (name) (stacks[name] ??= []).push(text);
      else out += stacks[printed].at(-1);
      rest = rest.slice(all.length);
    }
    return out;
  },

  // Alphabet Stew
  'hello-alphabet-stew.stew': dialect({ s: '>', d: '<', e: '+', u: '-', b: '.', t: '[', i: ']' }),

  // ASCIIfuck
  'hello-asciifuck.asciifuck': source => brainfuck([...source.trim()].map(x => {
    const code = x.charCodeAt(0), command = code > 99 ? Math.floor(code / 100) + Math.floor(code / 10) % 10 : Math.floor(code / 10);
    return ' +-><,.[]'[command].repeat(code % 10);
  }).join('')),

  // ABrainloller
  'hello-abrainloller.abrainloller': dialect({ A: '>', B: '<', C: '+', D: '-', E: '.', F: ',', G: '[', H: ']' }),

  // AllChar
  'hello-allchar.allchar': source => mustMatch(source, /^'([^']*)'\s*$/)[1],

  // Ascet
  'hello-ascet.ascet': builtIn('H'),

  // akdrfsbathnede knem
  'hello-akdrfsbathnede-knem.akdrfsbathnede': source => {
    const stack = [], pop = popFrom(stack);
    let carried, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === '#') stack.push(1);
      else if (x === '^') carried = pop();
      else if (x === 'v') stack.push(carried);
      else if (x === 'V') stack.push(carried, carried);
      else if (x === '+') stack.push(pop() + carried);
      else if (x === '-') stack.push(pop() - carried);
      else if (x === '*') stack.push(pop() * carried);
      else if (x === 'U') out += String.fromCodePoint(carried);
      else throw Error('unsupported command ' + x);
    }
    return out;
  },

  // *brainfuck
  'hello-asterisk-brainfuck.asteriskbf': source => {
    // Every command works on cell 0.
    const [, commands] = mustMatch(source, /^0([-+.\s]*)$/);
    return brainfuck(commands);
  },

  // AAA
  'hello-aaa.aaa': dialect({ aAaA: '>', AAaa: '<', AAAA: '+', AaAa: '-', aAaa: '.', aaaa: ',', aaAA: '[', aaaA: ']' }, 4),

  // ALMBARC12YO
  'hello-almbarc12yo.almbarc': dialect({ sus: '>', sussy: '<', amogus: '+', imposter: '-', us: '.', Example: ',', vent: '[', among: ']' }, 'word'),

  // Alphabrain
  'hello-alphabrain.alphabrain': source => brainfuck(source.trim().split(/\s+/).map(word => {
    const sum = [...mustMatch(word, /^[a-z]+$/)[0]].reduce((total, letter) => total + letter.charCodeAt(0) - 96, 0);
    if (sum > 90) return ']';
    return { 0: '>', 1: '<', 2: '+', 3: '-', 4: '.', 6: ',', 8: '[' }[Math.floor((sum - 1) / 10)];
  }).join('')),

  // Alberto
  'hello-alberto.alberto': builtIn('alberto.hottie.'),

  // &-/
  'hello-ampersand-minus-slash.ampdash': captured(/^&-print (.*)\n&-halt\n$/),

  // A Very BASIC Esolang
  'hello-a-very-basic-esolang.verybasic': captured(/^START PROGRAM\nPRINT OUT THE CURRENT STRING "(.*)"\nEXIT\n$/),

  // ABCstr
  'hello-abcstr.abcstr': source => {
    const lines = source.trimEnd().split('\n'), labels = new Set(lines.filter(line => !/[=-]/.test(line)));
    let memory = 'abc', out = '';
    for (const line of lines) {
      const [, from, command, to] = line.match(/^(.*?)([=-])(.*)$/) ?? [];
      if (command && memory.includes(from)) {
        memory = memory.replace(from, () => to);
        if (command === '-') out += from;
      } else if (command && !labels.has(from)) throw Error('unknown label ' + from);
    }
    return out;
  },

  // Aceto
  'hello-aceto.aceto': source => {
    const rows = source.replace(/\n$/, '').split('\n').reverse(), size = rows.length;
    // the program follows a Hilbert curve that starts at the bottom left
    let program = '';
    for (let i = 0; i < size * size; i++) {
      let x = 0, y = 0;
      for (let side = 1, rest = i; side < size; side *= 2, rest >>= 2) {
        const right = rest >> 1 & 1, up = (rest ^ right) & 1;
        if (!up) [x, y] = right ? [side - 1 - y, side - 1 - x] : [y, x];
        x += side * right;
        y += side * up;
      }
      program += rows[y][x] ?? ' ';
    }
    const stack = [];
    let out = '';
    for (const [token, text] of program.matchAll(/"([^"]*)"|./g)) {
      if (text !== undefined) stack.push(text);
      else if (/\d/.test(token)) stack.push(+token);
      else if (token === 'p') out += stack.pop();
      else if (token === 'c') stack.push(String.fromCharCode(stack.pop()));
      else if (token === 'd') stack.push(stack.at(-1));
      else if (token === 'I') stack.push(stack.pop() + 1);
      else if ('+-*'.includes(token)) {
        const b = stack.pop(), a = stack.pop();
        stack.push(token === '+' ? a + b : token === '-' ? a - b : a * b);
      } else if (token !== ' ') throw Error('unknown command ' + token);
    }
    return out;
  },

  // Alphacode
  'hello-alphacode.alphacode': captured(/^a (.*) e\n$/),

  // A "real" esolang
  'hello-a-real-esolang.realesolang': dialect({
    pea: '+', corn: '-', greenbean: '>', broccoli: '<', cauliflower: '[', zucchini: ']', lettuce: '.', spinach: ',',
  }, 'word'),

  // AnotherStonck
  'hello-anotherstonck.anotherstonck': decimals(/>(\d+)\./),

  // Abcdefghijklmnopqrstuvwxyz
  'hello-abcdefghijklmnopqrstuvwxyz.abcdefghijklmnopqrstuvwxyz': sequence(/abc(.{5}|.{1,4}$)/, m => m[1]),

  // العربية
  'hello-al-arabiyyah.alarabiyyah': captured(/^طبع \((.*)\)\n$/),

  // Alpha
  'hello-alpha-esolang.alphagreek': source => {
    let value = 0;
    return sequence(/\+(α+)\n?|([-$])\n?/, ([, up, command]) => {
      if (command === '$') return String.fromCharCode(value);
      if (up) value += up.length;
      else {
        value = +[...String(value)].reverse().join('');
        if (value > 255) value = 0;
      }
      return '';
    })(source);
  },

  // ASCII art-
  'hello-ascii-art-minus.asciiartminus': dialect({ '>': '>', '<': '<', '+': '+', '-': '-', '.': '.', ',': ',', '[': '[', ']': ']' }),

  // Alphalang
  'hello-alphalang.alphalang': accumulator({ increment: 'A', decrement: 'B', print: 'K' }),

  // Anyways
  'hello-anyways.anyways': captured(/^There was a guy called (.*)\n"Ow!" it said\.\nThat's all folks!\n$/),

  // Albanian Laundry Machine
  'hello-albanian-laundry-machine.laundry': source => {
    // The aliquot number is the sum of the proper divisors.
    const aliquot = n => {
      let sum = n > 1 ? 1 : 0;
      for (let i = 2; i * i <= n; i++) if (n % i === 0) sum += i * i === n ? i : i + n / i;
      return sum;
    };
    const commands = { f: n => n ? 0 : 1, g: n => n * n + 1, í: aliquot, ç: n => Math.ceil(+Math.cbrt(n).toFixed(9)) };
    let value = 0, out = '';
    for (const x of source.replace(/\s/g, '')) {
      if (x === 'j') out += String.fromCharCode(value);
      else value = commands[x](value);
    }
    return out;
  },

  // →
  'hello-arrow-rewriting.arrowrewrite': source => {
    // The data starts as a dollar sign followed by random characters: here there are none.
    const rules = source.trim().split('\n').map(line => mustMatch(line, /^(\.\*|\w+) → (.*)$/).slice(1));
    let data = '$', out = '';
    for (let steps = 0; steps < STEP_LIMIT; steps++) {
      const rule = rules.find(([pattern]) => pattern === '.*' || data.includes(pattern));
      if (!rule) return out;
      const text = rule[1].replace(/\s*\.(\d+)\s*/g, (_, code) => (out += String.fromCharCode(code), ''));
      if (text.includes('@')) return out;
      data = rule[0] === '.*' ? text : data.replace(rule[0], text);
    }
    throw Error('step limit');
  },

  // ASCIIscript
  'hello-asciiscript.asciiscript': captured(/^d H\. ::\n  p "(.*)";\n  h 0;\n$/),

  // AEAV
  'hello-aeav.aeav': captured(/^helloworld = "(.*)"\nout helloworld\n$/),

  // AIGenLang
  'hello-aigenlang.aigenlang': captured(/^SET msg "(.*)"\nPRINT msg\n$/),

  // Aarkinitio
  'hello-aarkinitio.aarkinitio': captured(/^poke 0\neqr 0 (.*)\npeek\n$/),

  // AnnoyingScript
  'hello-annoyingscript.annoyingscript': captured(/^>\{(.*)\}\n$/),

  // AroundEnglish
  'hello-aroundenglish.aroundenglish': captured(/^hi\nim saying "(.*)"\nbye\n$/),

  // ALMFCPLIR
  'hello-almfcplir.almfcplir': captured(/^main > \{ print > \{"(.*)"\} \}\n$/),

  // Asig
  'hello-asig.asig': captured(/^~\{@greeting \[(.*)\]\}\n~\{\|@greeting\}\n$/),

  // Atle
  'hello-atle.atle': captured(/^@execute: True\n@print: "(.*)"\n@halt: True\n$/),

  // ArrowPrint
  'hello-arrowprint.arrowprint': captured(/^>"(.*)"\?@@\n$/),

  // @tention!
  'hello-at-tention.attention': source => {
    // Enqueues each character to A, then moves them all to the output.
    const [, queue] = mustMatch(source, /^A@=;((?:A.'<;)+)A!\{A\$>\};\n$/);
    return literals(/A(.)'<;/)(queue);
  },

  // ABCLang
  'hello-abclang.abclang': sequence(/aaa((?:(?!ccc)[abc]{3})+)ccccab\n?/, ([, digits]) => {
    // Push and print: the number is in base 26, with its lowest digit first, and each digit in base 3.
    const values = digits.match(/.../g).map(x => parseInt(x.replace(/[abc]/g, y => 'abc'.indexOf(y)), 3));
    return String.fromCharCode(values.reduceRight((sum, value) => sum * 26 + value, 0));
  }),

  // A345120268A9
  'hello-a345120268a9.a345120268a9': captured(/^pt "(.*)"\n$/),

  // Assembly But Worse
  'hello-assembly-but-worse.abw': captured(/^#define HELLO "(.*)"\ngoto main\n\nmain:\n  echo HELLO\n  quit\n$/),

  // Arithmetic
  'hello-arithmetic.arithmetic': (() => {
    // The points of each exam are the code of a character: they are earned only with the right answer.
    const exam = /==Begin Exam (\d+)==\n1\. (\d+)\+(\d+)=\? \((\d+) points\)\nA\. (\d+)\nAnswer: A\n==End Exam \1==\n?/;
    return sequence(exam, ([, , a, b, points, answer]) => {
      return String.fromCharCode(+a + +b === +answer ? points % 256 : 0);
    });
  })(),

  // AsPL
  'hello-aspl.aspl': source => literals(/>?\[o,(.)\]/)(mustMatch(source, /^(.*)a\n$/)[1]),

  // At some land
  'hello-at-some-land.atsml': source => {
    // Numbers, arithmetic and output work as in Befunge.
    if (!/^[\d+*.@]+\n$/.test(source)) throw Error('unknown command');
    return befunge(source.replace(/\./g, ','), { funge98: true });
  },

  // Anguish
  'hello-anguish.anguish': dialect({
    '\u2060': '>', '\u200b': '<', '\u2061': '+', '\u2062': '-', '\u2063': '.', '\ufeff': ',', '\u200c': '[', '\u200d': ']',
  }),
};
